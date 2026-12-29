# NMessage 与 useMessage

对标 Naive UI `NMessageProvider` + `useMessage()` 的小程序原生零运行时开销方案：通过页面内受控 `<NMessage>` 宿主搭配编译期静态展开的 `useMessage()` composable 实现命令式悬浮提示。

## 导入

```ts
import NMessage from 'fuckmp-ui/message'
import { useMessage } from 'fuckmp-ui/message/composable'
import type { MessageProps, MessageType } from 'fuckmp-ui/message/types'
```

## 属性与模型

- `v-model:show`：受控显隐。
- `type?: 'info' | 'success' | 'warning' | 'error' | 'loading'`：提示语义类型，默认 `'info'`。
- `content?: string`：消息文本（也可通过默认插槽传入）。
- `closable?: boolean`、`safeAreaInsetTop?: boolean`、`topOffset?: number`。
- `useMessage(defaultDuration = 2200)`：返回 `{ messageShow, messageType, messageContent, info, success, warning, error, loading, hideMessage }`。
