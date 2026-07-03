<template>
  <section class="section container">
    <h2>Best Sellers</h2>

    <div class="grid">
      <div v-for="p in products" :key="p.id" class="card">
        <img :src="p.image" />
        <h3>{{ p.name }}</h3>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({ products: Array });
</script>