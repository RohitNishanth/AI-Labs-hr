const artworks = [
    { src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop', alt: 'Cyberpunk Portrait', width: 800, height: 1000 },
    { src: 'https://images.unsplash.com/photo-1614728853913-1e2203657590?q=80&w=2574&auto=format&fit=crop', alt: 'Neon City', width: 800, height: 533 },
    { src: 'https://images.unsplash.com/photo-1634152962301-460d37e2b861?q=80&w=2574&auto=format&fit=crop', alt: 'Abstract AI Art', width: 800, height: 800 },
    { src: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop', alt: 'Futuristic Landscape', width: 800, height: 533 },
    { src: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2574&auto=format&fit=crop', alt: 'Digital Sculpture', width: 800, height: 1200 },
    { src: 'https://images.unsplash.com/photo-1558231908-410a30b02130?q=80&w=2574&auto=format&fit=crop', alt: 'AI Character Design', width: 800, height: 533 },
];

const Gallery = () => {
    return (
        <section className="section-padding bg-[var(--bg-secondary)]" id="gallery">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-display">
                Visual <span className="text-gradient">Gallery</span>
            </h2>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {artworks.map((art, index) => (
                    <div
                        key={index}
                        className="break-inside-avoid relative group overflow-hidden rounded-xl border border-white/5"
                    >
                        <img
                            src={art.src}
                            alt={art.alt}
                            width={art.width}
                            height={art.height}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500 motion-reduce:transform-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 motion-reduce:opacity-100">
                            <span className="text-lg font-bold text-white">{art.alt}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
