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
import { useRoute } from "vue-router";
import { products } from "../data/products";

import ProductGallery from "../components/product/ProductGallery.vue";
import ProductPrice from "../components/product/ProductPrice.vue";
import ProductRating from "../components/product/ProductRating.vue";
import ProductActions from "../components/product/ProductActions.vue";

const route = useRoute();

const product = products.find(
  (p) => p.id === Number(route.params.id)
);
</script>