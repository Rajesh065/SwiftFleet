(function () {
  'use strict';
  var USERS_KEY = 'fleet_users_v1';
  var SESSION_KEY = 'fleet_session_v1';

  function getUsers() {
    try {
      var raw = localStorage.getItem(USERS_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (Array.isArray(p) && p.length) return p;
      }
    } catch (e) {}
    return [];
  }
  function saveUsers(users) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch (e) {}
  }
  function ensureDefaultUser() {
    var users = getUsers();
    var hasAdmin = users.some(function (u) {
      return String(u.email || '').toLowerCase() === 'admin@swiftfleet.com';
    });
    if (!hasAdmin) {
      users.push({
        id: 'USR-001', name: 'Admin User', email: 'admin@swiftfleet.com',
        password: 'admin123', role: 'Fleet Manager', initials: 'AD',
        createdAt: new Date().toISOString()
      });
      saveUsers(users);
    }
    return users;
  }
  function getSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (s && s.loggedIn === true && s.email) return s;
    } catch (e) {}
    return null;
  }
  function setSession(user) {
    var session = {
      loggedIn: true,
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role || 'User',
      initials: user.initials || 'U',
      loginAt: new Date().toISOString()
    };
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (e) {}
    window.__fleetSession = session;
    return session;
  }
  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    window.__fleetSession = null;
  }
  function login(email, password) {
    email = String(email || '').trim().toLowerCase();
    password = String(password || '');
    var users = ensureDefaultUser();
    for (var i = 0; i < users.length; i++) {
      if (String(users[i].email || '').toLowerCase() === email &&
          String(users[i].password || '') === password) {
        setSession(users[i]);
        return { ok: true, user: users[i] };
      }
    }
    return { ok: false, error: 'Invalid email or password' };
  }
  function signup(name, email, password) {
    name = String(name || '').trim();
    email = String(email || '').trim().toLowerCase();
    password = String(password || '');
    if (name.length < 2) return { ok: false, error: 'Please enter your full name' };
    if (email.indexOf('@') < 1) return { ok: false, error: 'Please enter a valid email' };
    if (password.length < 4) return { ok: false, error: 'Password must be at least 4 characters' };
    var users = ensureDefaultUser();
    for (var i = 0; i < users.length; i++) {
      if (String(users[i].email || '').toLowerCase() === email) {
        return { ok: false, error: 'An account with this email already exists' };
      }
    }
    var parts = name.split(/\s+/), initials = '';
    for (var j = 0; j < parts.length && initials.length < 2; j++) {
      if (parts[j]) initials += parts[j].charAt(0).toUpperCase();
    }
    if (!initials) initials = 'U';
    var user = {
      id: 'USR-' + String(Date.now()).slice(-6),
      name: name, email: email, password: password,
      role: 'User', initials: initials, createdAt: new Date().toISOString()
    };
    users.push(user);
    saveUsers(users);
    setSession(user);
    return { ok: true, user: user };
  }
  function logout() { clearSession(); }
  function isLoggedIn() { return !!getSession(); }

  window.FleetAuth = {
    login: login, signup: signup, logout: logout,
    getSession: getSession, isLoggedIn: isLoggedIn,
    ensureDefaultUser: ensureDefaultUser
  };
})();
