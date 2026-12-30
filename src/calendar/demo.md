```vue
<template>
  <NCalendar v-model:value="selectedDate" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NCalendar from 'fuckmp-ui/calendar'

const selectedDate = ref('2026-12-29')
</script>
```
