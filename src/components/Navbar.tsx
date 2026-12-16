import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { usePropertyContext } from '../context/PropertyContext';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/buy', label: 'Buy' },
  { to: '/rent', label: 'Rent' },
  { to: '/projects', label: 'Projects' },
  { to: '/agents', label: 'Agents' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { wishlistIds, compareIds, openVisitModal } = usePropertyContext();
  const { pathname } = useLocation();

  const handleSameRouteScroll = (targetPath: string) => {
    if (pathname === targetPath && window.scrollY > 0) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single clean text wordmark */}
        <Link
          to="/"
          onClick={() => handleSameRouteScroll('/')}
          className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.02em] text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
        >
          EstateVista
        </Link>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => handleSameRouteScroll(link.to)}
              className={({ isActive }) =>
                `relative text-[13.5px] font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#0F172A] after:w-full after:bg-[#8C6D46]'
                    : 'text-[#525B6B] hover:text-[#0F172A] after:w-0 hover:after:w-full after:bg-[#C6A97D]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action button + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openVisitModal()}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-wide text-white bg-[#0F172A] hover:bg-[#8C6D46] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D46]"
          >
            Schedule Visit
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0F172A] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F9F8F6] border-b border-[#E5E0D8] px-4 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => {
                  setMobileOpen(false);
                  handleSameRouteScroll(link.to);
                }}
                className={({ isActive }) =>
                  `px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F2EFE9] text-[#0F172A] border-b border-[#8C6D46]'
                      : 'text-[#525B6B] hover:text-[#0F172A] hover:bg-[#F2EFE9]/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="my-3 border-t border-[#E5E0D8]" />

            <Link
              to="/emi-calculator"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#525B6B] hover:text-[#0F172A]"
            >
              EMI Calculator
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#525B6B] hover:text-[#0F172A]"
            >
              Saved Properties ({wishlistIds.length})
            </Link>
            <Link
              to="/compare"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#525B6B] hover:text-[#0F172A]"
            >
              Compare Properties ({compareIds.length}/3)
            </Link>
            <Link
              to="/sell"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#525B6B] hover:text-[#0F172A]"
            >
              Sell Your Property
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openVisitModal();
              }}
              className="mt-4 w-full py-3 px-4 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#8C6D46] transition-colors cursor-pointer"
            >
              Schedule Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
