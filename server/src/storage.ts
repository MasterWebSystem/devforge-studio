import fs from 'fs';
import path from 'path';
import { Order, OrderStatus } from './types';

const DB_PATH = path.join(__dirname, '../orders-db.json');


if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2), 'utf-8');
}

export const getOrders = (): Order[] => {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw) as Order[];
};

export const saveOrder = (order: Order): Order => {
  const orders = getOrders();
  orders.unshift(order); 
  fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2), 'utf-8');
  return order;
};

export const updateOrderStatus = (id: string, status: OrderStatus): Order | null => {
  const orders = getOrders();
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) return null;

  orders[index].status = status;
  fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2), 'utf-8');
  return orders[index];
};

