import React from 'react';
import { motion } from 'motion/react';
import { Code2, LayoutDashboard, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  activeTab: 'catalog' | 'admin';
  setActiveTab: (tab: 'catalog' | 'admin') => void;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-2.5 py-2.5 sm:gap-2 sm:px-6 sm:py-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab('catalog')}
          className="flex min-w-0 shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2.5"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20 sm:h-10 sm:w-10 sm:rounded-xl">
            <Code2 className="h-4 w-4 text-white sm:h-6 sm:w-6" />
          </div>
          <div className="min-w-0">
            <span className="text-sm font-bold tracking-tight text-white min-[380px]:text-base sm:text-lg">
              DevForge<span className="hidden text-indigo-400 min-[380px]:inline">.studio</span>
            </span>
            <p className="hidden text-[11px] text-slate-400 sm:block">
              Digital &amp; Product Engineering
            </p>
          </div>
        </motion.div>

        <nav className="flex shrink-0 items-center gap-1 sm:gap-3">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`relative rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors min-[380px]:px-2.5 min-[380px]:text-xs sm:px-3.5 sm:py-2 sm:text-sm ${
              activeTab === 'catalog' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {activeTab === 'catalog' && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-lg bg-slate-800"
              />
            )}
            Услуги
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`relative flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors min-[380px]:px-2.5 min-[380px]:text-xs sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-sm ${
              activeTab === 'admin' ? 'text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {activeTab === 'admin' && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-lg bg-slate-800"
              />
            )}
            <LayoutDashboard className="h-3.5 w-3.5 text-indigo-400 sm:h-4 sm:w-4" />
            <span>CRM</span>
          </button>

          {activeTab === 'catalog' && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenCart}
              className="relative flex items-center gap-1 rounded-lg bg-indigo-600 px-2 py-1.5 text-[11px] font-semibold text-white shadow-lg shadow-indigo-600/25 transition-colors hover:bg-indigo-500 min-[380px]:px-3 min-[380px]:text-xs sm:gap-1.5 sm:rounded-xl sm:px-4 sm:py-2 sm:text-sm"
            >
              <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Смета</span>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-indigo-600 sm:h-5 sm:w-5 sm:text-xs"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          )}
        </nav>
      </div>
    </header>
  );
};

