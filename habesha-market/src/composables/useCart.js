import { useCartStore } from "../stores/cart";
import { computed } from "vue";

export function useCart() {
  const cart = useCartStore();

  const items = computed(() => cart.items);
  const total = computed(() => cart.totalPrice);
  const count = computed(() => cart.itemCount);

  return {
    add: (product) => cart.addToCart(product),
    remove: (id) => cart.removeFromCart(id),
    clear: () => cart.clearCart(),
    items,
    total,
    count
  };
}
