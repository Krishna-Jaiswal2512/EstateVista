import { useEffect } from 'react';

export const DEMO_WHATSAPP_NUMBER = '919820000000';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encoded}`;
}

export function formatInrPrice(amount: number, intent: 'buy' | 'rent' = 'buy'): string {
  if (intent === 'rent') {
    if (amount >= 100000) {
      const lakhs = amount / 100000;
      return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} Lakh / mo`;
    }
    return `₹${amount.toLocaleString('en-IN')} / mo`;
  }

  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `₹${crores % 1 === 0 ? crores.toFixed(0) : crores.toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)} Lakhs`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatInrExact(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatPricePerSqFt(price: number, areaSqFt: number): string {
  if (!areaSqFt || areaSqFt <= 0) return '—';
  const perSqFt = Math.round(price / areaSqFt);
  return `₹${perSqFt.toLocaleString('en-IN')} / sq.ft.`;
}

export function useDocumentMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
