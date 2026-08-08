<script setup>
// 顶部导航菜单
// 数据后续可改为从 categoryStore 获取(接接口)
const menuList = [
  { name: '首页', path: '/' },
  { name: '居家', path: '/category/1005000' },
  { name: '美食', path: '/category/1005001' },
  { name: '服饰', path: '/category/1005002' },
  { name: '母婴', path: '/category/1005003' },
  { name: '杂货', path: '/category/1005004' },
]
</script>

<template>
  <ul class="app-header-nav">
    <li v-for="item in menuList" :key="item.path">
      <RouterLink :to="item.path">{{ item.name }}</RouterLink>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.app-header-nav {
  display: flex;
  width: 820px;
  justify-content: space-around;
  padding-left: 40px;

  li {
    margin-right: 40px;
    width: 38px;
    text-align: center;

    a {
      display: inline-block;
      height: 32px;
      line-height: 32px;
      font-size: 16px;

      &:hover {
        color: $xtxColor;
        border-bottom: 2px solid $xtxColor;
      }
    }
  }
}
</style>
