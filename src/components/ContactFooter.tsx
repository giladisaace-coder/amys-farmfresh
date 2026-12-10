import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Truck,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  buildGeneralWhatsAppUrl,
} from '../data/catalog';
import { CustomerAccount } from '../types';

interface ContactFooterProps {
  customer: CustomerAccount | null;
  deliveryState: string;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  customer,
  deliveryState,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsAppHref = buildGeneralWhatsAppUrl(customer, deliveryState);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <>
      {/* Delivery & Contact Section */}
      <section
        id="delivery"
        className="py-12 sm:py-16 border-t border-[#E4DFD3] bg-[#F5F2EA]"
      >
        <div
          id="contact"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left: Nationwide Delivery & Port Harcourt Base */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#2E6F40]">
                  Port Harcourt Base · Nationwide Delivery
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C241E] tracking-tight">
                  Reliable dispatch across Nigeria
                </h2>
                <p className="text-sm sm:text-base text-[#4A574D] leading-relaxed">
                  Every order is packed fresh at our Port Harcourt facility. We
                  deliver directly across Port Harcourt and arrange dependable
                  waybill dispatch to Lagos, Abuja, Owerri, Enugu, Uyo, Benin,
                  and all 36 states nationwide.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E4DFD3]">
                <div className="space-y-1 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1F4E2B]">
                    <MapPin className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
                    <span>Base Location</span>
                  </div>
                  <p className="text-sm font-medium text-[#1C241E]">
                    Port Harcourt, Nigeria
                  </p>
                </div>

                <div className="space-y-1 pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1F4E2B]">
                    <Truck className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
                    <span>Delivery Scope</span>
                  </div>
                  <p className="text-sm font-medium text-[#1C241E]">
                    Nationwide across Nigeria
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Direct Contact Channels */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-[#E4DFD3] bg-[#FAF8F3] p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#2E6F40]">
                  Contact &amp; Orders
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C241E] tracking-tight">
                  Reach Amy&apos;s FarmFresh directly
                </h2>
                <p className="text-sm sm:text-base text-[#4A574D]">
                  Need wholesale cartons, distributor pricing, or custom delivery
                  arrangements? Message us directly on WhatsApp or by email.
                </p>
              </div>

              <div className="space-y-3">
                {/* WhatsApp / Phone */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4DFD3] bg-[#F5F2EA] p-4">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#2E6F40] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#4A574D]">WhatsApp &amp; Phone</p>
                      <a
                        href={`tel:${WHATSAPP_DISPLAY}`}
                        className="text-sm font-semibold text-[#1C241E] hover:text-[#2E6F40] tabular-nums"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                    </div>
                  </div>
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E6F40] text-xs font-semibold text-white hover:bg-[#1F4E2B] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                {/* Email with mailto + copy */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4DFD3] bg-[#F5F2EA] p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#2E6F40] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#4A574D]">Email Address</p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-sm font-semibold text-[#1C241E] hover:text-[#2E6F40] truncate block"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#FAF8F3] text-xs font-semibold text-[#1C241E] hover:bg-[#EFEAE0] transition-colors whitespace-nowrap"
                    >
                      Send Email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#FAF8F3] text-xs font-semibold text-[#1C241E] hover:bg-[#EFEAE0] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2E6F40]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Social Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl border border-[#E4DFD3] bg-[#F5F2EA] text-sm font-semibold text-[#1C241E] hover:border-[#2E6F40]/40 hover:text-[#1F4E2B] transition-colors"
                  >
                    <span>Facebook · Amy&apos;s FarmFresh</span>
                    <ExternalLink className="w-4 h-4 text-[#4A574D]" aria-hidden="true" />
                  </a>
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-3 rounded-xl border border-[#E4DFD3] bg-[#F5F2EA] text-sm font-semibold text-[#1C241E] hover:border-[#2E6F40]/40 hover:text-[#1F4E2B] transition-colors"
                  >
                    <span>TikTok · @amysfamfresh</span>
                    <ExternalLink className="w-4 h-4 text-[#4A574D]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-semibold text-[#1F4E2B]">
              Amy&apos;s FarmFresh
            </p>
            <p className="text-xs text-[#4A574D]">
              Port Harcourt, Nigeria · Nationwide Delivery Across Nigeria ·{' '}
              <a
                href={`tel:${WHATSAPP_DISPLAY}`}
                className="hover:text-[#1F4E2B] tabular-nums"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#4A574D]">
            <a href="#catalog" className="hover:text-[#1F4E2B]">
              Catalog
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#1F4E2B]"
            >
              {CONTACT_EMAIL}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1F4E2B]"
            >
              Facebook
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1F4E2B]"
            >
              TikTok
            </a>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2E6F40] hover:text-[#1F4E2B]"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
