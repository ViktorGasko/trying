import type { userRequest } from '@/types'

const API_URL = import.meta.env.VITE_API_URL

export async function getUsers(params: userRequest) {
  const query = new URLSearchParams(params as Record<string, any>).toString()
  const response = await fetch(`${API_URL}/users?${query}`, {
    method: 'GET',
  })
  if (!response.ok) {
    const error = await response.json()
    console.warn(error)
    throw error
  }
  return response.json()
}
