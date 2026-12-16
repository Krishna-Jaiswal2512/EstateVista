import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { CityLocation, PossessionStatus, PropertyCategory } from '../types/realEstate';
import { useDocumentMeta } from '../utils/formatters';
import { PropertyCard } from '../components/PropertyCard';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'area-desc';

const BUDGET_RANGES: Record<string, { label: string; min: number; max: number }> = {
  'under-1.5cr': { label: 'Up to ₹1.5 Cr', min: 0, max: 15000000 },
  '1.5cr-5cr': { label: '₹1.5 Cr – ₹5 Cr', min: 15000000, max: 50000000 },
  '5cr-10cr': { label: '₹5 Cr – ₹10 Cr', min: 50000000, max: 100000000 },
  'above-10cr': { label: 'Above ₹10 Cr', min: 100000000, max: Infinity },
};

const CITIES: CityLocation[] = ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Bengaluru'];

const CATEGORIES: PropertyCategory[] = [
  '1 BHK Apartment',
  '2 BHK Apartment',
  '3 BHK Apartment',
  'Luxury Penthouse',
  'Independent Villa',
  'Gated Community Home',
  'Residential Plot',
  'Commercial Office',
  'Retail Shop',
];

export const BuyPage: React.FC = () => {
  useDocumentMeta(
    'Buy Properties in India — EstateVista',
    'Browse 1, 2 & 3 BHK apartments, luxury penthouses, independent villas, residential plots, and commercial offices across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') ?? '');
  const [city, setCity] = useState(searchParams.get('city') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? '');
  const [budget, setBudget] = useState(searchParams.get('budget') ?? '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') ?? '');
  const [bathrooms, setBathrooms] = useState(searchParams.get('bathrooms') ?? '');
  const [minArea, setMinArea] = useState(searchParams.get('minArea') ?? '');
  const [possession, setPossession] = useState(searchParams.get('possession') ?? '');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(true);

  const buyProperties = useMemo(() => PROPERTIES.filter((p) => p.intent === 'buy'), []);

  const filteredProperties = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const budgetRule = budget ? BUDGET_RANGES[budget] : null;
    const minBeds = bedrooms ? Number(bedrooms) : 0;
    const minBaths = bathrooms ? Number(bathrooms) : 0;
    const minSqFt = minArea ? Number(minArea) : 0;

    const filtered = buyProperties.filter((p) => {
      if (
        q &&
        !`${p.title} ${p.city} ${p.microMarket} ${p.category} ${p.summary}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (city && p.city !== city) return false;
      if (category && p.category !== category) return false;
      if (budgetRule && (p.priceInr < budgetRule.min || p.priceInr > budgetRule.max)) {
        return false;
      }
      if (minBeds > 0 && p.bedrooms < minBeds) return false;
      if (minBaths > 0 && p.bathrooms < minBaths) return false;
      if (minSqFt > 0 && p.carpetAreaSqFt < minSqFt) return false;
      if (possession && p.possessionStatus !== (possession as PossessionStatus)) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
      if (sortBy === 'area-desc') return b.carpetAreaSqFt - a.carpetAreaSqFt;
      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    });
  }, [
    buyProperties,
    searchTerm,
    city,
    category,
    budget,
    bedrooms,
    bathrooms,
    minArea,
    possession,
    sortBy,
  ]);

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
  if (category) {
    activeFilters.push({
      key: 'category',
      label: `Type: ${category}`,
      clear: () => setCategory(''),
    });
  }
  if (budget && BUDGET_RANGES[budget]) {
    activeFilters.push({
      key: 'budget',
      label: `Budget: ${BUDGET_RANGES[budget].label}`,
      clear: () => setBudget(''),
    });
  }
  if (bedrooms) {
    activeFilters.push({
      key: 'bedrooms',
      label: `${bedrooms}+ BHK`,
      clear: () => setBedrooms(''),
    });
  }
  if (bathrooms) {
    activeFilters.push({
      key: 'bathrooms',
      label: `${bathrooms}+ Bathrooms`,
      clear: () => setBathrooms(''),
    });
  }
  if (minArea) {
    activeFilters.push({
      key: 'minArea',
      label: `${Number(minArea).toLocaleString('en-IN')}+ sq.ft.`,
      clear: () => setMinArea(''),
    });
  }
  if (possession) {
    activeFilters.push({
      key: 'possession',
      label: possession,
      clear: () => setPossession(''),
    });
  }

  const resetAllFilters = () => {
    setSearchTerm('');
    setCity('');
    setCategory('');
    setBudget('');
    setBedrooms('');
    setBathrooms('');
    setMinArea('');
    setPossession('');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      {/* Header */}
      <div className="border-b border-[#E5E0D8] pb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
          Properties for Sale · Sample Portfolio
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
          Buy Residential &amp; Commercial Properties
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525B6B] max-w-2xl leading-relaxed">
          Filter curated apartments, courtyard villas, sky penthouses, plots, and commercial suites across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 bg-white border border-[#E5E0D8] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-[#525B6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by project name, micro-market (e.g. Worli, Whitefield), or type..."
              aria-label="Search properties for sale"
              className="w-full h-11 pl-10 pr-4 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className="h-11 px-4 text-sm font-medium border border-[#E5E0D8] bg-[#F9F8F6] hover:border-[#0F172A] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{filtersOpen ? 'Hide Filters' : 'Show Filters'}</span>
            </button>

            <div className="flex items-center border border-[#E5E0D8] bg-[#F9F8F6]">
              <label htmlFor="buy-sort" className="sr-only">
                Sort properties
              </label>
              <select
                id="buy-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 px-3 text-sm bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="newest">Sort: Newest Listed</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Carpet Area: Largest First</option>
              </select>
            </div>

            <div className="flex items-center border border-[#E5E0D8]" role="group" aria-label="View layout">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`w-11 h-11 inline-flex items-center justify-center cursor-pointer transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-[#525B6B] hover:text-[#0F172A]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`w-11 h-11 inline-flex items-center justify-center cursor-pointer transition-colors ${
                  viewMode === 'list'
                    ? 'bg-[#0F172A] text-white'
                    : 'bg-white text-[#525B6B] hover:text-[#0F172A]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Expanded Filter Controls */}
        {filtersOpen && (
          <div className="mt-5 pt-5 border-t border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="filter-city" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Location
              </label>
              <select
                id="filter-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">All Locations</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-category" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Property Type
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">All Types</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-budget" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Price Range (INR)
              </label>
              <select
                id="filter-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">Any Budget</option>
                {Object.entries(BUDGET_RANGES).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-possession" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Possession Status
              </label>
              <select
                id="filter-possession"
                value={possession}
                onChange={(e) => setPossession(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">All Statuses</option>
                <option value="Ready to Move">Ready to Move</option>
                <option value="Under Construction">Under Construction</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-beds" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Bedrooms
              </label>
              <select
                id="filter-beds"
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">Any</option>
                <option value="1">1+ BHK</option>
                <option value="2">2+ BHK</option>
                <option value="3">3+ BHK</option>
                <option value="4">4+ BHK</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-baths" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Bathrooms
              </label>
              <select
                id="filter-baths"
                value={bathrooms}
                onChange={(e) => setBathrooms(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">Any</option>
                <option value="1">1+ Bathrooms</option>
                <option value="2">2+ Bathrooms</option>
                <option value="3">3+ Bathrooms</option>
                <option value="4">4+ Bathrooms</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-area" className="block text-xs font-medium text-[#525B6B] mb-1.5">
                Minimum Carpet Area
              </label>
              <select
                id="filter-area"
                value={minArea}
                onChange={(e) => setMinArea(e.target.value)}
                className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
              >
                <option value="">Any Area</option>
                <option value="500">500+ sq.ft.</option>
                <option value="1000">1,000+ sq.ft.</option>
                <option value="1500">1,500+ sq.ft.</option>
                <option value="2500">2,500+ sq.ft.</option>
                <option value="3500">3,500+ sq.ft.</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={resetAllFilters}
                className="w-full h-10 px-4 text-xs font-medium text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] bg-[#F9F8F6] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count & Active Interactive Filter Chips */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#525B6B] tabular-nums">
          Showing <strong className="text-[#0F172A] font-semibold">{filteredProperties.length}</strong>{' '}
          {filteredProperties.length === 1 ? 'property' : 'properties'} for sale
        </p>

        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeFilters.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#E5E0D8] hover:border-[#0F172A] text-[#0F172A] cursor-pointer transition-colors"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3 text-[#525B6B]" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Listings Grid / List or Empty State */}
      {filteredProperties.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E5E0D8] p-12 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
            No Matching Properties Found
          </h2>
          <p className="mt-2 text-sm text-[#525B6B] max-w-md mx-auto">
            Your current filter combination returned zero listings. Try broadening your budget, area, or possession criteria.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div
          className={`mt-8 ${
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
              : 'flex flex-col gap-6'
          }`}
        >
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} viewMode={viewMode} />
          ))}
        </div>
      )}
    </div>
  );
};
