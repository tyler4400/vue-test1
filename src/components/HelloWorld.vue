<script setup lang="ts">
import { defineEmits, defineProps } from 'vue'

defineProps<{
  msg: string
}>()


/* 事件 */
const emitChange = defineEmits(['change'])

</script>

<template>
  <div class="greetings">
    <h1 class="green">{{ msg }}</h1>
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
