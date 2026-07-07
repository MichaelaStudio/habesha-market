<template>
  <div class="container">

    <h1>Your Cart</h1>

    <CartItem
      v-for="item in cart.items"
      :key="item.id"
      :item="item"
    />

    <h2>Total: {{ formatCurrency(cart.totalPrice) }}</h2>

  </div>
</template>

<script setup>
import { useCartStore } from "../stores/cart";
import CartItem from "../components/cart/CartItem.vue";
import { formatCurrency } from "../utils/currency";

const cart = useCartStore();
</script>