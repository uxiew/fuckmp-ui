# NLoadingBar 加载条

## 导入

```ts
import NLoadingBar from 'fuckmp-ui/loading-bar'
import { useLoadingBar } from 'fuckmp-ui/loading-bar/composable'
import type { LoadingBarProps, LoadingBarStatus } from 'fuckmp-ui/loading-bar/types'
```

## 说明与视觉动效

`NLoadingBar` 对标 Naive UI `n-loading-bar-provider` 与 `useLoadingBar()`，在视口顶部呈现纤细非阻塞路由/异步请求加载进度条。进度宽度采用 `0.26s` `cubic-bezier(0, 0, 0.2, 1)` 平滑加速曲线推进，`finish()` / `error()` 冲顶至 `100%` 后经 `0.22s` 透明度渐隐卸载。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/loading-bar.vue](../../examples/ui-showcase/src/pages/loading-bar.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` | 是否激活显示顶部加载条 |
| `status` | `'loading' \| 'finish' \| 'error'` | `'loading'` | 加载状态（`error` 切换为醒目红） |
| `progress` | `number` | `0` | 当前进度百分比（`0 ~ 100`） |
| `height` | `number` | `3` | 加载条高度（`px`） |
| `safe-area-inset-top` (`safeAreaInsetTop`) | `boolean` | `false` | 自定义导航栏页是否下移避让状态栏 |
| `inline` | `boolean` | `false` | 是否在常规容器流内直接渲染 |

## 事件与插槽

- 事件：无自定义事件。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 通过 `const { loadingBarActive, loadingBarStatus, loadingBarProgress, start, finish, error } = useLoadingBar()` 编译期静态展开，无需跨层级 Provider 包装。
- 未支持的 Naive UI props：`to`、`container-style`、`loading-bar-style`。
