<!-- src/views/Home.vue -->
<template>
  <div class="home">
    <van-nav-bar title="首页" fixed placeholder />

    <!-- 轮播图 -->
    <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white">
      <van-swipe-item v-for="i in 3" :key="i">
        <img
          src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg"
          class="banner-img"
        />
      </van-swipe-item>
    </van-swipe>

    <!-- 功能入口 -->
    <van-grid :column-num="4" :border="false">
      <van-grid-item v-for="i in 4" :key="i">
        <van-icon name="wap-home-o" size="24" />
        <span class="grid-text">功能{{ i }}</span>
      </van-grid-item>
    </van-grid>

    <!-- 商品列表 -->
    <van-cell-group inset title="商品推荐">
      <van-card
        v-for="i in 3"
        :key="i"
        num="2"
        price="99.00"
        desc="商品描述"
        title="商品标题"
        thumb="https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg"
      />
    </van-cell-group>
  </div>
</template>

<script setup>
// 页面逻辑
</script>

<style scoped>
.home {
  background: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 20px;
}

.my-swipe {
  height: 200px;
  margin-bottom: 10px;
}

.banner-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.grid-text {
  margin-top: 5px;
  font-size: 12px;
}
</style>
