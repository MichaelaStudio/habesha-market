<template>
  <section class="section container">
    <h2>Top Brands</h2>

    <div class="brands">
      <div v-for="b in brands" :key="b.id" class="brand">
        <img :src="b.logo" />
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  brands: Array
});
</script>

<style scoped>
.brands {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.brand img {
  width: 100px;
  filter: grayscale(1);
  transition: 0.3s;
}

.brand img:hover {
  filter: grayscale(0);
}
</style>