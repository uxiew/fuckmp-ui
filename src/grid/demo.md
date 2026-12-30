```vue
<template>
  <NGrid :cols="24" :x-gap="12" :y-gap="12">
    <NGi :span="12" :x-gap="12">左列</NGi>
    <NGi :span="12" :x-gap="12">右列</NGi>
  </NGrid>
</template>

<script setup lang="ts">
import NGi from 'fuckmp-ui/gi'
import NGrid from 'fuckmp-ui/grid'
</script>
```
