import { apiGet } from "./api";

export const productService = {
  getAll: () => apiGet("/products"),

  getById: (id) => apiGet(`/products/${id}`),

  getByCategory: (category) =>
    apiGet(`/products?category=${category}`)
};