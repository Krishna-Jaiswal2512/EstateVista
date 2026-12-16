import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, Scale, X } from 'lucide-react';
import { usePropertyContext } from '../context/PropertyContext';
import { buildWhatsAppUrl } from '../utils/formatters';

export const FloatingControls: React.FC = () => {
  const [showBackTop, setShowBackTop] = useState(false);
  const { compareIds, compareProperties, removeFromCompare, compareNotice } = usePropertyContext();

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Toast Notice if 3-property compare cap reached */}
      {compareNotice && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A] text-white text-xs px-4 py-2.5 shadow-lg border border-[#1E293B]"
        >
          {compareNotice}
        </div>
      )}

      {/* Compact Compare Tray when properties selected (desktop & mobile) */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-4 z-30 bg-white border border-[#0F172A] shadow-md px-3.5 py-2.5 flex items-center gap-3 max-w-[calc(100vw-130px)]">
          <Scale className="w-4 h-4 text-[#8C6D46] shrink-0" />
          <div className="hidden sm:flex items-center gap-2 overflow-hidden">
            {compareProperties.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1 text-xs bg-[#F2EFE9] text-[#0F172A] px-2 py-1 max-w-[140px]"
              >
                <span className="truncate">{p.title}</span>
                <button
                  type="button"
                  onClick={() => removeFromCompare(p.id)}
                  aria-label={`Remove ${p.title} from comparison`}
                  className="hover:text-red-700 cursor-pointer shrink-0"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <Link
            to="/compare"
            className="text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] px-3 py-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            Compare ({compareIds.length}/3)
          </Link>
        </div>
      )}

      {/* Compact Floating WhatsApp + Back-to-Top Controls */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2">
        {showBackTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 bg-white text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={buildWhatsAppUrl('Hello EstateVista, I would like assistance finding a property.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact EstateVista on WhatsApp"
          className="h-11 px-3.5 bg-[#0F172A] text-white hover:bg-[#8C6D46] shadow-sm inline-flex items-center gap-2 text-xs font-medium transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </>
  );
};
