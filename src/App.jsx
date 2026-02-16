import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <nav className="fixed w-full z-50 p-4 backdrop-blur-md bg-black/30 border-b border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold font-display tracking-widest text-white">ANTIGRAVITY</div>
          <ul className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            <li className="hover:text-white cursor-pointer transition-colors"><a href="#services">Services</a></li>
            <li className="hover:text-white cursor-pointer transition-colors"><a href="#gallery">Gallery</a></li>
            <li className="hover:text-white cursor-pointer transition-colors"><a href="#pricing">Pricing</a></li>
            <li className="text-[var(--accent-primary)] cursor-pointer"><a href="#contact">Start Project</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Pricing />
        <Contact />
      </main>

      <footer className="bg-black text-center py-8 text-[var(--text-secondary)] text-sm border-t border-[var(--glass-border)]">
        <p>&copy; {new Date().getFullYear()} Antigravity Studios. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
