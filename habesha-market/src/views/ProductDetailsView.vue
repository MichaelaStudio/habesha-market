<template>
  <div class="container" v-if="product">

    <ProductGallery :images="product.images" />

    <h1>{{ product.name }}</h1>

    <ProductRating :rating="product.rating" />

    <ProductPrice :price="product.price" />

    <p>{{ product.description }}</p>

    <ProductActions :product="product" />

  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useProductStore } from "../stores/products";

import ProductGallery from "../components/product/ProductGallery.vue";
import ProductPrice from "../components/product/ProductPrice.vue";
import ProductRating from "../components/product/ProductRating.vue";
import ProductActions from "../components/product/ProductActions.vue";

const route = useRoute();
const store = useProductStore();

const product = computed(() => store.getProductById(route.params.id));
</script>
