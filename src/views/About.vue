<!-- src/views/About.vue -->
<template>
  <div class="about">
    <van-nav-bar
      title="关于我们"
      left-arrow
      @click-left="onClickLeft"
      fixed
      placeholder
    />

    <div class="content">
      <van-empty description="关于页面" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const onClickLeft = () => {
  router.back();
};
</script>

<style scoped>
.content {
  padding: 20px;
}
</style>
