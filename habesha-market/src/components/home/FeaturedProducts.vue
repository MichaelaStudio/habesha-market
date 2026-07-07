<template>
  <section class="section container">
    <div class="section-head">
      <div>
        <p class="eyebrow">Curated collection</p>
        <h2>Featured products for modern and traditional tastes</h2>
      </div>
      <router-link to="/products" class="view-all">View all</router-link>
    </div>

    <div class="grid">
      <div v-for="p in products.slice(0, 8)" :key="p.id" class="card hover-lift">
        <img :src="p.image" :alt="p.name" />
        <div class="card-body">
          <p class="category">Trending now</p>
          <h3>{{ p.name }}</h3>
          <p class="price">{{ formatCurrency(p.price) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { formatCurrency } from "../../utils/currency";

defineProps({
  products: Array
});
</script>

<style scoped>
.section {
  padding: 28px 0 36px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 12px;
  margin-bottom: 18px;
}

.eyebrow {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #b45309;
  font-weight: 800;
}

h2 {
  font-size: 24px;
  margin-top: 4px;
}

.view-all {
  color: #92400e;
  font-weight: 700;
}

.grid {
  display: flex;
  flex-wrap: nowrap;
  overflow-x: auto;
  gap: 20px;
  padding-bottom: 8px;
  scroll-snap-type: x proximity;
}

.card {
  flex: 0 0 280px;
  min-width: 280px;
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.06);
  scroll-snap-align: start;
}

img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.card-body {
  padding: 12px 14px 16px;
}

.category {
  font-size: 12px;
  color: #b45309;
  text-transform: uppercase;
  font-weight: 700;
  margin-bottom: 6px;
}

h3 {
  margin-bottom: 6px;
}

.price {
  color: #4b5563;
  font-weight: 700;
}
</style>