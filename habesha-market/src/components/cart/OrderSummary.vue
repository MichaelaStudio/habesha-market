<template>
  <div class="summary">
    <h2 v-if="showTitle">Order Summary</h2>

    <div class="row">
      <span>Subtotal</span>
      <span>{{ formatCurrency(total) }}</span>
    </div>

    <div class="row">
      <span>Shipping</span>
      <span>Free</span>
    </div>

    <div class="row total">
      <strong>Total</strong>
      <strong>{{ formatCurrency(total) }}</strong>
    </div>

    <slot />
  </div>
</template>

<script setup>
import { formatCurrency } from "../../utils/currency";

defineProps({
  total: {
    type: Number,
    required: true
  },
  showTitle: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.summary {
  padding: 20px;
  border-top: 1px solid var(--color-border);
}

.summary h2 {
  margin: 0 0 18px;
  font-size: 18px;
}

.row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.total {
  font-size: 18px;
  margin-top: 10px;
}
</style>
