/**
 * Fleet Management System - Central Data Store & Utilities
 * Works with file:// and http:// (no ES modules)
 */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    vehicles: 'fleet_vehicles_v1',
    drivers: 'fleet_drivers_v1',
    trips: 'fleet_trips_v1',
    maintenance: 'fleet_maintenance_v1',
    fuel: 'fleet_fuel_v1',
    settings: 'fleet_settings_v1'
  };

  function loadOrDefault(key, defaultData) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed to load from storage', key, e);
    }
    // deep clone
    return JSON.parse(JSON.stringify(defaultData || []));
  }

  function save(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('Storage error', key, e);
    }
  }

  // Wait until data scripts have loaded
  window.FleetStore = {
    vehicles: [],
    drivers: [],
    trips: [],
    maintenance: [],
    fuel: [],
    settings: {
      companyName: 'SwiftFleet Logistics',
      theme: 'light',
      pageSize: 15,
      currency: 'INR',
      timezone: 'Asia/Kolkata'
    },

    init: function () {
      this.vehicles = loadOrDefault(STORAGE_KEYS.vehicles, window.vehicles || []);
      this.drivers = loadOrDefault(STORAGE_KEYS.drivers, window.drivers || []);
      this.trips = loadOrDefault(STORAGE_KEYS.trips, window.trips || []);
      this.maintenance = loadOrDefault(STORAGE_KEYS.maintenance, window.maintenanceRecords || []);
      this.fuel = loadOrDefault(STORAGE_KEYS.fuel, window.fuelLogs || []);

      try {
        const s = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings));
        if (s) this.settings = Object.assign(this.settings, s);
      } catch (e) {}

      if (this.settings.theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    },

    persist: function (entity) {
      const map = {
        vehicles: STORAGE_KEYS.vehicles,
        drivers: STORAGE_KEYS.drivers,
        trips: STORAGE_KEYS.trips,
        maintenance: STORAGE_KEYS.maintenance,
        fuel: STORAGE_KEYS.fuel
      };
      if (map[entity]) save(map[entity], this[entity]);
    },

    persistSettings: function () {
      save(STORAGE_KEYS.settings, this.settings);
    },

    resetAll: function () {
      Object.values(STORAGE_KEYS).forEach(function (k) { localStorage.removeItem(k); });
      location.reload();
    }
  };

  window.FleetUtils = {
    formatCurrency: function (amount) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: window.FleetStore.settings.currency || 'INR',
        maximumFractionDigits: 0
      }).format(amount || 0);
    },
    formatNumber: function (n) {
      return new Intl.NumberFormat('en-IN').format(n || 0);
    },
    formatDate: function (dateStr) {
      if (!dateStr) return '—';
      try {
        return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      } catch (e) { return dateStr; }
    },
    formatDateTime: function (dateStr) {
      if (!dateStr) return '—';
      try {
        return new Date(dateStr).toLocaleString('en-IN', {
          day: '2-digit', month: 'short', year: 'numeric',
          hour: '2-digit', minute: '2-digit'
        });
      } catch (e) { return dateStr; }
    },
    statusBadge: function (status) {
      const map = {
        'Available': 'badge-success', 'Active': 'badge-success', 'Completed': 'badge-success',
        'On Trip': 'badge-info', 'In Progress': 'badge-info',
        'Scheduled': 'badge-primary',
        'Idle': 'badge-neutral',
        'Maintenance': 'badge-warning', 'On Leave': 'badge-warning', 'Delayed': 'badge-warning',
        'Out of Service': 'badge-danger', 'Inactive': 'badge-danger', 'Suspended': 'badge-danger', 'Cancelled': 'badge-danger'
      };
      const cls = map[status] || 'badge-neutral';
      return '<span class="badge ' + cls + '">' + status + '</span>';
    },
    debounce: function (fn, delay) {
      delay = delay || 300;
      var t;
      return function () {
        var args = arguments;
        var ctx = this;
        clearTimeout(t);
        t = setTimeout(function () { fn.apply(ctx, args); }, delay);
      };
    },
    generateId: function (prefix) {
      return prefix + '-' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100);
    },
    toast: function (message, type) {
      type = type || 'info';
      var container = document.querySelector('.toast-container');
      if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
      }
      var el = document.createElement('div');
      el.className = 'toast toast-' + type;
      el.innerHTML = '<span>' + message + '</span>';
      container.appendChild(el);
      setTimeout(function () {
        el.style.opacity = '0';
        el.style.transform = 'translateX(100%)';
        setTimeout(function () { el.remove(); }, 300);
      }, 3200);
    },
    paginate: function (array, page, pageSize) {
      var total = array.length;
      var totalPages = Math.max(1, Math.ceil(total / pageSize));
      var current = Math.min(Math.max(1, page), totalPages);
      var start = (current - 1) * pageSize;
      var items = array.slice(start, start + pageSize);
      return { items: items, current: current, totalPages: totalPages, total: total, start: start, end: Math.min(start + pageSize, total) };
    }
  };
})();
