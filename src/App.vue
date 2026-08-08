<script setup>
// 验证 Element Plus 按需自动导入 + 自定义主题(#e1251b)
</script>

<template>
  <!-- 一级路由出口组件 -->
   <!-- //RouterView 组件是 Vue Router 提供的一个组件，用于在应用程序中显示匹配的路由组件。它充当了一个占位符，告诉 Vue Router 在该位置渲染当前匹配的路由组件。 -->
   <RouterView />
   <div class="test">
    测试 scss
   </div>

  <div style="padding: 40px">
    <el-button type="primary">小兔鲜主色按钮</el-button>
    <el-button type="primary" plain>浅色按钮</el-button>
    <el-button type="primary" disabled>禁用按钮</el-button>
  </div>
</template>

<style lang="scss" scoped>
.test {
  color: $txtColor;
}
</style>
