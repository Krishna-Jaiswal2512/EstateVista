import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../types/realEstate';

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
            >
              <span className="font-sans text-base font-medium text-[#0F172A] group-hover:text-[#8C6D46] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#525B6B] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#8C6D46]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm text-[#525B6B] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
