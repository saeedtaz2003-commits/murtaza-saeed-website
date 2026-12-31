// MI DA-A03: approved-action design, inactive by default. No input values, link URLs, messages, phone or email passed.
// AnalyticsPrivacy gates activation and every custom event; production flag remains off pending GTM review.
// Before enabling: turn off automatic collection of sensitive outbound URLs/search/form data and validate GTM.
(() => {
  'use strict';
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical || location.hostname !== 'murtazainsights.com') return;
  const page = new URL(canonical.href).pathname;
  let enabled = false;
  const seen = new WeakSet();
  const resource = 'budget_review_scorecard';
  const cyberResource = 'cybersecurity_resource_guide';
  const send = (event, extra = {}) => {
    if (!enabled || !window.MIPrivacy?.mayTrack()) return;
    window.dataLayer.push({event, page_path: page, ...extra});
  };
  window.MIAnalyticsIsLoaded = () => enabled;
  window.MIAnalyticsEnable = () => {
    if (enabled || !window.MIPrivacy?.mayTrack()) return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    // Basic consent mode: queue defaults and affirmative analytics choice before loading GTM.
    function consent(){window.dataLayer.push(arguments);}
    consent('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    consent('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    consent('set','ads_data_redaction',true);
    window.dataLayer.push({'gtm.start':Date.now(), event:'gtm.js'});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P5G5SQVP';
    document.head.appendChild(script);
    if(page === '/free-resources/' || page === '/budget-review-scorecard/') send('resource_view',{resource_id:page === '/free-resources/'?'free_resources':resource});
    if (page === '/cybersecurity-for-kenyan-smes/') send('resource_view',{resource_id:cyberResource});
  };
  document.addEventListener('click', (e) => {
    if (!enabled || !window.MIPrivacy?.mayTrack() || !e.isTrusted || seen.has(e)) return;
    const el = e.target instanceof Element ? e.target.closest('a,button,summary') : null;
    if (!el) return;
    seen.add(e);
    let event = '', extra = {};
    if (el.matches('[data-copy-scorecard],#mi-copy,[data-copy]')) event = 'copy_link_click';
    else if (el.matches('[data-scorecard-share]')) {event='resource_share_click';extra={resource_id:resource};}
    else if (el.matches('[data-mi-native-share], [data-mi-channel], [data-share-trigger]')) event='share_click';
    else if (el instanceof HTMLAnchorElement) {
      const u = new URL(el.href);
      // Inspect destination locally to classify, never transmit u or its query string.
      if (u.origin===location.origin && u.pathname.endsWith('/murtaza-insights-budget-review-scorecard-v1.1.pdf')) {
        event=el.hasAttribute('download')?'pdf_download_click':'pdf_view_click';extra={resource_id:resource};
      } else if (u.origin===location.origin && u.pathname === '/downloads/murtaza-insights-cybersecurity-resource-guide-v1.2.pdf') {
        event=el.hasAttribute('download')?'pdf_download_click':'pdf_view_click';extra={resource_id:cyberResource};
      } else if (el.closest('.scorecard-share-options')) {event='resource_share_click';extra={resource_id:resource};}
      else if (el.matches('.discuss-challenge') || (u.hostname==='wa.me' && u.searchParams.get('text')?.startsWith('Hello Murtaza, I visited'))) event='whatsapp_challenge_click';
      else if (u.hostname==='wa.me' && !u.pathname.replaceAll('/','')) event='share_click';
      else if (u.protocol==='mailto:' && el.matches('.fr-email')) event='email_resource_alert_click';
      else if (u.protocol==='mailto:' && u.pathname) event='email_click';
      else if (el.id==='mi-comment'||el.getAttribute('aria-label')?.includes('private feedback')||u.hostname==='docs.google.com'&&u.pathname.includes('/forms/')||u.href.includes('7bd6s91ezQGqkLHf9')) event='comment_click';
      else if (u.hostname.includes('linkedin.com')&&u.pathname.startsWith('/in/')) event='linkedin_outbound_click';
      else if (u.href.includes('fuxojyrnrGqMye2E9')) event='assignment_enquiry_click';
      else if (u.hostname==='wa.me') event='whatsapp_contact_click';
    }
    if(event)send(event,extra);
  },true);
  if(window.MIPrivacy?.mayTrack())window.MIAnalyticsEnable();
})();
