<template>
  <ProductSection title="Best Sellers" :products="products" :showPrice="true" />
</template>

<script setup>
import ProductSection from "./ProductSection.vue";

defineProps({ products: Array });
</script>
