/**
 * Analytics Placeholders
 * Replace the placeholder IDs with your real tracking IDs before deploying to production.
 */

// ─── Google Analytics 4 ───────────────────────────────────────
export function initGA4() {
    const GA_ID = 'G-XXXXXXXXXX'; // TODO: Replace with your GA4 Measurement ID

    if (typeof window === 'undefined') return;

    // Load gtag.js script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID);

    console.log('[Analytics] GA4 initialized (placeholder)');
}

// ─── Meta Pixel ───────────────────────────────────────────────
export function initMetaPixel() {
    const PIXEL_ID = 'XXXXXXXXXXXXXXX'; // TODO: Replace with your Meta Pixel ID

    if (typeof window === 'undefined') return;

    /* eslint-disable */
    !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
            n.callMethod ?
            n.callMethod.apply(n, arguments) : n.queue.push(arguments)
        }; if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
        t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window,
        document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */

    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');

    console.log('[Analytics] Meta Pixel initialized (placeholder)');
}

// ─── Event Tracking ───────────────────────────────────────────
/**
 * Track a custom event across all analytics platforms.
 * @param {string} category - e.g. 'hero', 'pricing', 'contact'
 * @param {string} action   - e.g. 'click', 'submit'
 * @param {string} label    - e.g. 'Book a Free Strategy Call', 'Pro'
 */
export function trackEvent(category, action, label) {
    // GA4
    if (window.gtag) {
        window.gtag('event', action, {
            event_category: category,
            event_label: label,
        });
    }

    // Meta Pixel
    if (window.fbq) {
        window.fbq('trackCustom', `${category}_${action}`, { label });
    }

    console.log(`[Analytics] Event: ${category} / ${action} / ${label}`);
}
