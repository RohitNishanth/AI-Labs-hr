import { useState } from 'react';

const faqs = [
    {
        question: 'How fast is delivery?',
        answer: 'Most assets are delivered within 24 hours. Our Business tier clients receive same-day delivery for urgent requests. We leverage AI to move at speeds no traditional agency can match.',
    },
    {
        question: 'Do I need to know how to write prompts?',
        answer: 'Not at all. That\'s the whole point of our managed service. You provide a brief — on WhatsApp, email, or Slack — and our in-house Prompt Engineers handle every technical detail.',
    },
    {
        question: 'How many revisions are included?',
        answer: 'Starter and Pro plans include 2 rounds of revisions per deliverable. Business tier clients get unlimited revisions — we don\'t stop until it\'s perfect.',
    },
    {
        question: 'Is this a monthly subscription?',
        answer: 'Yes, all plans are billed monthly. There are no long-term contracts — you can cancel or pause anytime with no penalties.',
    },
    {
        question: 'What tools do you use?',
        answer: 'We use a curated stack of industry-leading AI tools including Midjourney, Flux, Luma, Runway, Adobe Firefly, and Stable Diffusion — combined with manual retouching for a polished final result.',
    },
    {
        question: 'Can I cancel anytime?',
        answer: 'Absolutely. All plans are month-to-month. Cancel whenever you want — no lock-in contracts, no hidden fees, no questions asked.',
    },
];

const FAQItem = ({ faq, index, isOpen, onToggle }) => {
    const panelId = `faq-panel-${index}`;
    const triggerId = `faq-trigger-${index}`;

    return (
        <div className="border-b border-white/10 last:border-b-0">
            <button
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={onToggle}
                className="w-full flex items-center justify-between py-5 px-6 text-left text-white font-semibold text-base sm:text-lg hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-secondary)] cursor-pointer"
            >
                <span>{faq.question}</span>
                <svg
                    className={`w-5 h-5 flex-shrink-0 ml-4 text-[var(--accent-secondary)] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: isOpen ? '200px' : '0px', opacity: isOpen ? 1 : 0 }}
            >
                <p className="px-6 pb-5 text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                    {faq.answer}
                </p>
            </div>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const handleToggle = (index) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <section className="section-padding" id="faq">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-display">
                Frequently <span className="text-gradient">Asked</span>
            </h2>
            <p className="text-center text-[var(--text-secondary)] mb-12 max-w-xl mx-auto">
                Everything you need to know before getting started.
            </p>

            <div className="max-w-3xl mx-auto glass rounded-2xl overflow-hidden">
                {faqs.map((faq, index) => (
                    <FAQItem
                        key={index}
                        faq={faq}
                        index={index}
                        isOpen={openIndex === index}
                        onToggle={() => handleToggle(index)}
                    />
                ))}
            </div>
        </section>
    );
};

export default FAQ;
