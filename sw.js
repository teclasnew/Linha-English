/* Trilha ao Inglês · service worker v46
   Atualização segura (correção da tela branca ao atualizar, 2027-01-01):
   - A versão nova só assume se o casco crítico (index + css/js da versão)
     baixar inteiro. Se falhar, a versão antiga continua servindo o site
     consistente — nunca mistura index novo com script velho.
   - Assets: cache-first SÓ com a versão exata (?v=46). Cópia de outra
     versão é último recurso offline, nunca a primeira escolha.
   - Navegação: network-first com prazo; resposta de erro (404/5xx durante
     publicação) NÃO é servida nem guardada — cai pra cópia boa do cache,
     e no pior caso mostra uma página de recuperação, nunca tela branca.
   - O cache da versão anterior é mantido por uma geração como reserva. */
'use strict';

var VERSION = 'v46';
var CACHE = 'trilha-' + VERSION;
var RUNTIME = 'trilha-runtime-' + VERSION;

/* Casco crítico: sem qualquer um destes a versão nova não assume. */
var CRITICAL = [
  './index.html',
  './styles.css?v=46',
  './carne-a.css?v=46',
  './carne-b.css?v=46',
  './carne-c.css?v=46',
  './correcoes.css?v=46',
  './repos.css?v=46',
  './correcoes2.css?v=46',
  './rodada.css?v=46',
  './bugs.css?v=46',
  './script-main.js?v=46',
  './correcoes.js?v=46',
  './correcoes2.js?v=46',
  './icones.js?v=46',
  './rodada.js?v=46',
  './bugs.js?v=46'
];

/* Opcional: entra se der; se faltar, baixa no primeiro uso real. */
var OPTIONAL = [
  './manifest.webmanifest',
  './imagens1.js?v=46',
  './imagens2.js?v=46',
  './imagens3.js?v=46',
  './imagens4.js?v=46',
  './imagens5.js?v=46',
  './fix-imgs.js?v=46',
  './dados-b1.js?v=46',
  './dados-b2.js?v=46',
  './dados-c1.js?v=46',
  './dados-c2.js?v=46',
  './padaria-img1.js?v=46',
  './padaria-img2.js?v=46',
  './padaria-img3.js?v=46',
  './padaria.js?v=46',
  './carne-a.js?v=46',
  './carne-b.js?v=46',
  './carne-c.js?v=46',
  './cefr-dados.js?v=46',
  './repos.js?v=46',
  './fotos1.js?v=46',
  './fotos2.js?v=46',
  './fotos3.js?v=46',
  './fotos4.js?v=46',
  './arara.png',
  './icon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* Crítico: tudo ou nada. Se um arquivo falhar, a instalação falha
         e a versão antiga segue no comando (site consistente). */
      return Promise.all(CRITICAL.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' }));
      })).then(function () {
        return Promise.allSettled(OPTIONAL.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' }));
        }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      var mine = keys.filter(function (k) { return k.indexOf('trilha-') === 0; });
      /* Mantém a geração anterior como reserva; apaga só as mais velhas. */
      var previous = mine.filter(function (k) {
        return k !== CACHE && k !== RUNTIME && k.indexOf('trilha-runtime-') !== 0;
      }).sort();
      var keepPrev = previous.length ? previous[previous.length - 1] : null;
      return Promise.all(mine.map(function (key) {
        if (key === CACHE || key === RUNTIME || key === keepPrev) return null;
        return caches.delete(key);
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
  if (!response || response.status !== 200) return;
  var copy = response.clone();
  caches.open(cacheName).then(function (cache) {
    cache.put(request, copy).catch(function () { /* cota cheia: segue */ });
  }).catch(function () {});
}

function recoveryPage() {
  var html = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Trilha ao Inglês</title></head>' +
    '<body style="font-family:system-ui,sans-serif;background:#f4f3ed;color:#29332e;' +
    'display:grid;place-items:center;min-height:100dvh;margin:0;padding:24px;text-align:center">' +
    '<div><h1 style="font-size:22px">A Trilha tropeçou ao carregar</h1>' +
    '<p>Seu progresso está salvo neste aparelho. Toque pra recarregar.</p>' +
    '<button onclick="location.reload()" style="font:inherit;font-weight:800;' +
    'padding:14px 26px;border:0;border-radius:999px;background:#526c58;color:#fff;' +
    'cursor:pointer">Recarregar a Trilha</button></div></body></html>';
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

function fetchWithTimeout(request, ms) {
  return new Promise(function (resolve, reject) {
    var done = false;
    var timer = setTimeout(function () {
      if (!done) { done = true; reject(new Error('timeout')); }
    }, ms);
    fetch(request).then(function (r) {
      if (!done) { done = true; clearTimeout(timer); resolve(r); }
    }, function (e) {
      if (!done) { done = true; clearTimeout(timer); reject(e); }
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  var sameOrigin = url.origin === self.location.origin;

  /* Navegação / index: rede primeiro (com prazo), só aceita resposta boa.
     Erro de publicação ou rede lenta cai pra cópia guardada; sem cópia,
     página de recuperação — nunca 404/tela branca. */
  if (sameOrigin && isIndexRequest(request, url)) {
    event.respondWith(
      fetchWithTimeout(request, 6000).then(function (response) {
        if (response && response.ok) {
          putInCache(CACHE, './index.html', response);
          return response;
        }
        throw new Error('resposta ruim: ' + (response && response.status));
      }).catch(function () {
        return caches.match('./index.html', { ignoreSearch: true })
          .then(function (cached) {
            return cached || caches.match('./', { ignoreSearch: true });
          })
          .then(function (cached) { return cached || recoveryPage(); });
      })
    );
    return;
  }

  /* Assets do site: versão exata do cache primeiro (conjunto consistente).
     Sem cópia exata, busca na rede e guarda; só offline é que serve
     cópia de outra versão, como último recurso. */
  if (sameOrigin) {
    event.respondWith(
      caches.match(request).then(function (cached) {
        if (cached) return cached;
        return fetch(request).then(function (response) {
          if (response && response.ok) {
            putInCache(RUNTIME, request, response);
            return response;
          }
          throw new Error('resposta ruim: ' + (response && response.status));
        }).catch(function (err) {
          return caches.match(request, { ignoreSearch: true }).then(function (loose) {
            if (loose) return loose;
            throw err;
          });
        });
      })
    );
    return;
  }

  /* Outros domínios (fontes do Google, foto da home): network-first. */
  event.respondWith(
    fetch(request).then(function (response) {
      if (response && (response.ok || response.type === 'opaque')) {
        putInCache(RUNTIME, request, response);
      }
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
