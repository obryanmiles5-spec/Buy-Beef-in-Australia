'use client';

import Link from 'next/link';
import { BUSINESS_CONFIG } from '@/lib/data';

interface SeoContentSectionProps {
  onNavigate?: (view: string, categoryId?: string) => void;
  onOpenCompliance: (sectionId?: string) => void;
}

export default function SeoContentSection({ onOpenCompliance }: SeoContentSectionProps) {
  return (
    <section
      id="seo-content-section"
      aria-labelledby="seo-article-heading"
      className="py-16 sm:py-24 bg-transparent text-[#151515]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main H2 Header with high contrast over dark butcher background */}
        <div className="text-center mb-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E0AE5C] block mb-2 drop-shadow-xs">
            {BUSINESS_CONFIG.tagline}
          </span>
          <h2
            id="seo-article-heading"
            className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4 drop-shadow-md"
          >
            Buy Australian Wagyu Beef &amp; Prime Cuts Online: Provenance &amp; Cold-Chain Delivery
          </h2>
          <div className="w-16 h-0.5 bg-[#C7903E] mx-auto shadow-sm"></div>
        </div>

        {/* Article Container with High Contrast & Editorial Hierarchy */}
        <div className="bg-white/95 backdrop-blur-xs rounded-sm border border-[#EAE6DF] p-6 sm:p-10 md:p-12 shadow-2xl">
          <article className="prose prose-stone max-w-none">
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              When you decide to <strong>buy Wagyu beef online in Australia</strong>, you expect the uncompromising standards of an artisan butcher shop paired with dependable refrigerated logistics. At{' '}
              <span className="font-semibold text-stone-900">{BUSINESS_CONFIG.businessName}</span>—<em>{BUSINESS_CONFIG.tagline}</em>—our mission is to connect home cooks, pitmasters, and commercial kitchens directly with highly marbled{' '}
              <Link
                href="/shop/beef"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Australian Wagyu beef cuts
              </Link>{' '}
              and pasture-raised Black Angus sourced from NSW 2642 and verified pastoral regions.
            </p>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151515] mt-8 mb-3">
              Farm-Direct Wagyu Beef Steaks &amp; Carcass Shares Online
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              True <strong>Wagyu beef</strong> is prized worldwide for its fine, web-like intramuscular fat that melts at lower temperatures for buttery tenderness and rich umami depth. Explore our butcher reserve of{' '}
              <Link
                href="/product/wagyu-scotch-fillet"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Wagyu beef Scotch Fillet Ribeye (MBS 7+)
              </Link>
              ,{' '}
              <Link
                href="/product/wagyu-striploin-sirloin"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Wagyu beef Striploin &amp; Sirloin steaks
              </Link>
              , and showstopping{' '}
              <Link
                href="/product/wagyu-tomahawk-steak"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                F1 Wagyu beef Tomahawk steaks
              </Link>
              . For households stocking a chest freezer, our nose-to-tail{' '}
              <Link
                href="/product/quarter-f1-wagyu"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                1/4 Wagyu beef carcass shares
              </Link>{' '}
              deliver premium steaks, roasts, briskets, and mince at direct-from-farm value.
            </p>

            <p className="text-sm sm:text-base text-stone-700 leading-relaxed mt-3">
              Alongside our flagship{' '}
              <Link
                href="/shop/beef"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Wagyu beef &amp; Black Angus range
              </Link>
              , you can pair your order with{' '}
              <Link
                href="/shop/lamb"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                pasture-fed lamb cuts
              </Link>
              ,{' '}
              <Link
                href="/shop/pork"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Australian pork carcass shares
              </Link>
              , and{' '}
              <Link
                href="/shop/chicken"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                free-range poultry cartons
              </Link>
              .
            </p>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151515] mt-8 mb-3">
              Verified Wagyu Beef Grading &amp; Industry Standards
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              Our F1 Wagyu cattle genetics and marbling scores follow independent Australian livestock benchmarks. Every carcass is assessed against official{' '}
              <a
                href="https://www.wagyu.org.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2E6B4D] font-semibold underline hover:text-[#1d4733]"
              >
                Australian Wagyu Association (AWA) breed standards
              </a>
              ,{' '}
              <a
                href="https://www.ausmeat.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2E6B4D] font-semibold underline hover:text-[#1d4733]"
              >
                AUS-MEAT Wagyu beef marbling score criteria
              </a>
              , and eating-quality benchmarks set by{' '}
              <a
                href="https://www.mla.com.au/marketing-beef-and-lamb/meat-standards-australia/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2E6B4D] font-semibold underline hover:text-[#1d4733]"
              >
                Meat Standards Australia (MSA)
              </a>
              .
            </p>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151515] mt-8 mb-3">
              Reliable Cold-Chain Fresh Meat Delivery
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              Perishable food requires rigorous logistical discipline. Our <strong>fresh meat delivery</strong> framework relies on strict cold-chain protocols aligned with{' '}
              <a
                href="https://www.foodstandards.gov.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2E6B4D] font-semibold underline hover:text-[#1d4733]"
              >
                Food Standards Australia New Zealand (FSANZ)
              </a>
              . After portioning, Wagyu beef and primal cuts are cryovac vacuum-sealed and packed in insulated cartons with gel ice packs maintaining 0°C–4°C in transit. Review our{' '}
              <button
                type="button"
                onClick={() => onOpenCompliance('delivery-info')}
                className="text-[#2E6B4D] font-semibold underline hover:text-[#1d4733] cursor-pointer"
              >
                Delivery Information &amp; Cold-Chain Policy
              </button>{' '}
              for delivery schedules across NSW, VIC, QLD, ACT, and SA.
            </p>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151515] mt-8 mb-3">
              Commercial Wagyu &amp; Wholesale Meat Supply
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              Beyond domestic kitchens, we act as a dedicated{' '}
              <Link
                href="/wholesale"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                wholesale Wagyu beef &amp; meat supplier
              </Link>{' '}
              catering to steakhouses, restaurants, caterers, and hospitality groups with sub-primal carton buys and scheduled cold-chain dispatch.
            </p>

            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151515] mt-8 mb-3">
              Wagyu Beef Cooking &amp; Storage Guides
            </h3>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              Store fresh Wagyu beef in your refrigerator between 0°C and 4°C, or freeze immediately at -18°C. For internal temperatures, searing times, and cut comparisons, read our{' '}
              <Link
                href="/blog/how-to-choose-the-best-beef-cut-every-meal"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Wagyu beef &amp; steak cut selection guide
              </Link>{' '}
              and{' '}
              <Link
                href="/blog/beef-cooking-temperatures-and-simple-cooking-tips"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                beef cooking temperature chart
              </Link>
              , or reach our butcher desk via our{' '}
              <Link
                href="/contact"
                className="text-[#7A1F2B] font-semibold underline hover:text-[#5A1720]"
              >
                Contact Page
              </Link>{' '}
              and WhatsApp on {BUSINESS_CONFIG.phone}.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
