<template>
  <div 
    class="group relative bg-white rounded-2xl md:rounded-3xl border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1"
    :class="[
      viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
    ]"
    @mouseenter="startImageHover"
    @mouseleave="stopImageHover"
  >
    <!-- Image Carousel Container -->
    <div 
      class="relative bg-gray-50 overflow-hidden shrink-0"
      :class="[
        viewMode === 'list' ? 'w-full sm:w-64 h-64 sm:h-full' : 'w-full aspect-[4/5]'
      ]"
    >
      <!-- Images -->
      <div class="relative w-full h-full">
        <transition-group name="fade" mode="out-in">
          <img 
            :key="activeImageIndex"
            :src="product.images[activeImageIndex]" 
            :alt="product.name" 
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            @error="$event.target.src='https://placehold.co/500x500?text=Image+Not+Found'"
          />
        </transition-group>
      </div>

      <!-- Image Indicators -->
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <div 
          v-for="(img, idx) in product.images" 
          :key="idx"
          class="h-1 rounded-full transition-all duration-300"
          :class="idx === activeImageIndex ? 'w-4 bg-black' : 'w-1.5 bg-black/30'"
        ></div>
      </div>

      <!-- Badges -->
      <div class="absolute top-4 left-4 flex flex-col gap-2 z-10">
        <span v-if="product.isNew" class="px-3 py-1 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
          New
        </span>
        <span v-if="product.price < 2000 && product.category === 'Shoes'" class="px-3 py-1 bg-amber-500 text-black text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
          Sale
        </span>
      </div>

      <!-- Wishlist Button -->
      <button 
        @click.prevent="toggleWishlist"
        class="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-all duration-300 shadow-sm z-10"
        :class="{ 'text-red-500': isWishlisted }"
        aria-label="Add to wishlist"
      >
        <svg xmlns="http://www.w3.org/2000/svg" :fill="isWishlisted ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>

      <!-- Quick Actions (Hidden until hover) -->
      <div class="absolute bottom-4 left-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex gap-2 z-10">
        <button 
          @click.prevent="openQuickView"
          class="flex-1 bg-white/90 backdrop-blur-sm text-black font-semibold py-2.5 px-4 rounded-xl shadow-lg hover:bg-white transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          Quick View
        </button>
      </div>
    </div>

    <!-- Content -->
    <div 
      class="p-6 flex flex-col justify-between flex-1"
      :class="[ viewMode === 'list' ? 'justify-center' : '' ]"
    >
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold tracking-wider text-gray-500 uppercase">{{ product.brand }}</span>
          <div class="flex items-center gap-1 text-sm text-gray-600 font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 text-amber-500">
              <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clip-rule="evenodd" />
            </svg>
            {{ product.rating }}
          </div>
        </div>
        
        <router-link :to="`/products/${product.id}`" class="block group/title">
          <h3 class="text-lg md:text-xl font-bold text-gray-900 group-hover/title:text-amber-600 transition-colors line-clamp-1 mb-1">
            {{ product.name }}
          </h3>
        </router-link>
        
        <p v-if="viewMode === 'list'" class="text-gray-500 text-sm mt-2 mb-4 line-clamp-2">
          Experience premium quality with this {{ product.name }} from {{ product.brand }}. Authentic, reliable, and perfectly designed for you.
        </p>

        <!-- Variants (Colors) -->
        <div v-if="product.colors && product.colors.length > 0" class="flex gap-1.5 mt-4">
          <div 
            v-for="color in product.colors.slice(0,3)" 
            :key="color"
            class="w-4 h-4 rounded-full border border-gray-200"
            :style="{ backgroundColor: getColorCode(color) }"
            :title="color"
          ></div>
          <span v-if="product.colors.length > 3" class="text-xs text-gray-400 font-medium flex items-center ml-1">
            +{{ product.colors.length - 3 }}
          </span>
        </div>
      </div>

      <div class="mt-6 flex items-end justify-between gap-4">
        <div>
          <span class="text-xs text-gray-500 font-medium block mb-1">Price</span>
          <div class="text-xl md:text-2xl font-bold text-gray-900 flex items-baseline gap-1">
            <span class="text-sm font-semibold text-gray-500">ETB</span>
            {{ product.price.toLocaleString() }}
          </div>
        </div>

        <button 
          @click.prevent="addToCart"
          class="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors shrink-0 shadow-md active:scale-95"
          aria-label="Add to cart"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useCartStore } from '../../stores/cart';

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  viewMode: {
    type: String,
    default: 'grid'
  }
});

const cart = useCartStore();
const isWishlisted = ref(false);
const activeImageIndex = ref(0);
let hoverInterval = null;

const startImageHover = () => {
  if (props.product.images && props.product.images.length > 1) {
    hoverInterval = setInterval(() => {
      activeImageIndex.value = (activeImageIndex.value + 1) % props.product.images.length;
    }, 1200);
  }
};

const stopImageHover = () => {
  clearInterval(hoverInterval);
  activeImageIndex.value = 0;
};

const toggleWishlist = () => {
  isWishlisted.value = !isWishlisted.value;
};

const addToCart = () => {
  cart.addItem(props.product);
};

const openQuickView = () => {
  // To be implemented
  console.log('Quick view:', props.product.id);
};

const getColorCode = (colorName) => {
  const map = {
    'Black': '#000000',
    'White': '#ffffff',
    'Grey': '#9ca3af',
    'Red': '#ef4444',
    'Blue': '#3b82f6',
    'Green': '#22c55e',
    'Yellow': '#eab308',
    'Brown': '#78350f',
    'Gold': '#eab308',
    'Silver': '#9ca3af'
  };
  return map[colorName] || '#e5e7eb';
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>