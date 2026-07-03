import { ref, computed } from "vue";

export function useSearch(items) {
  const query = ref("");

  const results = computed(() => {
    if (!query.value) return items.value;

    return items.value.filter((item) =>
      item.name.toLowerCase().includes(query.value.toLowerCase())
    );
  });

  return {
    query,
    results
  };
}