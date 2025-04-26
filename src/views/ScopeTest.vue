<template>
  <TestAttr foo="123" bar="abc" @hhh="console.log('click')" >
    <div>default slot</div>
    <template #other>
      <div>other slot</div>
    </template>
    <template #haha="data">
      <div>作用域插槽：{{ data.age }}</div>
    </template>
  </TestAttr>
</template>

<script setup lang="ts">
import TestAttr from '@/components/TestAttr.vue'
</script>
