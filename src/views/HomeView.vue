<script lang="ts">
import { defineComponent, ref, reactive, computed } from 'vue'

interface Person {
  name: string
  age: number
}

/* 响应式基础 */
export default defineComponent({
  name: 'HomeView',
  setup() {
    const count = ref<number>(0)
    const user = reactive<Person>({ name: 'tyler', age: 10 })
    const increase = () => {
      count.value++
      user.age++
    }

    /* 计算属性 */
    const adultOnly = computed<{ disabled: boolean, text: string}>(() => {
      if (user.age >= 18) {
        return { disabled: false, text: '可以访问'}
      } else {
        return { disabled: true, text: '18禁' }
      }
    })

    return {
      count,
      user,
      increase,
      adultOnly,
    }
  }
})
</script>

<template>
  <main>
    <h1>count: {{count}}</h1>
    <h1>age: {{user.age}}</h1>
    <button type="button" @click="increase">加1</button>
    <br />
    <button type="button" :disabled="adultOnly.disabled">{{adultOnly.text}}</button>
  </main>
</template>
