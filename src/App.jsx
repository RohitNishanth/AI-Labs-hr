import { lazy, Suspense, useState, useEffect } from 'react';
import Hero from './components/Hero';
import MobileCTA from './components/MobileCTA';
import { useCurrency } from './context/CurrencyContext';
import { initGA4, initMetaPixel, trackEvent } from './utils/analytics';

// Lazy-load below-fold sections for performance
const TechStack = lazy(() => import('./components/TechStack'));
const Services = lazy(() => import('./components/Services'));
const ManagedFeatures = lazy(() => import('./components/ManagedFeatures'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const Gallery = lazy(() => import('./components/Gallery'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Workflow = lazy(() => import('./components/Workflow'));
const FAQ = lazy(() => import('./components/FAQ'));
const Pricing = lazy(() => import('./components/Pricing'));
const Contact = lazy(() => import('./components/Contact'));

const SectionFallback = () => (
  <div className="flex items-center justify-center py-20">
    <div className="w-8 h-8 border-2 border-[var(--accent-secondary)] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  const { currency, toggleCurrency } = useCurrency();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    initGA4();
    initMetaPixel();
  }, []);

  return (
    <div className="min-h-screen">
      {/* ─── Navigation ─────────────────────────── */}
      <nav
        className="fixed w-full z-50 p-4 backdrop-blur-md bg-black/30 border-b border-[var(--glass-border)]"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#" className="text-2xl font-bold font-display tracking-widest text-white">
            ANTIGRAVITY
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex space-x-12 text-sm font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
            <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
            <li>
              <a
                href="#contact"
                className="text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors"
                onClick={() => trackEvent('nav', 'click', 'Start Project')}
              >
                Start Project
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 text-center text-sm font-semibold uppercase tracking-wide">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-[var(--text-secondary)] hover:text-white transition-colors py-2">Services</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="block text-[var(--text-secondary)] hover:text-white transition-colors py-2">Gallery</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-[var(--text-secondary)] hover:text-white transition-colors py-2">Pricing</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors py-2">Start Project</a>
          </div>
        )}
      </nav>

      {/* ─── Main Content ───────────────────────── */}
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <TechStack />
          <Services />
          <ManagedFeatures />
          <WhyChooseUs />
          <Gallery />
          <Testimonials />
          <Workflow />
          <FAQ />
          <Pricing />
          <Contact />
        </Suspense>
      </main>

      {/* ─── Sticky Mobile CTA ──────────────────── */}
      <MobileCTA />

      {/* ─── Footer ─────────────────────────────── */}
      <footer className="bg-black py-12 border-t border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-[var(--text-secondary)] text-sm">
                &copy; {new Date().getFullYear()} Antigravity Studios. All rights reserved.
              </p>
              <p className="text-[var(--text-secondary)] text-xs mt-1">
                <a href="mailto:support@antigravitystudios.com" className="hover:text-white transition-colors">
                  support@antigravitystudios.com
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[var(--text-secondary)]">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
              <button
                onClick={toggleCurrency}
                className="glass px-4 py-2 rounded-full text-sm text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer flex items-center space-x-2"
              >
                <span>Currency:</span>
                <span className="font-bold text-white">{currency === 'INR' ? '₹ INR' : '$ USD'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
