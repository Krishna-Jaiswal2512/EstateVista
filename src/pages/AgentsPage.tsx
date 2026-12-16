import React, { useMemo, useState } from 'react';
import { Calendar, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AGENTS } from '../data/agents';
import { IMG_ATELIER } from '../data/properties';
import { CityLocation } from '../types/realEstate';
import { buildWhatsAppUrl, useDocumentMeta } from '../utils/formatters';
import { usePropertyContext } from '../context/PropertyContext';
import { SafeImage } from '../components/SafeImage';

const CITIES: ('All' | CityLocation)[] = [
  'All',
  'Mumbai',
  'Thane',
  'Navi Mumbai',
  'Pune',
  'Bengaluru',
];

const TONE_CLASSES: Record<'navy' | 'bronze' | 'slate', string> = {
  navy: 'bg-[#0F172A] text-[#F9F8F6]',
  bronze: 'bg-[#8C6D46] text-white',
  slate: 'bg-[#334155] text-white',
};

export const AgentsPage: React.FC = () => {
  useDocumentMeta(
    'Real Estate Advisors & Specialists — EstateVista',
    'Connect with EstateVista property specialists across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.'
  );

  const [cityFilter, setCityFilter] = useState<'All' | CityLocation>('All');
  const { openVisitModal } = usePropertyContext();

  const filteredAgents = useMemo(() => {
    if (cityFilter === 'All') return AGENTS;
    return AGENTS.filter((a) => a.cities.includes(cityFilter));
  }, [cityFilter]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#E5E0D8] pb-10">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
            Private Client Advisory
          </p>
          <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
            Meet Our Property Specialists
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#525B6B] max-w-2xl leading-relaxed">
            Every mandate is led by a dedicated micro-market partner experienced in luxury residences, independent estates, corporate leasing, or commercial floor plates.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <label htmlFor="agent-city" className="text-xs font-medium text-[#525B6B]">
              Filter by City:
            </label>
            <select
              id="agent-city"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value as 'All' | CityLocation)}
              className="h-10 px-3 text-sm bg-white border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Markets' : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-5 aspect-[16/10] bg-[#F2EFE9] border border-[#E5E0D8] overflow-hidden">
          <SafeImage
            src={IMG_ATELIER}
            alt="EstateVista advisory consultation room"
            eager
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAgents.map((agent) => (
          <article
            key={agent.id}
            className="bg-white border border-[#E5E0D8] hover:border-[#C6A97D] transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Architectural Editorial Portrait Header */}
              <div className="p-6 bg-[#F9F8F6] border-b border-[#E5E0D8] flex items-center gap-4">
                <div
                  className={`w-16 h-16 font-display text-2xl font-semibold flex items-center justify-center shrink-0 ${
                    TONE_CLASSES[agent.accentTone]
                  }`}
                >
                  {agent.initials}
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
                    {agent.name}
                  </h2>
                  <p className="text-xs font-medium text-[#8C6D46] mt-0.5">{agent.role}</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <div className="text-xs text-[#525B6B]">Specialisation</div>
                  <div className="text-sm font-medium text-[#0F172A] mt-0.5">
                    {agent.specialisation}
                  </div>
                </div>

                <p className="text-sm text-[#525B6B] leading-relaxed">{agent.bio}</p>

                <div className="pt-4 border-t border-[#E5E0D8] space-y-2 text-xs text-[#1E293B]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#525B6B] inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                      Markets
                    </span>
                    <span className="font-medium text-right">{agent.cities.join(' · ')}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#525B6B]">Experience</span>
                    <span className="font-medium tabular-nums">{agent.experienceYears} Years</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#525B6B]">Track Record</span>
                    <span className="font-medium">{agent.transactionsLabel}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#525B6B]">Languages</span>
                    <span className="font-medium text-right">{agent.languages.join(', ')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-4 border-t border-[#E5E0D8] space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${agent.phone.replace(/\s/g, '')}`}
                  className="py-2 px-3 text-xs font-medium text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Call</span>
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="py-2 px-3 text-xs font-medium text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] inline-flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Email</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${agent.name}, I would like to discuss properties in ${agent.cities.join(', ')}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 text-xs font-medium text-[#0F172A] bg-[#F2EFE9] hover:bg-[#E5E0D8] inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openVisitModal({
                      title: `Consultation with ${agent.name}`,
                      location: agent.cities.join(' · '),
                      referenceId: agent.id,
                    })
                  }
                  className="py-2 px-3 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Consult</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
