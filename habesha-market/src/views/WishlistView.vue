<template>
  <div class="container">

    <h1>Wishlist</h1>

    <div v-for="item in wishlist.items" :key="item.id">
      <p>{{ item.name }}</p>
    </div>

  </div>
</template>

<script setup>
import { useWishlistStore } from "../stores/wishlist";

const wishlist = useWishlistStore();
</script>