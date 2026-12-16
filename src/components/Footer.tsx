import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/formatters';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] text-[#F9F8F6] border-t border-[#1E293B]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="font-display text-3xl font-semibold tracking-tight text-white">
              EstateVista
            </Link>
            <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              Find a Place. Build Your Future. Curated residential sanctuaries and Grade-A commercial advisory across Mumbai, Thane, Navi Mumbai, Pune, and Bengaluru.
            </p>
            <p className="mt-5 text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              Demo Notice: Sample listings, pricing, RERA references, and portfolio figures shown on this portal are illustrative demonstration data only.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-wide text-[#C6A97D] mb-4">
              Portfolio
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/buy" className="hover:text-white transition-colors">
                  Buy Properties
                </Link>
              </li>
              <li>
                <Link to="/rent" className="hover:text-white transition-colors">
                  Rent Residences
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Developments
                </Link>
              </li>
              <li>
                <Link to="/agents" className="hover:text-white transition-colors">
                  Advisory Team
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools & Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wide text-[#C6A97D] mb-4">
              Tools &amp; Services
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/emi-calculator" className="hover:text-white transition-colors">
                  Home Loan EMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-white transition-colors">
                  Compare Properties
                </Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-white transition-colors">
                  Sell or Lease Property
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Advisory Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-wide text-[#C6A97D] mb-4">
              Mumbai Head Office
            </h3>
            <div className="space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A97D] shrink-0 mt-1" />
                <span>
                  Level 14, One Crest Corporate Park, Bandra Kurla Complex, Mumbai 400051
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A97D] shrink-0" />
                <a href="tel:+919820000000" className="hover:text-white transition-colors tabular-nums">
                  +91 98200 00000 (Demo)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C6A97D] shrink-0" />
                <a
                  href="mailto:advisory@estatevista.example"
                  className="hover:text-white transition-colors"
                >
                  advisory@estatevista.example
                </a>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#94A3B8]">
                <a
                  href={buildWhatsAppUrl('Hello EstateVista, I would like to connect with an advisor.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C6A97D] hover:text-white transition-colors underline underline-offset-4"
                >
                  WhatsApp Desk
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#1E293B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} EstateVista Real Estate Advisory. Client Presentation Demo.</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-white transition-colors">
              Advisory Standards
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Demo Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
