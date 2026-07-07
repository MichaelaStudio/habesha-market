<template>
  <div class="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-24">
    <div class="flex items-center justify-between mb-8">
      <h2 class="text-2xl font-bold text-gray-900 tracking-tight">Filters</h2>
      <button 
        @click="store.clearFilters()"
        class="text-sm font-semibold text-gray-400 hover:text-black transition-colors"
      >
        Clear All
      </button>
    </div>

    <!-- Categories -->
    <div class="mb-8">
      <h3 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Category</h3>
      <div class="space-y-4 max-h-56 overflow-y-auto pr-2 custom-scrollbar">
        <label 
          v-for="category in store.availableCategories" 
          :key="category"
          class="flex items-center cursor-pointer group"
        >
          <div class="relative flex items-center justify-center w-5 h-5 mr-3">
            <input 
              type="checkbox"
              class="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-md focus:ring-2 focus:ring-offset-2 focus:ring-black checked:bg-black checked:border-black transition-all duration-300"
              :checked="store.filters.categories.includes(category)"
              @change="store.toggleFilter('categories', category)"
            >
            <svg class="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <span class="text-gray-600 font-medium group-hover:text-black transition-colors select-none">{{ category }}</span>
        </label>
      </div>
    </div>

    <hr class="border-gray-100 my-8">

    <!-- Brands -->
    <div class="mb-8">
      <h3 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Brand</h3>
      <div class="space-y-4 max-h-56 overflow-y-auto pr-2 custom-scrollbar">
        <label 
          v-for="brand in store.availableBrands" 
          :key="brand"
          class="flex items-center cursor-pointer group"
        >
          <div class="relative flex items-center justify-center w-5 h-5 mr-3">
            <input 
              type="checkbox"
              class="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-md focus:ring-2 focus:ring-offset-2 focus:ring-black checked:bg-black checked:border-black transition-all duration-300"
              :checked="store.filters.brands.includes(brand)"
              @change="store.toggleFilter('brands', brand)"
            >
            <svg class="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <span class="text-gray-600 font-medium group-hover:text-black transition-colors select-none">{{ brand }}</span>
        </label>
      </div>
    </div>

    <hr class="border-gray-100 my-8">

    <!-- Price Range (Simple Range for demo) -->
    <div class="mb-8">
      <h3 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Max Price</h3>
      <div class="px-2">
        <input 
          type="range" 
          min="0" 
          max="500000" 
          step="1000"
          :value="store.filters.priceRange[1]"
          @input="updateMaxPrice"
          class="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-black"
        >
        <div class="flex justify-between text-sm text-gray-500 mt-4 font-medium">
          <span>{{ formatCurrency(0) }}</span>
          <span class="text-black font-bold">{{ formatCurrency(store.filters.priceRange[1]) }}</span>
        </div>
      </div>
    </div>
    
    <hr class="border-gray-100 my-8">

    <!-- Ratings -->
    <div>
      <h3 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-5">Minimum Rating</h3>
      <div class="space-y-4">
        <label 
          v-for="rating in [4, 3, 2, 1]" 
          :key="rating"
          class="flex items-center cursor-pointer group"
        >
          <div class="relative flex items-center justify-center w-5 h-5 mr-3">
            <input 
              type="radio"
              name="rating"
              class="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-full focus:ring-2 focus:ring-offset-2 focus:ring-black checked:border-black transition-all duration-300"
              :checked="store.filters.minRating === rating"
              @change="store.setMinRating(rating)"
            >
            <div class="absolute w-2.5 h-2.5 rounded-full bg-black pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"></div>
          </div>
          <div class="flex items-center text-amber-400">
            <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" :fill="i <= rating ? 'currentColor' : 'none'" stroke="currentColor" class="w-4 h-4" :class="i <= rating ? '' : 'text-gray-200'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
            <span class="ml-2 text-sm text-gray-500 font-medium group-hover:text-black">& Up</span>
          </div>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '../../stores/products';
import { formatCurrency } from '../../utils/currency';

const store = useProductStore();

const updateMaxPrice = (event) => {
  store.setPriceRange(0, parseInt(event.target.value));
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent; 
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e5e7eb; 
  border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #d1d5db; 
}
</style>
