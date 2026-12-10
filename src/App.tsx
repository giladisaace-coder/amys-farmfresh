import { useEffect, useState } from 'react';
import { NIGERIAN_STATES } from './data/catalog';
import { CartItem, CustomerAccount, FilterTab } from './types';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCatalog } from './components/ProductCatalog';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';
import { AccountModal } from './components/AccountModal';

const STORAGE_KEYS = {
  CART: 'amys_farmfresh_cart_v1',
  ACCOUNTS: 'amys_farmfresh_accounts_v1',
  ACTIVE_USER_ID: 'amys_farmfresh_active_user_v1',
  DELIVERY_STATE: 'amys_farmfresh_delivery_state_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [accounts, setAccounts] = useState<CustomerAccount[]>(() =>
    readStorage<CustomerAccount[]>(STORAGE_KEYS.ACCOUNTS, [])
  );
  const [activeUserId, setActiveUserId] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.ACTIVE_USER_ID, null)
  );
  const [deliveryState, setDeliveryState] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.DELIVERY_STATE, NIGERIAN_STATES[0])
  );

  const currentCustomer =
    accounts.find((acc) => acc.id === activeUserId) ?? null;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(accounts));
    } catch {
      // Ignore storage quota issues
    }
  }, [accounts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.ACTIVE_USER_ID,
        JSON.stringify(activeUserId)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [activeUserId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.DELIVERY_STATE,
        JSON.stringify(deliveryState)
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [deliveryState]);

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.variantId === newItem.variantId
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(99, item.quantity + newItem.quantity) }
            : item
        );
      }
      return [...prev, newItem];
    });
  };

  const handleUpdateCartQuantity = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const handleSignUp = (
    data: Omit<CustomerAccount, 'id' | 'updatedAt'>
  ): { ok: boolean; error?: string } => {
    const normalizedEmail = data.email.trim().toLowerCase();
    const exists = accounts.some(
      (acc) => acc.email.toLowerCase() === normalizedEmail
    );
    if (exists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please log in instead.',
      };
    }

    const created: CustomerAccount = {
      ...data,
      id: `cust_${Date.now()}`,
      email: normalizedEmail,
      updatedAt: new Date().toISOString(),
    };

    setAccounts((prev) => [...prev, created]);
    setActiveUserId(created.id);
    setDeliveryState(created.state);
    return { ok: true };
  };

  const handleLogin = (
    email: string,
    password: string
  ): { ok: boolean; error?: string } => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail
    );
    if (!matched) {
      return {
        ok: false,
        error: 'No account found for that email. Switch to Sign Up to create one.',
      };
    }
    if (matched.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    setActiveUserId(matched.id);
    setDeliveryState(matched.state);
    return { ok: true };
  };

  const handleUpdateProfile = (updates: Partial<CustomerAccount>) => {
    if (!currentCustomer) return;
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === currentCustomer.id
          ? { ...acc, ...updates, updatedAt: new Date().toISOString() }
          : acc
      )
    );
    if (updates.state) {
      setDeliveryState(updates.state);
    }
  };

  const handleLogout = () => {
    setActiveUserId(null);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1C241E]">
      <Header
        cartCount={totalCartItems}
        customer={currentCustomer}
        deliveryState={deliveryState}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main className="flex-1">
        <HeroBanner
          customer={currentCustomer}
          deliveryState={deliveryState}
          onSelectCategory={setActiveCategory}
        />

        <ProductCatalog
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          deliveryState={deliveryState}
          onChangeDeliveryState={setDeliveryState}
          customer={currentCustomer}
          onAddToCart={handleAddToCart}
        />

        <ContactFooter
          customer={currentCustomer}
          deliveryState={deliveryState}
        />
      </main>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        deliveryState={deliveryState}
        onChangeDeliveryState={setDeliveryState}
        customer={currentCustomer}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        customer={currentCustomer}
        accounts={accounts}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        onUpdateProfile={handleUpdateProfile}
        onLogout={handleLogout}
      />
    </div>
  );
}
