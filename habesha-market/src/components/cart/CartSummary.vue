<template>
  <OrderSummary :total="total">
    <button class="checkout">
      Checkout
    </button>
  </OrderSummary>
</template>

<script setup>
import OrderSummary from "./OrderSummary.vue";

defineProps({
  total: Number
});
</script>

<style scoped>
.checkout {
  width: 100%;
  margin-top: 15px;
  padding: 12px;
  background: var(--color-primary);
  color: white;
  border-radius: 999px;
}
</style>
