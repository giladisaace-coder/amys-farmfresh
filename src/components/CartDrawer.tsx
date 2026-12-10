import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  NIGERIAN_STATES,
  buildOrderWhatsAppMessage,
  buildWhatsAppOrderUrl,
  formatNaira,
} from '../data/catalog';
import { CartItem, CustomerAccount } from '../types';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  deliveryState: string;
  onChangeDeliveryState: (state: string) => void;
  customer: CustomerAccount | null;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onOpenAccount: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  deliveryState,
  onChangeDeliveryState,
  customer,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenAccount,
}) => {
  const [streetAddress, setStreetAddress] = useState(customer?.address || '');
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (customer?.address) {
      setStreetAddress(customer.address);
    }
  }, [customer?.address]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPriceNaira * item.quantity,
    0
  );
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const whatsAppUrl = buildWhatsAppOrderUrl({
    items,
    deliveryState,
    deliveryAddress: streetAddress,
    customer,
  });

  const handleCopySummary = async () => {
    const text = buildOrderWhatsAppMessage({
      items,
      deliveryState,
      deliveryAddress: streetAddress,
      customer,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C241E]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F3] h-full flex flex-col border-l border-[#E4DFD3] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E4DFD3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#2E6F40]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-semibold text-[#1C241E]"
            >
              Order Summary
            </h2>
            <span className="text-xs font-medium text-[#4A574D] tabular-nums">
              ({totalUnits})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order summary"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4DFD3] text-[#1C241E] hover:bg-[#F5F2EA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Account / Delivery Info Banner */}
          <div className="rounded-xl border border-[#E4DFD3] bg-[#F5F2EA] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1F4E2B]">
                <User className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
                <span>
                  {customer
                    ? `Signed in as ${customer.name}`
                    : 'Guest WhatsApp Checkout'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAccount();
                }}
                className="text-xs font-semibold text-[#2E6F40] hover:underline cursor-pointer"
              >
                {customer ? 'Edit Profile' : 'Sign In / Save Address'}
              </button>
            </div>

            {customer && (
              <p className="text-xs text-[#4A574D]">
                {customer.phone} · {customer.email}
              </p>
            )}

            <div className="space-y-2.5 pt-1">
              <div>
                <label
                  htmlFor="cart-delivery-state"
                  className="block text-xs font-medium text-[#4A574D] mb-1"
                >
                  Delivery State in Nigeria
                </label>
                <select
                  id="cart-delivery-state"
                  value={deliveryState}
                  onChange={(e) => onChangeDeliveryState(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#FAF8F3] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                >
                  {NIGERIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="cart-street-address"
                  className="block text-xs font-medium text-[#4A574D] mb-1"
                >
                  Street Address / Bustop / Landmark
                </label>
                <input
                  id="cart-street-address"
                  type="text"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="e.g. 14 Aba Road, GRA Phase 2, Port Harcourt"
                  className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#FAF8F3] text-sm text-[#1C241E] placeholder:text-[#4A574D]/60 focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                />
              </div>
            </div>
          </div>

          {/* Items List */}
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-3 border border-dashed border-[#D7D0BF] rounded-2xl bg-[#F5F2EA]/50 px-6">
              <ShoppingBag
                className="w-8 h-8 text-[#4A574D] mx-auto"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="font-display text-lg font-semibold text-[#1C241E]">
                Your order list is empty
              </p>
              <p className="text-sm text-[#4A574D]">
                Add bottles or bulk packs from the catalog to build an itemised
                WhatsApp order.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4A574D]">
                  Selected Items
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#4A574D] hover:text-[#1C241E] underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <ul className="divide-y divide-[#E4DFD3] rounded-xl border border-[#E4DFD3] bg-[#F5F2EA]">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantId}`}
                    className="p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-sm font-semibold text-[#1C241E] truncate">
                          {item.productName}
                        </p>
                        <p className="text-xs text-[#4A574D]">
                          {item.variantLabel} · {formatNaira(item.unitPriceNaira)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.productId, item.variantId)
                        }
                        aria-label={`Remove ${item.productName} ${item.variantLabel}`}
                        className="p-1.5 text-[#4A574D] hover:text-red-700 rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#D7D0BF] bg-[#FAF8F3]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, -1)
                          }
                          className="w-8 h-8 inline-flex items-center justify-center text-[#1C241E] hover:bg-[#EFEAE0] rounded-l-lg cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.variantId, 1)
                          }
                          className="w-8 h-8 inline-flex items-center justify-center text-[#1C241E] hover:bg-[#EFEAE0] rounded-r-lg cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-[#1F4E2B] tabular-nums">
                        {formatNaira(item.unitPriceNaira * item.quantity)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#E4DFD3] bg-[#F5F2EA] space-y-4">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-base font-semibold text-[#1C241E]">
                <span>Estimated Product Total</span>
                <span className="text-xl font-bold text-[#1F4E2B] tabular-nums">
                  {formatNaira(subtotal)}
                </span>
              </div>
              <p className="text-xs text-[#4A574D]">
                Delivery fee for {deliveryState} confirmed directly on WhatsApp.
              </p>
            </div>

            <div className="space-y-2">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-[#D7D0BF] bg-[#FAF8F3] text-xs font-semibold text-[#1C241E] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2E6F40]" aria-hidden="true" />
                    <span>Order Summary Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Itemised Order Text</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
