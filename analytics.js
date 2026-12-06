/* Privacy-first analytics.
   - Cloudflare Web Analytics is added by Cloudflare itself (no cookies).
   - Microsoft Clarity (heatmaps / replays) only loads after the visitor clicks "Accept".
   - Nothing loads, and no banner shows, if the browser sends Global Privacy Control or Do Not Track. */
(function () {
  var CLARITY_ID = 'zonpforxb6', KEY = 'lz-analytics';
  var off = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} }

  function loadClarity() {
    if (off || window.__clarityLoaded) return; window.__clarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
  }

  function banner() {
    if (document.getElementById('consent-banner')) return;
    var b = document.createElement('div');
    b.id = 'consent-banner'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Analytics choice');
    b.innerHTML = '<p>May I record how you use this site (clicks and scrolling) to improve it? No ads, nothing sold. <a href="privacy.html">Privacy</a></p>' +
      '<div class="consent-actions"><button type="button" data-c="no">Decline</button><button type="button" data-c="yes">Accept</button></div>';
    b.addEventListener('click', function (e) {
      var c = e.target && e.target.getAttribute && e.target.getAttribute('data-c'); if (!c) return;
      set(c === 'yes' ? 'accepted' : 'declined'); b.remove(); if (c === 'yes') loadClarity();
    });
    document.body.appendChild(b);
  }

  function start() {
    if (off) return;
    var v = get();
    if (v === 'accepted') loadClarity(); else if (v !== 'declined') banner();
  }

  // Privacy page: "Change my choice" button
  window.lzAnalyticsReset = function () { set(null); if (!off) banner(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
