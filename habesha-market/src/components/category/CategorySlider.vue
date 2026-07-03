<template>
  <div class="slider">
    <CategoryCard
      v-for="cat in categories"
      :key="cat.id"
      :category="cat"
    />
  </div>
</template>

<script setup>
import CategoryCard from "./CategoryCard.vue";

defineProps({
  categories: Array
});
</script>

<style scoped>
.slider {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding: 10px;
  scroll-snap-type: x mandatory;
}

.slider::-webkit-scrollbar {
  display: none;
}
</style>