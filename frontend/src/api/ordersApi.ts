import axios from 'axios'
import type { CreateOrderRequest, Order } from '../types/order'

const api = axios.create({ baseURL: '/api/orders' })

export async function listOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>('/')
  return data
}

export async function getOrder(id: number | string): Promise<Order> {
  const { data } = await api.get<Order>(`/${id}`)
  return data
}

export async function createOrder(req: CreateOrderRequest): Promise<Order> {
  const { data } = await api.post<Order>('/', req)
  return data
}
