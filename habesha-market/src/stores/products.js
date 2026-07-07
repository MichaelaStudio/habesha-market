import { defineStore } from 'pinia';
import { products as initialProducts } from '../data/products';

export const useProductStore = defineStore('products', {
  state: () => ({
    allProducts: initialProducts,
    selectedProduct: null,
    searchQuery: '',
    filters: {
      categories: [],
      brands: [],
      priceRange: [0, 5000],
      sizes: [],
      colors: [],
      minRating: 0
    },
    sortBy: 'recommended',
    viewMode: 'grid', // 'grid' or 'list'
    currentPage: 1,
    itemsPerPage: 12,
    isLoading: false,
  }),
  
  getters: {
    filteredProducts: (state) => {
      let result = [...state.allProducts];
      
      // Search
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        result = result.filter(p => p.name.toLowerCase().includes(query) || p.brand.toLowerCase().includes(query));
      }
      
      // Categories
      if (state.filters.categories.length > 0) {
        result = result.filter(p => state.filters.categories.includes(p.category));
      }
      
      // Brands
      if (state.filters.brands.length > 0) {
        result = result.filter(p => state.filters.brands.includes(p.brand));
      }
      
      // Price
      result = result.filter(p => p.price >= state.filters.priceRange[0] && p.price <= state.filters.priceRange[1]);
      
      // Rating
      if (state.filters.minRating > 0) {
        result = result.filter(p => p.rating >= state.filters.minRating);
      }

      // Sizes
      if (state.filters.sizes.length > 0) {
        result = result.filter(p => p.sizes && p.sizes.some(s => state.filters.sizes.includes(s)));
      }

      // Colors
      if (state.filters.colors.length > 0) {
        result = result.filter(p => p.colors && p.colors.some(c => state.filters.colors.includes(c)));
      }
      
      // Sorting
      switch (state.sortBy) {
        case 'price-low':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          result.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          // Assuming higher ID is newer
          result.sort((a, b) => b.id - a.id);
          break;
        default: // 'recommended'
          break;
      }
      
      return result;
    },
    
    paginatedProducts: (state) => {
      const filtered = state.filteredProducts; // uses getter
      const start = (state.currentPage - 1) * state.itemsPerPage;
      const end = start + state.itemsPerPage;
      return filtered.slice(start, end);
    },
    
    totalPages: (state) => {
      return Math.ceil(state.filteredProducts.length / state.itemsPerPage);
    },
    
    availableCategories: (state) => {
      return [...new Set(state.allProducts.map(p => p.category))];
    },
    
    availableBrands: (state) => {
      return [...new Set(state.allProducts.map(p => p.brand))];
    },
    
    availableSizes: (state) => {
      const sizes = new Set();
      state.allProducts.forEach(p => {
        if (p.sizes) p.sizes.forEach(s => sizes.add(s));
      });
      return [...sizes];
    },

    availableColors: (state) => {
      const colors = new Set();
      state.allProducts.forEach(p => {
        if (p.colors) p.colors.forEach(c => colors.add(c));
      });
      return [...colors];
    },

    getProductById: (state) => {
      return (id) => state.allProducts.find((p) => p.id === Number(id));
    }
  },
  
  actions: {
    setSearchQuery(query) {
      this.searchQuery = query;
      this.currentPage = 1;
    },
    
    toggleFilter(type, value) {
      const array = this.filters[type];
      const index = array.indexOf(value);
      if (index === -1) {
        array.push(value);
      } else {
        array.splice(index, 1);
      }
      this.currentPage = 1;
    },
    
    setPriceRange(min, max) {
      this.filters.priceRange = [min, max];
      this.currentPage = 1;
    },
    
    setMinRating(rating) {
      this.filters.minRating = rating;
      this.currentPage = 1;
    },
    
    setSortBy(sort) {
      this.sortBy = sort;
      this.currentPage = 1;
    },
    
    setPage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    
    setViewMode(mode) {
      this.viewMode = mode;
      // Persist to local storage if desired
      localStorage.setItem('productsViewMode', mode);
    },
    
    initializeStore() {
      // Load saved view mode
      const savedMode = localStorage.getItem('productsViewMode');
      if (savedMode && ['grid', 'list'].includes(savedMode)) {
        this.viewMode = savedMode;
      }
    },
    
    clearFilters() {
      this.filters = {
        categories: [],
        brands: [],
        priceRange: [0, 5000],
        sizes: [],
        colors: [],
        minRating: 0
      };
      this.searchQuery = '';
      this.currentPage = 1;
    },

    async fetchProducts() {
      this.isLoading = true;
      return new Promise(resolve => {
        setTimeout(() => {
          this.isLoading = false;
          resolve();
        }, 800);
      });
    },

    selectProduct(id) {
      this.selectedProduct = this.getProductById(id) || null;
    }
  }
});
