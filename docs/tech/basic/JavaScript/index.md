# JavaScript
## 一、数据类型和变量
### 1.let，var，const的区别
#### 全局污染
+ var 声明的变量会挂载于window，let 不会
+ let变量可以跨script标签使用

```javascript
<script> let a = 1 </script>
<script> console.log(a) </script>
```

#### 块级作用域
+ var一般认为只有全局作用域和函数作用域，let有<font style="background-color:#FBDE28;">块级作用域</font>

#### 变量提升let存在TDZ
+ var变量提升
    - **<font style="color:rgb(51, 51, 51);">函数提升的优先级高于变量提升</font>**

```javascript
console.log(foo);//[Function:foo]
function foo(){
    console.log("foo"); 
}
var foo = 1;
```

    - <font style="color:rgb(77, 77, 77);">执行定义后，以定义语句的结果为主</font>

```javascript
var foo = 1;
console.log(foo);
function foo(){
    console.log("foo"); 
};
```

+ let的变量会提升（会到达执行上下文）
+ 提升会形成tdz，不允许在声明之前使用

#### 重复声明
+ var可以重复声明，let不可以

```typescript
var a = 1;
var a = 2;
console.log(a); // 2
var a;
console.log(a); // 2;
```

+ `<font style="color:rgb(0, 0, 0);">var</font>`<font style="color:rgb(0, 0, 0);"> 不能与 </font>[let](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let)<font style="color:rgb(0, 0, 0);">、</font>[const](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/const)<font style="color:rgb(0, 0, 0);">、</font>[class](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/class)<font style="color:rgb(0, 0, 0);"> 或 </font>[import](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import)<font style="color:rgb(0, 0, 0);"> 在</font><font style="color:rgb(0, 0, 0);background-color:#FBDE28;">同一作用域</font><font style="color:rgb(0, 0, 0);">中声明同名变量。</font>

```javascript
var a = 1
console.log(123); //不会打印
let a = 1
```

```javascript
var a = 1;
{
  let a = 2;
}
```

#### let 和 const 区别
const 定义的变量内存地址不可变

### 2.JavaScript的数据类型有哪些？
+ 原始类型：String，Boolean，Number，Null，Undefined，Bigint，Symbol
+ 引用类型：对象（object，map和set，正则，日期，function，array）

区别

+ **堆：** 存放**引用数据类型**，引用数据类型占据空间大、大小不固定。如果存储在栈中，将会影响程序运行的性能；**引用数据类型****<font style="background-color:#FBDE28;">在栈中存储了指针</font>**，该指针指向堆中该实体的起始地址，如`Object`、`Array`、`Function`。
+ **栈：** 存放**原始数据类型**，栈中的简单数据段，占据空间小，大小固定，属于被频繁使用的数据，如`String`、`Number`、`Null`、`Boolean`。



### 3.bigint和symbol的作用
#### `Symbol`<font style="color:rgb(44, 44, 54);"> </font>
<font style="color:rgb(44, 44, 54);"> ES6（2015）新增的一种原始数据类型，用于创建</font>**独一无二的值**

###### <font style="color:rgb(44, 44, 54);">（1）</font>**生成唯一值**
+ <font style="color:rgb(44, 44, 54);">每次调用 </font>`**<font style="color:rgb(235, 87, 87);">Symbol()</font>**`<font style="color:rgb(44, 44, 54);"> 都会生成一个全新的、唯一的值。</font>

###### <font style="color:rgb(44, 44, 54);">（2）</font>**避免属性名冲突**
+ <font style="color:rgb(44, 44, 54);">在对象中使用 </font>`**<font style="color:rgb(235, 87, 87);">Symbol</font>**`<font style="color:rgb(44, 44, 54);"> 作为属性名，可以确保属性不会与其他属性发生冲突。</font>

###### <font style="color:rgb(44, 44, 54);">（3）</font>**隐藏对象属性**
+ <font style="color:rgb(13, 20, 30);">Symbol 值作为属性名，遍历对象的时候，该属性</font><font style="color:rgb(13, 20, 30);background-color:#FBDE28;">不会出现</font><font style="color:rgb(13, 20, 30);">在</font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">for...in</font>`<font style="color:rgb(13, 20, 30);">、</font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">for...of</font>`<font style="color:rgb(13, 20, 30);">循环中，也不会被 </font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">Object.keys()</font>`<font style="color:rgb(13, 20, 30);">、</font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">Object.getOwnPropertyNames()</font>`<font style="color:rgb(13, 20, 30);">、</font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">JSON.stringify()</font>`<font style="color:rgb(13, 20, 30);">返回。</font>
+ <font style="color:rgb(143, 145, 168);">⚠️</font><font style="color:rgb(143, 145, 168);"> 注意：Symbol 属性仍可通过 </font>`Object.getOwnPropertySymbols(obj)`<font style="color:rgb(143, 145, 168);"> 获取，所以</font>**<font style="color:rgb(143, 145, 168);">不是真正安全的私有</font>**<font style="color:rgb(143, 145, 168);">，但可以有效防止意外覆盖。</font>

##### <font style="color:rgb(13, 20, 30);">（4）</font>**使用内置 Symbol 常量（标准行为定制）**
| `Symbol.iterator` | 自定义`for...of`行为 |
| :--- | :--- |
| `Symbol.toStringTag` | 控制`Object.prototype.toString.call(obj)`的输出 |
| `Symbol.hasInstance` | 自定义`instanceof`判断逻辑 |


#### <font style="color:rgb(79, 79, 79);">为什么需要BigInt？</font>
`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">Number</font>`<font style="color:rgb(77, 77, 77);"> 类型只能安全表示在范围为 </font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">-(2^53 - 1)</font>`<font style="color:rgb(77, 77, 77);"> 到 </font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">(2^53 - 1)</font>`<font style="color:rgb(77, 77, 77);"> 之间的整数，超出这个范围的整数运算会导致精度丢失。而 </font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">BigInt</font>`<font style="color:rgb(77, 77, 77);"> 可以表示任意长度的整数，适用于需要</font>[<font style="color:rgb(252, 85, 49);">高精度整数</font>](https://so.csdn.net/so/search?q=%E9%AB%98%E7%B2%BE%E5%BA%A6%E6%95%B4%E6%95%B0&spm=1001.2101.3001.7020)<font style="color:rgb(77, 77, 77);">计算的场景</font>

+ <font style="color:rgb(77, 77, 77);">金融数值</font>
+ <font style="color:rgb(77, 77, 77);">哈希值校验</font>

##### 1. 创建BigInt的方法
<font style="color:rgb(77, 77, 77);">有两种方式可以创建</font>`<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">BigInt</font>`<font style="color:rgb(77, 77, 77);">：</font>

+ **<font style="color:rgba(0, 0, 0, 0.75);">在整数末尾添加</font>**`**<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">n</font>**`**<font style="color:rgba(0, 0, 0, 0.75);">后缀</font>**<font style="color:rgba(0, 0, 0, 0.75);">。</font>
+ **<font style="color:rgba(0, 0, 0, 0.75);">使用</font>**`**<font style="color:rgb(199, 37, 78);background-color:rgb(249, 242, 244);">BigInt()</font>**`**<font style="color:rgba(0, 0, 0, 0.75);">函数</font>**<font style="color:rgba(0, 0, 0, 0.75);">。</font>

```javascript
const bigIntNum = 1234567890123456789012345678901234567890n;
console.log(bigIntNum); // 1234567890123456789012345678901234567890n

const bigIntNum = BigInt("1234567890123456789012345678901234567890");
console.log(bigIntNum); // 1234567890123456789012345678901234567890n
```

##### 2. 注意事项
+ `**<font style="background-color:rgb(249, 242, 244);">BigInt</font>**`**只能表示整数，不能表示小数**。
+ `**<font style="background-color:rgb(249, 242, 244);">BigInt</font>**`**与**`**<font style="background-color:rgb(249, 242, 244);">Number</font>**`**类型的数值不能直接混合运算**，需要进行类型转换。

```javascript
const bigIntNum = 10n;
const num = 20;

// 错误：TypeError: Cannot mix BigInt and other types
console.log(bigIntNum + num);

// 正确：将Number转换为BigInt
console.log(bigIntNum + BigInt(num)); // 30n

// 或者将BigInt转换为Number（可能会丢失精度）
console.log(Number(bigIntNum) + num); // 30
```



### 4.JS判断类型的多种方式
#### typeof
只能判断原始类型，引用类型除了function全部返回object

+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"undefined"</font>`<font style="color:rgb(51, 51, 51);">: 如果变量未定义或者是未初始化的变量。</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"boolean"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是布尔类型。</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"number"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是数字。</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"string"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是字符串。</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"bigint"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是BigInt类型。</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"symbol"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是Symbol类型。</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"function"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是函数。class也是函数</font>
+ `<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"object"</font>`<font style="color:rgb(51, 51, 51);">: 如果值是对象或者 </font>`<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">null</font>`<font style="color:rgb(51, 51, 51);">（这是一个历史遗留问题，</font>`<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">typeof null</font>`<font style="color:rgb(51, 51, 51);"> 会返回 </font>`<font style="color:rgb(10, 191, 91);background-color:rgb(243, 245, 249);">"object"</font>`<font style="color:rgb(51, 51, 51);">）</font>



#### <font style="color:rgb(51, 51, 51);">instanceof</font>
+ 表示 **对象是否为某个构造函数的实例**
+ **继承自null的对象不属于Object，判断失效**

```javascript
var obj = Object.create(null);
typeof obj // "object"
obj instanceof Object // false
```

+ 不同窗口iframe的构造函数不是同一个

```javascript
// 假设两个 iframe 的 Array 构造函数不同
const arrayFromOtherFrame = window.frames[0].Array;
const arr = new arrayFromOtherFrame();

console.log(arr instanceof Array); // false （因为 Array 不同）
```

#### **使用 **`**Object.prototype.toString.call**`
+ `Object.prototype.toString`<font style="color:rgb(44, 44, 54);"> 是一个内置方法，默认行为是返回对象的内部 </font>`[[Class]]`<font style="color:rgb(44, 44, 54);"> 属性值，格式为 </font>`[object 类型]`，如果应用于原始类型会不符合预期。
+ <font style="color:rgb(44, 44, 54);">使用 </font>`.call`<font style="color:rgb(44, 44, 54);"> 来显式指定 </font>`this`<font style="color:rgb(44, 44, 54);"> 的值，从而让 </font>`Object.prototype.toString`<font style="color:rgb(44, 44, 54);"> 应用于任何类型的值。</font>
+ <font style="color:rgb(44, 44, 54);">返回值是字符串，通常需要用 </font>`.slice(8, -1)`<font style="color:rgb(44, 44, 54);"> 提取类型名称。</font>

```javascript
console.log(getType(42));               // "[object Number]"
console.log(getType('hello'));          // "[object String]"
console.log(getType(true));             // "[object Boolean]"
console.log(getType(undefined));        // "[object Undefined]"
console.log(getType(null));             // "[object Null]"
console.log(getType([]));               // "[object Array]"
console.log(getType({}));               // "[object Object]"
console.log(getType(new Date()));       // "[object Date]"
console.log(getType(function() {}));    // "[object Function]"
```

PS局限性：

+ <font style="color:rgb(0, 0, 0);">对象可以通过定义 </font>[Symbol.toStringTag](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toStringTag)<font style="color:rgb(0, 0, 0);"> 属性来更改 </font>`<font style="color:rgb(0, 0, 0);">Object.prototype.toString()</font>`<font style="color:rgb(0, 0, 0);"> 的行为，从而导致意想不到的结果。</font>

```javascript
const myDate = new Date();
Object.prototype.toString.call(myDate); // [object Date]

myDate[Symbol.toStringTag] = "myDate";
Object.prototype.toString.call(myDate); // [object myDate]
```



#### **使用 **`**constructor**`** 属性**
+ `constructor`<font style="color:rgb(44, 44, 54);"> 属性指向创建该对象的构造函数。</font>

```javascript
console.log((42).constructor === Number);  // true
console.log(('hello').constructor === String);  // true
console.log(([]).constructor === Array);   // true
console.log(({}).constructor === Object);  // true
```

+ 如果对象的原型链被修改，`constructor` 属性可能会被覆盖或丢失

```javascript
function Person() {}
const person = new Person();

// 修改原型
Person.prototype = {};
const newPerson = new Person();

console.log(newPerson.constructor === Person); // false
console.log(newPerson.constructor);            // Object (默认指向 Object)
```

#### 
### 5.js的隐式类型转换？
#### 转化为Number类型
+ <font style="color:rgb(0, 0, 0);">Number 将按原样返回，</font>
+ [undefined](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/undefined)<font style="color:rgb(0, 0, 0);"> 转换为 </font>[NaN](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/NaN)<font style="color:rgb(0, 0, 0);">，</font>[null](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/null)<font style="color:rgb(0, 0, 0);"> 转换为 </font>`<font style="color:rgb(0, 0, 0);">0</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ `<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">转换为</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">1</font>`<font style="color:rgb(0, 0, 0);">；</font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">转换为</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">0</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">字符串将被假定为包含</font>[数字字面量](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Lexical_grammar#%E6%95%B0%E5%AD%97%E5%AD%97%E9%9D%A2%E9%87%8F)<font style="color:rgb(0, 0, 0);">，并通过解析它们来转换。解析失败会得到</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">NaN</font>`<font style="color:rgb(0, 0, 0);">。与实际数字字面量相比，它们有一些细微的差别：</font>
    - <font style="color:rgb(0, 0, 0);">前导和尾随的空格/换行符会被忽略。</font>
    - <font style="color:rgb(0, 0, 0);">前导的数字</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">0</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">不会导致该数值成为八进制字面量（或在严格模式下被拒绝）。</font>
    - `<font style="color:rgb(0, 0, 0);">+</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">和</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">-</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">允许出现在字符串的开头以指示其符号。（在实际代码中，它们“看起来像”文字的一部分，但实际上是独立的一元运算符。）然而，该标志只能出现一次，并且后面不能跟空格。</font>
    - `<font style="color:rgb(0, 0, 0);">Infinity</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">和</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">-Infinity</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">被当作是字面量。在实际代码中，它们是全局变量。</font>
    - <font style="color:rgb(0, 0, 0);">空字符串或仅包含空格的字符串转换为</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">0</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">不允许使用</font>[数字分隔符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Lexical_grammar#%E6%95%B0%E5%80%BC%E5%88%86%E9%9A%94%E7%AC%A6)<font style="color:rgb(0, 0, 0);">。</font>
+ [BigInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">抛出</font><font style="color:rgb(0, 0, 0);"> </font>[TypeError](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError)<font style="color:rgb(0, 0, 0);">，以防止意外的强制隐式转换导致精度损失。</font>
+ [Symbol](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">抛出</font><font style="color:rgb(0, 0, 0);"> </font>[TypeError](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError)<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">对象首先通过按顺序调用它们的 </font>[[Symbol.toPrimitive]()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)<font style="color:rgb(0, 0, 0);">（hint为</font>`<font style="color:rgb(0, 0, 0);">"number"</font>`<font style="color:rgb(0, 0, 0);"> ）、</font>`<font style="color:rgb(0, 0, 0);">valueOf()</font>`<font style="color:rgb(0, 0, 0);"> 和 </font>`<font style="color:rgb(0, 0, 0);">toString()</font>`<font style="color:rgb(0, 0, 0);"> 方法将其</font>[转换为原始值](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Data_structures#%E5%BC%BA%E5%88%B6%E5%8E%9F%E5%A7%8B%E5%80%BC%E8%BD%AC%E6%8D%A2)<font style="color:rgb(0, 0, 0);">。然后将得到的原始值转换为数字。</font>

```javascript
console.log(Number('00000123')); // 123
console.log(Number('')); // 0
```

#### 转化为字符串类型
+ <font style="color:rgb(0, 0, 0);">字符串按原样返回。</font>
+ [undefined](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/undefined)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">转换成</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">"undefined"</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ [null](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/null)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">转换成</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">"null"</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ `<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">转换成</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">"true"</font>`<font style="color:rgb(0, 0, 0);">；</font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">转换成</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">"false"</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">使用与</font><font style="color:rgb(0, 0, 0);"> </font>[toString(10)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number/toString)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">相同的算法转换数字。</font>
+ <font style="color:rgb(0, 0, 0);">使用与</font><font style="color:rgb(0, 0, 0);"> </font>[toString(10)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/toString)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">相同的算法转换</font><font style="color:rgb(0, 0, 0);"> </font>[BigInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt)<font style="color:rgb(0, 0, 0);">。</font>
+ [Symbol](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">抛出</font><font style="color:rgb(0, 0, 0);"> </font>[TypeError](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError)<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">对于对象，首先，通过依次调用其 </font>[[Symbol.toPrimitive]()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)<font style="color:rgb(0, 0, 0);">（hint 为 </font>`<font style="color:rgb(0, 0, 0);">"string"</font>`<font style="color:rgb(0, 0, 0);">）、</font>`<font style="color:rgb(0, 0, 0);">toString()</font>`<font style="color:rgb(0, 0, 0);"> 和 </font>`<font style="color:rgb(0, 0, 0);">valueOf()</font>`<font style="color:rgb(0, 0, 0);"> 方法将其</font>[转换为原始值](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Data_structures#%E5%BC%BA%E5%88%B6%E5%8E%9F%E5%A7%8B%E5%80%BC%E8%BD%AC%E6%8D%A2)<font style="color:rgb(0, 0, 0);">。然后将生成的原始值转换为一个字符串。</font>



#### 引用类型转原始类型
+ <font style="color:rgb(0, 0, 0);">对象将依次调用它的</font>`<font style="color:rgb(0, 0, 0);">[Symbol.toPrimitive]()</font>`<font style="color:rgb(0, 0, 0);"> （将 </font>`<font style="color:rgb(0, 0, 0);">default</font>`<font style="color:rgb(0, 0, 0);"> 作为 hint 值）、</font>`<font style="color:rgb(0, 0, 0);">valueOf()</font>`<font style="color:rgb(0, 0, 0);"> 和 </font>`<font style="color:rgb(0, 0, 0);">toString()</font>`<font style="color:rgb(0, 0, 0);"> 方法，将其转换为原始值。</font>
+ `<font style="color:rgb(0, 0, 0);">[Symbol.toPrimitive]()</font>`<font style="color:rgb(0, 0, 0);"> 方法，如果存在，则必须返回原始值——返回对象，会导致 </font>[TypeError](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError)<font style="color:rgb(0, 0, 0);">。对于 </font>`<font style="color:rgb(0, 0, 0);">valueOf()</font>`<font style="color:rgb(0, 0, 0);"> 和 </font>`<font style="color:rgb(0, 0, 0);">toString()</font>`<font style="color:rgb(0, 0, 0);">，如果其中一个返回对象，则忽略其返回值，从而使用另一个的返回值；如果两者都不存在，或者两者都没有返回原始值，则抛出 </font>[TypeError](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError)<font style="color:rgb(0, 0, 0);">。</font>

```typescript
console.log({} + []); // "[object Object]"
```

`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">{}</font>`<font style="color:rgb(0, 0, 0);"> 和 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">[]</font>`<font style="color:rgb(0, 0, 0);"> 都没有 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">[Symbol.toPrimitive]()</font>`<font style="color:rgb(0, 0, 0);"> 方法。</font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">{}</font>`<font style="color:rgb(0, 0, 0);"> 和 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">[]</font>`<font style="color:rgb(0, 0, 0);"> 都从 </font>[<font style="color:rgb(4, 76, 159);">Object.prototype.valueOf</font>](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/valueOf)<font style="color:rgb(0, 0, 0);"> 继承 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">valueOf()</font>`<font style="color:rgb(0, 0, 0);">，其返回对象自身。因为返回值是对象，所以它被忽略。因此，调用 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">toString()</font>`<font style="color:rgb(0, 0, 0);"> 方法。</font>[<font style="color:rgb(4, 76, 159);">{}.toString()</font>](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/toString)<font style="color:rgb(0, 0, 0);"> 返回 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">"[object Object]"</font>`<font style="color:rgb(0, 0, 0);">，而 </font>[<font style="color:rgb(4, 76, 159);">[].toString()</font>](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/toString)<font style="color:rgb(0, 0, 0);"> 返回 </font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">""</font>`<font style="color:rgb(0, 0, 0);">，因此这个结果是它们的串联：</font>`<font style="color:rgb(0, 0, 0);background-color:rgb(237, 238, 240);">"[object Object]"</font>`<font style="color:rgb(0, 0, 0);">。</font>

### 6.JS的加法运算规则和==判断规则？
<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/54886030/1756015476494-0f579248-6e9e-4832-91e3-aafac0197a37.png)

#### ==的转化
+ <font style="color:rgb(0, 0, 0);">如果操作数具有相同的类型，则按如下方式进行比较：</font>
    - <font style="color:rgb(0, 0, 0);">对象（Object）：仅当两个操作数引用同一个对象时返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">字符串（String）：仅当两个操作数具有相同的字符且顺序相同时返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">数字（Number）：如果两个操作数的值相同，则返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。</font>`<font style="color:rgb(0, 0, 0);">+0</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">和</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">-0</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">被视为相同的值。如果任何一个操作数是</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">NaN</font>`<font style="color:rgb(0, 0, 0);">，返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);">；所以，</font>`<font style="color:rgb(0, 0, 0);">NaN</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">永远不等于</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">NaN</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">布尔值（Boolean）：仅当操作数都为</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">或都为</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">时返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">大整型（BigInt）：仅当两个操作数的值相同时返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。</font>

```javascript
0n === 0;
// ↪ false
0n == 0;
// ↪ true
```

    - <font style="color:rgb(0, 0, 0);">符号（Symbol）：仅当两个操作数引用相同的符号时返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">如果其中一个操作数为 </font>`<font style="color:rgb(0, 0, 0);">null</font>`<font style="color:rgb(0, 0, 0);"> 或 </font>`<font style="color:rgb(0, 0, 0);">undefined</font>`<font style="color:rgb(0, 0, 0);">，另一个操作数也必须为 </font>`<font style="color:rgb(0, 0, 0);">null</font>`<font style="color:rgb(0, 0, 0);"> 或 </font>`<font style="color:rgb(0, 0, 0);">undefined</font>`<font style="color:rgb(0, 0, 0);"> 以返回 </font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);">。否则返回 </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">如果其中一个操作数是对象，另一个是原始值，则</font>[将对象转换为原始值](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Data_structures#%E5%8E%9F%E5%A7%8B%E5%80%BC%E5%BC%BA%E5%88%B6%E8%BD%AC%E6%8D%A2)<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">在这一步，两个操作数都被转换为原始值。剩余的转换将分情况完成。</font>
    - <font style="color:rgb(0, 0, 0);">如果是相同的类型，使用步骤 1 进行比较。</font>
    - <font style="color:rgb(0, 0, 0);">如果其中一个操作数是符号而另一个不是，返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">如果其中一个操作数是布尔值另一个不是，则</font>[将布尔值转换为数字](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number#number_%E5%BC%BA%E5%88%B6%E8%BD%AC%E6%8D%A2)<font style="color:rgb(0, 0, 0);">：</font>`<font style="color:rgb(0, 0, 0);">true</font>`<font style="color:rgb(0, 0, 0);"> 转换为 1，</font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);"> 转换为 0。然后再次对两个操作数进行宽松比较。</font>
    - <font style="color:rgb(0, 0, 0);">数字与字符串：</font>[将字符串转换为数字](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number#number_%E5%BC%BA%E5%88%B6%E8%BD%AC%E6%8D%A2)<font style="color:rgb(0, 0, 0);">。转换失败将导致</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">NaN</font>`<font style="color:rgb(0, 0, 0);">，这将保证相等比较为</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">数字与大整型：按数值进行比较。如果数字的值为 ±∞ 或</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">NaN</font>`<font style="color:rgb(0, 0, 0);">，返回</font><font style="color:rgb(0, 0, 0);"> </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);">。</font>
    - <font style="color:rgb(0, 0, 0);">字符串与大整型：使用与 </font>[BigInt()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt/BigInt)<font style="color:rgb(0, 0, 0);"> 构造函数相同的算法将字符串转换为大整型数。如果转换失败，返回 </font>`<font style="color:rgb(0, 0, 0);">false</font>`<font style="color:rgb(0, 0, 0);">。</font>





## 二、执行上下文、作用域、闭包
### 闭包会导致什么问题，如何查看内存泄漏？
闭包的问题：内存泄漏、消耗性能、难以调试

#### 闭包导致内存泄漏的原因：
· 不再使用的函数没有置空，导致词法环境内存泄漏

· 多个函数共用一个词法环境，可能导致环境中的变量占用内存没被回收

#### <font style="color:rgb(44, 44, 54);">（1）</font>**使用浏览器开发者工具**
<font style="color:rgb(44, 44, 54);">现代浏览器（如 Chrome、Firefox）提供了强大的开发者工具，可以帮助检测内存泄露问题。</font>

+ **步骤 **<font style="color:rgb(44, 44, 54);">：</font>
    1. <font style="color:rgb(44, 44, 54);">打开开发者工具（F12 或右键 -> 检查）。</font>
    2. <font style="color:rgb(44, 44, 54);">切换到 </font>**Memory **<font style="color:rgb(44, 44, 54);">标签页。</font>
    3. <font style="color:rgb(44, 44, 54);">使用 </font>**Heap Snapshot **<font style="color:rgb(44, 44, 54);">功能拍摄内存快照。</font>
    4. <font style="color:rgb(44, 44, 54);">分析快照，查看哪些对象占用了大量内存且未被释放。</font>

#### <font style="color:rgb(44, 44, 54);">（2）</font>**手动分析代码**
+ <font style="color:rgb(44, 44, 54);">检查是否有长时间存活的闭包。</font>
+ <font style="color:rgb(44, 44, 54);">确保闭包不会意外地捕获不必要的变量。</font>
+ <font style="color:rgb(44, 44, 54);">在不需要时，显式地将变量设置为 </font>`**<font style="color:rgb(235, 87, 87);">null</font>**`<font style="color:rgb(44, 44, 54);">，以帮助垃圾回收器释放内存。</font>

#### <font style="color:rgb(44, 44, 54);">（3）</font>**使用第三方工具**
+ **Chrome DevTools Performance  **<font style="color:rgb(44, 44, 54);">：记录一段时间内的内存使用情况，观察内存是否持续增长。</font>
+ **Node.js 的 **`**<font style="color:rgb(235, 87, 87);">--inspect</font>**`** 和 **`**<font style="color:rgb(235, 87, 87);">heapdump</font>**`** 模块 **<font style="color:rgb(44, 44, 54);">：适用于后端代码的内存分析。</font>

#### <font style="color:rgb(44, 44, 54);">（4）</font>**编写测试用例**
+ <font style="color:rgb(44, 44, 54);">使用单元测试或压力测试，模拟长时间运行的场景，观察内存使用情况。</font>
+ <font style="color:rgb(44, 44, 54);">工具推荐：</font>`**<font style="color:rgb(235, 87, 87);">mocha</font>**`<font style="color:rgb(44, 44, 54);">、</font>`**<font style="color:rgb(235, 87, 87);">chai</font>**`<font style="color:rgb(44, 44, 54);"> 等。</font>

### 执行上下文和作用域
#### <font style="color:rgb(0, 0, 0);">编译阶段</font>
JavaScript 引擎在执行代码前，会先进行 **解析（编译）**，核心任务是：

1. 分析代码语法是否合法；
2. 为每个函数确定 **词法环境（静态作用域）**，即 “变量能访问哪些范围”。

**概念**

+ 作用域：
    - <font style="color:rgba(0, 0, 0, 0.85);">“变量的可访问范围”，决定了代码中哪些部分能访问某个变量。</font>
    - <font style="color:rgba(0, 0, 0, 0.85);">JS 中是 </font>**词法作用域（静态作用域）**<font style="color:rgba(0, 0, 0, 0.85);">，范围由 </font>**代码书写时的结构**<font style="color:rgba(0, 0, 0, 0.85);"> 决定，与函数调用位置无关。</font>
+ <font style="color:rgba(0, 0, 0, 0.85);">词法环境</font>
    - <font style="color:rgba(0, 0, 0, 0.85);">记录该作用域内的变量 / 函数</font>
    - <font style="color:rgba(0, 0, 0, 0.85);">记录对外层词法环境的引用，形成作用域链</font>
    - <font style="color:rgba(0, 0, 0, 0.85);">编译阶段仅记录 “变量声明”，不赋值（值为undefined）</font>

#### 执行阶段
+ 函数调用时创建执行上下文（三部分组成）
    - **词法环境引用**：指向编译阶段为该函数创建的词法环境（确定变量查找范围）；
    - **变量环境**：存储该函数执行时的局部变量实际值（编译时仅声明，运行时才赋值）；
    - **this 绑定**：当前函数的 `this` 指向（动态确定，与调用方式有关）。
+ 将函数推入执行栈
    - 代码开始执行时，先创建 **全局执行上下文** 并推入栈底；
    - 调用函数时，创建该函数的执行上下文并推入栈顶，函数执行结束，其执行上下文从栈顶弹出；
    - 所有代码执行完，栈中仅剩余全局执行上下文（页面关闭时销毁）。

## 三、webapi部分
### 1.讲一下事件冒泡和事件委托？
#### 事件流程
当 DOM 中的某个事件（如点击）发生时，会按照以下三个阶段传播：

+ 捕获阶段（Capture Phase）：
    - 事件从顶层元素（window 或 document）向目标元素传播。
    - 默认情况下，捕获阶段不会触发事件处理程序。
+ 目标阶段（Target Phase）：
    - 事件到达目标元素，并触发绑定在目标元素上的事件处理程序。
+ 冒泡阶段（Bubble Phase）：
    - 事件从目标元素<font style="background-color:#FBDE28;">向上传播</font>，依次经过其父元素、祖先元素，最终到达 document 或 window。



#### 冒泡机制
```html
<div id="grandparent">
	<div id="parent">
		<button id="child">Click me</button>
	</div>
</div>
```

```javascript
document.getElementById('grandparent').addEventListener('click', () => {
	console.log('Grandparent clicked');
});

document.getElementById('parent').addEventListener('click', () => {
	console.log('Parent clicked');
});

document.getElementById('child').addEventListener('click', () => {
	console.log('Child clicked');
});
```

```plain
Child clicked
Parent clicked
Grandparent clicked
```



```jsx
document.getElementById('child').addEventListener('click', (event) => {
	event.stopPropagation(); // 阻止冒泡
	console.log('Child clicked');
});

document.getElementById('parent').addEventListener('click', () => {
	console.log('Parent clicked');
});
```

```jsx
Child clicked
```



#### 事件捕获
<font style="color:rgb(77, 77, 77);">如果需要在捕获阶段监听事件，可以在绑定事件时将 </font>`<font style="color:rgb(77, 77, 77);">addEventListener</font>`<font style="color:rgb(77, 77, 77);"> 的第三个参数设置为 </font>`<font style="color:rgb(77, 77, 77);">true</font>`<font style="color:rgb(77, 77, 77);">。</font>

```jsx
document.getElementById('grandparent').addEventListener(
    'click',
    () => {
        console.log('Grandparent clicked during capture');
    },
    true // 捕获阶段监听
);
```

```plain
Grandparent clicked during capture
Child clicked
Parent clicked
Grandparent clicked
```



#### 事件委托
<font style="color:rgb(77, 77, 77);">无论 </font>`<font style="color:rgb(77, 77, 77);">ul</font>`<font style="color:rgb(77, 77, 77);"> 内有多少个 </font>`<font style="color:rgb(77, 77, 77);">li</font>`<font style="color:rgb(77, 77, 77);">，只需给父元素 </font>`<font style="color:rgb(77, 77, 77);">ul</font>`<font style="color:rgb(77, 77, 77);"> 绑定一次事件。父元素捕获到冒泡事件后，通过 </font>`<font style="color:rgb(77, 77, 77);">event.target</font>`<font style="color:rgb(77, 77, 77);"> 判断事件是由哪个子元素触发的。</font>

+ <font style="color:rgb(51, 51, 51);">无需为每个子元素绑定事件处理程序，可以显著减少事件绑定的数量，从而提升性能。</font>
+ <font style="color:rgb(51, 51, 51);">父元素需要通过 </font>`<font style="color:rgb(51, 51, 51);">event.target</font>`<font style="color:rgb(51, 51, 51);"> 判断事件的具体来源，当子元素的层次较多或结构复杂时，逻辑可能变得繁琐。</font>

```html
<ul id="list">
	<li>Item 1</li>
	<li>Item 2</li>
</ul>
```

```javascript
document.getElementById('list').addEventListener('click', (event) => {
	if (event.target.tagName === 'LI') {
		console.log('Item clicked:', event.target.textContent);
	}
});
```

## 四、异步操作
### 1.同步请求和异步请求的区别


## 五、面向对象
+ <font style="color:rgb(77, 77, 77);">所有引用类型都有一个__proto__(隐式原型)属性，属性值是一个普通的对象</font>
+ <font style="color:rgb(77, 77, 77);">所有函数都有一个prototype(原型)属性，属性值是一个普通的对象</font>
+ <font style="color:rgb(77, 77, 77);">所有引用类型的__proto__属性指向它构造函数的prototype</font>

<!-- 这是一张图片，ocr 内容为： -->
![](https://cdn.nlark.com/yuque/0/2025/png/54886030/1754796835715-68990f36-6af2-46f1-bd33-bd5c6b8a69a0.png)



## 六、ES6新特性
### 1.可枚举的定义（enumerable)？
#### <font style="color:rgb(44, 44, 54);">（1）</font>**定义**
+ <font style="color:rgb(44, 44, 54);">可枚举性是对象属性的一个特性，表示该属性是否可以在某些操作中被枚举到。</font>
+ <font style="color:rgb(44, 44, 54);">默认情况下，通过 </font>`**<font style="color:rgb(235, 87, 87);">Object.defineProperty</font>**`<font style="color:rgb(44, 44, 54);"> 或类声明定义的属性是可枚举的。</font>

#### <font style="color:rgb(44, 44, 54);">（2）</font>**相关操作**
<font style="color:rgb(44, 44, 54);">以下操作会受到属性可枚举性的影响：</font>

+ `**<font style="color:rgb(235, 87, 87);">for...in</font>**`** 循环 **<font style="color:rgb(44, 44, 54);">：</font>
    - <font style="color:rgb(44, 44, 54);">遍历对象的所有可枚举属性（包括继承的可枚举属性）。</font>
+ `**<font style="color:rgb(235, 87, 87);">Object.keys()</font>**`<font style="color:rgb(44, 44, 54);">：</font>
    - <font style="color:rgb(44, 44, 54);">返回</font>**<font style="color:rgb(44, 44, 54);">对象自身</font>**<font style="color:rgb(44, 44, 54);">的所有可枚举属性的键。</font>
+ `**<font style="color:rgb(235, 87, 87);">JSON.stringify()</font>**`<font style="color:rgb(44, 44, 54);">：</font>
    - <font style="color:rgb(44, 44, 54);">序列化对象时，只包含可枚举属性。</font>

<font style="color:rgb(44, 44, 54);">使用 </font>`**<font style="color:rgb(235, 87, 87);">Object.defineProperty</font>**`<font style="color:rgb(44, 44, 54);"> 或 </font>`**<font style="color:rgb(235, 87, 87);">Object.defineProperties</font>**`<font style="color:rgb(44, 44, 54);"> 可以显式设置属性的可枚举性：</font>

```javascript
const obj = {};

Object.defineProperty(obj, 'name', {
  value: 'Alice',
  enumerable: true // 设置为可枚举
});

Object.defineProperty(obj, 'age', {
  value: 25,
  enumerable: false // 设置为不可枚举
});

console.log(Object.keys(obj)); // ['name']，只有可枚举属性会被列出
```



#### （3）Object.getOwnPropertyNames
<font style="color:rgb(44, 44, 54);">区别：返回一个数组，包含对象自身的所有属性（包括 </font>**可枚举属性 **<font style="color:rgb(44, 44, 54);">和 </font>**不可枚举属性 **<font style="color:rgb(44, 44, 54);">）的键名。</font>

### 2.可迭代和可枚举的区别？
#### 可迭代性（iterable）
#### <font style="color:rgb(44, 44, 54);">（1）</font>**定义**
+ <font style="color:rgb(44, 44, 54);">可迭代性是指对象是否实现了 </font>**迭代协议 **<font style="color:rgb(44, 44, 54);">，即是否具有一个特殊的 </font>`**<font style="color:rgb(235, 87, 87);">Symbol.iterator</font>**`<font style="color:rgb(44, 44, 54);"> 方法。</font>
+ <font style="color:rgb(44, 44, 54);">如果一个对象是可迭代的，那么它可以被用于 </font>`**<font style="color:rgb(235, 87, 87);">for...of</font>**`<font style="color:rgb(44, 44, 54);"> 循环、扩展运算符（</font>`**<font style="color:rgb(235, 87, 87);">...</font>**`<font style="color:rgb(44, 44, 54);">）、解构赋值等场景。</font>

#### <font style="color:rgb(44, 44, 54);">（2）</font>**相关操作**
<font style="color:rgb(44, 44, 54);">以下操作需要对象是可迭代的：</font>

+ `**<font style="color:rgb(235, 87, 87);">for...of</font>**`** 循环 **<font style="color:rgb(44, 44, 54);">：</font>
    - <font style="color:rgb(44, 44, 54);">遍历对象的值。</font>
+ **扩展运算符（**`**<font style="color:rgb(235, 87, 87);">...</font>**`**） **<font style="color:rgb(44, 44, 54);">：</font>
    - <font style="color:rgb(44, 44, 54);">展开对象的值。</font>
+ **解构赋值 **<font style="color:rgb(44, 44, 54);">：</font>
    - <font style="color:rgb(44, 44, 54);">解构数组或可迭代对象的值。</font>

#### <font style="color:rgb(44, 44, 54);">（3）</font>**如何实现可迭代性**
<font style="color:rgb(44, 44, 54);">要使一个对象可迭代，需要为其定义 </font>`**<font style="color:rgb(235, 87, 87);">Symbol.iterator</font>**`<font style="color:rgb(44, 44, 54);"> 方法。该方法必须返回一个符合迭代器协议的对象（即具有 </font>`**<font style="color:rgb(235, 87, 87);">next</font>**`<font style="color:rgb(44, 44, 54);"> 方法的对象）。</font>

```javascript
const iterableObj = {
  [Symbol.iterator]() {
    let step = 0;
    const iterator = {
      next() {
        if (step < 3) {
          return { value: step++, done: false };
        }
        return { value: undefined, done: true };
      }
    };
    return iterator;
  }
};

for (const value of iterableObj) {
  console.log(value); // 输出：0, 1, 2
}
```

### 3.ES6为什么要设计箭头函数？和普通函数的区别
#### js函数的二义性
+ 作为普通指令序列调用
+ 作为new构造器调用，与面向对象相关

#### 消除二义性
+ ES6提出的class，规定只能构造器调用，不能指令序列调用
+ 结合new.target 手动规定不能new调用

```javascript
function fn(){
  if (new.target){
    throw new Error('只能指令序列调用')
  }
}
```

+ 箭头函数的作用：只能指令序列调用



#### 和普通函数的区别：与面向对象相关的都不可用
+ <font style="color:rgb(0, 0, 0);">箭头函数没有独立的</font><font style="color:rgb(0, 0, 0);"> </font>[this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)<font style="color:rgb(0, 0, 0);">、</font>[arguments](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/arguments)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">和</font><font style="color:rgb(0, 0, 0);"> </font>[super](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/super)<font style="color:rgb(0, 0, 0);"> </font>[绑定](https://developer.mozilla.org/zh-CN/docs/Glossary/Binding)<font style="color:rgb(0, 0, 0);">，并且不可被用作</font>[方法](https://developer.mozilla.org/zh-CN/docs/Glossary/Method)<font style="color:rgb(0, 0, 0);">。</font>
+ <font style="color:rgb(0, 0, 0);">箭头函数不能用作</font>[构造函数](https://developer.mozilla.org/zh-CN/docs/Glossary/Constructor)<font style="color:rgb(0, 0, 0);">。使用</font><font style="color:rgb(0, 0, 0);"> </font>[new](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">调用它们会引发</font><font style="color:rgb(0, 0, 0);"> </font>[TypeError](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypeError)<font style="color:rgb(0, 0, 0);">。它们也无法访问</font><font style="color:rgb(0, 0, 0);"> </font>[new.target](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new.target)<font style="color:rgb(0, 0, 0);"> </font><font style="color:rgb(0, 0, 0);">关键字。</font>
+ <font style="color:rgb(0, 0, 0);">箭头函数不能在其主体中使用 </font>[yield](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/yield)<font style="color:rgb(0, 0, 0);">，也不能作为生成器函数创建。</font>



### 4.this指向的机制？
<font style="background-color:#FBDE28;">优先级：new>显式>隐式>默认</font>

#### 隐式绑定——对象方法调用：指向调用的对象，赋值造成this丢失
```javascript
const person = {
  name: 'Tom',
  greet() {
    console.log(this.name);
  }
};
person.greet(); // 输出 Tom

const greetFn = person.greet;
greetFn(); // undefined 或 window 上的 name
```

+ <font style="background-color:#FBDE28;">数组也是一种对象方法</font>调用

```javascript
function fn() {
  console.log(this[1])
}
const arr = [fn, 'a', 'b', 'c']
arr[0]() // a
```

#### 默认绑定——直接调用或者回调：指向全局或者undefined
```javascript
const obj = {
  value: 42,
  getValue: function() {
    setTimeout(function() {
      console.log(this.value);
    }, 1000);
  }
};
obj.getValue(); // undefined （setTimeout 回调函数中的 this 指向全局或 undefined）
```

#### new绑定：
```javascript
function Person(name) {
  this.name = name;
}
const person = new Person('Alice');
console.log(person.name); // Alice （this 指向 person 实例）
```

#### 显示绑定——call，bind，apply调用
```javascript

```

#### 箭头函数：没有this，在声明时确定，无法更改
```javascript
var a = 10
var obj = {
  a: 20,
  say: () => {
    console.log(this.a)
  }
}
var anotherObj = { a: 30 } 
obj.say.apply(anotherObj) // 10
```

## 七、前后端通信
1.axios和fetch

