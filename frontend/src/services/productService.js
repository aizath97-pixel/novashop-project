import { apiRequest } from './api'

export async function getProducts(token) {
  return await apiRequest('/products', {
    method: 'GET',
    token,
  })
}