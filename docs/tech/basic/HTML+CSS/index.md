# HTML

## html中的标签

### 非 `<meta>` 标签

- **`<title>`**: 定义网页的标题，显示在浏览器的标签页上。
  ```html
  <title>Title</title>
  ```

- **`<style>`**: 用于定义内部样式表，可以直接在 HTML 文件中编写 CSS 代码。
  ```html
  <style>
    h1 {
      color: greenyellow;
    }
  </style>
  ```

- **`<script>`**: 用于嵌入或引用可执行的脚本。
  - **内部脚本**:
    ```html
    <script>
      alert(123)
    </script>
    ```
  - **外部脚本**:
    ```html
    <script src="myjs.js"></script>
    ```

- **`<link>`**: 用于链接外部资源，最常见的是链接外部 CSS 样式表或网站图标 (favicon)。
  ```html
  <link rel="stylesheet" href="mycss.css">
  ```

### `<meta>` 标签

`<meta>` 元素可提供有关页面的**元信息**（meta-information），如针对搜索引擎的描述、关键词，以及页面的刷新频率等。

> - `<meta>` 标签位于文档的 `<head>` 内部。
> - 它是一个自闭合标签，不包含任何内容。
> - `<meta>` 提供的信息是用户不可见的，主要是为了给浏览器或搜索引擎看。

`<meta>` 标签主要通过 `http-equiv` 和 `name` 这两个属性来定义不同类型的元数据。

### `http-equiv` 属性

这个属性相当于 HTTP 的文件头作用，它可以向浏览器传回一些有用的信息，以帮助正确地显示网页内容。`content` 属性与它配对使用，用于指定具体的值。

### `name` 属性

这个属性主要用于描述网页，便于搜索引擎机器人查找和分类信息。同样，`content` 属性与它配对使用。

- **`keywords`**: 提供页面的关键词，有助于 SEO 优化（尽管现在主流搜索引擎对它的权重已经很低了）。
  ```html
  <meta name="keywords" content="meta总结,html meta,meta属性,meta跳转">
  ```

- **`description`**: 提供页面的描述信息，这段描述可能会出现在搜索引擎的结果页面中。
  ```html
  <meta name="description" content="这里是关于页面的简要描述。">
  ```
