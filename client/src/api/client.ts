import type { Order, OrderItem, OrderStatus, ServiceItem } from '../types';


const API_URL = 'http://localhost:5000/api';

export const fetchServices = async (category: string, search: string): Promise<ServiceItem[]> => {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.append('category', category);
  if (search.trim()) params.append('search', search.trim());

  const res = await fetch(`${API_URL}/services?${params.toString()}`);
  if (!res.ok) throw new Error('Не удалось загрузить каталог услуг');
  return res.json();
};

export const createOrder = async (payload: {
  clientName: string;
  contact: string;
  comment?: string;
  items: OrderItem[];
  totalPrice: number;
}): Promise<Order> => {
  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Ошибка при отправке заявки');
  }
  return res.json();
};

export const fetchOrders = async (): Promise<Order[]> => {
  const res = await fetch(`${API_URL}/orders`);
  if (!res.ok) throw new Error('Не удалось загрузить заявки');
  return res.json();
};

export const patchOrderStatus = async (id: string, status: OrderStatus): Promise<Order> => {
  const res = await fetch(`${API_URL}/orders/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });

  if (!res.ok) throw new Error('Ошибка обновления статуса');
  return res.json();
};

