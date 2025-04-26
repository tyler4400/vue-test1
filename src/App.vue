<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import { langKey } from '@/keys.ts'
import { provide, ref } from 'vue'
import { type ButtonProps, Button as TButton } from 'tyler-element'
// import { Button as VKButton } from '@vikingmute/v-element'
// import ButtonProps from 'tyler-element'
/* 依赖注入 */
const lang = ref('en')
const changeLang = (type: string) => {
  lang.value = type
}
provide(langKey, lang)

const onchange = () => console.log('change事件')

const aaa: ButtonProps = {
  autofocus: false
}
console.log(aaa)

</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="路由切换" @change="onchange" />
      <button type="button" @click="changeLang('ch')">设置语言为ch</button>
      <TButton type="primary">tyler-element</TButton>
<!--      <VKButton type="primary">V-element</VKButton>-->
      <nav>
        <RouterLink to="/">vue基础</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/test">测试tyler-element</RouterLink>
        <RouterLink to="/attr">透传attr</RouterLink>
      </nav>
    </div>
  </header>

  <Suspense>
    <RouterView />
    <template #fallback>
      Suspense的fallback~~~, 好像没起作用
    </template>
  </Suspense>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
