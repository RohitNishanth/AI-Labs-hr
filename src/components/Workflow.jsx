const steps = [
    {
        number: '01',
        title: 'The Brief',
        description: 'Tell us your vision. We align on style, goals, and brand voice in a simple onboarding form.'
    },
    {
        number: '02',
        title: 'The Magic',
        description: 'We deploy custom-trained AI models specifically for your brand to generate hundreds of concepts.'
    },
    {
        number: '03',
        title: 'The Launch',
        description: 'You get high-fidelity, ready-to-post assets in your inbox within 24 hours. No stress.'
    }
];

const Workflow = () => {
    return (
        <section className="section-padding" id="workflow">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 font-display">
                How We <span className="text-gradient">Work</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-[var(--accent-secondary)] to-[var(--accent-primary)] opacity-30"></div>

                {steps.map((step, index) => (
                    <div key={index} className="relative z-10 text-center">
                        <div className="w-24 h-24 mx-auto bg-black border-4 border-[var(--accent-secondary)] rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-[0_0_20px_rgba(0,245,212,0.3)]">
                            {step.number}
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                        <p className="text-[var(--text-secondary)] px-4">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Workflow;
