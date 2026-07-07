<template>
  <ProductSection title="Traditional Wear" :products="products" />
</template>

<script setup>
import ProductSection from "./ProductSection.vue";

defineProps({ products: Array });
</script>
