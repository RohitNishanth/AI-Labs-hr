const reviews = [
    {
        name: 'Anbarasan K.',
        location: 'Chennai',
        role: 'Tamil YouTube Creator',
        review: '"Managing a Tamil YouTube channel and a full-time job was impossible. Antigravity handles all my thumbnails and AI shorts. My CTR jumped from 4% to 11% in the first month. Romba nandri!"',
        stat: '175% CTR Increase',
        rating: 5,
        initials: 'AK',
        color: 'from-orange-500 to-red-500',
    },
    {
        name: 'Selvi Muthu',
        location: 'Coimbatore',
        role: 'E-commerce Founder',
        review: '"I used to spend lakhs on photoshoots for my silk saree brand. Now, Antigravity generates AI models that look exactly like my target audience. It saved 80% of my marketing budget."',
        stat: '80% Cost Saved',
        rating: 5,
        initials: 'SM',
        color: 'from-purple-500 to-pink-500',
    },
    {
        name: 'Rajesh Chandran',
        location: 'Bangalore / Madurai',
        role: 'Tech Lead',
        review: '"They didn\'t just give me images; they gave me a brand identity that works for both the US and Indian markets. The managed service is a lifesaver."',
        stat: 'Dual Market Ready',
        rating: 4,
        initials: 'RC',
        color: 'from-blue-500 to-cyan-500',
    },
];

const StarIcon = ({ filled }) => (
    <svg
        className={`w-4 h-4 ${filled ? 'text-yellow-400' : 'text-white/20'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
    >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const StarRating = ({ rating }) => (
    <div className="flex items-center gap-0.5 mb-4" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
            <StarIcon key={star} filled={star <= rating} />
        ))}
    </div>
);

const Testimonials = () => {
    return (
        <section className="section-padding bg-[var(--bg-secondary)]" id="testimonials">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 font-display">
                Trusted by <span className="text-gradient">Creators</span>
            </h2>
            <p className="text-center text-[var(--text-secondary)] mb-16 max-w-xl mx-auto">
                See how creators and businesses across India are scaling with Antigravity.
            </p>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {reviews.map((review, index) => (
                    <div
                        key={index}
                        className="glass p-8 rounded-2xl flex flex-col justify-between hover:bg-white/5 transition-colors"
                    >
                        {/* Stat Badge */}
                        <div className="mb-4">
                            <span
                                className={`inline-block bg-gradient-to-r ${review.color} text-white text-xs font-bold px-3 py-1 rounded-full`}
                            >
                                {review.stat}
                            </span>
                        </div>

                        {/* Star Rating */}
                        <StarRating rating={review.rating} />

                        {/* Review */}
                        <p className="text-[var(--text-secondary)] leading-relaxed mb-8 flex-grow text-sm sm:text-base">
                            {review.review}
                        </p>

                        {/* Person */}
                        <div className="flex items-center space-x-4">
                            <div
                                className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                            >
                                {review.initials}
                            </div>
                            <div>
                                <div className="font-bold text-white">{review.name}</div>
                                <div className="text-xs text-[var(--text-secondary)]">
                                    {review.role} • {review.location}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
