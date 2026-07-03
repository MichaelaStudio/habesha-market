<template>
  <div class="summary">
    <div class="row">
      <span>Subtotal</span>
      <span>{{ total }} ETB</span>
    </div>

    <div class="row">
      <span>Shipping</span>
      <span>Free</span>
    </div>

    <div class="row total">
      <strong>Total</strong>
      <strong>{{ total }} ETB</strong>
    </div>

    <button class="checkout">
      Checkout
    </button>
  </div>
</template>

<script setup>
defineProps({
  total: Number
});
</script>

<style scoped>
.summary {
  padding: 20px;
  border-top: 1px solid var(--color-border);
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

.checkout {
  width: 100%;
  margin-top: 15px;
  padding: 12px;
  background: var(--color-primary);
  color: white;
  border-radius: 999px;
}
</style>