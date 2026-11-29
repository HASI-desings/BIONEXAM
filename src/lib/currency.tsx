import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export const USD_RATE = 280; // 1 USD = 280 PKR
export type Currency = 'PKR' | 'USD';

interface Ctx {
  currency: Currency;
  toggle: () => void;
  format: (pkr: number) => string;
}

const CurrencyContext = createContext<Ctx | null>(null);
const KEY = 'bionexam.currency';

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('PKR');

  // hydrate from localStorage (wrapped — may throw in private mode)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'USD' || saved === 'PKR') setCurrency(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(() => {
    setCurrency((c) => {
      const next = c === 'PKR' ? 'USD' : 'PKR';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const format = useCallback(
    (pkr: number) => {
      if (currency === 'USD') {
        const usd = pkr / USD_RATE;
        return `$${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      }
      return `RS ${pkr.toLocaleString('en-US')}`;
    },
    [currency],
  );

  return <CurrencyContext.Provider value={{ currency, toggle, format }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}

/** A small reusable PKR ⇄ USD toggle control. */
export function CurrencyToggle({ className = '' }: { className?: string }) {
  const { currency, toggle } = useCurrency();
  return (
    <button
      className={`currency-toggle ${className}`}
      onClick={toggle}
      aria-label={`Switch currency, currently ${currency}`}
      type="button"
    >
      <span className={currency === 'PKR' ? 'on' : ''}>PKR</span>
      <span className="sep">/</span>
      <span className={currency === 'USD' ? 'on' : ''}>USD</span>
    </button>
  );
}
