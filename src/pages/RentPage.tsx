import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, RotateCcw, Search, X } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { CityLocation, FurnishingType } from '../types/realEstate';
import { useDocumentMeta } from '../utils/formatters';
import { PropertyCard } from '../components/PropertyCard';

type RentSortOption = 'newest' | 'rent-asc' | 'rent-desc' | 'area-desc';

const RENT_BUDGETS: Record<string, { label: string; min: number; max: number }> = {
  'under-60k': { label: 'Up to ₹60,000 / mo', min: 0, max: 60000 },
  '60k-1.5l': { label: '₹60,000 – ₹1.5 Lakh / mo', min: 60000, max: 150000 },
  'above-1.5l': { label: 'Above ₹1.5 Lakh / mo', min: 150000, max: Infinity },
};

const CITIES: CityLocation[] = ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Bengaluru'];

export const RentPage: React.FC = () => {
  useDocumentMeta(
    'Rent Luxury Residences — EstateVista',
    'Explore turnkey furnished and semi-furnished rental apartments across Mumbai, Navi Mumbai, Pune, and Bengaluru with transparent security deposits.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') ?? '');
  const [city, setCity] = useState(searchParams.get('city') ?? '');
  const [budget, setBudget] = useState(searchParams.get('budget') ?? '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') ?? '');
  const [furnishing, setFurnishing] = useState(searchParams.get('furnishing') ?? '');
  const [sortBy, setSortBy] = useState<RentSortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const rentProperties = useMemo(() => PROPERTIES.filter((p) => p.intent === 'rent'), []);

  const filteredRentals = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const budgetRule = budget ? RENT_BUDGETS[budget] : null;
    const minBeds = bedrooms ? Number(bedrooms) : 0;

    const filtered = rentProperties.filter((p) => {
      if (
        q &&
        !`${p.title} ${p.city} ${p.microMarket} ${p.category} ${p.summary}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (city && p.city !== city) return false;
      if (budgetRule && (p.priceInr < budgetRule.min || p.priceInr > budgetRule.max)) {
        return false;
      }
      if (minBeds > 0 && p.bedrooms < minBeds) return false;
      if (furnishing && p.furnishing !== (furnishing as FurnishingType)) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'rent-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'rent-desc') return b.priceInr - a.priceInr;
      if (sortBy === 'area-desc') return b.carpetAreaSqFt - a.carpetAreaSqFt;
      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    });
  }, [rentProperties, searchTerm, city, budget, bedrooms, furnishing, sortBy]);

  const activeFilters: { key: string; label: string; clear: () => void }[] = [];
  if (searchTerm.trim()) {
    activeFilters.push({
      key: 'q',
      label: `Search: "${searchTerm.trim()}"`,
      clear: () => setSearchTerm(''),
    });
  }
  if (city) {
    activeFilters.push({ key: 'city', label: `City: ${city}`, clear: () => setCity('') });
  }
  if (budget && RENT_BUDGETS[budget]) {
    activeFilters.push({
      key: 'budget',
      label: RENT_BUDGETS[budget].label,
      clear: () => setBudget(''),
    });
  }
  if (bedrooms) {
    activeFilters.push({ key: 'bedrooms', label: `${bedrooms}+ BHK`, clear: () => setBedrooms('') });
  }
  if (furnishing) {
    activeFilters.push({
      key: 'furnishing',
      label: furnishing,
      clear: () => setFurnishing(''),
    });
  }

  const resetAll = () => {
    setSearchTerm('');
    setCity('');
    setBudget('');
    setBedrooms('');
    setFurnishing('');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="border-b border-[#E5E0D8] pb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
          Corporate &amp; Family Leases · Sample Portfolio
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
          Rent Curated Residences
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525B6B] max-w-2xl leading-relaxed">
          Inspect monthly lease rates, security deposits, furnishing grades, and possession availability—then schedule an accompanied private viewing.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 bg-white border border-[#E5E0D8] p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
          <div className="lg:col-span-2">
            <label htmlFor="rent-search" className="block text-xs font-medium text-[#525B6B] mb-1.5">
              Keyword or Neighbourhood
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#525B6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="rent-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Worli, Indiranagar, Baner..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="rent-city" className="block text-xs font-medium text-[#525B6B] mb-1.5">
              Location
            </label>
            <select
              id="rent-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
            >
              <option value="">All Cities</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rent-budget" className="block text-xs font-medium text-[#525B6B] mb-1.5">
              Monthly Rent
            </label>
            <select
              id="rent-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
            >
              <option value="">Any Budget</option>
              {Object.entries(RENT_BUDGETS).map(([key, val]) => (
                <option key={key} value={key}>
                  {val.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rent-furnishing" className="block text-xs font-medium text-[#525B6B] mb-1.5">
              Furnishing
            </label>
            <select
              id="rent-furnishing"
              value={furnishing}
              onChange={(e) => setFurnishing(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
            >
              <option value="">Any</option>
              <option value="Fully Furnished">Fully Furnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
            </select>
          </div>

          <div>
            <label htmlFor="rent-beds" className="block text-xs font-medium text-[#525B6B] mb-1.5">
              Bedrooms
            </label>
            <select
              id="rent-beds"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
            >
              <option value="">Any</option>
              <option value="1">1+ BHK</option>
              <option value="2">2+ BHK</option>
              <option value="3">3+ BHK</option>
            </select>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#525B6B] tabular-nums">
            Showing <strong className="text-[#0F172A] font-semibold">{filteredRentals.length}</strong>{' '}
            {filteredRentals.length === 1 ? 'rental residence' : 'rental residences'}
          </p>

          <div className="flex items-center gap-3">
            {activeFilters.length > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="h-10 px-3 text-xs font-medium text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

            <select
              aria-label="Sort rental listings"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as RentSortOption)}
              className="h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:outline-none cursor-pointer"
            >
              <option value="newest">Sort: Newest</option>
              <option value="rent-asc">Rent: Low to High</option>
              <option value="rent-desc">Rent: High to Low</option>
              <option value="area-desc">Area: Largest First</option>
            </select>

            <div className="flex items-center border border-[#E5E0D8]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`w-10 h-10 inline-flex items-center justify-center cursor-pointer ${
                  viewMode === 'grid' ? 'bg-[#0F172A] text-white' : 'bg-white text-[#525B6B]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`w-10 h-10 inline-flex items-center justify-center cursor-pointer ${
                  viewMode === 'list' ? 'bg-[#0F172A] text-white' : 'bg-white text-[#525B6B]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {activeFilters.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#E5E0D8] hover:border-[#0F172A] text-[#0F172A] cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3 text-[#525B6B]" />
            </button>
          ))}
        </div>
      )}

      {filteredRentals.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E5E0D8] p-12 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
            No Matching Rental Homes
          </h2>
          <p className="mt-2 text-sm text-[#525B6B]">
            Adjust your city, monthly budget, or furnishing preference to view available sample leases.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] cursor-pointer"
          >
            Reset Rental Filters
          </button>
        </div>
      ) : (
        <div
          className={`mt-8 ${
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 gap-8'
              : 'flex flex-col gap-6'
          }`}
        >
          {filteredRentals.map((property) => (
            <PropertyCard key={property.id} property={property} viewMode={viewMode} />
          ))}
        </div>
      )}
    </div>
  );
};
