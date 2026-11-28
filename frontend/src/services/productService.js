import { apiRequest } from "./api";

export async function getProducts(token) {
  return await apiRequest("/products", {
    method: "GET",
    token,
  });
}

export async function createProduct(product, token) {
  return await apiRequest("/products", {
    method: "POST",
    body: product,
    token,
  });
}

export async function updateProduct(id, product, token) {
  return await apiRequest(`/products/${id}`, {
    method: "PUT",
    body: product,
    token,
  });
}

export async function deleteProduct(id, token) {
  return await apiRequest(`/products/${id}`, {
    method: "DELETE",
    token,
  });
}
