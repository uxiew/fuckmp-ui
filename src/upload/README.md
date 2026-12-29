# NUpload

封装微信原生 `wx.chooseMedia` 与 `wx.previewImage` 的媒体与文件列表组件。

## 导入

```ts
import NUpload from 'fuckmp-ui/upload'
import type { UploadFileInfo, UploadProps } from 'fuckmp-ui/upload/types'
```

## 属性与模型

- `v-model:file-list`：文件数组（`UploadFileInfo[]`）。
- `max?: number`：最大上传数量，默认 `9`。
- `multiple?: boolean`：是否允许多选，默认 `true`。
- `accept?: 'image' | 'video' | 'media'`：媒体类型，默认 `'image'`。
- `disabled?: boolean`、`showRemoveButton?: boolean`、`triggerText?: string`。
