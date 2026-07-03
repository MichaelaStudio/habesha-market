<template>
  <div v-if="isOpen" class="overlay" @click="close"></div>

  <aside :class="['drawer', { open: isOpen }]">
    <div class="header">
      <h2>Your Bag</h2>
      <button @click="close">✕</button>
    </div>

    <div class="items">
      <CartItem
        v-for="item in cart.items"
        :key="item.id"
        :item="item"
      />
    </div>

    <CartSummary :total="cart.totalPrice" />
  </aside>
</template>

<script setup>
import { useCartStore } from "../../stores/cart";
import CartItem from "./CartItem.vue";
import CartSummary from "./CartSummary.vue";

defineProps({
  isOpen: Boolean
});

const emit = defineEmits(["close"]);

const close = () => emit("close");

const cart = useCartStore();
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  z-index: 999;
}

.drawer {
  position: fixed;
  right: -400px;
  top: 0;
  width: 380px;
  height: 100%;
  background: white;
  box-shadow: var(--shadow-lg);
  transition: 0.35s ease;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.drawer.open {
  right: 0;
}

.header {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid var(--color-border);
}

.items {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
}
</style>