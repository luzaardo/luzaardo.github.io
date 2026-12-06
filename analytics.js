/* Privacy-first analytics.
   - Cloudflare Web Analytics is added by Cloudflare itself (no cookies).
   - Microsoft Clarity (heatmaps / replays) starts by itself, with no banner, for visitors outside Europe.
   - Visitors whose device is set to a European time zone (EU / UK, where the law requires asking first) see an Accept / Decline box instead.
   - Nothing loads, and no banner shows, if the browser sends Global Privacy Control or Do Not Track, or the visitor opted out. */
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

  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var askFirst = /^(Europe|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe))/.test(tz);

  function start() {
    if (off) return;
    var v = get();
    if (v === 'declined') return;
    if (v === 'accepted' || !askFirst) loadClarity(); else banner();
  }

  // Privacy page: "Stop heatmaps and replays" button
  window.lzAnalyticsOptOut = function () {
    set('declined');
    var m = document.getElementById('optout-status'); if (m) m.textContent = 'Done. Heatmaps and replays are off in this browser.';
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
