import { apiRequest } from './api'

export async function login(credentials) {
  return await apiRequest('/auth/login', {
    method: 'POST',
    body: credentials,
  })
}