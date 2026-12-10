import React, { useState } from 'react';
import {
  Bell,
  Check,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react';
import {
  FILTER_TABS,
  NIGERIAN_STATES,
  PRODUCTS,
  buildRestockAlertWhatsAppUrl,
  buildWhatsAppOrderUrl,
  formatNaira,
} from '../data/catalog';
import { CustomerAccount, FilterTab, Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCatalogProps {
  activeCategory: FilterTab;
  onSelectCategory: (category: FilterTab) => void;
  deliveryState: string;
  onChangeDeliveryState: (state: string) => void;
  customer: CustomerAccount | null;
  onAddToCart: (params: {
    productId: string;
    productName: string;
    variantId: string;
    variantLabel: string;
    unitPriceNaira: number;
    quantity: number;
  }) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  activeCategory,
  onSelectCategory,
  deliveryState,
  onChangeDeliveryState,
  customer,
  onAddToCart,
}) => {
  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeCategory === 'All') return true;
    return product.filterGroup === activeCategory;
  });

  return (
    <section id="catalog" className="py-12 sm:py-16 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Delivery State Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4DFD3]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#2E6F40]">
              Product Catalog · Single Bottles &amp; Bulk Packs
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1C241E] tracking-tight">
              Cleaning &amp; hygiene essentials
            </h2>
            <p className="text-sm sm:text-base text-[#4A574D]">
              Choose a bottle size or bulk carton on any product card to view exact
              Naira pricing, add to your order list, or check out immediately on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 shrink-0">
            <label
              htmlFor="catalog-delivery-state"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A574D] whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
              <span>Delivery Location:</span>
            </label>
            <select
              id="catalog-delivery-state"
              value={deliveryState}
              onChange={(e) => onChangeDeliveryState(e.target.value)}
              className="min-h-[40px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm font-medium text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
            >
              {NIGERIAN_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="py-6 flex items-center justify-between gap-4 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#F5F2EA] border border-[#E4DFD3]"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(tab)}
                  className={`px-4 py-2 min-h-[38px] rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E6F40] text-white shadow-xs'
                      : 'text-[#4A574D] hover:text-[#1C241E] hover:bg-[#FAF8F3]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <p className="hidden sm:block text-xs text-[#4A574D] tabular-nums whitespace-nowrap">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              deliveryState={deliveryState}
              customer={customer}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProductCardProps {
  product: Product;
  deliveryState: string;
  customer: CustomerAccount | null;
  onAddToCart: ProductCatalogProps['onAddToCart'];
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  deliveryState,
  customer,
  onAddToCart,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const lineTotal = selectedVariant ? selectedVariant.priceNaira * quantity : 0;

  const quickWhatsAppUrl = selectedVariant
    ? buildWhatsAppOrderUrl({
        items: [
          {
            productId: product.id,
            productName: product.name,
            variantId: selectedVariant.id,
            variantLabel: selectedVariant.label,
            unitPriceNaira: selectedVariant.priceNaira,
            quantity,
          },
        ],
        deliveryState,
        deliveryAddress: customer?.address,
        customer,
      })
    : '#';

  const restockAlertUrl = buildRestockAlertWhatsAppUrl(
    product.name,
    customer,
    deliveryState
  );

  const handleAdd = () => {
    if (!selectedVariant || !product.inStock) return;
    onAddToCart({
      productId: product.id,
      productName: product.name,
      variantId: selectedVariant.id,
      variantLabel: selectedVariant.label,
      unitPriceNaira: selectedVariant.priceNaira,
      quantity,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border bg-[#F5F2EA] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${
        product.inStock
          ? 'border-[#E4DFD3] hover:border-[#2E6F40]/35'
          : 'border-[#E4DFD3] bg-[#F5F2EA]/75'
      }`}
    >
      <div>
        {/* 4:3 Studio Visual Frame */}
        <div className="relative aspect-[4/3] w-full border-b border-[#E4DFD3] overflow-hidden">
          <ProductVisual
            product={product}
            isBulkSelected={Boolean(selectedVariant?.isBulk)}
          />
          {!product.inStock && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1C241E] text-[#FAF8F3] text-xs font-semibold">
              <AlertCircle className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>Out of Stock</span>
            </div>
          )}
        </div>

        {/* Card Content */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#4A574D]">
              <span className="font-medium text-[#2E6F40]">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{product.subtitle}</span>
              <span className="ml-auto font-medium tabular-nums">
                {product.inStock
                  ? `${product.variants.length} options`
                  : 'Out of Stock'}
              </span>
            </div>

            <h3 className="font-display text-xl font-semibold text-[#1C241E] leading-snug">
              {product.name}
            </h3>

            <p className="text-sm text-[#4A574D] leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.inStock && selectedVariant ? (
            <>
              {/* Size / Pack Selector */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs font-medium text-[#4A574D]">
                  <span>Select Size / Pack</span>
                  <span className="text-[#1F4E2B] font-semibold tabular-nums">
                    Unit: {formatNaira(selectedVariant.priceNaira)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {product.variants.map((variant) => {
                    const active = variant.id === selectedVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-3 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#2E6F40] bg-[#FAF8F3] text-[#1F4E2B]'
                            : 'border-[#E4DFD3] bg-[#FAF8F3]/60 text-[#4A574D] hover:border-[#2E6F40]/40 hover:text-[#1C241E]'
                        }`}
                      >
                        <div className="text-xs font-semibold leading-tight truncate">
                          {variant.label}
                        </div>
                        <div className="text-xs tabular-nums mt-0.5 font-medium text-[#1C241E]">
                          {formatNaira(variant.priceNaira)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-[#E4DFD3] bg-[#FAF8F3] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#1C241E]">
                Currently Out of Stock
              </p>
              <p className="text-xs text-[#4A574D] leading-relaxed">
                Direct ordering is paused while we bottle our next Port Harcourt
                batch. Tap below to request a WhatsApp restock notice.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-[#E4DFD3]/70 bg-[#F5F2EA]">
        {product.inStock && selectedVariant ? (
          <div className="space-y-3 pt-2">
            {/* Quantity + Calculated Total */}
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center rounded-lg border border-[#D7D0BF] bg-[#FAF8F3]">
                <button
                  type="button"
                  aria-label={`Decrease ${product.name} quantity`}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 inline-flex items-center justify-center text-[#1C241E] hover:bg-[#EFEAE0] rounded-l-lg cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#1C241E]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase ${product.name} quantity`}
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  className="w-9 h-9 inline-flex items-center justify-center text-[#1C241E] hover:bg-[#EFEAE0] rounded-r-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-right">
                <span className="block text-[11px] text-[#4A574D]">Total</span>
                <span className="text-lg font-bold text-[#1F4E2B] tabular-nums">
                  {formatNaira(lineTotal)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-lg border border-[#2E6F40] bg-[#FAF8F3] text-xs sm:text-sm font-semibold text-[#1F4E2B] hover:bg-[#EAE4D5] transition-colors whitespace-nowrap cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Order</span>
                  </>
                )}
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] rounded-lg bg-[#2E6F40] text-xs sm:text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order Now</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full py-2.5 min-h-[42px] rounded-lg border border-[#D7D0BF] bg-[#EAE4D5]/60 text-xs sm:text-sm font-semibold text-[#4A574D] cursor-not-allowed"
            >
              Out of Stock — Ordering Disabled
            </button>
            <a
              href={restockAlertUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#2E6F40]/40 bg-[#FAF8F3] text-xs sm:text-sm font-semibold text-[#1F4E2B] hover:bg-[#2E6F40] hover:text-white transition-colors whitespace-nowrap"
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              <span>Restock Alert via WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
};
