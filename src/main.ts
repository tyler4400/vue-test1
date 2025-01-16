// import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import i18n from '@/plugins/i18n.ts'

import 'tyler-element/style.css'
// import TElement from 'tyler-element'

import App from './App.vue'
import router from './router'


const app = createApp(App)

app.use(createPinia())
app.use(router)

/* 注册插件 */
app.use(i18n)
// app.use(TElement)

app.mount('#app')
