/* Loopdot analytics
   Paste your IDs below, save, and re-upload this one file. Nothing loads until an ID is set.
   GA4_ID:     Google Analytics 4 > Admin > Data streams > Web > Measurement ID (looks like G-ABC123XYZ)
   CLARITY_ID: clarity.microsoft.com > Settings > Overview > Project ID (looks like k8x2abcd1e)   */
var LOOPDOT_ANALYTICS = {
  GA4_ID: 'G-4NH431CRLM',
  CLARITY_ID: ''
};

(function (cfg) {
  if (/^\/connect(\.html)?\/?$/.test(location.pathname)) return; // Meta onboarding page: no third-party scripts
  var ga = cfg.GA4_ID, cl = cfg.CLARITY_ID;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };

  if (ga) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ga;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', ga);
  }

  if (cl) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', cl);
  }

  function track(name, params) {
    if (ga) gtag('event', name, params || {});
    if (cl && window.clarity) clarity('event', name);
  }
  window.loopdotTrack = track;

  // Conversions: every WhatsApp button, phone link and demo form
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var label = (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 60);
    if (href.indexOf('wa.me/') > -1) track('whatsapp_click', { link_text: label, page: location.pathname });
    else if (href.indexOf('tel:') === 0) track('phone_click', { link_text: label, page: location.pathname });
    else if (a.hasAttribute('data-demo')) track('demo_form_open', { page: location.pathname });
    else if (a.closest('.tool')) track('free_tool_use', { tool: location.pathname, action: label });
  }, true);

  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'demoForm') track('demo_form_submit', { page: location.pathname });
  }, true);
})(LOOPDOT_ANALYTICS);
