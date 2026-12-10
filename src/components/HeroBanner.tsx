import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Truck,
  PackageCheck,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { CustomerAccount, FilterTab } from '../types';
import { buildGeneralWhatsAppUrl } from '../data/catalog';

interface HeroSlide {
  id: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  summary: string;
  highlightNote: string;
  ctaLabel: string;
  targetCategory: FilterTab;
  image?: string;
  secondaryImage?: string;
  video?: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'handwash-soap',
    tabLabel: 'Handwash & Liquid Soap',
    kicker: 'Port Harcourt Crafted · Single & Bulk Packs',
    headline: 'Everyday hygiene essentials made for cleaner Nigerian homes.',
    summary:
      'Gentle moisturizing handwash and high-lather multi-purpose liquid soap formulated for kitchens, washrooms, schools, and businesses. Order single bottles or wholesale packs directly via WhatsApp.',
    highlightNote: 'Handwash from ₦1,500 · Liquid Soap from ₦800',
    ctaLabel: 'Browse Handwash & Soap',
    targetCategory: 'Handwash',
    image: '/assets/aistudio/IMG-20261209-WA0032_f08cd1c9.jpg',
    secondaryImage: '/assets/aistudio/IMG-20261209-WA0030_3231b6aa.jpg',
    imageAlt: "Amy's FarmFresh Handwash pump bottles and multi-purpose liquid soap bottles",
  },
  {
    id: 'freshness-bleach',
    tabLabel: 'Home Freshness & Bleach',
    kicker: 'Crisp Aromas · Deep Cleaning Power',
    headline: 'Long-lasting air fresheners and concentrated bleach packs.',
    summary:
      'Keep living rooms, linens, and tiled spaces inviting and sanitized. Available in convenient 250ml and 500ml sprays plus bulk 6-pack, 12-pack, and concentrated bleach bundles.',
    highlightNote: 'Air Freshener from ₦1,250 · Bleach from ₦2,500',
    ctaLabel: 'Explore Freshness & Bleach',
    targetCategory: 'Air Freshener',
    video: '/assets/aistudio/VID-20261209-WA0033_180d6ea1.mp4',
    secondaryImage: '/assets/aistudio/file_0000000095fc81f49655ee7bd8870023_9ea577d5.png',
    imageAlt: "Amy's FarmFresh Air Freshener spray and Concentrated Bleach bottle",
  },
  {
    id: 'nationwide-delivery',
    tabLabel: 'Port Harcourt & Nationwide',
    kicker: 'Port Harcourt Base · All 36 States & FCT',
    headline: 'Dispatched from Port Harcourt to every state in Nigeria.',
    summary:
      'Same-day dispatch within Port Harcourt and reliable inter-state waybill delivery to Lagos, Abuja, Owerri, Enugu, Uyo, Benin, and nationwide. Save your address once for instant WhatsApp checkout.',
    highlightNote: 'Bulk Carton Orders · Direct WhatsApp Confirmation',
    ctaLabel: 'View Delivery & Catalog',
    targetCategory: 'Liquid Soap',
    image: '/assets/aistudio/IMG-20261209-WA0029_fbd4a425.jpg',
    imageAlt: "Amy's FarmFresh bulk 4-litre multi-purpose liquid soap containers in Port Harcourt",
  },
];

interface HeroBannerProps {
  customer: CustomerAccount | null;
  deliveryState: string;
  onSelectCategory: (category: FilterTab) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  customer,
  deliveryState,
  onSelectCategory,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeSlide = HERO_SLIDES[activeIndex];
  const whatsAppHref = buildGeneralWhatsAppUrl(customer, deliveryState);

  const handleBrowse = () => {
    onSelectCategory(activeSlide.targetCategory);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="highlights"
      className="border-b border-[#E4DFD3] bg-[#FAF8F3]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-10 sm:pb-12">
        {/* Slide / Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E4DFD3]">
          <div
            role="tablist"
            aria-label="Featured highlights"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F5F2EA] border border-[#E4DFD3]"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2E6F40] text-white shadow-xs'
                      : 'text-[#4A574D] hover:text-[#1C241E] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {slide.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-medium text-[#4A574D] tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <button
              type="button"
              aria-label="Previous highlight"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                )
              }
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4DFD3] bg-[#F5F2EA] text-[#1C241E] hover:border-[#2E6F40]/40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next highlight"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
              }
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4DFD3] bg-[#F5F2EA] text-[#1C241E] hover:border-[#2E6F40]/40 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#2E6F40]">
                {activeSlide.kicker}
              </p>
              <h1
                className="font-display font-semibold text-[#1C241E] tracking-tight leading-[1.12] max-w-xl"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                {activeSlide.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#4A574D] leading-relaxed max-w-xl">
                {activeSlide.summary}
              </p>
            </div>

            <div className="space-y-5 pt-2">
              <p className="text-sm font-medium text-[#1F4E2B] tabular-nums">
                {activeSlide.highlightNote}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleBrowse}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[#2E6F40]/30 bg-[#F5F2EA] text-sm font-semibold text-[#1F4E2B] hover:bg-[#EAE4D5] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {activeSlide.video ? (
              <div className="grid grid-cols-2 gap-4 h-[340px] sm:h-[400px]">
                <div className="relative h-full rounded-2xl overflow-hidden border border-[#E4DFD3] bg-[#F5F2EA]">
                  <video
                    src={activeSlide.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label="Amy's FarmFresh Air Freshener spray video"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#1C241E]/85 via-[#1C241E]/35 to-transparent">
                    <p className="text-xs font-semibold text-[#FAF8F3]">
                      Air Freshener · 500ml &amp; 250ml
                    </p>
                  </div>
                </div>
                {activeSlide.secondaryImage && (
                  <div className="relative h-full rounded-2xl overflow-hidden border border-[#E4DFD3] bg-[#F5F2EA]">
                    <img
                      src={activeSlide.secondaryImage}
                      alt="Amy's FarmFresh Concentrated Bleach 100ml bottle"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#1C241E]/85 via-[#1C241E]/35 to-transparent">
                      <p className="text-xs font-semibold text-[#FAF8F3]">
                        Concentrated Bleach · 100ml &amp; 12-Pack
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : activeSlide.image ? (
              <div className="relative h-[340px] sm:h-[400px] rounded-2xl overflow-hidden border border-[#E4DFD3] bg-[#F5F2EA]">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                {activeSlide.secondaryImage && (
                  <div className="hidden sm:block absolute bottom-4 right-4 w-36 h-44 rounded-xl overflow-hidden border-2 border-[#FAF8F3] shadow-lg bg-[#FAF8F3]">
                    <img
                      src={activeSlide.secondaryImage}
                      alt="Amy's FarmFresh Multi-Purpose Liquid Soap range"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#1C241E]/80 via-[#1C241E]/35 to-transparent">
                  <p className="text-sm font-medium text-[#FAF8F3]">
                    {activeSlide.tabLabel} · Port Harcourt, Nigeria
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* 4-Column Assurance Strip */}
        <div className="mt-8 pt-6 border-t border-[#E4DFD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#2E6F40] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1C241E]">Port Harcourt Base</p>
              <p className="text-xs text-[#4A574D] mt-0.5">
                Freshly bottled batches with consistent quality control
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#2E6F40] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1C241E]">Nationwide Delivery</p>
              <p className="text-xs text-[#4A574D] mt-0.5">
                Fast local dispatch &amp; waybill shipping across Nigeria
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <PackageCheck className="w-5 h-5 text-[#2E6F40] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1C241E]">Single &amp; Bulk Packs</p>
              <p className="text-xs text-[#4A574D] mt-0.5">
                Flexible sizes from 100ml singles to 20-pack cartons
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#2E6F40] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1C241E]">Direct WhatsApp Order</p>
              <p className="text-xs text-[#4A574D] mt-0.5">
                Instant itemised checkout straight to +2347073535423
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
