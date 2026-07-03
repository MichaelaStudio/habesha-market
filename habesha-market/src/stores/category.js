import { defineStore } from "pinia";
import { categoryService } from "../services/category.service";

export const useCategoryStore = defineStore("category", {
  state: () => ({
    categories: [],
    loading: false
  }),

  actions: {
    async fetchCategories() {
      this.loading = true;
      try {
        this.categories = await categoryService.getAll();
      } finally {
        this.loading = false;
      }
    }
  }
});