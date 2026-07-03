<template>
  <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6">
    
    <!-- Search and Count -->
    <div class="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
      <div class="relative w-full max-w-md">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>
        <input 
          type="text" 
          v-model="searchQuery"
          @input="handleSearch"
          placeholder="Search products..." 
          class="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-black focus:border-black sm:text-sm transition-colors"
        >
      </div>
      <p class="text-sm text-gray-500 font-medium">
        Showing {{ store.filteredProducts.length }} results
      </p>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-3 self-end md:self-auto">
      
      <!-- Sort Dropdown -->
      <div class="relative">
        <select 
          v-model="sortBy"
          @change="handleSort"
          class="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2.5 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black sm:text-sm font-medium transition-colors cursor-pointer"
        >
          <option value="recommended">Recommended</option>
          <option value="newest">Newest Arrivals</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
        <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>

      <!-- View Toggles -->
      <div class="flex bg-gray-50 p-1 rounded-xl border border-gray-200">
        <button 
          @click="store.setViewMode('grid')"
          :class="[
            'p-1.5 rounded-lg transition-colors flex items-center justify-center',
            store.viewMode === 'grid' ? 'bg-white shadow-sm text-black border border-gray-200/60' : 'text-gray-400 hover:text-gray-600'
          ]"
          aria-label="Grid view"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
          </svg>
        </button>
        <button 
          @click="store.setViewMode('list')"
          :class="[
            'p-1.5 rounded-lg transition-colors flex items-center justify-center',
            store.viewMode === 'list' ? 'bg-white shadow-sm text-black border border-gray-200/60' : 'text-gray-400 hover:text-gray-600'
          ]"
          aria-label="List view"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
          </svg>
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useProductStore } from '../../stores/products';

const store = useProductStore();

const searchQuery = ref(store.searchQuery);
const sortBy = ref(store.sortBy);

const handleSearch = () => {
  store.setSearchQuery(searchQuery.value);
};

const handleSort = () => {
  store.setSortBy(sortBy.value);
};

// Sync if store changes externally
watch(() => store.searchQuery, (newVal) => {
  searchQuery.value = newVal;
});
watch(() => store.sortBy, (newVal) => {
  sortBy.value = newVal;
});
</script>
