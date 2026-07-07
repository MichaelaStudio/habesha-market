import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: []
  }),

  getters: {
    totalPrice: (state) =>
      state.items.reduce((sum, i) => sum + i.price * i.qty, 0),

    itemCount: (state) => state.items.length
  },

  actions: {
    addToCart(product) {
      const item = this.items.find(i => i.id === product.id);
      if (item) item.qty++;
      else this.items.push({ ...product, qty: 1 });
    },

    removeFromCart(id) {
      this.items = this.items.filter(i => i.id !== id);
    },

    clearCart() {
      this.items = [];
    }
  }
});