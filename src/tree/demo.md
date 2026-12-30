```vue
<template>
  <NTree v-model:expanded-keys="expanded" v-model:selected-keys="selected" :data="nodes" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NTree from 'fuckmp-ui/tree'

const expanded = ref(['src'])
const selected = ref(['app'])
const nodes = [
  { key: 'src', label: '源码目录', children: [{ key: 'app', label: 'app.vue' }] }
]
</script>
```
