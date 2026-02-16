const features = [
    {
        icon: '🧠',
        title: 'No Prompting Required',
        description: 'We have an in-house team of Prompt Engineers. You just provide the brief — on WhatsApp, Slack, or email. We handle every prompt, every iteration.'
    },
    {
        icon: '🎭',
        title: 'Cultural Context Built-In',
        description: "Our AI outputs are localized. Need a Tamil-style aesthetic? We don't just prompt 'Indian' — we prompt for specific cultural nuances that resonate with your audience."
    },
    {
        icon: '♾️',
        title: 'Unlimited Revisions',
        description: "For Business Tier clients, we don't stop until the AI gets the 'vibe' exactly right. No revision limits, no extra charges."
    },
    {
        icon: '💬',
        title: 'Direct WhatsApp Access',
        description: 'High-ticket clients get a dedicated WhatsApp group for their project. Real-time updates, instant feedback loops. No email chains.'
    }
];

const ManagedFeatures = () => {
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[var(--accent-secondary)] rounded-full blur-[200px] opacity-10 pointer-events-none"></div>

            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-display">
                Truly <span className="text-gradient">Done-For-You</span>
            </h2>
            <p className="text-center text-[var(--text-secondary)] mb-16 max-w-xl mx-auto">
                We take care of everything. You focus on growing your brand.
            </p>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">
                {features.map((feature, index) => (
                    <div key={index} className="glass p-8 rounded-2xl hover:bg-white/5 transition-colors group">
                        <div className="flex items-start space-x-5">
                            <div className="text-4xl bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                                <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ManagedFeatures;
