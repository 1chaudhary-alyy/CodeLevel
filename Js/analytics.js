(function () {
  var cfg = (typeof ANALYTICS !== 'undefined') ? ANALYTICS : {};
  var KEY = 'cp_analytics', MAX = 800;
  var gaId = cfg && cfg.ga4 ? String(cfg.ga4) : '';
  function read() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function write(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-MAX))); } catch (e) {} }
  function page() { return location.pathname + location.search; }
  function track(name, params) {
    var event = { t: Date.now(), e: String(name || 'event'), p: page(), d: params || {} };
    var a = read(); a.push(event); write(a);
    if (gaId && typeof window.gtag === 'function') window.gtag('event', event.e, event.d);
    if (window.CLBACKEND && window.CLBACKEND.trackEvent) window.CLBACKEND.trackEvent(event);
  }
  if (gaId) {
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId); document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', gaId, { send_page_view: false });
  }
  window.trackEvent = track; window.getAnalytics = read;
  track('page_view', { title: document.title });
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a,button') : null; if (!el) return;
    var href = el.getAttribute('href') || '';
    if (href.indexOf('payment.html') > -1) { var m = href.match(/[?&]id=([^&]+)/); track('begin_checkout', { course: m ? decodeURIComponent(m[1]) : '' }); }
    if (href.indexOf('wa.me') > -1) track('whatsapp_click', {});
  });
})();
