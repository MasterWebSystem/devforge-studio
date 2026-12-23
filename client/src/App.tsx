import { useEffect, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import type { CartItem, ServiceItem } from './types';
import { fetchServices } from './api/client';
import { Navbar } from './components/Navbar';
import { ServiceCard } from './components/ServiceCard';
import { CartDrawer } from './components/CartDrawer';
import { AdminPanel } from './components/AdminPanel';

const categories = [
  { id: 'all', label: 'Все услуги' },
  { id: 'web', label: 'Веб-разработка' },
  { id: 'design', label: 'UI/UX Дизайн' },
  { id: 'bots', label: 'Telegram-боты' },
];

export function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'admin'>('catalog');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('devforge_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('devforge_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await fetchServices(category, search);
        setServices(data);
      } finally {
        setLoading(false);
      }
    }, 250); 

    return () => clearTimeout(timer);
  }, [category, search]);

  const handleAddToCart = (service: ServiceItem, isUrgent: boolean) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.service.id === service.id);
      if (exists) {
        return prev.map((item) =>
          item.service.id === service.id ? { service, isUrgent } : item
        );
      }
      return [...prev, { service, isUrgent }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (serviceId: string) => {
    setCart((prev) => prev.filter((item) => item.service.id !== serviceId));
  };
  


  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {activeTab === 'admin' ? (
        <AdminPanel />
      ) : (
        <main className="mx-auto max-w-7xl px-4 py-6 sm:py-12 sm:px-6">
          <section className="mb-8 rounded-2xl border border-slate-800/80 bg-gradient-to-b from-indigo-950/30 via-slate-900/40 to-slate-950 p-5 text-center sm:mb-12 sm:rounded-3xl sm:p-12">
            <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Рассчитайте стоимость digital-продукта за 1 минуту
            </div>
            <h1 className="mx-auto mb-3 max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:mb-4 sm:text-5xl">
              Разработка сайтов, дизайн-систем и{' '}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Telegram-ботов
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-sm text-slate-400 sm:text-base">
              Соберите нужные услуги в интерактивный калькулятор сметы. При заказе от двух услуг
              автоматически применяется пакетная скидка 10%.
            </p>
          </section>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-xl shrink-0 px-4 py-2 text-sm font-medium transition ${
                    category === cat.id
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Поиск услуги..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-900/80 py-2 pr-4 pl-10 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-80 animate-pulse rounded-2xl border border-slate-800 bg-slate-900/40"
                />
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 py-16 text-center text-slate-400">
              По вашему запросу ничего не найдено
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
             {services.map((service, index) => (
  <ServiceCard
    key={service.id}
    service={service}
    index={index}
    isInCart={cart.some((c) => c.service.id === service.id)}
    onAdd={handleAddToCart}
  />
))}

            </div>
          )}
        </main>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={handleRemoveFromCart}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;

