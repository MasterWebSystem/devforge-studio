import type { Order, OrderItem, OrderStatus, ServiceItem } from '../types';

const API_URL = 'http://localhost:5000/api';

const fallbackServices: ServiceItem[] = [
  {
    id: 'srv-landing',
    title: 'Продающий Landing Page',
    category: 'web',
    description: 'Разработка высококонверсионного одностраничного сайта с уникальным дизайном и анимациями.',
    basePrice: 45000,
    durationDays: 10,
    popular: true,
    features: ['Адаптив под все устройства', 'Базовая SEO-оптимизация', 'Интеграция форм с Telegram', 'Высокая скорость по PageSpeed'],
  },
  {
    id: 'srv-ecommerce',
    title: 'Интернет-магазин под ключ',
    category: 'web',
    description: 'Полноценный e-commerce проект с каталогом, фильтрацией, корзиной и онлайн-оплатой.',
    basePrice: 120000,
    durationDays: 25,
    popular: true,
    features: ['Личный кабинет покупателя', 'Подключение эквайринга', 'Синхронизация с 1С / МойСклад', 'Админ-панель управления'],
  },
  {
    id: 'srv-uiux',
    title: 'UI/UX Дизайн веб-сервиса',
    category: 'design',
    description: 'Проектирование пользовательских сценариев, прототипирование и отрисовка дизайн-системы в Figma.',
    basePrice: 55000,
    durationDays: 12,
    features: ['Анализ конкурентов', 'Интерактивный прототип', 'UI-кит для разработчиков', 'Адаптивные макеты (Desktop + Mobile)'],
  },
  {
    id: 'srv-tg-bot',
    title: 'Telegram-бот / Mini App',
    category: 'bots',
    description: 'Автоматизация продаж, записи клиентов или полноценное веб-приложение внутри Telegram.',
    basePrice: 35000,
    durationDays: 7,
    popular: true,
    features: ['Прием платежей внутри TG', 'Интеграция с вашей CRM', 'Рассылки и аналитика', 'Развертывание на сервере'],
  },
  {
    id: 'srv-corporate',
    title: 'Корпоративный портал',
    category: 'web',
    description: 'Многостраничный сайт компании с блогом, кейсами, вакансиями и удобной CMS.',
    basePrice: 85000,
    durationDays: 18,
    features: ['Удобная админка для контента', 'Мультиязычность (RU/EN)', 'Интеграция с аналитикой', 'Защита от спама'],
  },
  {
    id: 'srv-branding',
    title: 'Брендинг и айдентика',
    category: 'design',
    description: 'Создание визуального образа IT-продукта или студии: логотип, шрифты, цвета, гайдлайн.',
    basePrice: 40000,
    durationDays: 9,
    features: ['3 концепции логотипа', 'Подбор фирменной палитры', 'Оформление соцсетей', 'Брендбук в PDF'],
  },
];

const isLocalhost =
  window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

export const fetchServices = async (category: string, search: string): Promise<ServiceItem[]> => {
  if (isLocalhost) {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'all') params.append('category', category);
      if (search.trim()) params.append('search', search.trim());

      const res = await fetch(`${API_URL}/services?${params.toString()}`);
      if (res.ok) return await res.json();
    } catch {
      // Переходим на резервные данные
    }
  }

  let result = [...fallbackServices];
  if (category && category !== 'all') {
    result = result.filter((item) => item.category === category);
  }
  if (search.trim()) {
    const q = search.toLowerCase().trim();
    result = result.filter(
      (item) => item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
    );
  }
  return result;
};

export const createOrder = async (payload: {
  clientName: string;
  contact: string;
  comment?: string;
  items: OrderItem[];
  totalPrice: number;
}): Promise<Order> => {
  if (isLocalhost) {
    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return await res.json();
    } catch {
      // Переходим на сохранение в localStorage
    }
  }

  const newOrder: Order = {
    id: `ORD-${Date.now().toString().slice(-5)}`,
    ...payload,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  const existing: Order[] = JSON.parse(localStorage.getItem('devforge_orders') || '[]');
  localStorage.setItem('devforge_orders', JSON.stringify([newOrder, ...existing]));
  return newOrder;
};

export const fetchOrders = async (): Promise<Order[]> => {
  if (isLocalhost) {
    try {
      const res = await fetch(`${API_URL}/orders`);
      if (res.ok) return await res.json();
    } catch {
      // Переходим на чтение из localStorage
    }
  }

  return JSON.parse(localStorage.getItem('devforge_orders') || '[]');
};

export const patchOrderStatus = async (id: string, status: OrderStatus): Promise<Order> => {
  if (isLocalhost) {
    try {
      const res = await fetch(`${API_URL}/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) return await res.json();
    } catch {
      // Переходим на обновление в localStorage
    }
  }

  const orders: Order[] = JSON.parse(localStorage.getItem('devforge_orders') || '[]');
  const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
  localStorage.setItem('devforge_orders', JSON.stringify(updated));
  return updated.find((o) => o.id === id)!;
};
