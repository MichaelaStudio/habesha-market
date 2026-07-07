import { computed } from "vue";
import { useWishlistStore } from "../stores/wishlist";

export function useWishlist() {
  const store = useWishlistStore();

  const addToWishlist = (product) => {
    store.add(product);
  };

  const removeFromWishlist = (id) => {
    store.remove(id);
  };

  const clearWishlist = () => {
    store.clear();
  };

  const isInWishlist = (id) => {
    return store.items.some((p) => p.id === id);
  };

  const wishlist = computed(() => store.items);
  const count = computed(() => store.items.length);

  return {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    count
  };
}
