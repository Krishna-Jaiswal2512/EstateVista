import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Expand,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  Scale,
  ShieldCheck,
  Train,
  X,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { AGENTS } from '../data/agents';
import {
  buildWhatsAppUrl,
  formatInrPrice,
  formatPricePerSqFt,
  useDocumentMeta,
} from '../utils/formatters';
import { usePropertyContext } from '../context/PropertyContext';
import { SafeImage } from '../components/SafeImage';
import { PropertyCard } from '../components/PropertyCard';

export const PropertyDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const property = useMemo(() => PROPERTIES.find((p) => p.slug === slug), [slug]);

  useDocumentMeta(
    property ? `${property.title} — EstateVista` : 'Property Not Found — EstateVista',
    property
      ? `${property.title} in ${property.microMarket}, ${property.city}. ${property.summary}`
      : 'Explore luxury properties across India on EstateVista.'
  );

  const { isWishlisted, toggleWishlist, isCompared, toggleCompare } = usePropertyContext();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Sticky enquiry form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    if (!lightboxOpen || !property) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % property.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + property.images.length) % property.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, property]);

  if (!property) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#0F172A]">
          Property Not Found
        </h1>
        <p className="mt-3 text-sm text-[#525B6B]">
          The requested listing could not be located in our sample portfolio.
        </p>
        <Link
          to="/buy"
          className="mt-6 inline-block px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B]"
        >
          Browse Properties
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(property.id);
  const compared = isCompared(property.id);
  const assignedAgent = AGENTS.find((a) => a.id === property.agentId) ?? AGENTS[0];

  const similarProperties = PROPERTIES.filter(
    (p) => p.id !== property.id && (p.intent === property.intent || p.city === property.city)
  ).slice(0, 3);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+]/g, '');
    if (name.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!visitDate) {
      setFormError('Please select a preferred visit date.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          to={property.intent === 'rent' ? '/rent' : '/buy'}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#525B6B] hover:text-[#0F172A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {property.intent === 'rent' ? 'Rentals' : 'Buy Listings'}</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
              compared
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-white text-[#0F172A] border-[#E5E0D8] hover:border-[#0F172A]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{compared ? 'Added to Compare' : 'Compare'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(property.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
              saved
                ? 'bg-[#8C6D46] text-white border-[#8C6D46]'
                : 'bg-white text-[#0F172A] border-[#E5E0D8] hover:border-[#8C6D46]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? 'Saved' : 'Save Property'}</span>
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <section aria-label="Property Gallery" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 relative aspect-[16/10] bg-[#F2EFE9] border border-[#E5E0D8] overflow-hidden group">
          <SafeImage
            src={property.images[activeImageIdx]}
            alt={`${property.title} view ${activeImageIdx + 1}`}
            eager
            className="w-full h-full object-cover"
          />
          {property.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0F172A]/75 text-white hover:bg-[#0F172A] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0F172A]/75 text-white hover:bg-[#0F172A] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen gallery lightbox"
            className="absolute bottom-4 right-4 px-3.5 py-2 bg-[#0F172A]/85 text-white text-xs font-medium inline-flex items-center gap-2 hover:bg-[#8C6D46] transition-colors cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" />
            <span>View Gallery ({activeImageIdx + 1}/{property.images.length})</span>
          </button>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 gap-3">
          {property.images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveImageIdx(idx)}
              aria-label={`Select photo ${idx + 1}`}
              className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                activeImageIdx === idx
                  ? 'border-[#0F172A] ring-1 ring-[#0F172A]'
                  : 'border-[#E5E0D8] opacity-75 hover:opacity-100'
              }`}
            >
              <SafeImage
                src={img}
                alt={`${property.title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Section Anchor Index */}
      <nav
        aria-label="Property sections"
        className="mt-8 border-y border-[#E5E0D8] py-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#525B6B]"
      >
        <a href="#overview" className="hover:text-[#0F172A] transition-colors">
          Overview &amp; Specs
        </a>
        <a href="#amenities" className="hover:text-[#0F172A] transition-colors">
          Amenities
        </a>
        <a href="#floor-plan" className="hover:text-[#0F172A] transition-colors">
          Floor Plan
        </a>
        <a href="#location" className="hover:text-[#0F172A] transition-colors">
          Nearby &amp; Location
        </a>
        {similarProperties.length > 0 && (
          <a href="#similar" className="hover:text-[#0F172A] transition-colors">
            Similar Residences
          </a>
        )}
      </nav>

      {/* Main Content + Sticky Enquiry Panel */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Details Column */}
        <div className="lg:col-span-8 space-y-10">
          {/* Header & Price Summary */}
          <div id="overview" className="border-b border-[#E5E0D8] pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6B]">
              <span className="font-medium text-[#8C6D46]">{property.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                {property.intent === 'rent' ? 'For Rent' : 'For Sale'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{property.possessionStatus}</span>
            </div>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F172A]">
                  {property.title}
                </h1>
                <p className="mt-2 text-sm text-[#525B6B] inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#8C6D46]" />
                  <span>
                    {property.microMarket}, {property.city}
                  </span>
                </p>
              </div>

              <div className="sm:text-right">
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#0F172A] tabular-nums">
                  {formatInrPrice(property.priceInr, property.intent)}
                </div>
                {property.intent === 'buy' ? (
                  <div className="text-xs text-[#525B6B] tabular-nums mt-0.5">
                    {formatPricePerSqFt(property.priceInr, property.carpetAreaSqFt)} (on Carpet)
                  </div>
                ) : (
                  property.securityDepositInr && (
                    <div className="text-xs text-[#525B6B] tabular-nums mt-0.5">
                      Deposit: {formatInrPrice(property.securityDepositInr, 'buy')}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Key Spec Strip */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border border-[#E5E0D8] p-5">
              <div>
                <div className="text-xs text-[#525B6B] flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Carpet Area</span>
                </div>
                <div className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                  {property.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft.
                </div>
              </div>
              <div>
                <div className="text-xs text-[#525B6B] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Built-Up Area</span>
                </div>
                <div className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                  {property.builtUpAreaSqFt.toLocaleString('en-IN')} sq.ft.
                </div>
              </div>
              <div>
                <div className="text-xs text-[#525B6B] flex items-center gap-1.5">
                  <BedDouble className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Configuration</span>
                </div>
                <div className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                  {property.bedrooms > 0 ? `${property.bedrooms} Bedrooms` : property.category}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#525B6B] flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-[#8C6D46]" />
                  <span>Bathrooms</span>
                </div>
                <div className="mt-1 text-base font-semibold text-[#0F172A] tabular-nums">
                  {property.bathrooms > 0 ? `${property.bathrooms} Baths` : 'Custom Build'}
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Overview & Specs */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              Residence Overview
            </h2>
            <p className="mt-3 text-base text-[#1E293B] leading-relaxed">{property.description}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm border-t border-[#E5E0D8] pt-6">
              <div className="flex justify-between py-2 border-b border-[#E5E0D8]">
                <span className="text-[#525B6B]">Furnishing</span>
                <span className="font-medium text-[#0F172A]">{property.furnishing}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E0D8]">
                <span className="text-[#525B6B]">Orientation / Facing</span>
                <span className="font-medium text-[#0F172A]">{property.facing}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E0D8]">
                <span className="text-[#525B6B]">Floor / Level</span>
                <span className="font-medium text-[#0F172A]">{property.floorInfo}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E0D8]">
                <span className="text-[#525B6B]">Covered Parking</span>
                <span className="font-medium text-[#0F172A] tabular-nums">
                  {property.parkingSlots > 0 ? `${property.parkingSlots} Bays` : 'On Plot'}
                </span>
              </div>
              {property.intent === 'rent' && property.availableFrom && (
                <div className="flex justify-between py-2 border-b border-[#E5E0D8]">
                  <span className="text-[#525B6B]">Available From</span>
                  <span className="font-medium text-[#0F172A]">{property.availableFrom}</span>
                </div>
              )}
              <div className="flex justify-between py-2 border-b border-[#E5E0D8] sm:col-span-2">
                <span className="text-[#525B6B]">RERA Reference (Demo)</span>
                <span className="font-mono text-xs text-[#0F172A]">{property.reraReference}</span>
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div id="amenities">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              Amenities &amp; Provisions
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-3 p-3.5 bg-white border border-[#E5E0D8] text-sm text-[#0F172A]"
                >
                  <Check className="w-4 h-4 text-[#8C6D46] shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floor Plan Visual Section */}
          <div id="floor-plan" className="bg-white border border-[#E5E0D8] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-[#8C6D46]">Illustrative Spatial Schematic</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] mt-1">
                  Floor Plan &amp; Room Proportions
                </h2>
              </div>
              <span className="text-xs text-[#525B6B] inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#8C6D46]" />
                <span>{property.facing}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Architectural Blueprint SVG */}
              <div className="md:col-span-7 bg-[#F9F8F6] border border-[#E5E0D8] p-4">
                <svg
                  viewBox="0 0 420 260"
                  className="w-full h-auto text-[#0F172A]"
                  role="img"
                  aria-label={`Illustrative architectural floor plan for ${property.title}`}
                >
                  <rect
                    x="16"
                    y="16"
                    width="388"
                    height="228"
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                  {/* Living Zone */}
                  <rect
                    x="24"
                    y="24"
                    width="210"
                    height="130"
                    fill="#F2EFE9"
                    stroke="#8C6D46"
                    strokeWidth="1.2"
                  />
                  <text x="36" y="52" fontSize="11" fontWeight="600" fill="#0F172A">
                    {property.floorPlanRooms[0]?.label ?? 'Main Living Salon'}
                  </text>
                  <text x="36" y="70" fontSize="10" fill="#525B6B">
                    {property.floorPlanRooms[0]?.dimensions ?? '24\' × 15\''}
                  </text>

                  {/* Primary Suite */}
                  <rect
                    x="242"
                    y="24"
                    width="154"
                    height="130"
                    fill="#F9F8F6"
                    stroke="#8C6D46"
                    strokeWidth="1.2"
                  />
                  <text x="254" y="52" fontSize="11" fontWeight="600" fill="#0F172A">
                    {property.floorPlanRooms[1]?.label ?? 'Primary Suite'}
                  </text>
                  <text x="254" y="70" fontSize="10" fill="#525B6B">
                    {property.floorPlanRooms[1]?.dimensions ?? '16\' × 14\''}
                  </text>

                  {/* Lower Zone 1 */}
                  <rect
                    x="24"
                    y="162"
                    width="180"
                    height="74"
                    fill="#F9F8F6"
                    stroke="#8C6D46"
                    strokeWidth="1.2"
                  />
                  <text x="36" y="190" fontSize="10.5" fontWeight="600" fill="#0F172A">
                    {property.floorPlanRooms[2]?.label ?? 'Terrace / Deck'}
                  </text>
                  <text x="36" y="208" fontSize="9.5" fill="#525B6B">
                    {property.floorPlanRooms[2]?.dimensions ?? '18\' × 8\''}
                  </text>

                  {/* Lower Zone 2 */}
                  <rect
                    x="212"
                    y="162"
                    width="184"
                    height="74"
                    fill="#F2EFE9"
                    stroke="#8C6D46"
                    strokeWidth="1.2"
                  />
                  <text x="224" y="190" fontSize="10.5" fontWeight="600" fill="#0F172A">
                    {property.floorPlanRooms[3]?.label ?? 'Kitchen & Utility'}
                  </text>
                  <text x="224" y="208" fontSize="9.5" fill="#525B6B">
                    {property.floorPlanRooms[3]?.dimensions ?? '14\' × 10\''}
                  </text>

                  {/* North Compass Indicator */}
                  <circle cx="380" cy="44" r="10" fill="none" stroke="#8C6D46" strokeWidth="1" />
                  <text x="376.5" y="47.5" fontSize="9" fontWeight="600" fill="#8C6D46">
                    N
                  </text>
                </svg>
              </div>

              {/* Room Table */}
              <div className="md:col-span-5 space-y-3">
                {property.floorPlanRooms.map((room) => (
                  <div
                    key={room.label}
                    className="flex items-center justify-between py-2.5 border-b border-[#E5E0D8] text-sm"
                  >
                    <div>
                      <div className="font-medium text-[#0F172A]">{room.label}</div>
                      <div className="text-xs text-[#525B6B]">{room.dimensions}</div>
                    </div>
                    <div className="font-mono text-xs font-medium text-[#0F172A] tabular-nums">
                      {room.areaSqFt} sq.ft.
                    </div>
                  </div>
                ))}
                <p className="text-[11px] text-[#525B6B] pt-1">
                  Schematic layout is an illustrative demonstration preview, not an architectural drawing to scale.
                </p>
              </div>
            </div>
          </div>

          {/* Nearby Facilities & Location Schematic */}
          <div id="location" className="bg-white border border-[#E5E0D8] p-6 sm:p-8">
            <p className="text-xs font-medium text-[#8C6D46]">Connectivity &amp; Neighbourhood</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A] mt-1">
              Nearby Facilities &amp; Location Context
            </h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-6 space-y-3">
                {property.nearby.map((fac) => (
                  <div
                    key={fac.name}
                    className="flex items-center justify-between p-3.5 bg-[#F9F8F6] border border-[#E5E0D8] text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Train className="w-4 h-4 text-[#8C6D46] shrink-0" />
                      <div>
                        <div className="font-medium text-[#0F172A]">{fac.name}</div>
                        <div className="text-xs text-[#525B6B]">{fac.category}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#0F172A] tabular-nums">
                      {fac.distance}
                    </span>
                  </div>
                ))}
              </div>

              {/* Clean Architectural Map Schematic Placeholder */}
              <div className="md:col-span-6 bg-[#F2EFE9] border border-[#E5E0D8] p-5">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`Illustrative neighbourhood map for ${property.microMarket}, ${property.city}`}
                >
                  <rect width="360" height="220" fill="#F9F8F6" />
                  <path d="M0 70 Q160 55 360 85" stroke="#E5E0D8" strokeWidth="10" fill="none" />
                  <path d="M90 0 L130 220" stroke="#E5E0D8" strokeWidth="8" fill="none" />
                  <path d="M250 0 L225 220" stroke="#E5E0D8" strokeWidth="6" fill="none" />
                  <circle cx="180" cy="110" r="34" fill="#8C6D46" fillOpacity="0.12" />
                  <circle cx="180" cy="110" r="8" fill="#0F172A" />
                  <text x="180" y="135" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
                    {property.microMarket}
                  </text>
                  <text x="180" y="150" textAnchor="middle" fontSize="9.5" fill="#525B6B">
                    {property.city} · Illustrative Map
                  </text>
                </svg>
                <div className="mt-3 flex items-center justify-between text-xs text-[#525B6B]">
                  <span>Illustrative Neighbourhood Map</span>
                  <span className="font-medium text-[#0F172A]">{property.city}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Enquiry Panel */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="bg-white border border-[#E5E0D8] p-6">
            <div className="flex items-center gap-3 pb-4 border-b border-[#E5E0D8]">
              <div className="w-11 h-11 bg-[#0F172A] text-white font-display text-lg font-semibold flex items-center justify-center shrink-0">
                {assignedAgent.initials}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#0F172A]">{assignedAgent.name}</div>
                <div className="text-xs text-[#525B6B]">{assignedAgent.role}</div>
              </div>
            </div>

            {formSubmitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#8C6D46] mx-auto mb-3" />
                <h3 className="font-display text-2xl font-semibold text-[#0F172A]">
                  Enquiry Recorded (Demo)
                </h3>
                <p className="mt-2 text-xs text-[#525B6B] leading-relaxed">
                  Thank you, <strong className="text-[#0F172A]">{name}</strong>. Your enquiry for{' '}
                  <strong className="text-[#0F172A]">{property.title}</strong> on{' '}
                  <strong className="text-[#0F172A]">{visitDate}</strong> has been validated locally.
                </p>
                <p className="mt-3 text-[11px] text-[#525B6B] bg-[#F2EFE9] p-2.5 border border-[#E5E0D8]">
                  Demo-only notice: No data was transmitted to an external server.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 text-xs font-medium text-[#8C6D46] underline underline-offset-4 cursor-pointer"
                >
                  Send another demo enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-3.5" noValidate>
                <h3 className="font-display text-2xl font-semibold text-[#0F172A]">
                  Enquire or Book a Visit
                </h3>

                {formError && (
                  <div role="alert" className="p-2.5 text-xs text-red-800 bg-red-50 border border-red-200">
                    {formError}
                  </div>
                )}

                <div>
                  <label htmlFor="detail-name" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Full Name
                  </label>
                  <input
                    id="detail-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="detail-phone" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Phone Number
                  </label>
                  <input
                    id="detail-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="detail-email" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Email Address
                  </label>
                  <input
                    id="detail-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="detail-date" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Preferred Visit Date
                  </label>
                  <input
                    id="detail-date"
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="detail-msg" className="block text-xs font-medium text-[#0F172A] mb-1">
                    Message
                  </label>
                  <textarea
                    id="detail-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`I would like floor plans and viewing slots for ${property.title}.`}
                    className="w-full p-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  Request Private Viewing
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hello EstateVista, I am interested in ${property.title} (${property.microMarket}, ${property.city}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-sm font-medium text-[#0F172A] border border-[#E5E0D8] hover:border-[#0F172A] bg-[#F9F8F6] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#8C6D46]" />
                  <span>Chat on WhatsApp (Demo)</span>
                </a>

                <p className="text-[11px] text-[#525B6B] leading-relaxed">
                  Demo Notice: Enquiries are for client presentation only and are not sent to a backend server.
                </p>
              </form>
            )}
          </div>

          {/* Quick EMI Link for Buy Listings */}
          {property.intent === 'buy' && (
            <div className="bg-[#F2EFE9] border border-[#E5E0D8] p-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#0F172A]">Estimate Monthly EMI</div>
                <div className="text-xs text-[#525B6B] mt-0.5">
                  Model 80% LTV financing for this residence
                </div>
              </div>
              <Link
                to={`/emi-calculator?amount=${Math.round(property.priceInr * 0.8)}`}
                className="px-3.5 py-2 text-xs font-medium text-white bg-[#8C6D46] hover:bg-[#745836] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Calculate</span>
              </Link>
            </div>
          )}

          <div className="p-4 border border-[#E5E0D8] bg-white text-xs text-[#525B6B] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5" />
            <span>
              Sample RERA reference shown is illustrative demo metadata and not an official state authority verification.
            </span>
          </div>
        </aside>
      </div>

      {/* Similar Properties */}
      {similarProperties.length > 0 && (
        <section id="similar" className="mt-20 pt-12 border-t border-[#E5E0D8]">
          <h2 className="font-display text-3xl font-semibold text-[#0F172A] mb-8">
            Similar Residences &amp; Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {similarProperties.map((sim) => (
              <PropertyCard key={sim.id} property={sim} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox"
          className="fixed inset-0 z-50 bg-[#0F172A]/95 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 w-11 h-11 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative w-full max-w-5xl aspect-[16/10] bg-black">
            <SafeImage
              src={property.images[activeImageIdx]}
              alt={`${property.title} full view ${activeImageIdx + 1}`}
              eager
              className="w-full h-full object-contain"
            />
            {property.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0F172A]/80 text-white hover:bg-[#8C6D46] inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0F172A]/80 text-white hover:bg-[#8C6D46] inline-flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <p className="mt-4 text-xs text-[#CBD5E1] tabular-nums">
            {property.title} — Photo {activeImageIdx + 1} of {property.images.length}
          </p>
        </div>
      )}
    </div>
  );
};
