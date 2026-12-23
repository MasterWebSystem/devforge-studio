import React, { useEffect, useState } from 'react';
import { Clock, Flame, Loader2, RefreshCw } from 'lucide-react';
import type { Order, OrderStatus } from '../types';
import { fetchOrders, patchOrderStatus } from '../api/client';

const statusConfig: Record<OrderStatus, { label: string; color: string }> = {
  new: { label: 'Новая', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
  in_progress: { label: 'В работе', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
  completed: { label: 'Завершена', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
};

export const AdminPanel: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrders(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id: string, newStatus: OrderStatus) => {
    const updated = await patchOrderStatus(id, newStatus);
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">CRM Панель менеджера</h1>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Все заявки сохраняются на Express-сервере и доступны для управления статусами
          </p>
        </div>
        <button
          onClick={loadOrders}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800 active:scale-95 sm:w-auto sm:py-2"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Обновить
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400 sm:p-12">
          Заявок пока нет. Оформите тестовый заказ во вкладке «Услуги и смета»!
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 transition hover:border-slate-700 sm:p-6"
            >
              <div className="mb-4 flex flex-col justify-between gap-3 border-b border-slate-800 pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="font-mono text-xs font-bold text-indigo-400 sm:text-sm">
                      #{order.id}
                    </span>
                    <span className="text-base font-bold text-white sm:text-lg">
                      {order.clientName}
                    </span>
                    <span className="break-all rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                      {order.contact}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    {new Date(order.createdAt).toLocaleString('ru-RU')}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-800/60 pt-3 sm:justify-end sm:border-0 sm:pt-0">
                  <span className="text-base font-bold text-white sm:text-lg">
                    {order.totalPrice.toLocaleString('ru-RU')} ₽
                  </span>

                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold focus:outline-none ${
                      statusConfig[order.status].color
                    }`}
                  >
                    <option value="new" className="bg-slate-900 text-white">
                      Новая
                    </option>
                    <option value="in_progress" className="bg-slate-900 text-white">
                      В работе
                    </option>
                    <option value="completed" className="bg-slate-900 text-white">
                      Завершена
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {order.items.map((item, i) => (
                  <span
                    key={i}
                    className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-slate-300"
                  >
                    <span>{item.title}</span>
                    <span>—</span>
                    <b>{item.price.toLocaleString('ru-RU')} ₽</b>
                    {item.isUrgent && <Flame className="h-3.5 w-3.5 shrink-0 text-amber-400" />}
                  </span>
                ))}
              </div>

              {order.comment && (
                <p className="mt-3 break-words rounded-lg bg-slate-950/50 p-3 text-xs text-slate-400">
                  Комментарий: {order.comment}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

