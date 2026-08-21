<script setup>

import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/categoryStore.js'
import { useCartStore } from '@/stores/cartStore'
import { useUserStore } from '@/stores/userStore'
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue'

// 触发获取导航列表的 action（store 内有缓存，只会请求一次）
const categoryStore = useCategoryStore()
categoryStore.getCategoryList()

const userStore = useUserStore()
const cartStore = useCartStore()

onMounted(() => {
  if (userStore.userInfo.token) cartStore.updateNewList()
})

</script>

<template>
  <LayoutNav />
  <LayoutHeader />
  <!-- 添加key 破坏复用机制 强制销毁重建 -->
  <!-- <RouterView :key="$route.fullPath" /> -->
  <!-- 添加key 破坏复用机制 -->
  <!-- <RouterView :key="$route.fullPath" /> -->
  <RouterView />
  <LayoutFooter />
  <LayoutFixed />
</template>
