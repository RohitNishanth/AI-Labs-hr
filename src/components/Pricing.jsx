import React from 'react';

const plans = [
    {
        name: 'Starter',
        price: '$499',
        features: ['5 Viral Thumbnails', 'Social Media Templates', 'Basic Support', '48h Delivery'],
        gradient: 'from-gray-700 to-gray-600',
        highlight: false
    },
    {
        name: 'Pro',
        price: '$999',
        features: ['15 Viral Thumbnails', 'Full Brand Identity', 'Priority Support', '24h Delivery', 'Source Files'],
        gradient: 'from-[var(--accent-primary)] to-[var(--accent-secondary)]',
        highlight: true
    },
    {
        name: 'Business',
        price: '$2,499',
        features: ['Unlimited Thumbnails', 'Dedicated Designer', '24/7 Support', 'Same Day Delivery', 'A/B Testing'],
        gradient: 'from-blue-600 to-cyan-500',
        highlight: false
    }
];

const Pricing = () => {
    return (
        <section className="section-padding" id="pricing">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-display">
                Simple <span className="text-gradient">Pricing</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                {plans.map((plan, index) => (
                    <div
                        key={index}
                        className={`glass p-8 rounded-2xl relative ${plan.highlight ? 'border-[var(--accent-primary)] transform md:-translate-y-4 shadow-[0_0_30px_rgba(123,44,191,0.3)]' : 'border-white/10'}`}
                    >
                        {plan.highlight && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-black">
                                Most Popular
                            </div>
                        )}
                        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="text-4xl font-bold mb-6">{plan.price}</div>
                        <ul className="space-y-4 mb-8 text-[var(--text-secondary)]">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center">
                                    <span className="text-[var(--accent-secondary)] mr-2">✓</span> {feature}
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${plan.highlight ? 'bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-black hover:opacity-90' : 'bg-white/10 hover:bg-white/20'}`}>
                            Choose {plan.name}
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Pricing;
