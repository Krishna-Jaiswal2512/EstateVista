import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale } from 'lucide-react';
import { usePropertyContext } from '../context/PropertyContext';
import { useDocumentMeta } from '../utils/formatters';
import { PropertyCard } from '../components/PropertyCard';

export const WishlistPage: React.FC = () => {
  useDocumentMeta(
    'Saved Properties Wishlist — EstateVista',
    'Review your shortlisted residential and commercial properties saved locally in your browser.'
  );

  const { wishlistProperties, compareIds } = usePropertyContext();

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="border-b border-[#E5E0D8] pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
            Browser Saved Shortlist
          </p>
          <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
            Saved Properties ({wishlistProperties.length})
          </h1>
          <p className="mt-2 text-sm text-[#525B6B]">
            Your saved residences persist automatically in local browser storage across refreshes.
          </p>
        </div>

        <Link
          to="/compare"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#0F172A] bg-white border border-[#E5E0D8] hover:border-[#0F172A] whitespace-nowrap"
        >
          <Scale className="w-3.5 h-3.5 text-[#8C6D46]" />
          <span>Compare Selected ({compareIds.length}/3)</span>
        </Link>
      </div>

      {wishlistProperties.length === 0 ? (
        <div className="mt-12 bg-white border border-[#E5E0D8] p-12 text-center">
          <Heart className="w-10 h-10 text-[#8C6D46] mx-auto mb-4" strokeWidth={1.5} />
          <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
            Your Wishlist Is Currently Empty
          </h2>
          <p className="mt-2 text-sm text-[#525B6B] max-w-md mx-auto">
            Click the heart icon on any Buy or Rent property card to save homes here for later review.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/buy"
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B]"
            >
              Browse Properties to Buy
            </Link>
            <Link
              to="/rent"
              className="px-6 py-2.5 text-sm font-medium text-[#0F172A] border border-[#E5E0D8] bg-[#F9F8F6] hover:border-[#0F172A]"
            >
              Explore Rentals
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {wishlistProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
};
