<template>
  <div class="rating">
    <span v-for="n in 5" :key="n">
      {{ n <= rating ? "⭐" : "☆" }}
    </span>
    <small>({{ rating }}/5)</small>
  </div>
</template>

<script setup>
defineProps({
  rating: Number
});
</script>

<style scoped>
.rating {
  display: flex;
  gap: 4px;
  align-items: center;
  color: #f5a623;
}
</style>