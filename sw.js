/* OneStep service worker
   - Makes OneStep open without an internet connection after the first visit.
   - Only handles requests inside OneStep's own folder (its scope). Other sites that
     share the same web address are never touched.
   - Never stores, reads or sends anyone's progress or journal: those stay in the
     page's own browser storage. This file only keeps copies of OneStep's app files.
   - A new version waits until the person chooses "Update" in the app. */
'use strict';

var VERSION = '3.0.0';
var CACHE_PREFIX = 'onestep-app-';
var CACHE = CACHE_PREFIX + VERSION;
var APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './favicon-48.png',
  './icon-192.png',
  './icon-512.png',
  './maskable-512.png',
  './apple-touch-icon.png'
];
var NETWORK_TIMEOUT_MS = 3500;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // cache: 'reload' skips the browser's HTTP cache so the new version's files are fetched fresh.
      return cache.addAll(APP_FILES.map(function (url) { return new Request(url, { cache: 'reload' }); }));
    })
  );
  // No skipWaiting() here: the person decides when to switch to the new version.
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        // Only remove OneStep's own older caches.
        if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE) return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'GET_VERSION' && event.ports && event.ports[0]) event.ports[0].postMessage({ version: VERSION });
});

function inScope(url) {
  return url.origin === self.location.origin && url.href.indexOf(self.registration.scope) === 0;
}

function isAppPage(url) {
  var base = new URL('./', self.registration.scope).pathname;
  return url.pathname === base || url.pathname === base + 'index.html';
}

function timeout(ms) {
  return new Promise(function (resolve, reject) { setTimeout(function () { reject(new Error('timeout')); }, ms); });
}

/* Pages: try the network first so people get the newest version when online;
   fall back to the saved copy when offline or when the network is very slow. */
function handleNavigation(request) {
  var network = fetch(request).then(function (response) {
    if (response && response.ok && response.type === 'basic') {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) { cache.put('./index.html', copy); });
    }
    return response;
  });
  return Promise.race([network, timeout(NETWORK_TIMEOUT_MS)]).catch(function () {
    return caches.open(CACHE).then(function (cache) {
      return cache.match('./index.html').then(function (hit) {
        return hit || cache.match('./') || network;
      });
    });
  });
}

/* App files (icons, manifest): use the saved copy, and fetch it if missing. */
function handleAsset(request) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(request, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(request);
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (!inScope(url)) return; // not OneStep's: let the browser handle it normally
  if (url.pathname.slice(-6) === '/sw.js') return;
  if (request.mode === 'navigate') {
    // Only OneStep's own page is kept for offline use. Any other page in the folder
    // (for example a test copy) is left to the browser and never stored.
    if (!isAppPage(url)) return;
    event.respondWith(handleNavigation(request));
    return;
  }
  event.respondWith(handleAsset(request));
});
