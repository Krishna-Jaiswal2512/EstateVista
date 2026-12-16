import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useDocumentMeta } from '../utils/formatters';

export const SellPropertyPage: React.FC = () => {
  useDocumentMeta(
    'Sell or Lease Your Property — EstateVista',
    'List your residential apartment, villa, plot, or commercial asset with EstateVista’s private client advisory team.'
  );

  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [intent, setIntent] = useState<'Sell' | 'Lease Out'>('Sell');
  const [city, setCity] = useState('Mumbai');
  const [propertyType, setPropertyType] = useState('3 BHK Apartment');
  const [microMarket, setMicroMarket] = useState('');
  const [carpetArea, setCarpetArea] = useState('');
  const [expectedValue, setExpectedValue] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+]/g, '');
    if (ownerName.trim().length < 2) {
      setError('Please enter the property owner or representative name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!microMarket.trim()) {
      setError('Please enter the locality or micro-market.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="max-w-3xl border-b border-[#E5E0D8] pb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">
          Owner Representation
        </p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
          Sell or Lease Your Property
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525B6B] leading-relaxed">
          Submit your property brief for an indicative valuation consultation and qualified buyer or corporate tenant matching across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 bg-white border border-[#E5E0D8] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#8C6D46] mx-auto mb-4" strokeWidth={1.5} />
              <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
                Property Mandate Recorded (Demo)
              </h2>
              <p className="mt-3 text-sm text-[#525B6B] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#0F172A]">{ownerName}</strong>. Your{' '}
                <strong className="text-[#0F172A]">
                  {intent} — {propertyType}
                </strong>{' '}
                mandate in <strong className="text-[#0F172A]">{microMarket}, {city}</strong> has been validated locally.
              </p>
              <p className="mt-4 text-xs text-[#525B6B] bg-[#F2EFE9] p-3 border border-[#E5E0D8] max-w-md mx-auto">
                Demo Notice: This frontend-only website does not submit listings to a live database.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] cursor-pointer"
              >
                Submit Another Property
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div role="alert" className="p-3 text-xs text-red-800 bg-red-50 border border-red-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="sell-intent" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Mandate Type
                  </label>
                  <select
                    id="sell-intent"
                    value={intent}
                    onChange={(e) => setIntent(e.target.value as 'Sell' | 'Lease Out')}
                    className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  >
                    <option value="Sell">Sell Property</option>
                    <option value="Lease Out">Lease Out</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sell-city" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    City
                  </label>
                  <select
                    id="sell-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  >
                    <option value="Mumbai">Mumbai</option>
                    <option value="Thane">Thane</option>
                    <option value="Navi Mumbai">Navi Mumbai</option>
                    <option value="Pune">Pune</option>
                    <option value="Bengaluru">Bengaluru</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sell-type" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Property Type
                  </label>
                  <select
                    id="sell-type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  >
                    <option value="1 BHK Apartment">1 BHK Apartment</option>
                    <option value="2 BHK Apartment">2 BHK Apartment</option>
                    <option value="3 BHK Apartment">3 BHK Apartment</option>
                    <option value="Luxury Penthouse">Luxury Penthouse</option>
                    <option value="Independent Villa">Independent Villa</option>
                    <option value="Residential Plot">Residential Plot</option>
                    <option value="Commercial Office">Commercial Office</option>
                    <option value="Retail Shop">Retail Shop</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="sell-locality" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Locality / Micro-Market
                  </label>
                  <input
                    id="sell-locality"
                    type="text"
                    value={microMarket}
                    onChange={(e) => setMicroMarket(e.target.value)}
                    placeholder="e.g., Bandra West"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="sell-area" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Carpet Area (sq.ft.)
                  </label>
                  <input
                    id="sell-area"
                    type="text"
                    value={carpetArea}
                    onChange={(e) => setCarpetArea(e.target.value)}
                    placeholder="e.g., 1,450"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="sell-price" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Expected {intent === 'Sell' ? 'Price (₹)' : 'Monthly Rent (₹)'}
                  </label>
                  <input
                    id="sell-price"
                    type="text"
                    value={expectedValue}
                    onChange={(e) => setExpectedValue(e.target.value)}
                    placeholder={intent === 'Sell' ? 'e.g., ₹4.50 Cr' : 'e.g., ₹1.20 Lakh/mo'}
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="sell-name" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Owner Name
                  </label>
                  <input
                    id="sell-name"
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="sell-phone" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="sell-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="sell-email" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="sell-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sell-notes" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                  Additional Property Details
                </label>
                <textarea
                  id="sell-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Floor level, parking bays, furnishing, society age, or preferred viewing windows..."
                  className="w-full p-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                />
              </div>

              <p className="text-[11px] text-[#525B6B]">
                Demo Notice: Submissions are validated locally for demonstration purposes only and are not stored on a server.
              </p>

              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Request Valuation &amp; Listing Review
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-4 bg-[#0F172A] text-white p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-2xl font-semibold text-white">
            How We Represent Owners
          </h2>
          <div className="space-y-4 text-sm text-[#CBD5E1]">
            <div>
              <div className="text-xs font-mono text-[#C6A97D]">01.</div>
              <div className="font-medium text-white mt-1">Comparable Carpet Benchmarking</div>
              <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                We benchmark your unit against recent micro-market closings to set realistic price discovery.
              </p>
            </div>
            <div>
              <div className="text-xs font-mono text-[#C6A97D]">02.</div>
              <div className="font-medium text-white mt-1">Qualified Viewings Only</div>
              <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                Every prospective buyer or corporate tenant is pre-screened on budget and timeline before an accompanied visit.
              </p>
            </div>
            <div>
              <div className="text-xs font-mono text-[#C6A97D]">03.</div>
              <div className="font-medium text-white mt-1">Documentation Readiness</div>
              <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                Guidance on society NOCs, title chain checklists, and leave-and-licence structuring.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
