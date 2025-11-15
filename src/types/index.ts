import '@tanstack/react-router'

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    title?: string
  }
}

export type User = {
  id: number
  firstName: string
  lastName: string
  email: string
  status: string
  createdAt: string
  updatedAt: string
  address: {
    street: string
    city: string
    zip: string
    country: string
  }
  account: {
    balance: number
    currency: string
  }
}

export type userRequest = {
  page: number
  pageSize: number
  sortBy?: string
  direction?: string
  status?: string
  email?: string
}
