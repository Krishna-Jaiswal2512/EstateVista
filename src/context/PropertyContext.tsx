import React, { createContext, useContext, useEffect, useState } from 'react';
import { PROPERTIES } from '../data/properties';
import { Property } from '../types/realEstate';

const WISHLIST_STORAGE_KEY = 'estatevista_wishlist_v1';
const COMPARE_STORAGE_KEY = 'estatevista_compare_v1';

interface VisitTarget {
  title: string;
  location?: string;
  referenceId?: string;
}

interface PropertyContextValue {
  wishlistIds: string[];
  compareIds: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  toggleCompare: (id: string) => { added: boolean; limitReached: boolean };
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isCompared: (id: string) => boolean;
  wishlistProperties: Property[];
  compareProperties: Property[];
  visitModalTarget: VisitTarget | null;
  openVisitModal: (target?: VisitTarget) => void;
  closeVisitModal: () => void;
  compareNotice: string | null;
}

const PropertyContext = createContext<PropertyContextValue | undefined>(undefined);

function readStoredIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => readStoredIds(WISHLIST_STORAGE_KEY));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStoredIds(COMPARE_STORAGE_KEY).slice(0, 3)
  );
  const [visitModalTarget, setVisitModalTarget] = useState<VisitTarget | null>(null);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [compareIds]);

  useEffect(() => {
    if (!compareNotice) return;
    const timer = window.setTimeout(() => setCompareNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [compareNotice]);

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isWishlisted = (id: string) => wishlistIds.includes(id);

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((item) => item !== id));
      return { added: false, limitReached: false };
    }
    if (compareIds.length >= 3) {
      setCompareNotice('You can compare up to 3 properties at a time. Remove one to add another.');
      return { added: false, limitReached: true };
    }
    setCompareIds((prev) => [...prev, id]);
    return { added: true, limitReached: false };
  };

  const removeFromCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => setCompareIds([]);

  const isCompared = (id: string) => compareIds.includes(id);

  const wishlistProperties = PROPERTIES.filter((p) => wishlistIds.includes(p.id));
  const compareProperties = PROPERTIES.filter((p) => compareIds.includes(p.id));

  const openVisitModal = (target?: VisitTarget) => {
    setVisitModalTarget(
      target ?? {
        title: 'Private Portfolio Consultation',
        location: 'Mumbai · Pune · Bengaluru',
      }
    );
  };

  const closeVisitModal = () => setVisitModalTarget(null);

  return (
    <PropertyContext.Provider
      value={{
        wishlistIds,
        compareIds,
        toggleWishlist,
        isWishlisted,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        isCompared,
        wishlistProperties,
        compareProperties,
        visitModalTarget,
        openVisitModal,
        closeVisitModal,
        compareNotice,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export function usePropertyContext(): PropertyContextValue {
  const ctx = useContext(PropertyContext);
  if (!ctx) {
    throw new Error('usePropertyContext must be used inside PropertyProvider');
  }
  return ctx;
}
