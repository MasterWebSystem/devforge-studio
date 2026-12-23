import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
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
  }
];

