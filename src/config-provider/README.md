# NConfigProvider 全局配置

全局与局部主题配置容器，通过作用域 CSS 变量（`--fmp-ui-*`）与微信原生 `relations` 级联向下树同步亮暗色主题、Naive UI `themeOverrides.common` 语义令牌及默认尺寸。

## 导入

```ts
import NConfigProvider from 'fuckmp-ui/config-provider'
import type {
  BuiltInGlobalTheme,
  ConfigProviderProps,
  ConfigSize,
  ConfigTheme,
  GlobalThemeCommonOverrides,
  GlobalThemeOverrides
} from 'fuckmp-ui/config-provider/types'
```

## 说明与视觉动效

- 对齐 Naive UI Light / Dark 双色板与 `themeOverrides.common` 定制结构：既支持 `:theme="'dark'"` / `:theme="null"` / `:theme="{ name: 'dark' }"`，也支持 `:theme-overrides="{ common: { primaryColor: '#7c3aed', borderRadius: '8px' } }"`。示例见 [./demo.md](./demo.md) 与 [../../examples/ui-showcase/src/pages/config-provider.vue](../../examples/ui-showcase/src/pages/config-provider.vue)。
- **平滑主题切换过渡**：切换 `theme` 或 `themeOverrides` 时，容器背景色与前景色以 `0.25s var(--fmp-ui-bezier)` 平滑过渡，内部消费 `--fmp-ui-*` 变量的组件实时联动。

## Props 与 v-model

- `theme`：`'light' | 'dark' | { name: 'light' | 'dark' } | null`（默认 `'light'`，`null` 对齐 Naive UI 默认亮色）。
- `themeOverrides`：`GlobalThemeOverrides`（支持 `common.primaryColor`、`infoColor`、`successColor`、`warningColor`、`errorColor`、`borderRadius`、`bodyColor`、`cardColor`、`modalColor`、`popoverColor`、`textColorBase`、`borderColor`）。
- `size`：`'small' | 'medium' | 'large'`（默认 `'medium'`）：向子树提供的默认组件尺寸上下文。
- `disabled`：`boolean`（默认 `false`）：向子树提供的全局禁用状态上下文。
- `primaryColor`：`string`（默认 `''`）：快捷覆盖 `--fmp-ui-primary-color` 品牌主色。
- `infoColor`：`string`（默认 `''`）：快捷覆盖 `--fmp-ui-info-color` 信息语义色。
- `successColor`：`string`（默认 `''`）：快捷覆盖 `--fmp-ui-success-color` 成功语义色。
- `warningColor`：`string`（默认 `''`）：快捷覆盖 `--fmp-ui-warning-color` 警告语义色。
- `errorColor`：`string`（默认 `''`）：快捷覆盖 `--fmp-ui-error-color` 错误语义色。
- `borderRadius`：`string`（默认 `''`）：快捷覆盖 `--fmp-ui-radius` 圆角令牌。

## 事件与插槽

- 默认插槽：继承当前主题变量与上下文的子组件内容。

## 小程序适配与未支持 Web 属性

- 小程序 WebView 与 Skyline 引擎均支持宿主节点 CSS 自定义属性向下穿透，因此无需 Web 端 `css-render` 动态挂载 `<style>` 标签。
- 未支持的 Naive UI props：`abstract`、`tag`、`cls-prefix`、`inline-theme-disabled`、`locale`、`date-locale`、`katex`、`hljs`、`breakpoints`。
