import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { defineAsyncComponent, h } from 'vue'

const AsyncComp = (url: string) => defineAsyncComponent({
  // 加载函数
  loader: () => import(url),

  // 加载异步组件时使用的组件
  loadingComponent: h('div', { innerHTML: 'Loading...' }),
  // 展示加载组件前的延迟时间，默认为 200ms
  delay: 200,

  // 加载失败后展示的组件
  errorComponent: h('div', { innerHTML: 'error!!!' }),
  // 如果提供了一个 timeout 时间限制，并超时了
  // 也会显示这里配置的报错组件，默认值是：Infinity
  timeout: 3000
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => AsyncComp('../views/AboutView.vue'),
    },
    {
      path: '/test',
      name: 'test',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => AsyncComp('../views/TestElement.vue'),
    },
    {
      path: '/attr',
      name: 'attr',
      component: () => AsyncComp('../views/ScopeTest.vue'),
    },
  ],
})

export default router
