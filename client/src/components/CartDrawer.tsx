import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { z } from 'zod';
import { CheckCircle2, Flame, Loader2, Send, Trash2, X } from 'lucide-react';
import type { CartItem, OrderItem } from '../types';
import { createOrder } from '../api/client';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (serviceId: string) => void;
  onClearCart: () => void;
}

const orderSchema = z.object({
  clientName: z.string().min(2, 'Введите имя (минимум 2 символа)'),
  contact: z.string().min(4, 'Укажите телефон или @username в Telegram'),
  comment: z.string().optional(),
});

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onRemove,
  onClearCart,
}) => {
  const [clientName, setClientName] = useState('');
  const [contact, setContact] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
  return () => {
    document.body.style.overflow = '';
  };
}, [isOpen]);


  const calculateItemPrice = (item: CartItem) =>
    item.isUrgent ? Math.round(item.service.basePrice * 1.3) : item.service.basePrice;

  const subtotal = cart.reduce((acc, item) => acc + calculateItemPrice(item), 0);
  const discount = cart.length >= 2 ? Math.round(subtotal * 0.1) : 0;
  const totalPrice = subtotal - discount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = orderSchema.safeParse({ clientName, contact, comment });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const orderItems: OrderItem[] = cart.map((c) => ({
        serviceId: c.service.id,
        title: c.service.title,
        price: calculateItemPrice(c),
        isUrgent: c.isUrgent,
      }));

      const created = await createOrder({
        clientName,
        contact,
        comment,
        items: orderItems,
        totalPrice,
      });

      setSubmittedOrderId(created.id);
      onClearCart();
      setClientName('');
      setContact('');
      setComment('');
    } catch (err: unknown) {
      setErrors({
        form: err instanceof Error ? err.message : 'Неизвестная ошибка при отправке',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmittedOrderId(null);
    onClose();
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex justify-end overflow-hidden bg-black/80"

        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col overflow-x-hidden border-l border-slate-800 bg-slate-900 p-4 shadow-2xl will-change-transform sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold text-white">Калькулятор сметы</h2>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                onClick={handleClose}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {submittedOrderId ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="my-auto flex flex-col items-center text-center"
              >
                <CheckCircle2 className="mb-4 h-16 w-16 text-emerald-400" />
                <h3 className="mb-2 text-xl font-bold text-white">
                  Заявка #{submittedOrderId} принята!
                </h3>
                <p className="mb-6 text-sm text-slate-400">
                  Мы сохранили вашу смету в базе. Вы можете проверить её статус во вкладке «CRM
                  Заявки».
                </p>
                <button
                  onClick={handleClose}
                  className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  Вернуться в каталог
                </button>
              </motion.div>
            ) : cart.length === 0 ? (
              <div className="my-auto text-center text-slate-400">
                <p className="mb-2 text-base font-medium text-slate-300">Смета пока пуста</p>
                <p className="text-sm">
                  Добавьте услуги из каталога, чтобы рассчитать бюджет проекта.
                </p>
              </div>
            ) : (
              <div className="flex flex-1 flex-col justify-between overflow-x-hidden overflow-y-auto pt-4">
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.service.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                        className="flex items-start justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                      >
                        <div className="min-w-0 flex-1 pr-2">
                          <p className="truncate text-sm font-semibold text-white">
                            {item.service.title}
                          </p>
                          <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                            <span>{calculateItemPrice(item).toLocaleString('ru-RU')} ₽</span>
                            {item.isUrgent && (
                              <span className="flex items-center gap-0.5 rounded bg-amber-500/10 px-1.5 py-0.5 text-amber-400">
                                <Flame className="h-3 w-3" /> Срочно
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => onRemove(item.service.id)}
                          className="shrink-0 text-slate-500 transition hover:text-rose-400"
                          title="Удалить"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Подытог:</span>
                      <span>{subtotal.toLocaleString('ru-RU')} ₽</span>
                    </div>
                    {discount > 0 && (
                      <div className="mt-1.5 flex justify-between text-emerald-400">
                        <span>Пакетная скидка (10% от 2 услуг):</span>
                        <span>-{discount.toLocaleString('ru-RU')} ₽</span>
                      </div>
                    )}
                    <div className="mt-3 flex justify-between border-t border-slate-800 pt-2.5 text-base font-bold text-white">
                      <span>Итого:</span>
                      <span>{totalPrice.toLocaleString('ru-RU')} ₽</span>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-3 border-t border-slate-800 pt-4"
                >
                  <div>
                    <input
                      type="text"
                      placeholder="Ваше имя *"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-base text-white placeholder-slate-500 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
                    />
                    {errors.clientName && (
                      <p className="mt-1 text-xs text-rose-400">{errors.clientName}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Telegram (@username) или телефон *"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-base text-white placeholder-slate-500 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
                    />
                    {errors.contact && <p className="mt-1 text-xs text-rose-400">{errors.contact}</p>}
                  </div>

                  <div>
                    <textarea
                      rows={2}
                      placeholder="Комментарий к задаче (необязательно)"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-base text-white placeholder-slate-500 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
                    />
                  </div>

                  {errors.form && <p className="text-xs text-rose-400">{errors.form}</p>}

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    Отправить заявку на оценку
                  </motion.button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

