/* Trilha ao Inglês · service worker v39
   - Cache versionado: ao subir de versão, troque VERSION (e o ?v= dos assets no index).
   - index/navegação: network-first (cai pro cache sem internet).
   - Assets do próprio site (css/js/imagens): cache-first; o que for baixado uma vez
     (aulas, fotos, frames) fica guardado e abre offline.
   - Outros domínios (fontes, foto da home): network-first com fallback pro cache.
   O pré-cache é tolerante: se um arquivo opcional faltar (ex.: carne-a/b de outra
   frente ainda não integrada), a instalação NÃO quebra — ele entra no cache no
   primeiro uso real. */
'use strict';

var VERSION = 'v43';
var CACHE = 'trilha-' + VERSION;
var RUNTIME = 'trilha-runtime-' + VERSION;

var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles.css?v=43',
  './carne-c.css?v=43',
  './script-main.js?v=43',
  './imagens1.js?v=43',
  './imagens2.js?v=43',
  './imagens3.js?v=43',
  './imagens4.js?v=43',
  './imagens5.js?v=43',
  './fix-imgs.js?v=43',
  './dados-b1.js?v=43',
  './dados-b2.js?v=43',
  './dados-c1.js?v=43',
  './dados-c2.js?v=43',
  './padaria-img1.js?v=43',
  './padaria-img2.js?v=43',
  './padaria-img3.js?v=43',
  './padaria.js?v=43',
  './carne-a.js?v=43',
  './correcoes.js?v=43',
  './cefr-dados.js?v=43',
  './repos.js?v=43',
  './repos.css?v=43',
  './correcoes.css?v=43',
  './correcoes2.js?v=43',
  './correcoes2.css?v=43',
  './rodada.css?v=43',
  './icones.js?v=43',
  './rodada.js?v=43',
  './carne-a.css?v=43',
  './carne-b.js?v=43',
  './carne-b.css?v=43',
  './carne-c.js?v=43',
  './arara.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.allSettled(PRECACHE.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' }));
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf('trilha-') === 0 && key !== CACHE && key !== RUNTIME) {
          return caches.delete(key);
        }
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function isIndexRequest(request, url) {
  return request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html');
}

function putInCache(cacheName, request, response) {
  if (!response || (response.status !== 200 && response.type !== 'opaque')) return;
  var copy = response.clone();
  caches.open(cacheName).then(function (cache) {
    cache.put(request, copy).catch(function () { /* cota cheia: segue sem guardar */ });
  }).catch(function () {});
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  var sameOrigin = url.origin === self.location.origin;

  /* Navegação / index: network-first, offline cai na cópia guardada. */
  if (sameOrigin && isIndexRequest(request, url)) {
    event.respondWith(
      fetch(request).then(function (response) {
        putInCache(CACHE, './index.html', response);
        return response;
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true })
          .then(function (cached) {
            return cached || caches.match('./', { ignoreSearch: true });
          });
      })
    );
    return;
  }

  /* Assets do site: cache-first (aulas já carregadas abrem offline).
     ignoreSearch como reserva: se o ?v= mudar e a rede cair, serve a cópia guardada. */
  if (sameOrigin) {
    event.respondWith(
      caches.match(request).then(function (cached) {
        if (cached) return cached;
        return caches.match(request, { ignoreSearch: true }).then(function (loose) {
          if (loose && url.search) {
            /* Tem cópia de outra versão: tenta atualizar em segundo plano. */
            fetch(request).then(function (response) {
              putInCache(RUNTIME, request, response);
            }).catch(function () {});
            return loose;
          }
          return fetch(request).then(function (response) {
            putInCache(RUNTIME, request, response);
            return response;
          });
        });
      })
    );
    return;
  }

  /* Outros domínios (fontes do Google, foto da home): network-first. */
  event.respondWith(
    fetch(request).then(function (response) {
      putInCache(RUNTIME, request, response);
      return response;
    }).catch(function () {
      return caches.match(request, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        throw new Error('offline e sem cópia guardada: ' + request.url);
      });
    })
  );
});

/* Clique no lembrete da meta: traz o app pra frente (ou abre). */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) return list[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
      return null;
    })
  );
});
