import { ref, computed } from "vue";

const wishlist = ref([]);

export function useWishlist() {

  const addToWishlist = (product) => {
    const exists = wishlist.value.find(p => p.id === product.id);

    if (!exists) {
      wishlist.value.push(product);
    }
  };

  const removeFromWishlist = (id) => {
    wishlist.value = wishlist.value.filter(p => p.id !== id);
  };

  const clearWishlist = () => {
    wishlist.value = [];
  };

  const isInWishlist = (id) => {
    return wishlist.value.some(p => p.id === id);
  };

  const count = computed(() => wishlist.value.length);

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    count
  };
}