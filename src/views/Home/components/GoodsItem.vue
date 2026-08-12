<script setup>
// 商品条目组件：展示一个商品的图片、名称、描述、价格
defineProps({
  goods: {
    type: Object,
    default: () => {}
  }
})
</script>

<template>
  <RouterLink :to="`/detail/${goods.id}`" class='goods-item'>
    <img v-lazy="goods.picture" alt="" />
    <p class="name ellipsis">{{ goods.name }}</p>
    <p class="desc ellipsis">{{ goods.desc }}</p>
    <p class="price">&yen;{{ goods.price }}</p>
  </RouterLink>
</template>

<style scoped lang="scss">
.goods-item {
  display: block;
  width: 100%;
  height: 100%;
  padding: 20px 30px;
  text-align: center;
  transition: all .5s;

  &:hover {
    transform: translate3d(0, -3px, 0);
    box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
  }

  img {
    width: 160px;
    height: 160px;
  }

  p {
    padding-top: 10px;
    font-size: 16px;
  }

  .name {
    font-size: 16px;
  }

  .desc {
    color: #999;
  }

  .price {
    color: $priceColor;
    font-size: 20px;
  }
}
</style>
