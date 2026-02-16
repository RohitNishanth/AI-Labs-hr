import { useState, useEffect } from 'react';

const MobileCTA = () => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const contactSection = document.getElementById('contact');
        if (!contactSection) return;

        const observer = new IntersectionObserver(
            ([entry]) => setVisible(!entry.isIntersecting),
            { threshold: 0.1 }
        );

        observer.observe(contactSection);
        return () => observer.disconnect();
    }, []);

    if (!visible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-black/80 backdrop-blur-md border-t border-[var(--glass-border)]">
            <a
                href="#contact"
                aria-label="Start your project with Antigravity"
                className="block w-full text-center bg-gradient-to-r from-[var(--accent-secondary)] to-[var(--accent-primary)] text-black font-bold py-3.5 rounded-xl text-base hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
            >
                Start Project
            </a>
        </div>
    );
};

export default MobileCTA;
