<template>
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-12 mb-8">
    
    <!-- Previous Button -->
    <button 
      @click="store.setPage(currentPage - 1)"
      :disabled="currentPage === 1"
      class="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 hover:text-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
      aria-label="Previous page"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
      </svg>
    </button>

    <!-- Page Numbers -->
    <div class="flex items-center gap-1">
      <template v-for="page in visiblePages" :key="page">
        <span v-if="page === '...'" class="px-2 text-gray-400">...</span>
        <button 
          v-else
          @click="store.setPage(page)"
          :class="[
            'w-10 h-10 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black',
            currentPage === page 
              ? 'bg-black text-white shadow-md' 
              : 'text-gray-600 hover:bg-gray-100 hover:text-black'
          ]"
        >
          {{ page }}
        </button>
      </template>
    </div>

    <!-- Next Button -->
    <button 
      @click="store.setPage(currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 hover:text-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
      aria-label="Next page"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useProductStore } from '../../stores/products';

const store = useProductStore();

const currentPage = computed(() => store.currentPage);
const totalPages = computed(() => store.totalPages);

// Calculate which page numbers to show (e.g. 1 2 ... 5 6 7 ... 10)
const visiblePages = computed(() => {
  const current = currentPage.value;
  const total = totalPages.value;
  
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  
  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total];
  }
  
  if (current >= total - 3) {
    return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  }
  
  return [1, '...', current - 1, current, current + 1, '...', total];
});
</script>
