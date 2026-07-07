<template>
  <section class="section container">
    <h2>{{ title }}</h2>

    <div class="grid">
      <div v-for="p in products" :key="p.id" class="card">
        <img :src="p.image" :alt="p.name" />
        <div class="card-body">
          <h3>{{ p.name }}</h3>
          <p v-if="showPrice" class="price">{{ formatCurrency(p.price) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { formatCurrency } from "../../utils/currency";

defineProps({
  title: {
    type: String,
    required: true
  },
  products: {
    type: Array,
    required: true
  },
  showPrice: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.section {
  padding: 28px 0 36px;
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
  flex: 0 0 220px;
  min-width: 220px;
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);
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

h3 {
  margin-bottom: 6px;
}

.price {
  color: #4b5563;
  font-weight: 700;
}
</style>
