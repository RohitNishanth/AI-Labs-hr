import React from 'react';

const artworks = [
    { src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop', alt: 'Cyberpunk Portrait' },
    { src: 'https://images.unsplash.com/photo-1614728853913-1e2203657590?q=80&w=2574&auto=format&fit=crop', alt: 'Neon City' },
    { src: 'https://images.unsplash.com/photo-1634152962301-460d37e2b861?q=80&w=2574&auto=format&fit=crop', alt: 'Abstract AI Art' },
    { src: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop', alt: 'Futuristic Landscape' },
    { src: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2574&auto=format&fit=crop', alt: 'Digital Sculpture' },
    { src: 'https://images.unsplash.com/photo-1558231908-410a30b02130?q=80&w=2574&auto=format&fit=crop', alt: 'AI Character Design' },
];

const Gallery = () => {
    return (
        <section className="section-padding bg-[var(--bg-secondary)]" id="gallery">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-display">
                Visual <span className="text-gradient">Gallery</span>
            </h2>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {artworks.map((art, index) => (
                    <div key={index} className="break-inside-avoid relative group overflow-hidden rounded-xl border border-white/5">
                        <img
                            src={art.src}
                            alt={art.alt}
                            className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                            <span className="text-lg font-bold text-white">{art.alt}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
