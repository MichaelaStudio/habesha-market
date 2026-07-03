<template>
  <div class="gallery">

    <img
      :src="mainImage"
      class="main"
      alt="product image"
    />

    <div class="thumbs">
      <img
        v-for="(img, index) in images"
        :key="index"
        :src="img"
        @click="setImage(img)"
        :class="{ active: img === mainImage }"
      />
    </div>

  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  images: {
    type: Array,
    default: () => []
  }
});

const mainImage = ref("");

const setImage = (img) => {
  mainImage.value = img;
};

// initialize image safely
watch(
  () => props.images,
  (newImages) => {
    if (newImages && newImages.length > 0) {
      mainImage.value = newImages[0];
    } else {
      mainImage.value = "";
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.gallery {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.main {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-radius: 14px;
  background: #f5f5f5;
}

.thumbs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
}

.thumbs img {
  width: 70px;
  height: 70px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  opacity: 0.7;
  transition: 0.2s;
}

.thumbs img:hover {
  opacity: 1;
  transform: scale(1.05);
}

.thumbs img.active {
  border: 2px solid black;
  opacity: 1;
}
</style>