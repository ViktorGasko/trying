import { getUsers } from '@/services'
import type { User, userRequest } from '@/types'
import { useQueries, useQuery } from '@tanstack/react-query'

export const useGetUsers = (params: userRequest) => {
  return useQuery<{
    items: User[]
    pagination: { total: number; page: number; pageSize: number }
  }>({
    queryKey: ['users', { ...params }],
    queryFn: async () => {
      const response = await getUsers(params)
      return response
    },
    retry: false,
  })
}

export const useUsersOverviewQueries = () => {
  return useQueries({
    queries: [
      {
        queryKey: ['users', 'all-overview'],
        queryFn: () => getUsers({ page: 1, pageSize: 1 }),
        retry: false,
      },
      {
        queryKey: ['users', 'inactive-overview'],
        queryFn: () => getUsers({ status: 'inactive', page: 1, pageSize: 1 }),
        retry: false,
      },
    ],
  })
}
