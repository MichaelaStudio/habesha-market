import { defineStore } from "pinia";
import { productService } from "../services/product.service";

export const useProductStore = defineStore("product", {
  state: () => ({
    products: [],
    selectedProduct: null,
    loading: false,
    error: null
  }),

  actions: {
    async fetchProducts() {
      this.loading = true;
      this.error = null;
      try {
        this.products = await productService.getAll();
      } catch (err) {
        this.error = err;
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async fetchProductById(id) {
      this.loading = true;
      this.error = null;
      try {
        this.selectedProduct = await productService.getById(id);
      } catch (err) {
        this.error = err;
        throw err;
      } finally {
        this.loading = false;
      }
    }
  }
});
