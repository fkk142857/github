<script setup>
// 头部购物车
// 购物车数量后续接入 cartStore
const count = 0
</script>

<template>
  <div class="cart">
    <RouterLink class="curr" to="/cart">
      <i class="iconfont icon-cart"></i>
      <em v-if="count > 0">{{ count }}</em>
    </RouterLink>
  </div>
</template>

<style scoped lang="scss">
.cart {
  width: 50px;

  .curr {
    position: relative;
    display: block;
    height: 32px;
    line-height: 32px;
    text-align: center;

    .icon-cart {
      font-size: 22px;
    }

    em {
      position: absolute;
      top: 0;
      right: 0;
      padding: 1px 6px;
      font-family: Arial;
      font-size: 12px;
      font-style: normal;
      line-height: 1;
      color: #fff;
      background: $helpColor;
      border-radius: 10px;
    }
  }
}
</style>
