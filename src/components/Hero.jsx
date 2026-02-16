const Hero = () => {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--bg-primary)] z-10 pointer-events-none"></div>

      {/* Background Anime/Cyberpunk Effect */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('/assets/hero-bg.png')] bg-cover bg-center"></div>

      <div className="z-20 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 font-display tracking-wider leading-tight">
          AI-Powered Creatives for <br />
          <span className="text-gradient">Creators & Brands</span>
        </h1>
        <p className="text-lg sm:text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
          Stop prompting and start growing. We handle the strategy, the design, and the delivery — you just hit 'post'.
        </p>
        <a
          href="#contact"
          aria-label="Book a free strategy call — get started with Antigravity"
          className="inline-block bg-gradient-to-r from-[var(--accent-secondary)] to-[var(--accent-primary)] text-black px-10 py-5 rounded-full text-lg sm:text-xl font-bold hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,245,212,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-secondary)]"
        >
          Book a Free Strategy Call
        </a>
        <p className="mt-4 text-sm text-[var(--text-secondary)] tracking-wide">
          24-hour delivery&nbsp; •&nbsp; Cancel anytime&nbsp; •&nbsp; No long-term contracts
        </p>
      </div>
    </section>
  );
};

export default Hero;
