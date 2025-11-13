## Vue 3 学习项目（Vite + TypeScript）

一个用于系统化学习 Vue 3 的示例项目，涵盖：组合式 API、路由懒加载与 Suspense、自定义插件与类型增强、依赖注入、Pinia 状态管理、组件透传 attrs 与作用域插槽、第三方组件库实践（tyler-element）、SSR 最小示例、Node API 示例与单元测试等。

- 包管理推荐：pnpm
- 推荐 Node 版本：≥ 18
- 构建工具：Vite 6
- 语言：TypeScript 5


### 技术栈
- Vue 3.5.x（组合式 API、`useTemplateRef` 等）
- Vite 6
- TypeScript 5.6
- Vue Router 4.5（路由懒加载 + 自定义异步组件包装）
- Pinia 2
- Axios（HTTP 请求）
- Express（SSR 示例）
- Vitest + @vue/test-utils（单元测试）


### 环境要求
- Node.js ≥ 18（建议 18/20/22）
- pnpm（推荐）：`npm i -g pnpm`
- 现代浏览器


### 快速开始
1) 安装依赖
```bash
pnpm install
```

2) 本地开发（Vite Dev Server）
```bash
pnpm dev
```

3) 构建与预览
```bash
pnpm build
pnpm preview
```

4) 单元测试
```bash
pnpm test:unit
```

5) 代码质量与格式化
```bash
pnpm lint
pnpm format
```

6) 运行 SSR 示例（最小可运行 Demo）
```bash
pnpm ssr
# 访问 http://localhost:3000
```

7) 运行 Node API 示例
```bash
node src/example/nodeTest.js
```


### 目录结构（关键文件）
```
src/
  main.ts                    # 应用入口：注册 Pinia/Router/自定义插件；引入 tyler-element 样式
  App.vue                    # 顶层布局：provide/inject、导航、<Suspense> + RouterView
  router/
    index.ts                 # 路由与 defineAsyncComponent 封装（loading/error/timeout/delay）
  views/
    HomeView.vue             # 组合式 API、useTemplateRef、watch、useMouse/useUrlLoader、Pinia、插件示例
    AboutView.vue            # 简单 About 页面
    TestElement.vue          # tyler-element 组件大集合演示
    ScopeTest.vue            # 透传 attrs 与作用域插槽（配合 components/TestAttr.vue）
  components/
    HelloWorld.vue           # defineProps/defineEmits + inject 示例
    TestAttr.vue             # useAttrs/useSlots + 作用域插槽导出
    TheWelcome.vue           # 初始模板内容
    WelcomeItem.vue          # 初始模板内容
    __tests__/HelloWorld.spec.ts  # Vitest 示例
  hooks/
    useMouse.ts              # 监听 mousemove 的组合式函数
    useUrlLoader.ts          # 基于 axios 的泛型请求组合式函数
  plugins/
    i18n.ts                  # 自定义插件：app.config.globalProperties.$toUpperCase
  stores/
    counter.ts               # Pinia 组合式 store
  ssr/
    app.js                   # createSSRApp 最小示例
    client.js                # 客户端 hydrate
    server.js                # Express + renderToString 服务端
  types.ts                   # Person / DogResult 类型
  type.d.ts                  # Vue 类型增强：声明 $toUpperCase
  keys.ts                    # provide/inject 的 InjectionKey
  example/
    nodeTest.js              # Node fs/promises.copyFile 示例
```

> 约定：路径别名 `@` 指向 `src/`。


### 案例总览与页面映射

- 路由与异步组件 + Suspense
  - 文件：`router/index.ts`、`App.vue`
  - 要点：`defineAsyncComponent` 自定义 `loadingComponent` / `errorComponent` / `delay` / `timeout`；用 `<Suspense>` 包裹 `RouterView` 提供 fallback。

- 组合式 API 基础（路径 `/`）
  - 文件：`views/HomeView.vue`
  - 内容：
    - `ref` / `reactive`、`computed`
    - `watch`（`flush: 'post'`）
    - `useTemplateRef`（模板引用）
    - 组合式函数：`useMouse`（监听鼠标坐标）、`useUrlLoader<T>`（泛型 HTTP 请求 + 加载态）
    - Pinia：`useCounterStore`
    - 全局插件：`$toUpperCase('hello')`

- 依赖注入 provide/inject
  - 文件：`App.vue`（`provide(langKey, lang)`）、`components/HelloWorld.vue`（`inject(langKey)`）、`keys.ts`

- 组件透传 attrs 与作用域插槽（路径 `/attr`）
  - 文件：`components/TestAttr.vue`、`views/ScopeTest.vue`
  - 内容：`$attrs`、`useAttrs` / `useSlots`、命名插槽、作用域插槽（`#haha="data"`）。

- 第三方组件库实践：tyler-element（路径 `/test`）
  - 文件：`views/TestElement.vue`
  - 内容：
    - Button（形态、尺寸、图标、加载、禁用、ref）
    - Collapse/CollapseItem（`v-model`、`accordion` 动态开关）
    - Icon（尺寸/类型/颜色）
    - Tooltip（触发方式动态切换、具名 `#content`）
    - Dropdown（`menu-options`、`@select`、`@visible-change`）
    - Message（创建多条消息、`destroyAll`）
    - Input（`v-model`、`prepend/append`、`prefix/suffix`、尺寸/类型/清除）
    - Switch（布尔/枚举双向绑定、自定义文案）
    - Select（基础选择 + 动态变更）
    - Form/FormItem（`rules` 校验、`ref.validate/resetFields`、具名 `#label`/默认插槽自定义输入）
    - Upload（默认文件列表示例、拖拽上传、自定义触发插槽）

- 状态管理（Pinia）
  - 文件：`stores/counter.ts`
  - 内容：`defineStore` 组合式写法、`ref` / `computed` / `action`。

- 插件系统与类型增强
  - 文件：`plugins/i18n.ts`、`type.d.ts`
  - 内容：通过 `app.config.globalProperties.$toUpperCase` 扩展全局 API，并在类型层面增强组件实例类型。

- SSR 最小示例
  - 文件：`src/ssr/*`
  - 内容：Express + `renderToString` 渲染，客户端通过 `client.js` 进行挂载。

- Node API 示例
  - 文件：`src/example/nodeTest.js`
  - 内容：`fs/promises.copyFile`（带 `constants.COPYFILE_EXCL`）。

- 单元测试（Vitest）
  - 文件：`components/__tests__/HelloWorld.spec.ts`
  - 内容：`@vue/test-utils` + `vitest` 断言组件渲染文本。


### SSR 使用说明
- 运行：`pnpm ssr`
- 访问：`http://localhost:3000`
- 关键点：
  - `server.js` 使用 `express.static('.')` 提供静态资源；
  - 通过 importmap 引入 `vue` ESM 浏览器版本；
  - `renderToString` 服务端渲染首屏 HTML，`client.js` 再挂载到 `#app`（最小示例）。


### 脚本命令（来自 package.json）
- `pnpm dev`：Vite 本地开发
- `pnpm build`：类型检查 + 构建（`vue-tsc --build` + `vite build`）
- `pnpm preview`：本地预览构建产物
- `pnpm test:unit`：Vitest 单测
- `pnpm lint`：ESLint 自动修复
- `pnpm format`：Prettier 格式化 `src/`
- `pnpm ssr`：进入 `src/ssr` 运行 `server.js`
- `pnpm rollup-build`：使用 Rollup 构建（如需）
- `pnpm type-check`：仅进行 TS 类型检查
- `pnpm build-only`：仅进行 Vite 打包


### 常见问题与提示
- `useUrlLoader` 默认访问 `https://dog.ceo/api/breeds/image/random`，网络不通会进入 `error` 分支。
- `tyler-element` 样式在 `main.ts` 已全局引入：`import 'tyler-element/style.css'`。
- 路由异步组件设置了 `timeout: 3000`，超时会走 `errorComponent`；`delay: 200` 用于延迟显示 loading。
- `useTemplateRef` 需要 Vue ≥ 3.5，项目版本为 3.5.13，已满足。
- 项目包含 `.editorconfig`、ESLint 与 Prettier 配置，建议在 IDE 中开启保存时自动格式化。


### 贡献指南（建议）
- 使用 `feat/xxx`、`fix/xxx` 命名分支；
- 提交前运行：`pnpm lint && pnpm test:unit`；
- 新增示例请同步更新本 README 的“案例总览”。


