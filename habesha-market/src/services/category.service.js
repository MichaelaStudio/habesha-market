import { apiGet } from "./api";

export const categoryService = {
  getAll: () => apiGet("/categories"),

  getById: (id) => apiGet(`/categories/${id}`)
};