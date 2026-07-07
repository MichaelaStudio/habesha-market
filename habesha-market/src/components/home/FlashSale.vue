<template>
  <section class="flash">
    <h2>🔥 Flash Sale</h2>

    <div class="items">
      <div v-for="p in products" :key="p.id" class="box">
        <img :src="p.image" />
        <p>{{ p.name }}</p>
        <strong>{{ formatCurrency(p.price) }}</strong>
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
.flash {
  padding: 60px;
  background: #111;
  color: white;
}

.items {
  display: flex;
  gap: 16px;
  overflow-x: auto;
}

.box {
  min-width: 180px;
  background: #222;
  padding: 10px;
  border-radius: 12px;
}

img {
  width: 100%;
  border-radius: 10px;
}
</style>