<script lang="ts">
import { defineComponent, ref, reactive } from 'vue'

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


    return {
      count,
      user,
      increase,
    }
  }
})
</script>

<template>
  <main>
    <h1>count: {{count}}</h1>
    <h1>age: {{user.age}}</h1>
    <button type="button" @click="increase">加1</button>
  </main>
</template>
