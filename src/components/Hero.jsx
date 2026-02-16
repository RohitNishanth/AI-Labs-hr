import React from 'react';

const Hero = () => {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-primary)] z-10 pointer-events-none"></div>

      {/* Background Anime/Cyberpunk Effect */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('/assets/hero-bg.png')] bg-cover bg-center"></div>

      <div className="z-20 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-display tracking-wider">
          Premium AI Branding. <br />
          <span className="text-gradient">Zero Stress.</span> Low Cost.
        </h1>
        <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
          We craft high-conversion visuals for creators and businesses using cutting-edge AI.
          Viral thumbnails, scroll-stopping ads, and futuristic branding.
        </p>
        <button className="bg-[var(--accent-primary)] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-opacity-80 transition-all shadow-[0_0_20px_rgba(123,44,191,0.5)]">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
