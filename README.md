# 6.2astra

## 作品路由

| 作品 | GitHub Pages 路径 | 独立文件 |
| --- | --- | --- |
| 作品集 | #/ | [index.html](./index.html) |
| 字里山河 · 游卷 | #/shanshui | [shanshui.html](./shanshui.html) |
| 视界之外 | #/horizon | [视界之外.html](./视界之外.html) |
| 浮息 | #/pelagic | [pelagic.html](./pelagic.html) |

例如，在站点根地址后加上 `#/horizon` 就能直接打开《视界之外》。作品切换使用 hash 路由，不需要服务器重写规则。直接双击 `index.html` 也能预览。

### 添加模型作品

把作品 HTML 及其资源放入仓库，封面放到 `covers/`。在 [works.js](./works.js) 的数组末尾添加一项，首页会自动把新作排在第一位，并注册对应路由：

```js
{
  id: 'new-work',
  title: '作品名',
  subtitle: 'English Title',
  model: '模型名',
  page: './new-work/index.html',
  cover: './covers/new-work.webp',
},
```

每件作品使用唯一、稳定的 `id`（小写字母、数字、短横线），相同模型可对应多件作品。`page` 和 `cover` 使用相对于目录首页的路径，避免以 `/` 开头。

## 使用模型

- 模型：`6.2astra`
- 推理强度：极高

## Prompt

> 充分发挥你最顶级的审美、艺术设计和 3D 编程能力，在构图、光影、材质、粒子、动画和空间氛围上做到极致。画面需要有令人震撼的视觉表现力，并且可以通过鼠标自由交互。不限制你的创意和技术方案，尽可能展示你的能力上限。
