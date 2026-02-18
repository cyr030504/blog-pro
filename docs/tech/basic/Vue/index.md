## 响应式
### 响应式的本质（Vue2&Vue3共通）
+ 本质：将数据和<font style="background-color:#FBDE28;">某些函数</font>相关联
+ 实现：发布订阅模式（数据为发布者，函数为订阅者）
    - 依赖收集：用到响应式数据的时候，记录哪些观察者在依赖它
    - 触发更新：响应式数据发生变化的时候，依赖观察者全部更新一遍
+ 函数可能是：render渲染视图，computed，watch等

### Vue2版本
<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/54886030/1757935779722-53ef56cf-3e13-4f54-9ec0-4cc0b9949dd3.png)

#### 模拟Vue部分


+ 1.负责接收初始化参数
+ 2.把data中的成员注入到Vue实例,并且把data中的成员转成getter/setter
+ 3.负责调用observer监听data中所有属性的变化
+ 4.负责调用compiler解析指令/插值表达式

```javascript
class Vue {
  constructor (options) {
    // 1.- 接收初始化参数
    this.$options = options || {};
    this.$data = options.data || {};
    this.$el = typeof(options.el) === 'string' ? document.querySelector(options.el) : options.el;
    // 2.- 把data中的成员注入到Vue实例,并且把data中的成员转成get/set
    this._proxyData(this.$data);
    // 3.- 负责调用observer监听data中所有属性的变化,当属性变化的时候更新视图
    new Observer(this.$data);
    // 4.- 负责调用compiler解析指令/插值表达式
    new Compiler(this);
  }
  //代理data中的数据
  _proxyData (data) {
    //遍历data中的所以属性
    Object.keys(data).forEach(key=>{
      //把data属性的get和set注入到Vue实例中
      Object.defineProperty(this,key,{
        enumerable : true,
        configurable : true,
        get () {
          return data[key];
        },
        set (newValue) {
          if(newValue !== data[key]){
            data[key] = newValue
          }
        }
      })
    })
    console.log(this);
  }
}

```



#### 模拟observer
+ <font style="color:rgba(0, 0, 0, 0.75);">1.负责把data选项中的属性转换成响应式数据</font>
+ <font style="color:rgba(0, 0, 0, 0.75);">2.data中的某个属性也是对象,把该对象转换成响应式数据</font>
+ <font style="color:rgba(0, 0, 0, 0.75);">3.监听数据对象的所有属性,有变动拿到最新值并通知Dep</font>

```javascript
class Observer {
  constructor(data) {
    this.#walk(data)
  }
  #walk(data) {
    if (typeof data !== 'object' || data === null) {
      return
    }
    //把data中的每个属性都变成响应式的
    Object.keys(data).forEach((key) => {
      this.#defineReactive(data, key, data[key])
    })
  }


  #defineReactive(data, key, value) {
    this.#walk(value)
    const self = this
    //  每个属性都有单独的 dep 依赖管理
    const dep = new Dep()
    Object.defineProperty(data, key, {
      configurable: true,
      enumerable: true,
      get() {
        // 依赖收集
        Dep.target && dep.addSub(Dep.target)
        return value
      },
      set(newVal) {
        // 触发更新
        if (newVal!==val){
          value = newVal
          self.#walk(newVal)
          dep.notify()
        }
      }
    })
  }
}
```



#### 模拟compiler
+ <font style="color:rgb(77, 77, 77);">负责编译模板,解析每个元素中的指令/插值</font>[<font style="color:rgb(252, 85, 49);">表达式</font>](https://so.csdn.net/so/search?q=%E8%A1%A8%E8%BE%BE%E5%BC%8F&spm=1001.2101.3001.7020)<font style="color:rgb(77, 77, 77);">替换成相应的数据</font>
+ <font style="color:rgb(77, 77, 77);">负责页面的首次渲染</font>
+ <font style="color:rgb(77, 77, 77);">当数据变化后重新渲染视图</font>

```javascript
class Compiler {
  constructor (vm) {
    this.vm = vm;
    this.el = vm.$el;
    this.compile(this.el);
  }
  compile (el) {
    let childNodes = el.childNodes;
    Array.from(el.childNodes).forEach(node=>{
      if(this.isTextNode(node)){
        //处理文本节点
        this.compileText(node)
      }else if (this.isElementNode(node)){
        //处理元素节点
        this.compileElement(node)
      }
      //判断node节点是否有子节点,如果有递归调用compile
      if(node.childNodes && node.childNodes.length){
        this.compile(node);
      }
    })
  }
  //解析元素节点中的属性及指令
  compileElement (node) {
    Array.from(node.attributes).forEach(attr=>{
      if(this.isDirective(attr.name)){
        const arrtName = attr.name.substr(2);// v-text => text
        const key = attr.value;// msg
        this.updata(node,key,arrtName);
      }
    })
  }

  //解析函数
  updata (node,key,arrtName) {
    //不同的指令调用不同的方法
    this[`${arrtName}Updater`] && this[`${arrtName}Updater`](node,this.vm[key]);
  }

//处理v-text指令
textUpdater (node, key ,text) {
  node.textContent = text;
  //视图更新
  new Watcher(this.vm,key,(oldValue,newData)=>{
    node.textContent = newData;
  })
}

//处理v-model指令
modelUpdater (node, key ,value) {
  node.value = value;
  //视图更新
  new Watcher(this.vm,key,(oldValue,newData)=>{
    node.value = newData;
  })
}

//解析文本节点中的插值表达式
compileText (node) {
  // console.dir(node);
  const reg = /\{\{(.+?)\}\}/g;
  let value = node.textContent;
  if(reg.test(value)){
    value.replace(reg,(x,$1)=>{
      const key = $1.trim();
      //利用闭包缓存最初是的模板值
      const val = RegExp.$_;
      // 有多个插值表达式时
      node.textContent = node.textContent.replace(x,this.vm[key]);
      // 利用闭包,Watcher在此处更新视图
      new Watcher(this.vm,key,(oldValue,newData)=>{
        let textContent = val; 
        //把旧的数据替换成新的数据
        textContent.replace(reg,(x,$1)=>{
          const key = $1.trim();
          // 有多个插值表达式时
          textContent = textContent.replace(x,this.vm[key]);
        })
        node.textContent = textContent;
      })
    })
  }
}

  //判断元素属性是否是指令
  isDirective (attrName) {
    return attrName.startsWith('v-');
  }
  //判断节点是否是文本节点
  isTextNode (node) {
    return node.nodeType === 3;
  }
  //判断节点是否是元素节点
  isElementNode (node) {
    return node.nodeType === 1;
  }
}

```

#### 
#### 模拟deps
**subs**:存储观察者.

**addSub**:添加观察者并约定每个观察者必须有updata方法.

**notify**:发布通知给所有观察者.

```javascript
class Dep {
  constructor() {
    this.subs = []
  }
  addSub(sub) {
    if (sub) {
      this.subs.push(sub)
    }
  }
  notify() {
    this.subs.forEach((sub) => {
      sub.update()
    })
  }
}
```



#### 模拟watcher


<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/54886030/1757936253864-4c956d2e-85ab-4f0c-ba2e-177fb2470b12.png)

```javascript
class Watcher {
  constructor (vm,key,cb) {
    this.vm = vm;
    this.key = key;
    //回调函数负责更新视图
    this.cb = cb;
    //把当前的watcher对象记录到dep类的静态属性target中
    Dep.target = this;
    //vm[key]会触发属性的get方法,在get方法中会调用addSub
    this.oldValue = vm[key];
    //为了避免重复调用addSub,target要置为空
    Dep.target = null; 
  }
  //更新视图
  update () {
    const newValue = this.vm[this.key];
    if(newValue === this.oldValue) return;
    this.cb(this.oldValue,newValue);
    //新的数据在下次变更的时候就是旧的数据了
    this.oldValue = newValue;
  }
}

```



#### object.defineProperty的弊端
+ 只能监听已经存在的属性，不能监听新增或者删除属性
+ 数组下标添加或者修改元素无法更新

### Vue3版本
#### 数据结构设计
<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/54886030/1757937545122-389217cb-6785-46d7-a6a2-ef4d1c7b4b53.png)

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/54886030/1757937525773-dae43651-6afb-42cf-acd8-682a79d27edd.png)

#### 实现副作用函数effect
+ 接受传入的执行函数并保存，等待执行
+ 创建执行栈管理副作用函数，支持嵌套调用
+ 创建依赖数组effectFn.deps=[ ]，用于清理依赖

```javascript
let activeEffect = null // 当前正在执行的 effect
const effectStack = []  // effect 栈，支持嵌套

// 依赖追踪：target → key → Set<effect>
const targetMap = new WeakMap()
```

<font style="background-color:#FBDE28;">render函数，computed函数，watch函数本质上都是一个effect</font>

```javascript
export function effect(fn, options = {}) {
  const effectFn = () => {
    cleanup(effectFn) // 清理上一次的依赖

    //  压栈：支持嵌套 effect
    activeEffect = effectFn
    effectStack.push(effectFn)

    //  执行副作用函数
    const result = fn()

    // 出栈
    effectStack.pop()
    activeEffect = effectStack[effectStack.length - 1] || null

    return result
  }

  //  2. 设置 effect 的配置
  effectFn.deps = [] // 记录该 effect 依赖了哪些 dep（用于 cleanup）
  effectFn.options = options // 保存配置：lazy, scheduler, immediate 等

  //  3. 如果不是懒执行，立即运行一次
  if (!options.lazy) {
    effectFn()
  }

  //  4. 返回 effectFn，供外部调用（如 computed）
  return effectFn
}
```

+ 执行栈结构实现的嵌套管理
    - 如果没有栈结构，内层执行完毕之后，activeEffect仍指向内层B
    - 后续外层A访问响应式数据，会错误地把B函数收集到订阅者中

```javascript
effect(() => {  // effect A
  console.log('外层 effect')
  effect(() => {  // effect B（嵌套在 A 内部）
    console.log('内层 effect')
  })
})
```

+ 清理依赖：找到副作用函数effectfn相关联的所有集合，通知它们删除effectFn

```javascript
function cleanup(effectFn) {
  for (let i = 0; i < effectFn.deps.length; i++) {
    effectFn.deps[i].delete(effectFn)
  }
  effectFn.deps.length = 0
}
```

#### 实现track收集依赖和trigger触发更新
+ track
    - 记录响应式数据被<font style="background-color:#FBDE28;">当前这个副作用函数</font>所依赖
    - 记录当前的activeEffect依赖哪些数据，存储为deps

```javascript
export function track(target, key) {
  if (activeEffect === null) return // 没有活跃 effect，不收集
  let depsMap = targetMap.get(target)
  
  let dep = depsMap.get(key)
  
  dep.add(activeEffect) // 最核心一步：依赖收集
  activeEffect.deps.push(dep) // 记录这个 effect 依赖了哪个 dep
}
```

+ trigger：找到这个数据的订阅者effect，通知所有effect全部执行一遍

```javascript
export function trigger(target, key) {
  const depsMap = targetMap.get(target)

  const effects = new Set()
  const runEffects = (dep) => {
    if (dep) {
      dep.forEach(effect => {
        if (effect !== activeEffect) { // 避免自己触发自己
          effects.add(effect)
        }
      })
    }
  }

  // 1. 触发该 key 的所有 effect
  runEffects(depsMap.get(key))

  // 2. 如果是数组的 length 变化，触发所有索引 > length 的 effect
  if (key === 'length') {
    depsMap.forEach((dep, key) => {
      if (key > key) {
        runEffects(dep)
      }
    })
  }

  // 3. 执行所有 effect
  effects.forEach(effect => {
    if (effect.options.scheduler) {
      effect.options.scheduler() // 使用调度器（如 computed）
    } else {
      effect() // 直接执行（如 watchEffect）
    }
  })
}
```

#### 实现reactive
+ `Proxy` 代理对象之后不仅可以拦截对象属性的读取、更新、方法调用之外，对整个对象的新增、删除、枚举等也能直接拦截，而 `Object.defineProperty` 只能针对对象的已知属性进行读取和更新的操作拦截。
+ 但是 **只有通过 **`**proxyObj**`** 进行操作的时候才能通过定义的操作拦截方法进行处理，直接使用原对象则无法触发拦截器**。这也是 Vue 3 中要求的 `reactive` 声明的对象<font style="background-color:#FBDE28;">修改原对象无法触发视图更新</font>的原因。

```javascript
function reactive(obj) {
  if (typeof obj !== 'object' || obj === null) {
    console.warn('reactive only accepts objects');
    return obj;
  }
  return new Proxy(obj, {
    get(target, key) {
      track(target, key); // track the key when it is accessed
      if (typeof target[key] === 'object' && target[key] !== null) { // if the value is an object, make it reactive
        return reactive(target[key]);
      }
      return target[key];
    },
    set(target, key, value) {
      const result = Reflect.set(target, key, value); // use Reflect.set to set the value 
      trigger(target, key); // trigger the effect when the value is changed
      return result;
    }
  });
}
```



#### 实现ref
+ 原始类型不需要proxy，只需要简单的get / set
+ 引用类型调用reactive

```javascript
// ref.js
import { reactive } from './reactive' // 你已实现的 reactive

export function ref(rawValue) {
  return new RefImpl(rawValue)
}

class RefImpl {
  constructor(rawValue) {
    this._rawValue = rawValue
    // 如果是对象，用 reactive 包装；如果是原始值，保留原样
    this._value = isObject(rawValue) ? reactive(rawValue) : rawValue
  }

  get value() {
    // 访问 .value 时，触发依赖收集
    track(this, 'value')
    return this._value
  }

  set value(newVal) {
    // 避免重复赋值相同的原始值
    if (newVal !== this._rawValue) {
      this._rawValue = newVal
      this._value = isObject(newVal) ? reactive(newVal) : newVal
      // 触发更新
      trigger(this, 'value')
    }
  }
}
```



#### 实现computed
+ `computed`<font style="color:rgb(53, 53, 53);">并不会在其依赖的响应式数据产生变化的时候立即响应，而是 </font>**在需要使用到**`**computed**`**值得时候才会去响应。**<font style="color:rgb(53, 53, 53);"> </font>
+ <font style="color:rgb(53, 53, 53);">通过传入</font>`lazy:true`<font style="color:rgb(53, 53, 53);">,并在</font>`effect`<font style="color:rgb(53, 53, 53);">中进行判断</font>`lazy`<font style="color:rgb(53, 53, 53);">的值为</font>`true`<font style="color:rgb(53, 53, 53);">的时候就不立即执行</font>
+ <font style="color:rgb(53, 53, 53);">对上一次执行的值进行缓存,存于</font>`value`<font style="color:rgb(53, 53, 53);">中</font>
+ <font style="color:rgb(53, 53, 53);">增加一个标识</font>`dirty`<font style="color:rgb(53, 53, 53);">，用于确定是否需要去重新计算，</font>`true`<font style="color:rgb(53, 53, 53);">则需要重新计算</font>

```javascript
export function computed(getter) {
  // 创建一个 effect，用于计算值
  let value
  let dirty = true // 标记是否过期（需要重新计算）

  const effectFn = effect(getter, {
    lazy: true, // ✅ 关键：延迟执行！不立即运行
    scheduler() {
      dirty = true // 依赖变化时，标记为过期
    }
  })

  return {
    get value() {
      if (dirty) {
        value = effectFn() // 执行 getter，获取最新值
        dirty = false      // 标记为已更新
      }
      track(this, 'value') // ✅ 访问 .value 时收集依赖（谁在用这个 computed）
      return value
    }
  }
}
```



#### 实现watch
```javascript
// watch.js
import { effect, track, trigger } from './reactive'

export function watch(source, cb, options = {}) {
  let getter
  let oldValue, newValue

  // 1. 根据 source 类型创建 getter
  if (typeof source === 'function') {
    getter = source
  } else {
    getter = () => traverse(source) // 递归读取所有属性
  }

  // 2. 创建一个 lazy effect，用于获取旧值
  let cleanup
  const effectFn = effect(getter, {
    lazy: true,
    scheduler() {
      newValue = effectFn() // 获取新值
      if (cleanup) cleanup() // 清理上一次副作用
      cb(newValue, oldValue) // 执行用户回调
      oldValue = newValue
    }
  })

  // 3. 首次执行，获取初始值
  oldValue = effectFn()

  // 4. 如果 immediate: true，立即执行一次
  if (options.immediate) {
    cb(newValue, oldValue)
  }
}

// 递归遍历对象所有属性，确保全部被 track
function traverse(obj) {
  if (typeof obj !== 'object' || obj === null) return obj
  for (let key in obj) {
    traverse(obj[key]) // 递归访问，触发 track
  }
  return obj
}
```

|  | render | computed | watcheffect | watch |
| :--- | :--- | :--- | :--- | :--- |
| 是否是 effect？ | ✅ 是 | ✅ 是 | ✅ 是 | ✅ 是 |
| 是否立即执行？ | ✅ 是 | ❌ 否（lazy: true） | ✅ 是 | ❌ 否（lazy: true） |
| 是否有 scheduler？ | ❌ 否 | ✅ 是 | ❌ 否 | ✅ 是 |
| 是否缓存结果？ | ❌ 否 | ✅ 是 | ❌ 否 | ❌ 否 |
| 是否执行副作用？ | ✅ 是（更新 DOM） | ❌ 否（纯计算） | ✅ 是 | ✅ 是 |
| 是否返回值？ | ❌ 否 | ✅ 是（.value） | ❌ 否 | ❌ 否 |
| 是否支持 onCleanup？ | ❌ 否 | ❌ 否 | ✅ 是 | ✅ 是 |


### 流程
#### <font style="color:rgb(44, 44, 54);">阶段一：实例化</font>`new Vue(options)`<font style="color:rgb(44, 44, 54);">—— 初始化阶段</font>
+ **beforeCreate**
    - initState开始数据劫持
    -  new Observer(data)，<font style="color:rgb(29, 29, 32);">对每个属性调用</font>`defineReactive(obj, key, val)`
+ **created**
    - `data`<font style="color:rgb(29, 29, 32);">、</font>`methods`<font style="color:rgb(29, 29, 32);">、</font>`computed`<font style="color:rgb(29, 29, 32);">已就绪 →</font>`this.msg`<font style="color:rgb(29, 29, 32);">可访问</font>
+ **beforeMount**
    - <font style="color:rgb(29, 29, 32);">数据已响应式，但 DOM 还未渲染</font>

#### <font style="color:rgb(44, 44, 54);">阶段二：编译模板 & 创建 Watcher —— 依赖收集阶段</font>
+ **beforeMount**
    - 执行render（），创建Deps，收集依赖
    - 渲染完成，生成 VNode

#### <font style="color:rgb(44, 44, 54);">阶段三：数据变更 → 触发更新</font>
+ 执行dep.notify()，watcher执行update
+ 重新执行render（）
+ diff算法+patch



| **1. 数据劫持** | `initState()` | `beforeCreate`→`created` | `Object.defineProperty`拦截`data`所有属性，创建`Dep` |
| :---: | :---: | :---: | :---: |
| **2. 依赖收集** | `render()`执行时 | `beforeMount`→`mounted` | `Watcher.get()`触发所有模板中属性的`get`→`dep.addSub(Watcher)` |
| **3. 触发更新** | `vm.xxx = newValue`时 | `mounted`之后任意时刻 | `set`→`dep.notify()`→`Watcher.update()`→ 重新`rend` |




### Vue2和Vue3流程区别
| **1. 数据劫持** | `beforeCreate → created`期间，自动劫持`data`所有属性 | **无“自动劫持”概念**—— 只有你调用`reactive()`/`ref()`时才劫持 |
| :--- | :--- | :--- |
| **2. 依赖收集** | `mounted`前，由`render()`触发，`Watcher`收集所有模板中访问的属性 | **setup() 执行期间 + render() 期间**，由`effect()`自动收集，**无需渲染触发** |
| **3. 触发更新** | `mounted`后，`set`→`dep.notify()`→`Watcher.update()`→`render()` | `set`/`ref.value = ...`→`trigger()`→ 所有关联`effect()`重新执行 |




### 对数组的处理
```typescript
const vm = new Vue({
  data: {
    items: ['a', 'b']
  }
})

vm.items.push('c') // ✅ 触发更新！因为被重写了
vm.items[2] = 'c'  // ❌ 不触发更新！Vue 2 无法监听索引赋值
vm.items.length = 0 // ❌ 不触发更新！length 改变不会被拦截

// 必须这样才生效：
vm.$set(vm.items, 2, 'c')     // ✅ 手动设置响应式索引
vm.items.splice(0)            // ✅ 清空数组
```



### ref和reactive的异同点
#### 相同点：
都是实现响应式，都能深层响应，<font style="color:rgb(44, 44, 54);">如果不需要深层响应式，可以使用 Vue 提供的 </font>`**<font style="color:rgb(235, 87, 87);">shallowReactive</font>**`<font style="color:rgb(44, 44, 54);"> 或 </font>`**<font style="color:rgb(235, 87, 87);">shallowRef</font>**`<font style="color:rgb(44, 44, 54);"> 来减少性能开销。</font>

#### 不同点：
**<font style="color:rgb(25, 27, 31);">数据类型与封装层次</font>**<font style="color:rgb(25, 27, 31);">：</font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">ref</font>`<font style="color:rgb(25, 27, 31);"> 适用于封装基本数据类型和</font>**<font style="color:rgb(25, 27, 31);">单一引用类型</font>**<font style="color:rgb(25, 27, 31);">值，而 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">reactive</font>`<font style="color:rgb(25, 27, 31);"> 适用于构建深度响应式的</font>**<font style="color:rgb(25, 27, 31);">对象或数组</font>**<font style="color:rgb(25, 27, 31);">结构。</font>

**<font style="color:rgb(25, 27, 31);">访问与修改方式</font>**<font style="color:rgb(25, 27, 31);">：</font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">ref</font>`<font style="color:rgb(25, 27, 31);"> 的值通过 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">.value</font>`<font style="color:rgb(25, 27, 31);"> 属性访问和修改；</font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">reactive</font>`<font style="color:rgb(25, 27, 31);"> 的属性则直接访问和修改。</font>

**<font style="color:rgb(25, 27, 31);">模板交互</font>**<font style="color:rgb(25, 27, 31);">：在模板中，</font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">ref</font>`<font style="color:rgb(25, 27, 31);"> 需要使用 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">.value</font>`<font style="color:rgb(25, 27, 31);">（如 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">{{ count.value }}</font>`<font style="color:rgb(25, 27, 31);">），而 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">reactive</font>`<font style="color:rgb(25, 27, 31);"> 直接使用属性名（如 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">{{ user.name }}</font>`<font style="color:rgb(25, 27, 31);">）。</font>

**<font style="color:rgb(25, 27, 31);">底层实现与更新机制</font>**<font style="color:rgb(25, 27, 31);">：</font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">ref</font>`<font style="color:rgb(25, 27, 31);"> 通过简单对象封装，更新仅涉及</font>**<font style="color:rgb(25, 27, 31);">单个属性</font>**<font style="color:rgb(25, 27, 31);">；</font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">reactive</font>`<font style="color:rgb(25, 27, 31);"> 利用 </font>`<font style="color:rgb(25, 27, 31);background-color:rgb(248, 248, 250);">Proxy</font>`<font style="color:rgb(25, 27, 31);"> 实现</font>**<font style="color:rgb(25, 27, 31);">深度响应式</font>**<font style="color:rgb(25, 27, 31);">，能追踪对象内部任意属性的变化。</font>

<font style="color:rgb(25, 27, 31);"></font>

## diff算法
<font style="color:rgb(33, 37, 41);">diff 算法有两个比较显著的特点：比较只会在同层级进行, 不会跨层级比较。</font>



```javascript
let oldStartIdx = 0 // 老vnode遍历的开始下标
let newStartIdx = 0 // 新vnode遍历的开始下标
let oldEndIdx = oldCh.length - 1 // 老vnode 列表长度
let oldStartVnode = oldCh[0] // 老vnode列表第一个子元素
let oldEndVnode = oldCh[oldEndIdx] // 老vnode列表最后一个子元素
let newEndIdx = newCh.length - 1 // 新vnode列表长度
let newStartVnode = newCh[0] // 新vnode列表第一个子元素
let newEndVnode = newCh[newEndIdx] // 新vnode列表最后一个子元素
```





```javascript
if (sameVnode(oldStartVnode, newStartVnode)) {
  patchVnode(oldStartVnode, newStartVnode, insertedVnodeQueue, newCh, newStartIdx)
  oldStartVnode = oldCh[++oldStartIdx]
  newStartVnode = newCh[++newStartIdx]
}
```



| **双端指针** | 同时比较头-头、尾-尾、头-尾、尾-头，减少遍历次数 |
| :---: | :---: |
| **key 的作用** | 若有 key，则通过`createKeyToOldIdx`建立 Map，O(1) 查找；无 key 则线性查找 O(n) |
| **移动策略** | 当发现节点需移动时，使用`insertBefore`将 DOM 元素移动到正确位置 |
| **时间复杂度** | 最优 O(n)，最差 O(n²) —— 当 key 缺失或乱序时退化为全量比对 |
| **缺点** | 没有预处理，每次都要判断四种情况，且在 key 缺失时效率极低 |




<font style="color:rgb(44, 44, 54);">Vue 3 引入了 </font>**Patch Flags**<font style="color:rgb(44, 44, 54);"> 和 </font>**Block**<font style="color:rgb(44, 44, 54);"> 机制，在编译阶段就标记出动态内容，避免运行时全量比较。</font>

| **Patch Flags** | 编译器为每个 VNode 打上标志（如`TEXT`,`CLASS`,`PROPS`,`HYDRATE_EVENTS`），运行时跳过静态属性比较 |
| :---: | :---: |
| **Block Tree** | 组件内部被划分为多个“Block”，只有包含动态子节点的 Block 才需要 diff，提升局部更新效率 |
| **最长递增子序列** | 用于确定最少移动次数，避免不必要的 DOM 移动（经典算法，O(n log n)） |
| **提前终止** | 头尾双指针快速匹配，大部分场景只需 1~2 次循环即可完成 |
| **无 key 优化** | 即使没有 key，Vue 3 也会尽量复用元素（通过类型和位置），但仍有风险 |
| **时间复杂度** | 平均 O(n)，最坏仍为 O(n²)，但实际场景下远优于 Vue 2 |






+ <font style="color:rgb(33, 37, 41);">vue2、vue3 的 diff 算法实现差异主要体现在：处理完首尾节点后，对剩余节点的处理方式。</font>
+ <font style="color:rgb(33, 37, 41);">vue2 是通过对旧节点列表建立一个</font><font style="color:rgb(33, 37, 41);background-color:#FBDE28;"> { key, oldVnode }的映射表</font><font style="color:rgb(33, 37, 41);">，然后遍历新节点列表的剩余节点，根据newVnode.key在旧映射表中寻找可复用的节点，然后打补丁并且移动到正确的位置。</font>
+ <font style="color:rgb(33, 37, 41);">vue3 则是建立一个存储新节点数组中的剩余节点在旧节点数组上的索引的映射关系数组，建立完成这个数组后也即找到了可复用的节点，然后通过这个数组计算得到</font><font style="color:rgb(33, 37, 41);background-color:#FBDE28;">最长递增子序列</font><font style="color:rgb(33, 37, 41);">，这个序列中的节点保持不动，然后将新节点数组中的剩余节点移动到正确的位置。</font>

