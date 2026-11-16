export type Product = {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  stockQuantity: number;
  specifications: Record<string, string>;
  active: boolean;
  demo?: boolean;
};
export type Address = { _id: string; label: string; fullName: string; line1: string; line2?: string; city: string; state?: string; postalCode: string; country: string; phone?: string; isDefault?: boolean };
export type User = { _id: string; email: string; name?: string; role: 'customer' | 'admin' };
export type Order = { _id: string; orderNumber: string; userId: string; items: { productId: string; name: string; sku: string; quantity: number; unitPrice: number }[]; subtotal: number; total: number; status: string; shippingAddress: Record<string, string>; paymentMethod: string; createdAt: string };
const base = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${base}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    cache: "no-store",
  });
  if (!res.ok)
    throw new Error(
      (await res.json().catch(() => null))?.message || "Request failed",
    );
  if (res.status === 204) return undefined as T;
  return res.json();
}
export const api = {
  products: (query = "") =>
    request<{
      products: Product[];
      total: number;
      page: number;
      pages: number;
    }>(`/products${query}`),
  product: (slug: string) => request<Product>(`/products/${slug}`),
  login: (data: unknown) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  register: (data: unknown) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request<User>('/me'),
  updateMe: (data: unknown) => request<User>('/me', { method: 'PATCH', body: JSON.stringify(data) }),
  addresses: () => request<Address[]>('/addresses'),
  createAddress: (data: unknown) => request<Address>('/addresses', { method: 'POST', body: JSON.stringify(data) }),
  updateAddress: (id: string, data: unknown) => request<Address>(`/addresses/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteAddress: (id: string) => request<void>(`/addresses/${id}`, { method: 'DELETE' }),
  orders: () => request<Order[]>('/orders'),
  order: (id: string) => request<Order>(`/orders/${id}`),
  createOrder: (data: unknown) => request<Order>('/orders', { method: 'POST', body: JSON.stringify(data) }),
  adminDashboard: () => request<{ products: number; customers: number; orders: number; revenue: number; pendingOrders: number }>('/admin/dashboard'),
  adminProducts: () => request<Product[]>('/admin/products'),
  adminProduct: (id: string) => request<Product>(`/admin/products/${id}`),
  createProduct: (data: unknown) => request<Product>('/admin/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id: string, data: unknown) => request<Product>(`/admin/products/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteProduct: (id: string) => request<void>(`/admin/products/${id}`, { method: 'DELETE' }),
  adminCustomers: () => request<User[]>('/admin/customers'),
  adminCustomer: (id: string) => request<{ customer: User; orders: Order[] }>(`/admin/customers/${id}`),
  adminOrders: () => request<Order[]>('/admin/orders'),
  adminOrder: (id: string) => request<Order>(`/admin/orders/${id}`),
  updateOrderStatus: (id: string, status: string) => request<Order>(`/admin/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};
