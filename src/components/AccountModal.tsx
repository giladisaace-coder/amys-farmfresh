import React, { useEffect, useState } from 'react';
import { CheckCircle2, LogOut, MapPin, User, X } from 'lucide-react';
import { NIGERIAN_STATES } from '../data/catalog';
import { CustomerAccount } from '../types';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  customer: CustomerAccount | null;
  accounts: CustomerAccount[];
  onLogin: (email: string, password: string) => { ok: boolean; error?: string };
  onSignUp: (
    data: Omit<CustomerAccount, 'id' | 'updatedAt'>
  ) => { ok: boolean; error?: string };
  onUpdateProfile: (updates: Partial<CustomerAccount>) => void;
  onLogout: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  onClose,
  customer,
  accounts,
  onLogin,
  onSignUp,
  onUpdateProfile,
  onLogout,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [error, setError] = useState<string>('');
  const [savedToast, setSavedToast] = useState<string>('');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Sign up / Edit profile state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState(NIGERIAN_STATES[0]);
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (customer) {
      setName(customer.name);
      setEmail(customer.email);
      setPhone(customer.phone);
      setState(customer.state);
      setAddress(customer.address);
    } else {
      setError('');
      setSavedToast('');
    }
  }, [customer, open]);

  if (!open) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = onLogin(loginEmail.trim(), loginPassword);
    if (!result.ok) {
      setError(result.error || 'Could not log in. Please check your details.');
      return;
    }
    setLoginPassword('');
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      setError('Please complete your name, email, phone/WhatsApp, and delivery address.');
      return;
    }
    if (password.length < 4) {
      setError('Please enter a password with at least 4 characters.');
      return;
    }
    const result = onSignUp({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      state,
      address: address.trim(),
      password,
    });
    if (!result.ok) {
      setError(result.error || 'Account already exists with this email.');
      return;
    }
    setPassword('');
    setSavedToast('Account created & delivery details saved for WhatsApp checkout.');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Name, phone/WhatsApp, and delivery address are required.');
      return;
    }
    onUpdateProfile({
      name: name.trim(),
      phone: phone.trim(),
      state,
      address: address.trim(),
    });
    setSavedToast('Delivery details updated.');
    window.setTimeout(() => setSavedToast(''), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C241E]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-drawer-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F3] h-full flex flex-col border-l border-[#E4DFD3] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E4DFD3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <User className="w-5 h-5 text-[#2E6F40]" aria-hidden="true" />
            <h2
              id="account-drawer-title"
              className="font-display text-xl font-semibold text-[#1C241E]"
            >
              {customer ? 'Customer Account' : 'Account Access'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account drawer"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4DFD3] text-[#1C241E] hover:bg-[#F5F2EA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {customer ? (
            <>
              {/* Signed-in Profile Badge */}
              <div className="rounded-xl border border-[#2E6F40]/25 bg-[#F5F2EA] p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4E2B]">
                    <CheckCircle2 className="w-4 h-4 text-[#2E6F40]" aria-hidden="true" />
                    <span>Signed In</span>
                  </span>
                  <span className="text-xs font-medium text-[#4A574D]">
                    {customer.state}
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-[#1C241E]">
                  {customer.name}
                </p>
                <p className="text-xs text-[#4A574D]">
                  {customer.email} · {customer.phone}
                </p>
              </div>

              {savedToast && (
                <div className="rounded-lg border border-[#2E6F40]/30 bg-[#2E6F40]/10 px-4 py-2.5 text-xs font-medium text-[#1F4E2B]">
                  {savedToast}
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                  {error}
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <p className="text-xs font-semibold text-[#4A574D]">
                  Saved Delivery Details (Auto-filled on WhatsApp Checkout)
                </p>

                <div>
                  <label
                    htmlFor="profile-name"
                    className="block text-xs font-medium text-[#1C241E] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-phone"
                    className="block text-xs font-medium text-[#1C241E] mb-1"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="profile-state"
                    className="block text-xs font-medium text-[#1C241E] mb-1"
                  >
                    Delivery State (Nigeria)
                  </label>
                  <select
                    id="profile-state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                  >
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="profile-address"
                    className="block text-xs font-medium text-[#1C241E] mb-1"
                  >
                    Delivery Address in Nigeria
                  </label>
                  <textarea
                    id="profile-address"
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street name, house/shop number, city, and nearest bus stop"
                    className="w-full px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 min-h-[44px] rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors cursor-pointer"
                >
                  Save Delivery Details
                </button>
              </form>

              <div className="pt-4 border-t border-[#E4DFD3]">
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 min-h-[42px] rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm font-medium text-[#1C241E] hover:bg-[#EAE4D5] transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Log Out</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1">
                <p className="text-sm text-[#4A574D] leading-relaxed">
                  Save your name, phone number, and Nigerian delivery address once
                  for faster one-tap WhatsApp orders.
                </p>
              </div>

              {/* Log In / Sign Up Switcher */}
              <div
                role="tablist"
                aria-label="Account mode"
                className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F5F2EA] border border-[#E4DFD3]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => {
                    setMode('signup');
                    setError('');
                  }}
                  className={`py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-[#2E6F40] text-white'
                      : 'text-[#4A574D] hover:text-[#1C241E]'
                  }`}
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[#2E6F40] text-white'
                      : 'text-[#4A574D] hover:text-[#1C241E]'
                  }`}
                >
                  Log In
                </button>
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                  {error}
                </div>
              )}

              {mode === 'signup' ? (
                <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="signup-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Chidinma Okafor"
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-phone"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="signup-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-state"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Delivery State (Nigeria)
                    </label>
                    <select
                      id="signup-state"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    >
                      {NIGERIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-address"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Delivery Address in Nigeria
                    </label>
                    <textarea
                      id="signup-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address, area, and landmark"
                      className="w-full px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Create Password
                    </label>
                    <input
                      id="signup-password"
                      type="password"
                      required
                      minLength={4}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 4 characters"
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 min-h-[44px] rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors cursor-pointer"
                  >
                    Create Account &amp; Save Address
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-medium text-[#1C241E] mb-1"
                    >
                      Password
                    </label>
                    <input
                      id="login-password"
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#2E6F40]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 min-h-[44px] rounded-lg bg-[#2E6F40] text-sm font-semibold text-white hover:bg-[#1F4E2B] transition-colors cursor-pointer"
                  >
                    Log In
                  </button>

                  {accounts.length > 0 && (
                    <div className="pt-3 border-t border-[#E4DFD3] space-y-2">
                      <p className="text-xs text-[#4A574D]">
                        Saved profile on this browser:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {accounts.map((acc) => (
                          <button
                            key={acc.id}
                            type="button"
                            onClick={() => setLoginEmail(acc.email)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D7D0BF] bg-[#F5F2EA] text-xs font-medium text-[#1C241E] hover:border-[#2E6F40]/50 cursor-pointer"
                          >
                            <MapPin className="w-3 h-3 text-[#2E6F40]" aria-hidden="true" />
                            <span>{acc.email}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </form>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
};
