/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PropertyProvider } from './context/PropertyContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { ScheduleVisitModal } from './components/ScheduleVisitModal';
import { HomePage } from './pages/HomePage';
import { BuyPage } from './pages/BuyPage';
import { RentPage } from './pages/RentPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AgentsPage } from './pages/AgentsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EmiCalculatorPage } from './pages/EmiCalculatorPage';
import { WishlistPage } from './pages/WishlistPage';
import { ComparePage } from './pages/ComparePage';
import { SellPropertyPage } from './pages/SellPropertyPage';

const getScrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

const scrollToHashTarget = (hash: string) => {
  if (!hash) return false;
  const targetId = decodeURIComponent(hash.slice(1));
  const element = document.getElementById(targetId);
  if (!element) return false;
  element.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  return true;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState<'idle' | 'exit' | 'enter'>('idle');
  const [sweepKey, setSweepKey] = useState(0);
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      if (location.hash) {
        requestAnimationFrame(() => scrollToHashTarget(location.hash));
      }
      return;
    }

    // Same route path: update query/hash immediately without re-animating the page shell
    if (location.pathname === displayLocation.pathname) {
      setDisplayLocation(location);
      if (location.hash) {
        requestAnimationFrame(() => scrollToHashTarget(location.hash));
      }
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setSweepKey((k) => k + 1);

    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: getScrollBehavior() });
    }

    if (reducedMotion) {
      setDisplayLocation(location);
      setTransitionStage('idle');
      return;
    }

    setTransitionStage('exit');
    const timer = window.setTimeout(() => {
      setDisplayLocation(location);
      setTransitionStage('enter');
    }, 150);

    return () => window.clearTimeout(timer);
  }, [location, displayLocation.pathname]);

  // Once the newly mounted page renders, smoothly scroll to any #hash section target
  useEffect(() => {
    if (displayLocation.hash && transitionStage !== 'exit') {
      let frameTwo = 0;
      const frameOne = requestAnimationFrame(() => {
        frameTwo = requestAnimationFrame(() => {
          scrollToHashTarget(displayLocation.hash);
        });
      });
      return () => {
        cancelAnimationFrame(frameOne);
        if (frameTwo) cancelAnimationFrame(frameTwo);
      };
    }
  }, [displayLocation.pathname, displayLocation.hash, transitionStage]);

  const stageClass =
    transitionStage === 'exit'
      ? 'page-transition-exit'
      : transitionStage === 'enter'
      ? 'page-transition-enter'
      : '';

  return (
    <>
      {sweepKey > 0 && (
        <div
          key={`sweep-${sweepKey}`}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-gradient-to-r from-[#8C6D46] via-[#C6A97D] to-[#8C6D46] route-sweep"
        />
      )}
      <div key={displayLocation.pathname} className={stageClass}>
        <Routes location={displayLocation}>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/rent" element={<RentPage />} />
          <Route path="/properties/:slug" element={<PropertyDetailsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/emi-calculator" element={<EmiCalculatorPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/sell" element={<SellPropertyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <PropertyProvider>
        <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#0F172A]">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <FloatingControls />
          <ScheduleVisitModal />
        </div>
      </PropertyProvider>
    </BrowserRouter>
  );
}
