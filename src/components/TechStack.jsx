const techs = ['Midjourney', 'Flux', 'Luma', 'Runway', 'Adobe Firefly', 'Stable Diffusion'];

const TechStack = () => {
    return (
        <section className="section-padding border-y border-[var(--glass-border)] bg-black/40">
            <div className="text-center mb-10">
                <p className="text-[var(--accent-secondary)] font-bold tracking-widest uppercase mb-2">Powered By</p>
                <h3 className="text-2xl font-bold">Industry Leading Tech</h3>
            </div>

            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 hover:opacity-100 transition-opacity duration-300">
                {techs.map((tech, index) => (
                    // Using text for logos now, can replace with SVGs later
                    <span key={index} className="text-xl md:text-2xl font-bold text-[var(--text-secondary)] hover:text-white cursor-default">
                        {tech}
                    </span>
                ))}
            </div>

            <div className="mt-16 text-center">
                <div className="inline-block glass px-8 py-4 rounded-full">
                    <span className="text-3xl font-bold text-gradient mr-2">10,000+</span>
                    <span className="text-white font-semibold">Assets Generated for Clients</span>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
