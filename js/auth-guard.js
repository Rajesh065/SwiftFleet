/**
 * Auth helper only — NO redirects.
 * Redirects on file:// cause infinite blink because localStorage
 * is not always shared between file:// pages in every browser.
 */
(function () {
  'use strict';
  var SESSION_KEY = 'fleet_session_v1';
  function readSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s && s.loggedIn === true && s.email) return s;
    } catch (e) {}
    return null;
  }
  window.__fleetSession = readSession();
  // Intentionally NO window.location changes here.
})();
