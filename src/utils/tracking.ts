export type CallCtaLocation =
  | 'header'
  | 'header_mobile'
  | 'floating'
  | 'hero'
  | 'service_card'
  | 'service_section'
  | 'brand_card'
  | 'fridge_type_card'
  | 'guide_article'
  | 'contact_card'
  | 'contact_form'
  | 'faq_section'
  | 'final_cta'
  | 'footer';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Privacy-conscious click tracking for direct telephone CTAs.
 * Automatically forwards to GA4 (`window.gtag`) once connected in index.html.
 * Never records personal information or phone numbers of visitors.
 */
export function trackCallClick(location: CallCtaLocation, detail?: string): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event_category: 'phone_enquiry',
    cta_location: location,
    page_path: window.location.pathname,
    ...(detail ? { item_context: detail } : {}),
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'call_cta_click', payload);
  }

  window.dispatchEvent(
    new CustomEvent('iceland:call_click', {
      detail: payload,
    }),
  );
}
