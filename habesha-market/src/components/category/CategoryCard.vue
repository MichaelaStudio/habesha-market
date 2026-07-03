<template>
  <div class="card" @click="goToCategory">
    <img :src="category.image" />
    <h3>{{ category.name }}</h3>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const props = defineProps({
  category: Object
});

const router = useRouter();

const goToCategory = () => {
  router.push(`/category/${props.category.id}`);
};
</script>

<style scoped>
.card {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: var(--shadow-sm);
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
}

img {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

h3 {
  padding: 12px;
  text-align: center;
}
</style>