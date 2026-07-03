<template>
  <DefaultLayout>
    <transition name="fade" mode="out-in">
      <router-view />
    </transition>
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from "./layouts/DefaultLayout.vue";
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>