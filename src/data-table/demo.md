```vue
<template>
  <NDataTable :columns="columns" :data="rows" striped />
</template>

<script setup lang="ts">
import NDataTable from 'fuckmp-ui/data-table'

const columns = [
  { key: 'name', title: '名称', width: 120 },
  { key: 'score', title: '得分', align: 'right' as const }
]
const rows = [
  { key: 'a', name: 'WebView', score: 98 },
  { key: 'b', name: 'Skyline', score: 100 }
]
</script>
```
