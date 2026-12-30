# NA 路由链接

## 导入

```ts
import NA from 'fuckmp-ui/a'
import type { AProps, AnchorOpenType } from 'fuckmp-ui/a/types'
```

## 说明与视觉动效

`NA` 对齐 Naive UI `typography` 中的 `n-a`，采用 `<template fmp-mode="inline">` 直接展开为微信原生 `<navigator>` 节点，继承 `--fmp-ui-primary-color` 品牌主色与轻触透明度过渡。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/a.vue](../../examples/ui-showcase/src/pages/a.vue)。

## Props 与 v-model

- `href`：`string`，默认 `''`，小程序页面路由路径（映射至 `<navigator url>`）。
- `openType`：`'navigate' | 'redirect' | 'switchTab' | 'reLaunch' | 'navigateBack'`，默认 `'navigate'`。
- `underline`：`boolean`，默认 `false`，是否显示下划线。

## 事件与插槽

- 插槽：`default` 默认插槽，承载链接文字或内联图标。

## 小程序适配与未支持 Web 属性

- 小程序不支持直接打开任意外部 HTTP 网页，因此 `href` 对应小程序内部页面路由。
- 未支持的 Naive UI props：`target`、`rel`、`download`（浏览器超链接专属属性）。
