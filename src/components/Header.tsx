import React, { useState } from 'react';
import { Menu, ShoppingBag, User, X, MessageCircle } from 'lucide-react';
import { CustomerAccount } from '../types';
import { buildGeneralWhatsAppUrl } from '../data/catalog';

interface HeaderProps {
  cartCount: number;
  customer: CustomerAccount | null;
  deliveryState: string;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  customer,
  deliveryState,
  onOpenCart,
  onOpenAccount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsAppHref = buildGeneralWhatsAppUrl(customer, deliveryState);
  const firstName = customer?.name.trim().split(' ')[0];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1F4E2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E6F40] rounded"
        >
          Amy&apos;s FarmFresh
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A574D]"
        >
          <a
            href="#highlights"
            className="hover:text-[#1F4E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Highlights
          </a>
          <a
            href="#catalog"
            className="hover:text-[#1F4E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Catalog
          </a>
          <a
            href="#delivery"
            className="hover:text-[#1F4E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Delivery
          </a>
          <a
            href="#contact"
            className="hover:text-[#1F4E2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open order summary (${cartCount} items)`}
            className="relative inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border border-[#E4DFD3] bg-[#F5F2EA] text-sm font-medium text-[#1C241E] hover:border-[#2E6F40]/40 hover:bg-[#EFEAE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2E6F40]"
          >
            <ShoppingBag className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
            <span className="hidden sm:inline">Order</span>
            <span className="tabular-nums font-semibold text-[#1F4E2B]">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-lg border border-[#E4DFD3] bg-[#FAF8F3] text-sm font-medium text-[#1C241E] hover:border-[#2E6F40]/40 hover:bg-[#F5F2EA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2E6F40]"
          >
            <User className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
            <span className="max-w-[130px] truncate">
              {customer ? `${firstName} · Signed In` : 'Account'}
            </span>
          </button>

          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4E2B]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Order on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E4DFD3] text-[#1C241E] hover:bg-[#F5F2EA] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4DFD3] bg-[#FAF8F3] px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-1 text-sm font-medium text-[#1C241E]">
            <a
              href="#highlights"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-[#F5F2EA]"
            >
              Highlights
            </a>
            <a
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-[#F5F2EA]"
            >
              Product Catalog
            </a>
            <a
              href="#delivery"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-[#F5F2EA]"
            >
              Nationwide Delivery
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-lg hover:bg-[#F5F2EA]"
            >
              Contact
            </a>
          </nav>
          <div className="pt-2 border-t border-[#E4DFD3] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAccount();
              }}
              className="w-full py-2.5 px-4 rounded-lg border border-[#E4DFD3] bg-[#F5F2EA] text-sm font-medium text-[#1C241E] text-left"
            >
              {customer
                ? `Account: ${customer.name} (${customer.state})`
                : 'Account — Log In / Sign Up'}
            </button>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
