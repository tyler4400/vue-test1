<script setup lang="ts">
import { defineEmits, defineProps, inject } from 'vue'
import { langKey } from '@/keys.ts'

defineProps<{
  msg: string
}>()


/* 事件 */
const emitChange = defineEmits(['change'])

/* 依赖注入 */
const lang = inject(langKey)

</script>

<template>
  <div class="greetings">
    <h1 class="green">{{ msg }} - {{ lang }}</h1>
    <button type="button" @click="emitChange('change')">emit change</button>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}
</style>
