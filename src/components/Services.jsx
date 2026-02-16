const services = [
    {
        title: 'Managed Thumbnail Strategy',
        description: 'We A/B test and design high-CTR thumbnails that explode your views.',
        icon: '🔥', // Placeholder for now, can use Lucide/Heroicons later
        color: 'from-orange-500 to-red-500'
    },
    {
        title: 'Hands-Free Social Presence',
        description: 'Aesthetic, on-brand posts and reels delivered to you. We handle the consistency.',
        icon: '✨',
        color: 'from-purple-500 to-pink-500'
    },
    {
        title: 'High-ROAS Visuals',
        description: 'Ad creatives designed to convert. Focus on the ROI, not the pixels.',
        icon: '🚀',
        color: 'from-blue-500 to-cyan-500'
    }
];

const Services = () => {
    return (
        <section className="section-padding relative" id="services">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--accent-primary)] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-display">
                Our <span className="text-gradient">Services</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8 relative z-10">
                {services.map((service, index) => (
                    <div key={index} className="glass p-8 hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300 group cursor-default border border-white/5 hover:border-white/10">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            {service.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                        <p className="text-[var(--text-secondary)] leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
