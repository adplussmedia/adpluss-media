/**
 * Google Analytics 4 Helper Functions
 * Track events, conversions, and page views
 */

// Initialize GA4
export const initGA = (measurementId) => {
  if (typeof window === 'undefined' || !measurementId) return;

  // Add GA4 script
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  
  gtag('js', new Date());
  gtag('config', measurementId, {
    page_path: window.location.pathname,
  });

  console.log('✅ Google Analytics initialized');
};

// Track page views
export const trackPageView = (url) => {
  if (typeof window.gtag === 'undefined') return;
  
  window.gtag('config', process.env.REACT_APP_GA_MEASUREMENT_ID, {
    page_path: url,
  });
};

// Track custom events
export const trackEvent = (action, category, label, value) => {
  if (typeof window.gtag === 'undefined') return;

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Track form submissions
export const trackFormSubmit = (formName) => {
  trackEvent('form_submit', 'engagement', formName);
};

// Track CTA clicks
export const trackCTAClick = (ctaText, location) => {
  trackEvent('cta_click', 'conversion', `${ctaText} - ${location}`);
};

// Track service views
export const trackServiceView = (serviceName) => {
  trackEvent('service_view', 'engagement', serviceName);
};

// Track downloads
export const trackDownload = (fileName) => {
  trackEvent('download', 'engagement', fileName);
};

// Track outbound links
export const trackOutboundLink = (url) => {
  trackEvent('outbound_click', 'engagement', url);
};
