import { ref, onMounted } from "vue";

export function useProducts() {
  const products = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchProducts = async () => {
    loading.value = true;
    error.value = null;

    try {
      const res = await fetch("/data/products.json");
      if (!res.ok) {
        throw new Error(`Failed to load products (${res.status} ${res.statusText})`);
      }
      products.value = await res.json();
    } catch (err) {
      error.value = err;
      console.error("Error loading products", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    fetchProducts().catch(() => {
      // Error is already captured in `error` for the UI to react to.
    });
  });

  return {
    products,
    loading,
    error,
    fetchProducts
  };
}
