# NUpload

面向小程序原生媒体选择与附件网格管理的上传组件，底层封装 `wx.chooseMedia` 与 `wx.previewImage`，支持进度蒙层、错误标记、配额限制及 `NFormItem` 联动。

## 导入

```ts
import NUpload from 'fuckmp-ui/upload'
import type { UploadAccept, UploadFileInfo, UploadFileStatus, UploadProps } from 'fuckmp-ui/upload/types'
```

## 说明与视觉动效

- 采用移动端高频 `88 × 88 px` 九宫格缩略图卡片 + 虚线添加触发框布局，虚线色与语义错误红 `#d03050` 对齐 Naive UI `NUpload` `image-card` 列表形态；文件名截断通过编译器 WXS 链式降级 `item.name.trim().slice(-12)` 在视图层零运行时开销完成。
- **卡片入场与触发框按压动效**：每张新加入队列的媒体卡片通过 `@keyframes fmp-ui-upload-in`（`scale(0.92) -> 1`，`opacity 0 -> 1`，`.2s var(--fmp-ui-bezier-ease-out)`）轻盈淡入；虚线上传触发框与卡片右上角删除按钮均具备原生 `hover-class` 按压色彩与缩放过渡。

## Props 与 v-model

- `v-model:file-list`（`UploadFileInfo[]`，默认 `[]`）：受控文件列表，单条结构为 `{ id: string, name: string, url?: string, status?: 'pending' | 'uploading' | 'finished' | 'error', percentage?: number }`。
- `max?: number`（默认 `9`）：允许保留的最大附件总数（达到上限时自动隐藏添加触发框，超出触发 `@oversize`）。
- `multiple?: boolean`（默认 `true`）：单次唤起微信媒体选择器是否允许多选。
- `accept?: 'image' | 'video' | 'media'`（默认 `'image'`）：允许从相册或相机选取的媒体类型。
- `disabled?: boolean`（默认 `false`）：是否禁用添加与删除操作（自动继承 `NForm` / `NFormItem` 禁用态）。
- `showRemoveButton?: boolean`（默认 `true`）：非禁用时是否在每张卡片右上角展示 `×` 删除角标。
- `triggerText?: string`（默认 `'上传'`）：虚线触发框加号下方的提示短语。

## 事件与插槽

- 事件 `@change`：新增选取文件或删除文件更新列表后触发，参数为最新 `UploadFileInfo[]`。
- 事件 `@remove`：点击卡片右上角删除角标移除某项后触发，参数为 `{ file: UploadFileInfo; index: number }`。
- 事件 `@preview`：点击已选媒体卡片时触发，参数为 `{ file: UploadFileInfo; index: number }`（若存在 `url` 同时自动调用 `wx.previewImage` 全屏大图预览）。
- 事件 `@oversize`：尝试添加超出 `max` 配额的文件时触发，参数为上限数值 `number`。
- 插槽：无插槽。

## 小程序适配与未支持 Web 属性

- 微信小程序直传云存储或业务网关通常需调用 `wx.uploadFile` 或 `wx.cloud.uploadFile` 携带鉴权签名，因此本组件专注于媒体选取、状态列表渲染与大图预览，业务层可在 `@change` 中接管实际网络上传并回写 `status: 'uploading' | 'finished' | 'error'` 与 `percentage`。
- 未支持的 Naive UI props：浏览器 `action` 表单直传 URL、`headers` / `data` / `with-credentials`、`custom-request`、`directory-dnd` 拖拽目录上传、`list-type="text" | "image"`（固定为 `image-card` 网格形态）、`theme`、`theme-overrides`。

[最小用法](./demo.md) · [可运行展示页](../../examples/ui-showcase/src/pages/upload.vue)
