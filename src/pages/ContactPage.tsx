import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, useDocumentMeta } from '../utils/formatters';

export const ContactPage: React.FC = () => {
  useDocumentMeta(
    'Contact EstateVista — Advisory Desk & Offices',
    'Reach EstateVista real estate advisors in Mumbai, Pune, and Bengaluru for private viewings, corporate leasing, or property valuation enquiries.'
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Buy a Residence');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+]/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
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
    if (message.trim().length < 10) {
      setError('Please provide a brief message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
      <div className="border-b border-[#E5E0D8] pb-10">
        <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D46]">Advisory Desk</p>
        <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold text-[#0F172A]">
          Contact EstateVista
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#525B6B] max-w-2xl leading-relaxed">
          Connect with our residential, commercial, or corporate leasing desks in Mumbai, Pune, and Bengaluru.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7 bg-white border border-[#E5E0D8] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#8C6D46] mx-auto mb-4" strokeWidth={1.5} />
              <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
                Demo Enquiry Confirmed
              </h2>
              <p className="mt-3 text-sm text-[#525B6B] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#0F172A]">{name}</strong>. Your{' '}
                <strong className="text-[#0F172A]">{enquiryType}</strong> message has been validated in this demo presentation.
              </p>
              <p className="mt-4 text-xs text-[#525B6B] bg-[#F2EFE9] p-3 border border-[#E5E0D8] max-w-md mx-auto">
                Demo Notice: This frontend-only website does not send form submissions to an external server or email inbox.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] cursor-pointer"
              >
                Send Another Demo Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <h2 className="font-display text-3xl font-semibold text-[#0F172A]">
                Send an Advisory Enquiry
              </h2>

              {error && (
                <div role="alert" className="p-3 text-xs text-red-800 bg-red-50 border border-red-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ananya Kulkarni"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-type" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    id="contact-type"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  >
                    <option value="Buy a Residence">Buy a Residence</option>
                    <option value="Rent a Home">Rent a Home</option>
                    <option value="New Project Preview">New Project Preview</option>
                    <option value="Commercial / Retail Mandate">Commercial / Retail Mandate</option>
                    <option value="Sell or Lease My Property">Sell or Lease My Property</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                  Message &amp; Preferences
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred city, budget range, configuration, or timeline..."
                  className="w-full p-3.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  required
                />
              </div>

              <p className="text-[11px] text-[#525B6B]">
                Demo Notice: Form submissions are validated client-side only and are not sent to a server.
              </p>

              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Submit Demo Enquiry
              </button>
            </form>
          )}
        </div>

        {/* Right: Office Details & Map Schematic */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E5E0D8] p-6 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              Regional Offices (Sample)
            </h2>

            <div className="space-y-4 text-sm text-[#1E293B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8C6D46] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0F172A]">Mumbai Head Office</div>
                  <div className="text-[#525B6B]">
                    Level 14, One Crest Corporate Park, Bandra Kurla Complex, Mumbai 400051
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8C6D46] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-[#0F172A]">Pune &amp; Bengaluru Desks</div>
                  <div className="text-[#525B6B]">
                    Koregaon Park Lane 7, Pune · 100 Feet Road, Indiranagar, Bengaluru
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <span className="tabular-nums">+91 98200 00000 (Demo Advisory Line)</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <span>advisory@estatevista.example</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <span>Monday – Sunday · 9:30 AM – 7:30 PM IST</span>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl('Hello EstateVista, I would like to speak with an advisor.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 text-sm font-medium text-white bg-[#8C6D46] hover:bg-[#745836] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect on WhatsApp (Demo)</span>
            </a>
          </div>

          {/* Architectural Map Placeholder */}
          <div className="bg-[#F2EFE9] border border-[#E5E0D8] p-5">
            <svg
              viewBox="0 0 360 200"
              className="w-full h-auto"
              role="img"
              aria-label="Illustrative map of EstateVista BKC Head Office"
            >
              <rect width="360" height="200" fill="#F9F8F6" />
              <path d="M0 120 L360 95" stroke="#E5E0D8" strokeWidth="10" />
              <path d="M140 0 L165 200" stroke="#E5E0D8" strokeWidth="8" />
              <circle cx="155" cy="108" r="30" fill="#8C6D46" fillOpacity="0.14" />
              <circle cx="155" cy="108" r="7" fill="#0F172A" />
              <text x="155" y="136" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
                EstateVista · BKC Mumbai
              </text>
            </svg>
            <p className="mt-2.5 text-xs text-[#525B6B]">
              Illustrative Office Location Map · Bandra Kurla Complex, Mumbai
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
