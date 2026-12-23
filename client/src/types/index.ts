export type ServiceCategory = 'web' | 'design' | 'bots' | 'marketing';

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  description: string;
  basePrice: number;
  durationDays: number;
  features: string[];
  popular?: boolean;
}

export interface CartItem {
  service: ServiceItem;
  isUrgent: boolean; 
}

export interface OrderItem {
  serviceId: string;
  title: string;
  price: number;
  isUrgent: boolean;
}

export type OrderStatus = 'new' | 'in_progress' | 'completed';

export interface Order {
  id: string;
  clientName: string;
  contact: string;
  comment?: string;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  createdAt: string;
}

