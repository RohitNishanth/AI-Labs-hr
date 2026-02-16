import { useCurrency } from '../context/CurrencyContext';
import { trackEvent } from '../utils/analytics';

const plans = [
    {
        name: 'Starter',
        bestFor: 'Solo creators getting started',
        priceUSD: '$499',
        priceINR: '₹44,900',
        period: 'per month',
        features: ['5 Viral Thumbnails', 'Social Media Templates', 'Zero-Prompt Delivery', 'Basic Support', '48h Delivery'],
        highlight: false,
    },
    {
        name: 'Pro',
        bestFor: 'Growing channels & personal brands',
        priceUSD: '$999',
        priceINR: '₹89,900',
        period: 'per month',
        features: ['15 Viral Thumbnails', 'Full Brand Identity', 'Dedicated Creative Lead', 'Zero-Prompt Delivery', 'Priority Support', '24h Delivery'],
        highlight: true,
    },
    {
        name: 'Business',
        bestFor: 'Teams & agencies at scale',
        priceUSD: '$2,499',
        priceINR: '₹2,24,900',
        period: 'per month',
        features: ['Unlimited Thumbnails', 'Dedicated Creative Lead', 'Zero-Prompt Delivery', 'Unlimited Revisions', 'Direct WhatsApp Access', 'Same Day Delivery', 'A/B Testing'],
        highlight: false,
    },
];

const Pricing = () => {
    const { currency } = useCurrency();

    return (
        <section className="section-padding" id="pricing">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-display">
                Simple <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-center text-[var(--text-secondary)] mb-16 max-w-xl mx-auto">
                All plans include <span className="text-white font-semibold">Zero-Prompt Delivery</span>. Just tell us the vibe — we handle the rest.
            </p>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
                {plans.map((plan, index) => (
                    <div
                        key={index}
                        className={`glass p-8 rounded-2xl relative flex flex-col ${plan.highlight ? 'border-[var(--accent-primary)] transform md:-translate-y-4 shadow-[0_0_30px_rgba(123,44,191,0.3)]' : 'border-white/10'}`}
                    >
                        {plan.highlight && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-black">
                                Most Popular
                            </div>
                        )}
                        <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                        <p className="text-sm text-[var(--accent-secondary)] mb-4 font-medium">{plan.bestFor}</p>
                        <div className="text-4xl font-bold mb-1">
                            {currency === 'INR' ? plan.priceINR : plan.priceUSD}
                        </div>
                        <div className="text-sm text-[var(--text-secondary)] mb-6">{plan.period}</div>
                        <ul className="space-y-4 mb-8 text-[var(--text-secondary)] flex-grow">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center">
                                    <span className="text-[var(--accent-secondary)] mr-2" aria-hidden="true">✓</span> {feature}
                                </li>
                            ))}
                        </ul>
                        <button
                            onClick={() => trackEvent('pricing', 'click', plan.name)}
                            className={`w-full rounded-xl font-bold transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)] ${plan.highlight ? 'bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-black hover:opacity-90 py-4 text-lg' : 'bg-white/10 hover:bg-white/20 py-3'}`}
                        >
                            Choose {plan.name}
                        </button>
                    </div>
                ))}
            </div>

            <p className="text-center text-[var(--text-secondary)] text-sm mt-8">
                Cancel anytime. No lock-in contracts. 100% satisfaction guaranteed.
            </p>
        </section>
    );
};

export default Pricing;
