# DevForge Studio — Калькулятор сметы и CRM заявок

Веб-приложение для digital-агентства: клиент может собрать нужные IT-услуги в интерактивную смету, выбрать срочный запуск и отправить заявку, а менеджер — отслеживать заказы и менять их статусы в CRM-панели.

**Live Demo:** https://masterwebsystem.github.io/devforge-studio/

## Архитектура и функционал
- **Frontend (`client/`):** React, TypeScript, Vite, Tailwind CSS, Motion (анимации), Zod (валидация форм).
- **Backend (`server/`):** Node.js, Express, TypeScript, REST API (`GET /api/services`, `POST /api/orders`, `PATCH /api/orders/:id/status`).
- Автоматический расчет пакетной скидки 10% при заказе от 2 услуг и надбавки +30% за срочность.
- Сохранение сметы в `localStorage` и автономный fallback-режим при запуске на статическом хостинге без поднятого сервера.

## Локальный запуск
```bash
# 1. Запуск сервера (порт 5000)
cd server && npm install && npm run dev

# 2. Запуск клиента (порт 5173)
cd client && npm install && npm run dev
```
