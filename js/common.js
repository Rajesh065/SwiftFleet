/**
 * Common UI: auth guard, sidebar, topbar, icons, pagination, user menu
 */
(function () {
  'use strict';

  var NAV_ITEMS = [
    { section: 'Main', items: [
      { href: 'index.html', label: 'Dashboard', icon: 'layout-dashboard', id: 'dashboard' },
      { href: 'vehicles.html', label: 'Vehicles', icon: 'truck', id: 'vehicles' },
      { href: 'drivers.html', label: 'Drivers', icon: 'users', id: 'drivers' },
      { href: 'trips.html', label: 'Trips', icon: 'route', id: 'trips' }
    ]},
    { section: 'Operations', items: [
      { href: 'maintenance.html', label: 'Maintenance', icon: 'wrench', id: 'maintenance' },
      { href: 'fuel.html', label: 'Fuel Logs', icon: 'fuel', id: 'fuel' },
      { href: 'reports.html', label: 'Reports', icon: 'bar-chart-3', id: 'reports' }
    ]},
    { section: 'System', items: [
      { href: 'settings.html', label: 'Settings', icon: 'settings', id: 'settings' }
    ]}
  ];

  var ICONS = {
    'layout-dashboard': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',
    'truck': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    'users': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    'route': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>',
    'wrench': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    'fuel': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 22h12"/><path d="M4 9h10"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></svg>',
    'bar-chart-3': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
    'settings': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
    'search': '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    'bell': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    'moon': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    'sun': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    'menu': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    'x': '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    'plus': '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    'edit': '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
    'trash': '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    'log-out': '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
    'user': '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
  };

  window.getIcon = function (name) {
    return ICONS[name] || '';
  };

  /** Auth helpers — no automatic redirects (prevents file:// blink loops) */
  window.getSession = function () {
    if (window.__fleetSession) return window.__fleetSession;
    if (window.FleetAuth) return FleetAuth.getSession();
    return null;
  };

  window.requireAuth = function () {
    // Never redirect. Return session if any (for UI only).
    return window.getSession();
  };

  window.logout = function () {
    if (window.FleetAuth) FleetAuth.logout();
    window.location.href = 'login.html';
  };

  window.initLayout = function (activePage) {
    // Session is optional — never block the UI (prevents empty/broken pages)
    var session = requireAuth() || {
      name: 'Guest', role: 'Not signed in', initials: 'G', email: ''
    };

    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');
    var menuToggle = document.getElementById('menu-toggle');
    var themeToggle = document.getElementById('theme-toggle');
    var navEl = document.getElementById('sidebar-nav');

    // Build sidebar nav
    if (navEl) {
      var html = '';
      NAV_ITEMS.forEach(function (section) {
        html += '<div class="nav-section"><div class="nav-section-title">' + section.section + '</div>';
        section.items.forEach(function (item) {
          var active = item.id === activePage ? 'active' : '';
          html += '<a href="' + item.href + '" class="nav-item ' + active + '" data-page="' + item.id + '">' +
            getIcon(item.icon) + '<span>' + item.label + '</span></a>';
        });
        html += '</div>';
      });
      navEl.innerHTML = html;
    }

    // Mobile menu
    if (menuToggle && sidebar && overlay) {
      menuToggle.innerHTML = getIcon('menu');
      menuToggle.addEventListener('click', function () {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
      });
      overlay.addEventListener('click', function () {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
      });
    }

    // Theme toggle
    if (themeToggle) {
      var isDark = (window.FleetStore && window.FleetStore.settings.theme === 'dark') ||
                   document.documentElement.getAttribute('data-theme') === 'dark';
      themeToggle.innerHTML = isDark ? getIcon('sun') : getIcon('moon');
      themeToggle.addEventListener('click', function () {
        var dark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (dark) {
          document.documentElement.removeAttribute('data-theme');
          if (window.FleetStore) { FleetStore.settings.theme = 'light'; FleetStore.persistSettings(); }
          themeToggle.innerHTML = getIcon('moon');
        } else {
          document.documentElement.setAttribute('data-theme', 'dark');
          if (window.FleetStore) { FleetStore.settings.theme = 'dark'; FleetStore.persistSettings(); }
          themeToggle.innerHTML = getIcon('sun');
        }
      });
    }

    // Company name
    document.querySelectorAll('[data-company-name]').forEach(function (el) {
      el.textContent = (window.FleetStore && window.FleetStore.settings.companyName) || 'SwiftFleet Logistics';
    });

    // User info in topbar
    var avatarEl = document.querySelector('.avatar');
    var nameEl = document.querySelector('.user-name');
    var roleEl = document.querySelector('.user-role');
    if (avatarEl) avatarEl.textContent = session.initials || 'AD';
    if (nameEl) nameEl.textContent = session.name || 'Admin User';
    if (roleEl) roleEl.textContent = session.role || 'Fleet Manager';

    // Notification badge with number (properly aligned)
    var notifBtn = document.getElementById('notif-btn');
    if (notifBtn) {
      var count = 5; // demo count
      notifBtn.innerHTML = getIcon('bell') + '<span class="notif-badge">' + count + '</span>';
    }

    // User dropdown
    var userMenu = document.querySelector('.user-menu');
    if (userMenu && !userMenu.querySelector('.user-dropdown')) {
      var dd = document.createElement('div');
      dd.className = 'user-dropdown';
      var loggedIn = !!(session && session.email);
      if (loggedIn) {
        dd.innerHTML =
          '<a href="settings.html">' + getIcon('user') + ' Profile & Settings</a>' +
          '<div class="divider"></div>' +
          '<button type="button" id="btn-signout">' + getIcon('log-out') + ' Sign Out</button>';
      } else {
        dd.innerHTML =
          '<a href="login.html">' + getIcon('user') + ' Sign In</a>' +
          '<a href="signup.html">' + getIcon('plus') + ' Sign Up</a>';
      }
      userMenu.appendChild(dd);

      userMenu.addEventListener('click', function (e) {
        e.stopPropagation();
        dd.classList.toggle('open');
      });
      document.addEventListener('click', function () {
        dd.classList.remove('open');
      });
      dd.addEventListener('click', function (e) { e.stopPropagation(); });

      var signOutBtn = document.getElementById('btn-signout');
      if (signOutBtn) {
        signOutBtn.addEventListener('click', function () {
          if (confirm('Sign out of SwiftFleet?')) logout();
        });
      }
    }
  };

  window.renderPagination = function (container, data, onPageChange) {
    if (!container) return;
    var current = data.current, totalPages = data.totalPages, total = data.total, start = data.start, end = data.end;
    var html = '<div class="pagination-info">Showing ' + (start + 1) + '–' + end + ' of ' + (window.FleetUtils ? FleetUtils.formatNumber(total) : total) + '</div>';
    html += '<div class="pagination-controls">';
    html += '<button class="page-btn" data-page="' + (current - 1) + '"' + (current <= 1 ? ' disabled' : '') + '>Prev</button>';
    var pages = [];
    if (totalPages <= 5) {
      for (var i = 1; i <= totalPages; i++) pages.push(i);
    } else if (current <= 3) {
      pages = [1, 2, 3, 4, 5];
    } else if (current >= totalPages - 2) {
      for (var j = totalPages - 4; j <= totalPages; j++) pages.push(j);
    } else {
      pages = [current - 2, current - 1, current, current + 1, current + 2];
    }
    pages.forEach(function (p) {
      html += '<button class="page-btn' + (p === current ? ' active' : '') + '" data-page="' + p + '">' + p + '</button>';
    });
    html += '<button class="page-btn" data-page="' + (current + 1) + '"' + (current >= totalPages ? ' disabled' : '') + '>Next</button>';
    html += '</div>';
    container.innerHTML = html;
    container.querySelectorAll('.page-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = parseInt(btn.getAttribute('data-page'), 10);
        if (!isNaN(p) && p >= 1 && p <= totalPages) onPageChange(p);
      });
    });
  };
})();
