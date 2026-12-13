/* Google Analytics 4 con consenso cookie (Il Barbiere dei Prati).
   GA viene caricato SOLO dopo "Accetta". Scelta salvata per 6 mesi.
   Per riaprire il banner: qualsiasi link con attributo data-cookie-prefs. */
(function () {
  var GA_ID = 'G-PPX03HE8S5';
  var KEY = 'bdp-consenso';
  var SEI_MESI = 1000 * 60 * 60 * 24 * 182;

  function leggi() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && Date.now() - v.t < SEI_MESI) return v.s;
    } catch (e) {}
    return null;
  }
  function salva(s) {
    try { localStorage.setItem(KEY, JSON.stringify({ s: s, t: Date.now() })); } catch (e) {}
  }

  var caricato = false;
  function caricaGA() {
    if (caricato || GA_ID.indexOf('XXXX') > -1) return;
    caricato = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Contatti come eventi lead: WhatsApp, telefono, email
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !window.gtag || !caricato) return;
    var h = a.getAttribute('href') || '';
    var tipo = h.indexOf('wa.me') > -1 ? 'whatsapp' : h.indexOf('tel:') === 0 ? 'telefono' : h.indexOf('mailto:') === 0 ? 'email' : null;
    if (tipo) gtag('event', 'generate_lead', { metodo: tipo, pagina: location.pathname });
  }, true);

  var css = '#bdp-cb{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#faf9f4;color:#152613;border:1px solid #d8ead3;border-radius:16px;box-shadow:0 4px 16px rgba(21,38,19,.08),0 28px 72px rgba(21,38,19,.18);padding:18px 20px;font:14px/1.55 "Camera",system-ui,sans-serif}' +
    '#bdp-cb p{margin:0 0 14px}#bdp-cb a{color:#356e2e}' +
    '#bdp-cb .b{display:flex;gap:10px;flex-wrap:wrap}' +
    '#bdp-cb button{flex:1;min-width:120px;padding:11px 16px;border-radius:50px;font:600 14px system-ui,sans-serif;cursor:pointer;border:1.5px solid #d8ead3;background:#fff;color:#1f4a1a}' +
    '#bdp-cb button.ok{background:linear-gradient(135deg,#57a94b,#356e2e);border-color:transparent;color:#fff}';

  function banner() {
    if (document.getElementById('bdp-cb')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'bdp-cb'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Preferenze cookie');
    d.innerHTML = '<p>Usiamo cookie di Google Analytics solo per contare le visite e capire quali pagine sono utili. Nessuna pubblicit&agrave;. <a href="/privacy.html">Privacy e cookie</a></p>' +
      '<div class="b"><button type="button" class="no">Rifiuta</button><button type="button" class="ok">Accetta</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ok').onclick = function () { salva('si'); d.remove(); caricaGA(); };
    d.querySelector('.no').onclick = function () { salva('no'); d.remove(); };
  }

  function avvia() {
    var s = leggi();
    if (s === 'si') caricaGA(); else if (s === null) banner();
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-prefs]');
      if (t) { e.preventDefault(); banner(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
