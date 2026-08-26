# 🐰 小兔鲜儿商城（vue-rabbit）

> 基于 Vue 3 的电商前台项目，包含**首页 → 分类 → 商品详情 → 购物车 → 结算 → 支付 → 订单**的完整购物闭环，基于真实后端接口开发。

## ✨ 项目简介

小兔鲜儿是一个仿天猫风格的电商平台前台应用。项目覆盖用户从浏览到下单支付的全流程，并实现了登录态持久化、token 失效自动处理、请求错误统一兜底等工程化细节，是学习 Vue 3 全家桶与真实项目工程化的完整示例。

## 🛠️ 技术栈

| 分类 | 技术 |
| --- | --- |
| 框架 | Vue 3.5（Composition API、`<script setup>`） |
| 构建 | Vite 8 |
| 状态管理 | Pinia + `pinia-plugin-persistedstate` |
| 路由 | Vue Router（懒加载、嵌套路由、重定向） |
| UI 组件库 | Element Plus（unplugin 按需自动导入） |
| 网络请求 | Axios（统一拦截器封装） |
| 工具库 | @vueuse/core、dayjs |
| 样式 | Sass（全局变量自动注入） |
| 代码规范 | ESLint + oxlint |

## 📦 功能模块

- **首页**：轮播 Banner、商品分类、新品首发、人气推荐、商品列表
- **分类**：一级 / 二级分类，分类商品列表与筛选
- **商品详情**：SKU 规格联动选择、图片预览、图文详情、热门推荐
- **购物车**：增删改、勾选、数量调整，本地持久化
- **结算 / 支付**：地址与订单确认、支付二维码、支付结果轮询回显、支付倒计时
- **会员中心**：个人信息展示与修改、我的订单列表
- **登录**：账号密码登录，token 持久化，登录成功后回跳原页面

## 🧩 技术亮点

1. **Axios 请求层封装**（`src/utils/http.js`）
   - 请求拦截器统一注入 `Authorization` token
   - 响应拦截器统一处理业务错误与网络错误（含 `e.response` 为 undefined 的兜底）
   - **token 失效自动处理**：识别 401 / `token校验失败` 后自动清除登录态、提示并跳转登录页，且带 `redirect` 参数登录后回跳
   - 通过 `handlingTokenInvalid` 标志解决**并发请求同时 401 时重复弹窗 / 重复跳转**的问题
   - 拦截器内**动态 import router**，规避路由 → 页面 → api → http 的循环依赖

2. **状态持久化**：基于 Pinia + persistedstate，用户登录态与购物车数据自动持久化到 localStorage，刷新不丢失

3. **性能优化**：路由懒加载（首屏只加载当前页面代码）、首页数据缓存、`keep-alive` 缓存页面状态

4. **工程化**：Element Plus 按需自动导入（组件 + API）、全局 SCSS 变量注入、Vite 代理解决跨域、`@` 路径别名

## 🚀 快速开始

```bash
# 安装依赖（Node.js >= 22.18）
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview

# 代码检查
npm run lint
```

> 后端为在线接口（`https://pcapi-xiaotuxian-front-devtest.itheima.net`），通过 Vite 代理转发，**无需本地启动后端**。

## 🔑 测试账号

```
账号：13888888888
密码：123456
```

## 📁 项目结构

```
src/
├── apis/          # 接口请求模块（按业务拆分）
├── components/    # 全局通用组件（图片预览、SKU 选择等）
├── composables/   # 组合式函数（倒计时等）
├── directives/    # 自定义指令（图片懒加载等）
├── router/        # 路由配置（懒加载）
├── stores/        # Pinia 状态（用户、购物车、分类）
├── styles/        # 全局样式（变量、Element 主题）
├── utils/         # 工具（Axios 封装）
└── views/         # 页面（首页、分类、详情、购物车、支付、会员…）
```

## 📄 License

本项目仅用于学习交流。
