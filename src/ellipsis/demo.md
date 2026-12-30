```vue
<template>
  <NEllipsis :line-clamp="2" expand-trigger="click" :text="article" />
</template>

<script setup lang="ts">
import NEllipsis from 'fuckmp-ui/ellipsis'

const article = '这是一段超长说明文字，超过两行后自动显示省略号，点击即可展开阅读全文。'
</script>
```
