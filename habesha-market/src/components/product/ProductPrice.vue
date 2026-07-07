<template>
  <div class="price">
    <span>{{ formatCurrency(price) }}</span>
  </div>
</template>

<script setup>
import { formatCurrency } from "../../utils/currency";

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