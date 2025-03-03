<script setup lang="ts">
import { ref, reactive, computed, watch, useTemplateRef } from 'vue'
import { useMouse } from '@/hooks/useMouse.ts'
import { useUrlLoader } from '@/hooks/useUrlLoader.ts'
import type { Person, DogResult } from '@/types.ts'
import { useCounterStore } from '@/stores/counter.ts'


/* 响应式基础 */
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

/* 模板引用 */
const userAgeRef = useTemplateRef('userAge')

/* watch */
watch(() => user.age, (newVal, oldValue) => {
  console.log('oldValue', oldValue)
  console.log('newValue', newVal)
  document.title = '目前的年龄是' + newVal
  console.log('userAgeRef', userAgeRef.value)
}, { flush: 'post' })

/* 组合式函数 */
const { x, y } = useMouse()

/* useUrlLoader */
const { result, loading } = useUrlLoader<DogResult>('https://dog.ceo/api/breeds/image/random')

/* pinia store */
const store = useCounterStore()
</script>

<template>
  <main>
    <h1>响应式基础</h1>
    <h2>count: {{count}}</h2>
    <h2 ref="userAge">age: {{user.age}}</h2>
    <button type="button" @click="increase">加1</button>
    <h1>计算属性</h1>
    <button type="button" :disabled="adultOnly.disabled">{{adultOnly.text}}</button>
    <h1>watch侦听一个或多个响应式数据源，并在数据源变化时调用所给的回调函数。</h1>
    <h1>组合式函数, 当前鼠标位置： {{x}}, {{y}}</h1>
    <br />
    <h1>useUrlLoader</h1>
    <span v-if="loading">加载中</span>
    <img v-else :src="result?.message" alt="" style="width: 300px;" />
    <h1>自定义插件 - {{$toUpperCase('hello')}}</h1>
    <h1>store</h1>
    {{store.count}}
    <button @click="store.increment">+1</button>

  </main>
</template>
