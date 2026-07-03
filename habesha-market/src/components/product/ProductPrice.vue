<template>
  <div class="price">
    <span>{{ price }} ETB</span>
  </div>
</template>

<script setup>
defineProps({
  price: Number
});
</script>

<style scoped>
.price {
  font-size: 18px;
  font-weight: bold;
  margin: 8px 0;
}
</style>