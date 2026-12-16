import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Heart, Scale } from 'lucide-react';
import { Property } from '../types/realEstate';
import { formatInrPrice, formatPricePerSqFt } from '../utils/formatters';
import { usePropertyContext } from '../context/PropertyContext';
import { SafeImage } from './SafeImage';

interface PropertyCardProps {
  property: Property;
  viewMode?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, viewMode = 'grid' }) => {
  const { isWishlisted, toggleWishlist, isCompared, toggleCompare, openVisitModal } =
    usePropertyContext();

  const saved = isWishlisted(property.id);
  const compared = isCompared(property.id);
  const isList = viewMode === 'list';

  return (
    <article
      className={`group bg-white border border-[#E5E0D8] hover:border-[#C6A97D] hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.14)] transition-all duration-200 flex ${
        isList ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Image Frame */}
      <div
        className={`relative overflow-hidden bg-[#F2EFE9] shrink-0 ${
          isList ? 'w-full md:w-[340px] lg:w-[380px] aspect-[4/3]' : 'w-full aspect-[4/3]'
        }`}
      >
        <Link to={`/properties/${property.slug}`} className="block w-full h-full relative">
          <SafeImage
            src={property.images[0]}
            alt={`${property.title} in ${property.microMarket}, ${property.city}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            fallbackTitle={property.title}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </Link>

        {/* Action Overlay Buttons (Functional Wishlist & Compare) */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            aria-label={compared ? 'Remove from comparison' : 'Add to comparison'}
            title={compared ? 'Remove from comparison' : 'Compare property'}
            className={`inline-flex items-center gap-1.5 px-2.5 h-9 text-xs font-medium border backdrop-blur-sm transition-colors cursor-pointer ${
              compared
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-white/92 text-[#0F172A] border-[#E5E0D8] hover:border-[#0F172A]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{compared ? 'Comparing' : 'Compare'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(property.id)}
            aria-label={saved ? 'Remove from saved properties' : 'Save property'}
            title={saved ? 'Saved in Wishlist' : 'Save property'}
            className={`inline-flex items-center justify-center w-9 h-9 border backdrop-blur-sm transition-colors cursor-pointer ${
              saved
                ? 'bg-[#8C6D46] text-white border-[#8C6D46]'
                : 'bg-white/92 text-[#0F172A] border-[#E5E0D8] hover:border-[#8C6D46]'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
        <div>
          {/* Unboxed Metadata Kicker */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6B] mb-2">
            <span className="font-medium text-[#8C6D46]">{property.category}</span>
            <span aria-hidden="true">·</span>
            <span>
              {property.microMarket}, {property.city}
            </span>
          </div>

          <Link to={`/properties/${property.slug}`} className="block">
            <h3 className="font-display text-[1.65rem] font-semibold text-[#0F172A] group-hover:text-[#8C6D46] transition-colors leading-[1.18]">
              {property.title}
            </h3>
          </Link>

          <p className="mt-2.5 text-sm text-[#525B6B] leading-relaxed line-clamp-2">
            {property.summary}
          </p>

          {/* Key Specs Strip (Clean Tabular Text) */}
          <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#1E293B] tabular-nums">
            {property.bedrooms > 0 && (
              <>
                <span>
                  <strong className="font-semibold">{property.bedrooms}</strong> BHK
                </span>
                <span aria-hidden="true" className="text-[#C6A97D]">
                  ·
                </span>
              </>
            )}
            <span>
              <strong className="font-semibold">
                {property.carpetAreaSqFt.toLocaleString('en-IN')}
              </strong>{' '}
              sq.ft. carpet
            </span>
            <span aria-hidden="true" className="text-[#C6A97D]">
              ·
            </span>
            <span>
              {property.intent === 'rent' ? property.furnishing : property.possessionStatus}
            </span>
            {property.intent === 'rent' && property.availableFrom && (
              <>
                <span aria-hidden="true" className="text-[#C6A97D]">
                  ·
                </span>
                <span>Available {property.availableFrom}</span>
              </>
            )}
          </div>

          {property.intent === 'rent' && property.securityDepositInr ? (
            <p className="mt-2 text-xs text-[#525B6B] tabular-nums">
              Security Deposit: {formatInrPrice(property.securityDepositInr, 'buy')}
            </p>
          ) : isList ? (
            <p className="mt-2 text-xs text-[#525B6B]">
              {property.amenities.slice(0, 3).join(' · ')}
            </p>
          ) : null}
        </div>

        {/* Footer Price & CTA */}
        <div className="mt-6 pt-4 border-t border-[#E5E0D8] flex items-center justify-between gap-4">
          <div>
            <div className="font-sans text-lg font-semibold text-[#0F172A] tabular-nums">
              {formatInrPrice(property.priceInr, property.intent)}
            </div>
            {property.intent === 'buy' && (
              <div className="text-xs text-[#525B6B] tabular-nums">
                {formatPricePerSqFt(property.priceInr, property.carpetAreaSqFt)}
              </div>
            )}
          </div>

          {property.intent === 'rent' ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  openVisitModal({
                    title: property.title,
                    location: `${property.microMarket}, ${property.city}`,
                    referenceId: property.id,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0F172A] hover:bg-[#8C6D46] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule Visit</span>
              </button>
              <Link
                to={`/properties/${property.slug}`}
                className="inline-flex items-center justify-center w-9 h-9 border border-[#E5E0D8] text-[#0F172A] hover:border-[#0F172A] transition-colors"
                aria-label={`View details for ${property.title}`}
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <Link
              to={`/properties/${property.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] hover:text-[#8C6D46] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Details</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};
