# NInputOtp 验证码输入

## 导入

```ts
import NInputOtp from 'fuckmp-ui/input-otp'
import type { InputOtpProps, InputOtpSize, InputOtpStatus, InputOtpType } from 'fuckmp-ui/input-otp/types'
```

## 说明与视觉动效

`NInputOtp` 对标 Naive UI `n-input-otp`，用于短信验证码、设备配对码与 4/6 位 PIN 码输入。采用单一透明覆盖 `<input>` 驱动多格视觉单元，彻底规避小程序真机多输入框逐格切焦点导致的软键盘反复弹跳问题；聚焦格呈现 Naive 翠绿高亮环与 `1s` 步进光标闪烁，字符落格带有 `0.16s` 缩放微动效。完整示例见 [demo.md](./demo.md) 与 [examples/ui-showcase/src/pages/input-otp.vue](../../examples/ui-showcase/src/pages/input-otp.vue)。

## Props 与 v-model

| 属性 / 模型 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `v-model:value` | `string` | `''` | 当前验证码字符串 |
| `length` | `number` | `6` | 格子位数（`1 ~ 12`） |
| `mask` | `boolean` | `false` | 是否隐藏明文显示为圆点 `•` |
| `type` | `'number' \| 'text'` | `'number'` | 键盘与过滤模式（`number` 自动过滤非数字） |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 格子尺寸 |
| `status` | `'default' \| 'warning' \| 'error'` | `'default'` | 表单校验视觉状态 |
| `disabled` | `boolean` | `false` | 是否禁用输入 |
| `block` | `boolean` | `false` | 是否撑满父容器宽度均分格子 |
| `gap` | `number` | `8` | 相邻格子水平间距（`px`） |
| `placeholder` | `string` | `''` | 空位占位字符 |

## 事件与插槽

- 事件：`@finish`（填满 `length` 位时触发，载荷 `code: string`）、`@update-value` / `@updateValue`（每次变更载荷 `code: string`）、`@focus`、`@blur`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 单隐藏 `<input>` 支持系统剪贴板一次性粘贴完整验证码并直达 `@finish`。
- 未支持的 Naive UI props：`allow-input`（函数式字符拦截，小程序用 `type="number"` 原生约束替代）、`input-props`、`autofocus`。
