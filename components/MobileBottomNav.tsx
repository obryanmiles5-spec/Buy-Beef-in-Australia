'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Home, Phone, Layers, Store } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/data';

interface MobileBottomNavProps {
  currentView?: string;
  selectedCategory?: string;
  cartCount: number;
  onNavigate?: (view: string, categoryId?: string) => void;
  onOpenCart: () => void;
}

export default function MobileBottomNav({
  currentView = 'home',
  selectedCategory = 'all',
  cartCount,
  onOpenCart,
}: MobileBottomNavProps) {
  const pathname = usePathname();
  const isHome = pathname ? pathname === '/' : currentView === 'home';
  const isShares = pathname ? pathname === '/shop/beef' : currentView === 'shop' && selectedCategory === 'beef';
  const isShop = pathname ? (pathname === '/shop' || (pathname.startsWith('/shop/') && !isShares)) : currentView === 'shop' && selectedCategory === 'all';

  return (
    <nav
      id="mobile-bottom-navigation"
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAE6DF] lg:hidden shadow-[0_-4px_16px_rgba(0,0,0,0.08)] safe-area-bottom font-sans"
    >
      <div className="grid grid-cols-5 items-center justify-between h-15 px-1 max-w-lg mx-auto">
        {/* 1. Home */}
        <Link
          id="mobile-bottom-home-btn"
          href="/"
          className={`flex flex-col items-center justify-center py-1 min-h-[48px] rounded-sm transition-colors ${
            isHome
              ? 'text-[#7A1F2B] font-bold'
              : 'text-stone-500 hover:text-[#151515]'
          }`}
          aria-label="Home"
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight leading-none">Home</span>
        </Link>

        {/* 2. Shop / Catalog */}
        <Link
          id="mobile-bottom-shop-btn"
          href="/shop"
          className={`flex flex-col items-center justify-center py-1 min-h-[48px] rounded-sm transition-colors ${
            isShop
              ? 'text-[#7A1F2B] font-bold'
              : 'text-stone-500 hover:text-[#151515]'
          }`}
          aria-label="Shop All Cuts"
        >
          <Store className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-tight leading-none">Shop</span>
        </Link>

        {/* 3. Carcase Shares (Direct Feature) */}
        <Link
          id="mobile-bottom-shares-btn"
          href="/shop/beef"
          className={`flex flex-col items-center justify-center py-1 min-h-[48px] rounded-sm transition-colors ${
            isShares
              ? 'text-[#7A1F2B] font-bold'
              : 'text-stone-500 hover:text-[#7A1F2B]'
          }`}
          aria-label="1/4, 1/2 and Full Shares"
        >
          <div className="relative">
            <Layers className="w-5 h-5 mb-0.5 text-[#C7903E]" />
            <span className="absolute -top-1 -right-2 bg-[#7A1F2B] text-white text-[7px] font-bold px-1 rounded-full uppercase leading-tight">
              1/4
            </span>
          </div>
          <span className="text-[10px] tracking-tight leading-none text-[#C7903E] font-medium">Shares</span>
        </Link>

        {/* 4. Call Master Butcher */}
        <a
          id="mobile-bottom-call-btn"
          href={`tel:${BUSINESS_CONFIG.phone}`}
          className="flex flex-col items-center justify-center py-1 min-h-[48px] rounded-sm text-stone-500 hover:text-[#2E6B4D] transition-colors"
          aria-label={`Call Butcher on ${BUSINESS_CONFIG.phone}`}
        >
          <Phone className="w-5 h-5 mb-0.5 text-[#2E6B4D]" />
          <span className="text-[10px] tracking-tight leading-none">Call</span>
        </a>

        {/* 5. Cart */}
        <button
          type="button"
          id="mobile-bottom-cart-btn"
          onClick={onOpenCart}
          className="flex flex-col items-center justify-center py-1 min-h-[48px] rounded-sm text-stone-700 hover:text-[#7A1F2B] relative transition-colors cursor-pointer"
          aria-label={`Cart with ${cartCount} items`}
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-0.5 text-[#7A1F2B]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#7A1F2B] text-white text-[9px] font-bold min-w-[16px] h-4 flex items-center justify-center px-1 rounded-full">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-tight leading-none font-semibold">Cart</span>
        </button>
      </div>
    </nav>
  );
}
