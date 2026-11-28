import { apiRequest } from './api'

export async function getCategories(token) {
  return await apiRequest('/categories', {
    method: 'GET',
    token,
  })
}