# NResult

状态结果反馈组件，适用于提交成功、审核提示、权限拦截或空路由引导页。

## 导入

```ts
import NResult from 'fuckmp-ui/result'
import type { ResultProps, ResultStatus } from 'fuckmp-ui/result/types'
```

## 属性与插槽

- `status?: 'info' | 'success' | 'warning' | 'error' | '404' | '403' | '500'`（默认 `'info'`）。
- `title?: string`、`description?: string`、`size?: 'small' | 'medium' | 'large'`。
- 插槽：`#icon`、默认插槽、`#footer`。
