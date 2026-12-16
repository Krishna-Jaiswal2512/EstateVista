import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Scale, Trash2, X } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { usePropertyContext } from '../context/PropertyContext';
import { formatInrPrice, formatPricePerSqFt, useDocumentMeta } from '../utils/formatters';
import { SafeImage } from '../components/SafeImage';

export const ComparePage: React.FC = () => {
  useDocumentMeta(
    'Compare Properties Side by Side — EstateVista',
    'Compare up to three residential or commercial properties on price, carpet area, cost per sq.ft., possession status, and amenities.'
  );

  const { compareProperties, removeFromCompare, clearCompare, toggleCompare } =
    usePropertyContext();

  const availableSuggestions = PROPERTIES.filter(
    (p) => !compareProperties.some((cp) => cp.id === p.id)
  ).slice(0, 4);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="border-b border-[#E5E0D8] pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
            Side-by-Side Evaluation
          </p>
          <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
            Compare Properties ({compareProperties.length}/3)
          </h1>
          <p className="mt-2 text-sm text-[#525B6B]">
            Inspect up to three listings side by side across price, carpet efficiency, configuration, and amenities.
          </p>
        </div>

        {compareProperties.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0F172A] border border-[#E5E0D8] bg-white hover:border-[#0F172A] cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {compareProperties.length === 0 ? (
        <div className="mt-10 bg-white border border-[#E5E0D8] p-10 text-center">
          <Scale className="w-10 h-10 text-[#8C6D46] mx-auto mb-4" strokeWidth={1.5} />
          <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
            No Properties Selected for Comparison
          </h2>
          <p className="mt-2 text-sm text-[#525B6B] max-w-md mx-auto">
            Select “Compare” on any Buy or Rent listing, or quick-add sample properties below to inspect the comparison matrix.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {availableSuggestions.map((item) => (
              <div key={item.id} className="p-4 bg-[#F9F8F6] border border-[#E5E0D8] flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#8C6D46]">{item.city}</div>
                  <div className="font-display text-lg font-semibold text-[#0F172A] mt-0.5">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#525B6B] mt-1 tabular-nums">
                    {formatInrPrice(item.priceInr, item.intent)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCompare(item.id)}
                  className="mt-4 w-full py-2 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Compare</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-8 bg-white border border-[#E5E0D8] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E5E0D8]">
                  <th className="p-5 w-48 text-xs font-semibold text-[#525B6B] align-top">
                    Specification
                  </th>
                  {compareProperties.map((prop) => (
                    <th key={prop.id} className="p-5 align-top border-l border-[#E5E0D8] w-1/3">
                      <div className="relative aspect-[4/3] bg-[#F2EFE9] mb-4 overflow-hidden">
                        <SafeImage
                          src={prop.images[0]}
                          alt={prop.title}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeFromCompare(prop.id)}
                          aria-label={`Remove ${prop.title}`}
                          className="absolute top-2 right-2 w-8 h-8 bg-white/95 text-[#0F172A] hover:bg-[#0F172A] hover:text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <Link
                        to={`/properties/${prop.slug}`}
                        className="font-display text-2xl font-semibold text-[#0F172A] hover:text-[#8C6D46] block"
                      >
                        {prop.title}
                      </Link>
                      <span className="text-xs font-normal text-[#525B6B] mt-1 block">
                        {prop.microMarket}, {prop.city}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8] text-sm tabular-nums">
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Price / Monthly Rent</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] font-semibold text-[#0F172A]">
                      {formatInrPrice(prop.priceInr, prop.intent)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Rate per sq.ft. (Carpet)</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.intent === 'buy'
                        ? formatPricePerSqFt(prop.priceInr, prop.carpetAreaSqFt)
                        : 'Monthly Lease'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Category</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Carpet Area</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft.
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Built-Up Area</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.builtUpAreaSqFt.toLocaleString('en-IN')} sq.ft.
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Configuration</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.bedrooms > 0
                        ? `${prop.bedrooms} BHK · ${prop.bathrooms} Bath`
                        : `${prop.bathrooms} Washrooms`}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Possession Status</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.possessionStatus}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Furnishing</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.furnishing}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Facing</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-[#0F172A]">
                      {prop.facing}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">Key Amenities</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] text-xs text-[#1E293B] leading-relaxed">
                      {prop.amenities.slice(0, 4).join(' · ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#525B6B]">RERA Ref. (Demo)</td>
                  {compareProperties.map((prop) => (
                    <td key={prop.id} className="p-4 border-l border-[#E5E0D8] font-mono text-xs text-[#525B6B]">
                      {prop.reraReference}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {compareProperties.length < 3 && (
            <div className="mt-8 bg-[#F2EFE9] border border-[#E5E0D8] p-6">
              <div className="text-xs font-semibold text-[#0F172A] mb-3">
                Add Another Sample Property to Compare ({3 - compareProperties.length} slot remaining)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {availableSuggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className="p-3.5 bg-white border border-[#E5E0D8] hover:border-[#0F172A] text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <div className="overflow-hidden">
                      <div className="text-xs font-semibold text-[#0F172A] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#525B6B]">
                        {item.city} · {formatInrPrice(item.priceInr, item.intent)}
                      </div>
                    </div>
                    <Plus className="w-4 h-4 text-[#8C6D46] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
