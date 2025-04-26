<template>
  <h1>测试透传attr</h1>
  {{ $attrs }}
  <slot name="default">默认</slot>
  <slot name="haha" age="18">默认</slot>
</template>
<script setup lang="ts">
// import { ref } from 'vue'
// import { sayHello } from '@/utils/sayHello'
//
// const count = ref(0)
import { useAttrs, useSlots } from 'vue'

const props = defineProps<{ foo: string }>()

const slots = useSlots()
const attrs = useAttrs()

console.log('attrs', attrs)
console.log('props', props)
console.log('slots', slots)
</script>
