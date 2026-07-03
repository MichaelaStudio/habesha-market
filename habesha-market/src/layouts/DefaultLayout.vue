<template>
  <div>
    <AppHeader @toggleCart="toggleCart" />
    <CartDrawer :isOpen="cartOpen" @close="cartOpen = false" />
    <main>
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref } from "vue";
import AppHeader from "../components/layout/AppHeader.vue";
import AppFooter from "../components/layout/AppFooter.vue";
import CartDrawer from "../components/cart/CartDrawer.vue";

const cartOpen = ref(false);

const toggleCart = () => {
  cartOpen.value = !cartOpen.value;
};
</script>
