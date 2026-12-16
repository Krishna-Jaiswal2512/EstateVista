import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  Heart,
  MapPin,
  Scale,
  Search,
  X,
} from 'lucide-react';
import {
  IMG_ATELIER,
  IMG_HERO,
  IMG_SKYLINE_TWILIGHT,
  IMG_VILLA,
  PROPERTIES,
} from '../data/properties';
import { PROJECTS } from '../data/projects';
import { FAQS, MARKET_ARTICLES, TESTIMONIALS } from '../data/editorial';
import { MarketArticle } from '../types/realEstate';
import { formatInrPrice, formatPricePerSqFt, useDocumentMeta } from '../utils/formatters';
import { usePropertyContext } from '../context/PropertyContext';
import { PropertyCard } from '../components/PropertyCard';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';

const TYPOLOGIES = [
  {
    label: 'Urban Apartments',
    subtitle: '1, 2 & 3 BHK residences across Mumbai, Thane, Navi Mumbai & Bengaluru',
    categoryQuery: '3 BHK Apartment',
    startingLabel: 'From ₹96 Lakhs',
  },
  {
    label: 'Luxury Penthouses',
    subtitle: 'Duplex sky residences with private decks and panoramic sea vistas',
    categoryQuery: 'Luxury Penthouse',
    startingLabel: 'From ₹18.50 Cr',
  },
  {
    label: 'Independent Villas',
    subtitle: 'Low-density courtyard homes nestled within mature gated enclaves',
    categoryQuery: 'Independent Villa',
    startingLabel: 'From ₹6.45 Cr',
  },
  {
    label: 'Gated Communities',
    subtitle: 'Vehicle-free landscaped podium living with clubhouses and wellness decks',
    categoryQuery: 'Gated Community Home',
    startingLabel: 'From ₹2.95 Cr',
  },
  {
    label: 'Commercial Offices',
    subtitle: 'LEED-certified Grade-A corporate floor plates in BKC',
    categoryQuery: 'Commercial Office',
    startingLabel: 'From ₹14.20 Cr',
  },
  {
    label: 'Retail & Serviced Plots',
    subtitle: 'Double-height high-street showrooms and FSI-ready villa parcels',
    categoryQuery: 'Residential Plot',
    startingLabel: 'From ₹3.60 Cr',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01.',
    title: 'Define Your Brief',
    description:
      'Filter by micro-market, carpet area, possession timeline, or monthly lease budget across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.',
  },
  {
    step: '02.',
    title: 'Shortlist & Compare',
    description:
      'Save residences to your local wishlist and inspect up to three properties side by side on usable carpet area and cost per sq.ft.',
  },
  {
    step: '03.',
    title: 'Private Viewing & Diligence',
    description:
      'Schedule an accompanied site walkthrough and review floor-plan orientation, surrounding transit, and illustrative reference details.',
  },
  {
    step: '04.',
    title: 'Plan Finance & Close',
    description:
      'Model monthly outflows with our reducing-balance EMI calculator and coordinate documentation with your dedicated advisory partner.',
  },
];

export const HomePage: React.FC = () => {
  useDocumentMeta(
    'EstateVista — Find a Place. Build Your Future.',
    'Luxury residences, independent villas, penthouses, and Grade-A commercial properties across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.'
  );

  const navigate = useNavigate();
  const { wishlistIds, compareIds, isWishlisted, toggleWishlist, isCompared, toggleCompare, openVisitModal } =
    usePropertyContext();

  const [intent, setIntent] = useState<'buy' | 'rent'>('buy');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [activeArticle, setActiveArticle] = useState<MarketArticle | null>(null);

  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 4);
  const marqueeProperty = featuredProperties[0];
  const secondaryFeatured = featuredProperties.slice(1, 4);
  const showcaseProjects = PROJECTS.slice(0, 3);
  const leadArticle = MARKET_ARTICLES[0];
  const secondaryArticles = MARKET_ARTICLES.slice(1, 4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (propertyType) params.set('category', propertyType);
    if (budget) params.set('budget', budget);
    if (bedrooms) params.set('bedrooms', bedrooms);

    const targetPath = intent === 'rent' ? '/rent' : '/buy';
    const qs = params.toString();
    navigate(qs ? `${targetPath}?${qs}` : targetPath);
  };

  return (
    <div>
      {/* 1. Cinematic Hero Section */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMG_HERO}
            alt="Luxury contemporary residential architecture in South Mumbai at twilight"
            eager
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/60 to-[#0F172A]/35" />
        </div>

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-28 lg:pb-24">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6A97D]">
              Mumbai · Thane · Navi Mumbai · Pune · Bengaluru
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,5.4vw,4.5rem)] font-semibold leading-[1.03] text-white">
              Find a Place. Build Your Future.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-2xl">
              Architectural residences, private courtyard villas, and Grade-A workspaces across India’s premier urban corridors—represented with clarity and discretion.
            </p>
          </div>

          {/* Search Panel */}
          <div className="mt-12 bg-white text-[#0F172A] border border-[#E5E0D8] shadow-2xl max-w-5xl">
            <div className="flex items-center justify-between border-b border-[#E5E0D8] px-5 sm:px-7 pt-3.5">
              <div className="flex items-center gap-7" role="tablist" aria-label="Property intent">
                <button
                  type="button"
                  role="tab"
                  aria-selected={intent === 'buy'}
                  onClick={() => {
                    setIntent('buy');
                    setBudget('');
                  }}
                  className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    intent === 'buy'
                      ? 'text-[#0F172A] border-[#8C6D46]'
                      : 'text-[#525B6B] border-transparent hover:text-[#0F172A]'
                  }`}
                >
                  Buy Property
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={intent === 'rent'}
                  onClick={() => {
                    setIntent('rent');
                    setBudget('');
                  }}
                  className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    intent === 'rent'
                      ? 'text-[#0F172A] border-[#8C6D46]'
                      : 'text-[#525B6B] border-transparent hover:text-[#0F172A]'
                  }`}
                >
                  Rent Residence
                </button>
              </div>
              <span className="hidden sm:inline text-xs text-[#525B6B] pb-3.5">
                Sample Demo Portfolio · INR (₹)
              </span>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
            >
              <div>
                <label htmlFor="hero-city" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Location
                </label>
                <select
                  id="hero-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                >
                  <option value="">All Cities</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Thane">Thane</option>
                  <option value="Navi Mumbai">Navi Mumbai</option>
                  <option value="Pune">Pune</option>
                  <option value="Bengaluru">Bengaluru</option>
                </select>
              </div>

              <div>
                <label htmlFor="hero-type" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Property Type
                </label>
                <select
                  id="hero-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                >
                  <option value="">All Types</option>
                  <option value="1 BHK Apartment">1 BHK Apartment</option>
                  <option value="2 BHK Apartment">2 BHK Apartment</option>
                  <option value="3 BHK Apartment">3 BHK Apartment</option>
                  <option value="Luxury Penthouse">Luxury Penthouse</option>
                  <option value="Independent Villa">Independent Villa</option>
                  <option value="Gated Community Home">Gated Community</option>
                  {intent === 'buy' && (
                    <>
                      <option value="Residential Plot">Residential Plot</option>
                      <option value="Commercial Office">Commercial Office</option>
                      <option value="Retail Shop">Retail Shop</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="hero-budget" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  {intent === 'rent' ? 'Monthly Rent' : 'Budget'}
                </label>
                <select
                  id="hero-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                >
                  <option value="">Any Budget</option>
                  {intent === 'buy' ? (
                    <>
                      <option value="under-1.5cr">Up to ₹1.5 Cr</option>
                      <option value="1.5cr-5cr">₹1.5 Cr – ₹5 Cr</option>
                      <option value="5cr-10cr">₹5 Cr – ₹10 Cr</option>
                      <option value="above-10cr">Above ₹10 Cr</option>
                    </>
                  ) : (
                    <>
                      <option value="under-60k">Up to ₹60,000 / mo</option>
                      <option value="60k-1.5l">₹60,000 – ₹1.5 Lakh / mo</option>
                      <option value="above-1.5l">Above ₹1.5 Lakh / mo</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label htmlFor="hero-beds" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                  Bedrooms
                </label>
                <select
                  id="hero-beds"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="1">1+ BHK</option>
                  <option value="2">2+ BHK</option>
                  <option value="3">3+ BHK</option>
                  <option value="4">4+ BHK</option>
                </select>
              </div>

              <button
                type="submit"
                className="h-11 px-5 bg-[#0F172A] hover:bg-[#8C6D46] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>Search Listings</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Utility & Section Index Strip */}
      <section className="bg-[#F2EFE9] border-b border-[#E5E0D8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#0F172A]">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/emi-calculator"
              className="inline-flex items-center gap-1.5 hover:text-[#8C6D46] transition-colors whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>EMI Calculator</span>
            </Link>
            <Link
              to="/wishlist"
              className="inline-flex items-center gap-1.5 hover:text-[#8C6D46] transition-colors whitespace-nowrap"
            >
              <Heart className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>Saved Wishlist ({wishlistIds.length})</span>
            </Link>
            <Link
              to="/compare"
              className="inline-flex items-center gap-1.5 hover:text-[#8C6D46] transition-colors whitespace-nowrap"
            >
              <Scale className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>Compare ({compareIds.length}/3)</span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-[#525B6B]">
            <a href="#featured" className="hover:text-[#0F172A] transition-colors">
              Featured
            </a>
            <span aria-hidden="true">·</span>
            <a href="#typologies" className="hover:text-[#0F172A] transition-colors">
              Typologies
            </a>
            <span aria-hidden="true">·</span>
            <a href="#developments" className="hover:text-[#0F172A] transition-colors">
              Developments
            </a>
            <span aria-hidden="true">·</span>
            <a href="#insights" className="hover:text-[#0F172A] transition-colors">
              Insights
            </a>
            <span aria-hidden="true">·</span>
            <a href="#faq" className="hover:text-[#0F172A] transition-colors">
              FAQ
            </a>
          </div>

          <Link
            to="/sell"
            className="inline-flex items-center gap-1.5 text-[#8C6D46] hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            <span>List or Lease Your Property</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 2. Featured Residences — Asymmetric Editorial Spotlight + 3-Column Row */}
      <section id="featured" className="py-20 lg:py-28 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
              Curated Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F172A]">
              Featured Residences &amp; Estates
            </h2>
          </div>
          <Link
            to="/buy"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A] hover:text-[#8C6D46] transition-colors whitespace-nowrap"
          >
            <span>Explore all properties for sale</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Marquee Spotlight Card */}
        {marqueeProperty && (
          <article className="bg-white border border-[#E5E0D8] hover:border-[#C6A97D] transition-colors grid grid-cols-1 lg:grid-cols-12 items-stretch mb-10 group">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F2EFE9]">
              <Link to={`/properties/${marqueeProperty.slug}`} className="block w-full h-full">
                <SafeImage
                  src={marqueeProperty.images[0]}
                  alt={`${marqueeProperty.title} in ${marqueeProperty.microMarket}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompare(marqueeProperty.id)}
                  className={`inline-flex items-center gap-1.5 px-3 h-9 text-xs font-medium border backdrop-blur-sm cursor-pointer transition-colors ${
                    isCompared(marqueeProperty.id)
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white/95 text-[#0F172A] border-[#E5E0D8] hover:border-[#0F172A]'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isCompared(marqueeProperty.id) ? 'Comparing' : 'Compare'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(marqueeProperty.id)}
                  aria-label="Save marquee property"
                  className={`inline-flex items-center justify-center w-9 h-9 border backdrop-blur-sm cursor-pointer transition-colors ${
                    isWishlisted(marqueeProperty.id)
                      ? 'bg-[#8C6D46] text-white border-[#8C6D46]'
                      : 'bg-white/95 text-[#0F172A] border-[#E5E0D8] hover:border-[#8C6D46]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${isWishlisted(marqueeProperty.id) ? 'fill-current' : ''}`}
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="text-xs text-[#525B6B] flex items-center gap-2">
                  <span className="font-medium text-[#8C6D46]">Marquee Listing</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {marqueeProperty.microMarket}, {marqueeProperty.city}
                  </span>
                </div>

                <Link to={`/properties/${marqueeProperty.slug}`}>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A] group-hover:text-[#8C6D46] transition-colors leading-tight">
                    {marqueeProperty.title}
                  </h3>
                </Link>

                <p className="mt-4 text-sm sm:text-base text-[#525B6B] leading-relaxed">
                  {marqueeProperty.description}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E5E0D8] grid grid-cols-3 gap-4 text-xs tabular-nums">
                  <div>
                    <span className="text-[#525B6B] block">Configuration</span>
                    <span className="font-semibold text-[#0F172A] mt-0.5 block">
                      {marqueeProperty.bedrooms} BHK Duplex
                    </span>
                  </div>
                  <div>
                    <span className="text-[#525B6B] block">Carpet Area</span>
                    <span className="font-semibold text-[#0F172A] mt-0.5 block">
                      {marqueeProperty.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft.
                    </span>
                  </div>
                  <div>
                    <span className="text-[#525B6B] block">Status</span>
                    <span className="font-semibold text-[#0F172A] mt-0.5 block">
                      {marqueeProperty.possessionStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E5E0D8] flex items-center justify-between gap-4">
                <div>
                  <div className="font-display text-3xl font-semibold text-[#0F172A] tabular-nums">
                    {formatInrPrice(marqueeProperty.priceInr, 'buy')}
                  </div>
                  <div className="text-xs text-[#525B6B] tabular-nums">
                    {formatPricePerSqFt(marqueeProperty.priceInr, marqueeProperty.carpetAreaSqFt)}
                  </div>
                </div>

                <Link
                  to={`/properties/${marqueeProperty.slug}`}
                  className="px-5 py-3 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#8C6D46] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Inspect Residence</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Featured Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {secondaryFeatured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* 3. Explore Properties by Typology — Editorial Architectural Index */}
      <section id="typologies" className="py-20 lg:py-24 bg-white border-y border-[#E5E0D8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
                Portfolio Index
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
                Explore by Property Typology
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#525B6B] leading-relaxed">
                From sky-high seafront penthouses and courtyard villas to institutional commercial floor plates, navigate our sample portfolio by asset class.
              </p>
            </div>

            <div className="mt-8 aspect-[4/3] bg-[#F2EFE9] border border-[#E5E0D8] overflow-hidden">
              <SafeImage
                src={IMG_VILLA}
                alt="Contemporary independent courtyard villa in Bengaluru"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] flex flex-col justify-center">
            {TYPOLOGIES.map((item, idx) => (
              <Link
                key={item.label}
                to={`/buy?category=${encodeURIComponent(item.categoryQuery)}`}
                className="group py-5 flex items-center justify-between gap-6 hover:bg-[#F9F8F6] px-3 -mx-3 transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-xs text-[#8C6D46] shrink-0">
                    0{idx + 1}.
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-semibold text-[#0F172A] group-hover:text-[#8C6D46] transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525B6B] mt-0.5 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:inline font-mono text-xs text-[#0F172A] tabular-nums">
                    {item.startingLabel}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#525B6B] group-hover:text-[#8C6D46] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signature Residential Developments */}
      <section id="developments" className="py-20 lg:py-28 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
              Developer Showcase
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              Signature Residential Developments
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A] hover:text-[#8C6D46] transition-colors whitespace-nowrap"
          >
            <span>View all 6 developments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {showcaseProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-[#E5E0D8] hover:border-[#C6A97D] transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F2EFE9]">
                <SafeImage
                  src={project.image}
                  alt={`${project.name} in ${project.microMarket}, ${project.city}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  fallbackTitle={project.name}
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <div className="text-xs text-[#525B6B] flex items-center gap-2 mb-2">
                    <span className="font-medium text-[#8C6D46]">{project.phase}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {project.microMarket}, {project.city}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F172A] group-hover:text-[#8C6D46] transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#525B6B] leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E0D8] space-y-2 text-xs text-[#1E293B]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#525B6B]">Configurations</span>
                    <span className="font-medium text-right">{project.configurations}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#525B6B]">Indicative Range</span>
                    <span className="font-semibold tabular-nums text-right">
                      {project.priceRangeLabel}
                    </span>
                  </div>
                  <div className="pt-3">
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] hover:text-[#8C6D46] transition-colors"
                    >
                      <span>Inspect Project Showcase</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Advisory Discipline & Atelier Lounge */}
      <section id="advisory" className="py-20 lg:py-28 bg-[#0F172A] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="aspect-[4/3] overflow-hidden border border-[#1E293B] bg-[#162038]">
                <SafeImage
                  src={IMG_ATELIER}
                  alt="EstateVista private client advisory lounge with architectural models"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Illustrative Statistics Ledger */}
              <div className="mt-8 pt-8 border-t border-[#1E293B] grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <div className="font-display text-3xl font-semibold text-[#C6A97D] tabular-nums">
                    5 Cities
                  </div>
                  <div className="mt-1 text-[11px] text-[#CBD5E1]">Western &amp; Southern Hubs</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#C6A97D] tabular-nums">
                    ₹1,450 Cr+
                  </div>
                  <div className="mt-1 text-[11px] text-[#CBD5E1]">Sample Portfolio Volume</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#C6A97D] tabular-nums">
                    810+
                  </div>
                  <div className="mt-1 text-[11px] text-[#CBD5E1]">Demo Advisory Closings</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#C6A97D] tabular-nums">
                    14+ Yrs
                  </div>
                  <div className="mt-1 text-[11px] text-[#CBD5E1]">Principal Experience</div>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-[#94A3B8]">
                Note: Portfolio statistics above are illustrative demonstration figures for client presentation.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.12em] text-[#C6A97D]">
                Advisory Discipline
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
                Why Discerning Buyers Choose EstateVista
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                We replace high-volume listing noise with structured architectural evaluation, transparent carpet-area benchmarking, and single-advisor accountability.
              </p>

              <div className="mt-8 divide-y divide-[#1E293B] border-y border-[#1E293B]">
                <div className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#C6A97D] shrink-0">01.</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Usable Carpet Transparency
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      Residences benchmarked on net usable carpet dimensions rather than inflated built-up claims.
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#C6A97D] shrink-0">02.</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Micro-Market Depth
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      Specialists across Worli, BKC, Whitefield, Indiranagar, Koregaon Park, and Palm Beach Road.
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#C6A97D] shrink-0">03.</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Diligence Before Negotiation
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      Structured Occupation Certificate checks, milestone histories, and society NOC reviews upfront.
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#C6A97D] shrink-0">04.</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      End-to-End Lease &amp; Resale Desk
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      One advisory practice covering acquisitions, corporate leasing, and discreet asset divestment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How It Works */}
      <section id="how-it-works" className="py-20 lg:py-24 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
            Client Journey
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
            How EstateVista Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#E5E0D8] pt-8">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step}>
              <div className="font-mono text-sm font-medium text-[#8C6D46]">{item.step}</div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#525B6B] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Client Perspectives */}
      <section id="testimonials" className="py-20 bg-[#F2EFE9] border-y border-[#E5E0D8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
              Client Perspectives (Sample)
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              Trusted by Homebuyers &amp; Family Offices
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="bg-white border border-[#E5E0D8] p-7 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-[15px] text-[#1E293B] leading-relaxed">“{t.quote}”</p>
                <footer className="mt-7 pt-4 border-t border-[#E5E0D8]">
                  <div className="font-sans text-sm font-semibold text-[#0F172A]">{t.name}</div>
                  <div className="text-xs text-[#525B6B] mt-0.5">
                    {t.role} · {t.city}
                  </div>
                  <div className="text-xs text-[#8C6D46] mt-1">{t.propertyType}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Market Insights — Editorial Broadsheet Layout */}
      <section id="insights" className="py-20 lg:py-28 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
            Research &amp; Perspectives
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
            Indian Real Estate Market Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Lead Briefing */}
          {leadArticle && (
            <article className="lg:col-span-6 bg-white border border-[#E5E0D8] hover:border-[#C6A97D] transition-colors group">
              <div className="aspect-[16/10] overflow-hidden bg-[#F2EFE9]">
                <SafeImage
                  src={leadArticle.image}
                  alt={leadArticle.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="text-xs text-[#525B6B] flex items-center gap-2 mb-2">
                  <span className="font-medium text-[#8C6D46]">{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readTime}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] leading-snug">
                  {leadArticle.title}
                </h3>
                <p className="mt-3 text-sm text-[#525B6B] leading-relaxed">
                  {leadArticle.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(leadArticle)}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#8C6D46] transition-colors cursor-pointer"
                >
                  <span>Read Full Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          )}

          {/* Secondary Briefings List */}
          <div className="lg:col-span-6 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
            {secondaryArticles.map((article) => (
              <article key={article.id} className="py-5 first:pt-2 last:pb-2 flex flex-col sm:flex-row gap-5 items-start">
                <div className="w-full sm:w-36 aspect-[4/3] bg-[#F2EFE9] border border-[#E5E0D8] overflow-hidden shrink-0">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-[#525B6B] flex items-center gap-2 mb-1.5">
                    <span className="font-medium text-[#8C6D46]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0F172A] leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#525B6B] leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#8C6D46] transition-colors cursor-pointer"
                  >
                    <span>Read Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ & Architectural Twilight CTA */}
      <section id="faq" className="py-20 bg-white border-t border-[#E5E0D8]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F172A]">
              Clarity Before You Visit
            </h2>
            <p className="mt-3 text-sm text-[#525B6B] leading-relaxed">
              Explore how our demo comparison tools, EMI projections, and private viewing workflows operate.
            </p>

            <div className="mt-8 relative overflow-hidden bg-[#0F172A] text-white p-7">
              <div className="absolute inset-0 opacity-30">
                <SafeImage
                  src={IMG_SKYLINE_TWILIGHT}
                  alt="Mumbai twilight skyline terrace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Ready for a Private Walkthrough?
                </h3>
                <p className="mt-2 text-sm text-[#E2E8F0] leading-relaxed">
                  Connect with an EstateVista advisor in Mumbai, Pune, or Bengaluru to shortlist residences matching your brief.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openVisitModal()}
                    className="px-5 py-2.5 text-sm font-medium text-[#0F172A] bg-white hover:bg-[#C6A97D] transition-colors cursor-pointer"
                  >
                    Schedule a Visit
                  </button>
                  <Link
                    to="/contact"
                    className="px-5 py-2.5 text-sm font-medium text-white border border-white/40 hover:border-white transition-colors"
                  >
                    Contact Advisory
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* Market Insight Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-[2px] p-4"
        >
          <div className="bg-white border border-[#E5E0D8] w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="sticky top-0 float-right w-9 h-9 inline-flex items-center justify-center bg-[#F9F8F6] text-[#0F172A] hover:bg-[#E5E0D8] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs text-[#525B6B] flex items-center gap-2 mb-2">
              <span className="font-medium text-[#8C6D46]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h3 id="article-modal-title" className="font-display text-3xl font-semibold text-[#0F172A]">
              {activeArticle.title}
            </h3>

            <div className="mt-5 aspect-[16/9] overflow-hidden bg-[#F2EFE9]">
              <SafeImage
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-6 bg-[#F9F8F6] border border-[#E5E0D8] p-5">
              <div className="text-xs font-semibold text-[#0F172A] mb-2">Key Takeaways</div>
              <ul className="space-y-1.5 text-sm text-[#1E293B] list-disc pl-5">
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-4 text-sm text-[#1E293B] leading-relaxed">
              {activeArticle.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#525B6B] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8C6D46]" />
                EstateVista Research Briefing (Illustrative)
              </span>
              <Link
                to="/buy"
                onClick={() => setActiveArticle(null)}
                className="px-4 py-2 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B]"
              >
                Browse Listings
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
