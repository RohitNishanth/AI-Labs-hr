import React from 'react';

const benefits = [
    {
        title: 'Lightning Fast Delivery',
        description: 'Get your assets in as little as 24 hours. AI never sleeps, and neither do we.',
        icon: '⚡'
    },
    {
        title: 'AI-Powered Precision',
        description: 'We use custom-trained models to ensure your brand look is consistent and high-quality.',
        icon: '🎯'
    },
    {
        title: 'Unbeatable Pricing',
        description: 'Agency quality at a fraction of the cost. No hidden fees, just results.',
        icon: '💎'
    }
];

const WhyChooseUs = () => {
    return (
        <section className="section-padding bg-black/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-10 pointer-events-none mix-blend-overlay"></div>

            <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
                        Why <span className="text-gradient">Antigravity?</span>
                    </h2>
                    <p className="text-[var(--text-secondary)] text-lg mb-8 leading-relaxed">
                        Traditional agencies are slow and expensive. We leverage state-of-the-art AI to deliver premium assets at warp speed.
                        Focus on creating content, let us handle the visuals.
                    </p>
                    <button className="text-[var(--accent-secondary)] border-b border-[var(--accent-secondary)] pb-1 hover:text-white hover:border-white transition-colors">
                        Learn more about our process →
                    </button>
                </div>

                <div className="grid gap-6">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="glass p-6 flex items-start space-x-4 hover:bg-white/5 transition-colors">
                            <div className="text-3xl bg-[rgba(255,255,255,0.1)] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                {benefit.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                                <p className="text-[var(--text-secondary)] text-sm">
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
