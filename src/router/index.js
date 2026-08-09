//createRouter 创建路由实例
//createWebHistory 创建 history 模式的路由

import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/view/Login/index.vue'
import Layout from '@/view/Layout/index.vue'
import Category from '@/view/Category/index.vue'
import Home from '@/view/Home/index.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // path:路由路径,component:路由组件
    {
      path: '/login',
      component: Login
    },
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          path: 'category/:id',
          component: Category
        }
      ],
    }
  ],
})

export default router
