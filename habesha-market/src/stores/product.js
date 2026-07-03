import { defineStore } from "pinia";
import { productService } from "../services/product.service";

export const useProductStore = defineStore("product", {
  state: () => ({
    products: [],
    selectedProduct: null,
    loading: false
  }),

  actions: {
    async fetchProducts() {
      this.loading = true;
      try {
        this.products = await productService.getAll();
      } finally {
        this.loading = false;
      }
    },

    async fetchProductById(id) {
      this.selectedProduct = await productService.getById(id);
    }
  }
});