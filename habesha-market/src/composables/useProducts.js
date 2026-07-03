import { ref, onMounted } from "vue";

export function useProducts() {
  const products = ref([]);
  const loading = ref(false);

  const fetchProducts = async () => {
    loading.value = true;

    try {
      const res = await fetch("/data/products.json");
      products.value = await res.json();
    } catch (err) {
      console.log("Error loading products", err);
    } finally {
      loading.value = false;
    }
  };

  onMounted(fetchProducts);

  return {
    products,
    loading,
    fetchProducts
  };
}