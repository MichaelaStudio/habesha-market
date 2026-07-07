<template>
  <div class="bg-[#f5f5f7] min-h-screen py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Page Header -->
      <div class="mb-10 text-center md:text-left">
        <h1 class="text-4xl font-bold text-gray-900 tracking-tight mb-4">All Products</h1>
        <p class="text-lg text-gray-500 max-w-2xl">Discover our premium collection of fashion, electronics, traditional items, and more.</p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        
        <!-- Sidebar Filters -->
        <div class="w-full lg:w-72 shrink-0">
          <ProductFilters />
        </div>

        <!-- Main Content Area -->
        <div class="flex-1 min-w-0">
          <ProductToolbar />

          <!-- Loading State -->
          <div v-if="store.isLoading" :class="[
            'grid gap-6',
            store.viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          ]">
            <ProductSkeleton 
              v-for="i in 6" 
              :key="i"
              :viewMode="store.viewMode" 
            />
          </div>

          <!-- Empty State -->
          <div v-else-if="store.filteredProducts.length === 0" class="bg-white rounded-2xl border border-gray-100 p-16 text-center shadow-sm">
            <div class="mx-auto w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-10 h-10 text-gray-400">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p class="text-gray-500 mb-8 max-w-md mx-auto">We couldn't find anything matching your current filters. Try adjusting your search or category selections.</p>
            <button 
              @click="store.clearFilters()"
              class="bg-black text-white px-6 py-3 rounded-full font-medium transition-transform hover:-translate-y-0.5 shadow-lg shadow-black/10"
            >
              Clear All Filters
            </button>
          </div>

          <!-- Product Grid/List -->
          <div v-else>
            <div :class="[
              'grid gap-6',
              store.viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            ]">
              <ProductCard 
                v-for="product in store.paginatedProducts" 
                :key="product.id" 
                :product="product"
                :viewMode="store.viewMode"
              />
            </div>

            <!-- Pagination -->
            <ProductPagination />
          </div>
          
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useProductStore } from '../stores/products';
import ProductCard from '../components/product/ProductCard.vue';
import ProductFilters from '../components/product/ProductFilters.vue';
import ProductToolbar from '../components/product/ProductToolbar.vue';
import ProductPagination from '../components/product/ProductPagination.vue';
import ProductSkeleton from '../components/product/ProductSkeleton.vue';

const store = useProductStore();
const route = useRoute();

const applyRouteFilters = () => {
  store.clearFilters();
  const category = route.query.category;
  
  if (category) {
    if (category.toLowerCase() === 'fashion') {
      store.filters.categories = ['Shoes', 'Clothing'];
    } else if (category.toLowerCase() === 'electronics') {
      store.filters.categories = ['Electronics', 'Watches'];
    } else if (category.toLowerCase() === 'ethiopian') {
      store.filters.categories = ['Coffee', 'Traditional', 'Food', 'Spices'];
    } else if (category.toLowerCase() === 'deals') {
      store.setPriceRange(0, 1500);
    } else {
      // Direct match fallback
      store.filters.categories = [category];
    }
  }
};

watch(() => route.query, () => {
  applyRouteFilters();
});

onMounted(async () => {
  store.initializeStore();
  applyRouteFilters();
  try {
    await store.fetchProducts();
  } catch (err) {
    console.error("Failed to load products", err);
  }
});
</script>