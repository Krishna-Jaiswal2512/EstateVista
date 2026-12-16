import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, ShieldCheck } from 'lucide-react';
import { AGENTS } from '../data/agents';
import { FAQS } from '../data/editorial';
import { IMG_ATELIER, IMG_SKYLINE_TWILIGHT } from '../data/properties';
import { useDocumentMeta } from '../utils/formatters';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';

const VALUES = [
  {
    number: '01.',
    title: 'Architectural First Principles',
    description:
      'We evaluate natural daylight, acoustic glazing, cross-ventilation, and spatial proportions before marketing copy.',
  },
  {
    number: '02.',
    title: 'Carpet-Area Integrity',
    description:
      'Every comparative sheet benchmarks net usable carpet space and per-sq.ft. cost transparently so buyers compare like for like.',
  },
  {
    number: '03.',
    title: 'Discreet Representation',
    description:
      'From family office commercial acquisitions in BKC to private villa viewings in Whitefield, client confidentiality remains paramount.',
  },
  {
    number: '04.',
    title: 'Lifecycle Accountability',
    description:
      'Our advisors remain engaged from initial site shortlist through home-finance modelling, society NOCs, and handover.',
  },
];

export const AboutPage: React.FC = () => {
  useDocumentMeta(
    'About EstateVista — Indian Real Estate Advisory',
    'Learn about EstateVista’s story, mission, values, leadership team, and architectural approach to Indian residential and commercial real estate.'
  );

  return (
    <div>
      {/* Hero Header */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
              About EstateVista
            </p>
            <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A] leading-tight">
              Advisory Built Around Calm Architectural Judgement
            </h1>
            <p className="mt-4 text-base text-[#1E293B] leading-relaxed">
              Founded to bring clarity and architectural rigour to urban Indian property decisions, EstateVista advises discerning homebuyers, returning NRIs, and corporate occupiers across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.
            </p>
            <p className="mt-3 text-sm text-[#525B6B] leading-relaxed">
              Rather than flooding buyers with thousands of unvetted portals, our specialists curate residences and Grade-A workspaces with verified design quality, clear commuter access, and honest carpet-area benchmarking.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] bg-[#F2EFE9] border border-[#E5E0D8] overflow-hidden">
            <SafeImage
              src={IMG_ATELIER}
              alt="EstateVista private client advisory lounge"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white border-y border-[#E5E0D8] py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="p-8 bg-[#F9F8F6] border border-[#E5E0D8]">
            <Compass className="w-6 h-6 text-[#8C6D46] mb-4" strokeWidth={1.5} />
            <h2 className="font-display text-3xl font-semibold text-[#0F172A]">Our Mission</h2>
            <p className="mt-3 text-sm text-[#1E293B] leading-relaxed">
              To simplify residential and commercial real estate acquisition in India through transparent spatial metrics, disciplined micro-market research, and responsive human advisory.
            </p>
          </div>

          <div className="p-8 bg-[#F9F8F6] border border-[#E5E0D8]">
            <Award className="w-6 h-6 text-[#8C6D46] mb-4" strokeWidth={1.5} />
            <h2 className="font-display text-3xl font-semibold text-[#0F172A]">Our Vision</h2>
            <p className="mt-3 text-sm text-[#1E293B] leading-relaxed">
              To set the benchmark for trustworthy property representation across India’s leading metropolitan corridors—where every recommendation stands up to architectural and financial scrutiny.
            </p>
          </div>
        </div>
      </section>

      {/* Illustrative Statistics */}
      <section className="bg-[#0F172A] text-white py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#C6A97D]">
                Illustrative Portfolio Footprint
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
                EstateVista by the Numbers
              </h2>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Note: Figures below are illustrative demo statistics.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#1E293B] pt-8">
            <div>
              <div className="font-display text-4xl font-semibold text-[#C6A97D] tabular-nums">
                5 Markets
              </div>
              <div className="mt-1.5 text-sm text-[#CBD5E1]">
                Active advisory coverage across Western &amp; Southern India
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-semibold text-[#C6A97D] tabular-nums">
                ₹1,450 Cr+
              </div>
              <div className="mt-1.5 text-sm text-[#CBD5E1]">
                Sample cumulative residential &amp; commercial volume
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-semibold text-[#C6A97D] tabular-nums">
                810+
              </div>
              <div className="mt-1.5 text-sm text-[#CBD5E1]">
                Illustrative family and corporate advisory mandates
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-semibold text-[#C6A97D] tabular-nums">
                18+
              </div>
              <div className="mt-1.5 text-sm text-[#CBD5E1]">
                Curated partner developments across sample phases
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Achievements */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
              Operating Principles
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              Values &amp; Standards
            </h2>
            <div className="mt-6 aspect-[4/3] overflow-hidden border border-[#E5E0D8]">
              <SafeImage
                src={IMG_SKYLINE_TWILIGHT}
                alt="Mumbai coastal twilight skyline from rooftop infinity deck"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 p-4 bg-[#F2EFE9] border border-[#E5E0D8] flex items-start gap-3 text-xs text-[#1E293B]">
              <ShieldCheck className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5" />
              <span>
                All RERA numbers and statistics on this portal are sample demo data intended for presentation only.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map((v) => (
              <div key={v.number} className="p-6 bg-white border border-[#E5E0D8]">
                <span className="font-mono text-xs text-[#8C6D46]">{v.number}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F172A]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-[#525B6B] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Preview */}
      <section className="bg-white border-y border-[#E5E0D8] py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">Leadership</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
                Advisory Principals
              </h2>
            </div>
            <Link
              to="/agents"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A] hover:text-[#8C6D46]"
            >
              <span>View all 6 specialists</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AGENTS.slice(0, 3).map((agent) => (
              <div key={agent.id} className="p-6 bg-[#F9F8F6] border border-[#E5E0D8]">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 bg-[#0F172A] text-white font-display text-lg font-semibold flex items-center justify-center shrink-0">
                    {agent.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                      {agent.name}
                    </h3>
                    <p className="text-xs text-[#8C6D46]">{agent.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#525B6B] leading-relaxed">{agent.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-[#0F172A] mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
    </div>
  );
};
