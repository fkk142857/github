<script setup>
import { useCategoryStore } from '@/stores/categoryStore.js';
// vueUse
import { useScroll } from '@vueuse/core'
const { y } = useScroll(window)

// 分类导航数据直接复用接口数据(store),避免写死 id 过期导致 404
const categoryStore = useCategoryStore()




</script>

<template>
  <div class="app-header-sticky" :class="{ show: y > 78 }">
    <div class="container">
      <RouterLink class="logo" to="/" />
      <!-- 导航区域:渲染接口分类,链接指向真实分类 id -->
      <ul class="app-header-nav">
        <li class="home" v-for="item in categoryStore.categoryList" :key="item.id">
          <RouterLink :to="`/category/${item.id}`">{{ item.name }}</RouterLink>
        </li>
      </ul>
      <div class="right">
        <RouterLink to="/">品牌</RouterLink>
        <RouterLink to="/">专题</RouterLink>
      </div>
    </div>
  </div>
</template>


<style scoped lang='scss'>
.app-header-sticky {
  width: 100%;
  height: 80px;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 999;
  background-color: #fff;
  border-bottom: 1px solid #e4e4e4;
  // 此处为关键样式!!!
  // 状态一：往上平移自身高度 + 完全透明
  transform: translateY(-100%);
  opacity: 0;

  // 状态二：移除平移 + 完全不透明
  &.show {
    transition: all 0.3s linear;
    transform: none;
    opacity: 1;
  }

  .container {
    display: flex;
    align-items: center;
  }

  .logo {
    width: 200px;
    height: 80px;
    background: url("@/assets/images/logo.png") no-repeat right 2px;
    background-size: 160px auto;
  }

  // 分类导航:横向排列(数据来自接口,与主头部一致)
  .app-header-nav {
    display: flex;
    flex: 1;
    justify-content: space-around;
    padding-left: 40px;

    li {
      width: 38px;
      text-align: center;

      a {
        display: inline-block;
        height: 32px;
        line-height: 32px;
        font-size: 16px;
        white-space: nowrap;

        &:hover {
          color: $xtxColor;
          border-bottom: 2px solid $xtxColor;
        }
      }
    }
  }

  .right {
    width: 220px;
    display: flex;
    text-align: center;
    padding-left: 40px;
    border-left: 2px solid $xtxColor;

    a {
      width: 38px;
      margin-right: 40px;
      font-size: 16px;
      line-height: 1;

      &:hover {
        color: $xtxColor;
      }
    }
  }
}
</style>
