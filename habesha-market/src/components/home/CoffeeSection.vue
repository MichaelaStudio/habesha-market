<template>
  <ProductSection title="Ethiopian Coffee" :products="products" />
</template>

<script setup>
import ProductSection from "./ProductSection.vue";

defineProps({ products: Array });
</script>
