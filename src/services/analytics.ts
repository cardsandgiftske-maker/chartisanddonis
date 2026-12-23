type AnalyticsParams = Record<string, string | number | boolean | undefined>;

type AnalyticsWindow = Window & {
  gtag?: (command: 'event', eventName: string, params?: AnalyticsParams) => void;
};

/** Send a privacy-safe GA4 event when the Google tag is available. */
export const trackEvent = (eventName: string, params: AnalyticsParams = {}) => {
  if (typeof window === 'undefined') return;
  const gtag = (window as AnalyticsWindow).gtag;
  if (typeof gtag === 'function') gtag('event', eventName, params);
};
