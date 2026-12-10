'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import FeaturedProducts from '@/components/FeaturedProducts';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import StaticParallaxContainer from '@/components/StaticParallaxContainer';
import ReviewSection from '@/components/ReviewSection';
import BlogSection from '@/components/BlogSection';
import SeoContentSection from '@/components/SeoContentSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import DeliveryComplianceModal from '@/components/DeliveryComplianceModal';
import BlueprintCenterModal from '@/components/BlueprintCenterModal';
import CartDrawer from '@/components/CartDrawer';
import MobileBottomNav from '@/components/MobileBottomNav';
import SearchModal from '@/components/SearchModal';
import { Product, CartItem } from '@/lib/types';
import { BUSINESS_CONFIG, CATEGORIES } from '@/lib/data';
import { User } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  // Modals & Drawers State
  const [cartOpen, setCartOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [blueprintModalOpen, setBlueprintModalOpen] = useState(false);
  const [complianceModalOpen, setComplianceModalOpen] = useState(false);
  const [complianceInitialSection, setComplianceInitialSection] = useState<string>('delivery-info');

  // Cart Items State with localStorage sync
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pt_cart_items');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // ignore
        }
      }
    }
    return [
      {
        product: {
          id: 'ribeye-scotch-fillet',
          name: 'Grass-Fed Ribeye (Scotch Fillet)',
          slug: 'grass-fed-ribeye-scotch-fillet',
          category: 'beef',
          subCategory: 'Steaks',
          badge: 'Best Seller',
          shortDescription: 'Tender, juicy Scotch Fillet with natural marbling for maximum steak flavour.',
          fullDescription: 'Hand-selected Australian beef scotch fillet, trimmed to butcher standards. Exceptional tenderness and buttery richness.',
          defaultPrice: '44.90',
          weightOptions: [
            { weight: '500g (2 steaks)', pricePlaceholder: '44.90', serves: '2-3 people' },
            { weight: '1kg (4 steaks)', pricePlaceholder: '86.50', serves: '4-6 people' },
          ],
          stockStatus: 'In Stock',
          originPlaceholder: '[INSERT VERIFIED COUNTRY OF ORIGIN - E.G. 100% AUSTRALIAN BEEF]',
          allergensPlaceholder: 'Nil declared allergens. Pure 100% beef.',
          cutInformation: 'Cube roll primal cut, trimmed fat cover 6mm.',
          storageInstructions: 'Refrigerate immediately between 0°C and 4°C. Freeze if unused within 4 days.',
          cookingSuggestions: 'Bring to room temperature. Sear on high cast-iron skillet for 3 mins each side with butter.',
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
        },
        selectedWeight: '500g (2 steaks)',
        quantity: 1,
        pricePerUnit: '44.90',
      },
    ];
  });

  // Keep cart in sync across routes and tabs
  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem('pt_cart_items');
      if (saved) {
        try {
          setCartItems(JSON.parse(saved));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('pt_cart_updated', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('pt_cart_updated', handleStorage);
    };
  }, []);

  // Cart Operations
  const handleAddToCart = (product: Product, weight: string, quantity: number) => {
    const selectedOption = product.weightOptions.find((w) => w.weight === weight) || product.weightOptions[0];
    const unitPrice = selectedOption.pricePlaceholder;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedWeight === weight
      );
      let updated: CartItem[];
      if (existingIndex > -1) {
        updated = [...prev];
        updated[existingIndex].quantity += quantity;
      } else {
        updated = [
          ...prev,
          {
            product,
            selectedWeight: weight,
            quantity,
            pricePerUnit: unitPrice,
          },
        ];
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('pt_cart_items', JSON.stringify(updated));
        window.dispatchEvent(new Event('pt_cart_updated'));
      }
      return updated;
    });

    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    setCartItems((prev) => {
      let updated: CartItem[];
      if (newQty <= 0) {
        updated = prev.filter((_, i) => i !== index);
      } else {
        updated = [...prev];
        updated[index].quantity = newQty;
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('pt_cart_items', JSON.stringify(updated));
        window.dispatchEvent(new Event('pt_cart_updated'));
      }
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      if (typeof window !== 'undefined') {
        localStorage.setItem('pt_cart_items', JSON.stringify(updated));
        window.dispatchEvent(new Event('pt_cart_updated'));
      }
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pt_cart_items');
      window.dispatchEvent(new Event('pt_cart_updated'));
    }
  };

  const handleOpenCompliance = (sectionId: string = 'delivery-info') => {
    setComplianceInitialSection(sectionId);
    setComplianceModalOpen(true);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Structured Data Schema for Google Indexing & Rich Sitelinks
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ButcherShop',
        '@id': 'https://pastureandtide.com.au/#store',
        name: "Pasture & Tide | Australia's Farm-Direct Wagyu Beef & Artisan Butcher",
        alternateName: 'Pasture & Tide',
        slogan: BUSINESS_CONFIG.tagline,
        url: 'https://pastureandtide.com.au',
        logo: 'https://pastureandtide.com.au/site-logo.svg',
        image: 'https://pastureandtide.com.au/site-logo.svg',
        description: "Australia's farm-direct Wagyu beef and artisan butcher. Buy MB7+ F1 Wagyu beef steaks, Black Angus, carcass shares, lamb, pork, and free-range poultry online.",
        knowsAbout: ['Wagyu beef', 'F1 Wagyu beef', 'Black Angus beef', 'Beef carcass shares', 'Cold-chain meat delivery'],
        telephone: BUSINESS_CONFIG.phone,
        email: BUSINESS_CONFIG.email,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'AU',
          addressRegion: 'NSW',
          postalCode: '2642',
          addressLocality: 'NSW, Australia',
        },
        areaServed: {
          '@type': 'Country',
          name: 'Australia',
        },
        currenciesAccepted: 'AUD',
        priceRange: '$$',
        paymentAccepted: 'Credit Card, Debit Card, Apple Pay, Google Pay, Cryptocurrency',
      },
      {
        '@type': 'WebSite',
        '@id': 'https://pastureandtide.com.au/#website',
        url: 'https://pastureandtide.com.au',
        name: 'Pasture & Tide',
        publisher: {
          '@id': 'https://pastureandtide.com.au/#store',
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://pastureandtide.com.au/shop?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#151515] flex flex-col selection:bg-[#7A1F2B] selection:text-white pb-16 lg:pb-0">
      {/* Sitewide JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Global Header with Sticky Mega-Menu & Banner */}
      <Header
        currentView="home"
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
        onOpenCompliance={handleOpenCompliance}
        onOpenBlueprint={() => setBlueprintModalOpen(true)}
      />

      {/* Main Homepage Content */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero onOpenCompliance={handleOpenCompliance} />

        {/* 2. Shop by Category Grid */}
        <CategoryGrid />

        {/* 3. Featured Meat Cuts */}
        <FeaturedProducts
          onAddToCart={handleAddToCart}
          onOpenCompliance={handleOpenCompliance}
        />

        {/* 4. Why Choose Us & 5. How It Works (Static background on scroll ending at "What Customers Say") */}
        <StaticParallaxContainer
          id="why-choose-us-static-parallax-container"
          bgImageUrl="/why-choose-bg.jpg"
          webpUrl="/why-choose-bg.webp"
          altText="Why Customers Choose Our Online Butcher - Premium Australian MSA Beef, Wagyu & Carcass Shares"
        >
          {/* 4. Why Choose Us / Trust Badges */}
          <WhyChooseUs onOpenCompliance={handleOpenCompliance} />

          {/* 5. How It Works (3-Step Ordering & Cold Chain) */}
          <HowItWorks onOpenCompliance={handleOpenCompliance} />
        </StaticParallaxContainer>

        {/* 6. Reviews & Social Proof - "What Customers Say" (static background ends here) */}
        <ReviewSection />

        {/* 7. Blog / Recipes & Storage Guides */}
        <BlogSection />

        {/* 8. SEO Rich Content & 9. Homepage FAQs (Static background on scroll ending at Footer) */}
        <StaticParallaxContainer
          id="seo-faq-static-parallax-container"
          bgImageUrl="/how-to-buy-beef-bg.jpg"
          altText="How to Buy Beef Online in Australia: Quality, Convenience & Cold-Chain Delivery"
        >
          {/* 8. SEO Rich Content (Buy Beef Online Australia) */}
          <SeoContentSection onOpenCompliance={handleOpenCompliance} />

          {/* 9. Homepage FAQs */}
          <FaqSection onOpenCompliance={handleOpenCompliance} />
        </StaticParallaxContainer>
      </main>

      {/* Global Footer */}
      <Footer
        onOpenCompliance={handleOpenCompliance}
        onOpenBlueprint={() => setBlueprintModalOpen(true)}
      />

      {/* 1. Cart Drawer with Multi-step Checkout */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOpenCompliance={handleOpenCompliance}
      />

      {/* 2. Delivery & Food Safety Compliance Hub Modal */}
      {complianceModalOpen && (
        <DeliveryComplianceModal
          initialSectionId={complianceInitialSection}
          onClose={() => setComplianceModalOpen(false)}
        />
      )}

      {/* 3. SEO & Spec Architecture Center Modal */}
      <BlueprintCenterModal
        isOpen={blueprintModalOpen}
        onClose={() => setBlueprintModalOpen(false)}
      />

      {/* 4. Quick Search Modal with dynamic filtering & grid layout */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectProduct={(prod) => {
          setSearchModalOpen(false);
          router.push(`/product/${prod.id}`);
        }}
        onAddToCart={handleAddToCart}
        onNavigateToShop={(term, category) => {
          setSearchModalOpen(false);
          if (category) {
            const cat = CATEGORIES.find((c) => c.id === category || c.slug === category);
            router.push(`/shop/${cat?.slug || category}${term ? `?q=${encodeURIComponent(term)}` : ''}`);
          } else {
            router.push(`/shop${term ? `?q=${encodeURIComponent(term)}` : ''}`);
          }
        }}
      />

      {/* 5. Customer Account Login Placeholder Modal */}
      {accountModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 border border-stone-200 animate-fade-in text-stone-900 text-center">
            <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-3 text-stone-700">
              <User className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold mb-1">Customer Portal</h3>
            <p className="text-xs text-stone-500 mb-6">
              Access your previous meat delivery orders, invoice history, and saved Australian shipping postcodes.
            </p>

            <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl font-mono text-xs text-stone-600 mb-6">
              [CUSTOMER ACCOUNT AUTHENTICATION / SIGN IN PORTAL]
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setAccountModalOpen(false)}
                className="w-full py-2.5 bg-[#7A1F2B] text-white font-semibold text-xs rounded-lg hover:bg-[#5F1721]"
              >
                Continue as Guest
              </button>
              <Link
                href="/wholesale"
                onClick={() => setAccountModalOpen(false)}
                className="block w-full py-2 bg-stone-100 text-stone-700 font-semibold text-xs rounded-lg hover:bg-stone-200 text-center"
              >
                Trade / Wholesale Account Login
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Quick Navigation Bar */}
      <MobileBottomNav
        currentView="home"
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
      />
    </div>
  );
}
