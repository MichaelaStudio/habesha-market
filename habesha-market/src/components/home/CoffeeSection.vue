<template>
  <section class="section container">
    <h2>Ethiopian Coffee</h2>

    <div class="grid">
      <div v-for="p in products" :key="p.id" class="card">
        <img :src="p.image" />
        <p>{{ p.name }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({ products: Array });
</script>