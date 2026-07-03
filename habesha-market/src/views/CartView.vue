<template>
  <div class="container">

    <h1>Your Cart</h1>

    <CartItem
      v-for="item in cart.items"
      :key="item.id"
      :item="item"
    />

    <h2>Total: {{ cart.totalPrice }} ETB</h2>

  </div>
</template>

<script setup>
import { useCartStore } from "../stores/cart";
import CartItem from "../components/cart/CartItem.vue";

const cart = useCartStore();
</script>