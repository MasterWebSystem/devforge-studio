import React, { useState } from 'react';
import { Check, Clock, Flame, Plus, Sparkles } from 'lucide-react';
import type { ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  isInCart: boolean;
  onAdd: (service: ServiceItem, isUrgent: boolean) => void;
  index?: number;
}

const categoryLabels: Record<string, string> = {
  web: 'Веб-разработка',
  design: 'UI/UX Дизайн',
  bots: 'Боты и автоматизация',
  marketing: 'Маркетинг',
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  isInCart,
  onAdd,
  index = 0,
}) => {
  const [isUrgent, setIsUrgent] = useState(false);

  const finalPrice = isUrgent ? Math.round(service.basePrice * 1.3) : service.basePrice;
  const finalDays = isUrgent ? Math.max(2, Math.round(service.durationDays * 0.7)) : service.durationDays;

  return (
    <div
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-fade-up group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-4 transition-transform transition-colors duration-200 ease-out hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-slate-900 will-change-transform sm:p-6"
    >
      {service.popular && (
        <div className="absolute -top-3 right-4 flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md sm:right-5 sm:px-3 sm:text-xs">
          <Sparkles className="h-3 w-3" />
          Хит студии
        </div>
      )}

      <div>
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <span className="rounded-md bg-slate-800 px-2.5 py-1 font-medium text-indigo-300">
            {categoryLabels[service.category] || service.category}
          </span>
          <span className="flex shrink-0 items-center gap-1 text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            ~{finalDays} дн.
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-indigo-300 sm:text-xl">
          {service.title}
        </h3>
        <p className="mb-4 text-xs leading-relaxed text-slate-400 sm:mb-5 sm:text-sm">
          {service.description}
        </p>

        <ul className="mb-5 space-y-2 sm:mb-6">
          {service.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-slate-800/80 pt-4">
        <label className="mb-4 flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs transition hover:border-slate-700">
          <span className="flex items-center gap-1.5 text-slate-300">
            <Flame className={`h-4 w-4 shrink-0 ${isUrgent ? 'text-amber-400' : 'text-slate-500'}`} />
            <span>Срочный запуск (+30%)</span>
          </span>
          <input
            type="checkbox"
            checked={isUrgent}
            onChange={(e) => setIsUrgent(e.target.checked)}
            className="h-4 w-4 shrink-0 accent-indigo-600"
          />
        </label>

        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="block text-[11px] text-slate-500 sm:text-xs">Стоимость</span>
            <span className="text-lg font-bold text-white sm:text-xl">
              {finalPrice.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <button
            onClick={() => onAdd(service, isUrgent)}
            className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-transform transition-colors duration-200 active:scale-95 sm:px-4 sm:py-2.5 sm:text-sm ${
              isInCart
                ? 'border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500'
            }`}
          >
            {isInCart ? (
              <>
                <Check className="h-4 w-4" />
                В смете
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Выбрать
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

