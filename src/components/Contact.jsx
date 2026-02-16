import { useState } from 'react';
import { trackEvent } from '../utils/analytics';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: 'thumbnails',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        trackEvent('contact', 'submit', formData.service);
        console.log('Form Submitted:', formData);
        alert("Thanks for reaching out! We'll get back to you shortly.");
    };

    return (
        <section className="section-padding relative" id="contact">
            <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-[var(--accent-primary)]/20 to-transparent pointer-events-none"></div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 font-display">
                    Ready to <span className="text-gradient">Scale?</span>
                </h2>

                <form onSubmit={handleSubmit} className="glass p-8 md:p-12 text-left space-y-6 max-w-2xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="contact-name" className="block text-sm font-bold mb-2 text-[var(--text-secondary)]">Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[var(--accent-secondary)] focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] transition-colors"
                                placeholder="John Doe"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="contact-email" className="block text-sm font-bold mb-2 text-[var(--text-secondary)]">Email</label>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[var(--accent-secondary)] focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] transition-colors"
                                placeholder="john@example.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="contact-service" className="block text-sm font-bold mb-2 text-[var(--text-secondary)]">Service Needed</label>
                        <select
                            id="contact-service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-[var(--accent-secondary)] focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] transition-colors"
                        >
                            <option value="thumbnails">Viral Thumbnails</option>
                            <option value="branding">AI Brand Content</option>
                            <option value="ads">Ad Creatives</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="contact-message" className="block text-sm font-bold mb-2 text-[var(--text-secondary)]">Message</label>
                        <textarea
                            id="contact-message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white h-32 focus:outline-none focus:border-[var(--accent-secondary)] focus-visible:ring-2 focus-visible:ring-[var(--accent-secondary)] transition-colors"
                            placeholder="Tell us about your project..."
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-black font-bold py-4 rounded-lg transform hover:scale-[1.02] transition-transform shadow-lg hover:shadow-[0_0_20px_rgba(0,245,212,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
                    >
                        Get a Quote
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
