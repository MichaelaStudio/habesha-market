import { defineStore } from "pinia";

export const useWishlistStore = defineStore("wishlist", {
  state: () => ({
    items: []
  }),

  actions: {
    add(product) {
      const exists = this.items.find((p) => p.id === product.id);
      if (!exists) this.items.push(product);
    },

    remove(id) {
      this.items = this.items.filter((p) => p.id !== id);
    },

    clear() {
      this.items = [];
    }
  }
});