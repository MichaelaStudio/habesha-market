import { useCartStore } from "../stores/cart";
import { computed } from "vue";

export function useCart() {
  const cart = useCartStore();

  const add = (product) => {
    cart.addToCart(product);
  };

  const remove = (id) => {
    cart.removeFromCart(id);
  };

  const clear = () => {
    cart.clearCart();
  };

  const items = computed(() => cart.items);
  const total = computed(() => cart.totalPrice);
  const count = computed(() => cart.items.length);

  return {
    add,
    remove,
    clear,
    items,
    total,
    count
  };
}