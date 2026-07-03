<template>
  <nav class="bottom-nav">

    <router-link to="/">Home</router-link>
    <router-link to="/products">Shop</router-link>

    <router-link to="/cart">
      Cart
      <span v-if="count" class="badge">{{ count }}</span>
    </router-link>

    <router-link to="/wishlist">Wishlist</router-link>

  </nav>
</template>

<script setup>
import { computed } from "vue";
import { useCartStore } from "../../stores/cart";

const cart = useCartStore();
const count = computed(() => cart.items.length);
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 60px;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-around;
  align-items: center;
  border-top: 1px solid #eee;
}

.badge {
  background: red;
  color: white;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 999px;
  margin-left: 4px;
}
</style>