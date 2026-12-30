```vue
<template>
  <NGrid :cols="24" :x-gap="8" :y-gap="8">
    <NGi :span="12" :x-gap="8">占 12 列</NGi>
    <NGi :span="6" :offset="6" :x-gap="8">偏移 6 列占 6 列</NGi>
  </NGrid>
</template>

<script setup lang="ts">
import NGi from 'fuckmp-ui/gi'
import NGrid from 'fuckmp-ui/grid'
</script>
```
