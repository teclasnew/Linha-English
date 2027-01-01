/* ============================================================================
   carne-a.js — Trilha ao Inglês v38 · Frente A
   1) BACKUP: exportar/importar progresso (JSON), código de recuperação
      copiável (gzip + base64url, com checksum) e restaurar por código.
   2) REVISÃO ESPAÇADA (SRS): fila sobre os erros salvos (state.errors),
      o vocabulário (state.vocab) e as revisões de aula (state.reviews),
      intervalos 1/3/7/14/30 dias ajustados por acerto/erro.

   INTEGRAÇÃO (quem monta o index.html):
   - <link rel="stylesheet" href="carne-a.css?v=38"> no <head>, depois de styles.css.
     (Se o link faltar, este arquivo injeta o mesmo CSS sozinho — módulo auto-contido.)
   - <script src="carne-a.js?v=38"></script> por ÚLTIMO, depois de padaria.js.
   Não edita nem depende de mudança no index além dessas duas linhas.

   COMPATIBILIDADE:
   - Estado continua em localStorage 'trilhaV5', no mesmo formato. A única
     chave nova é state.srs (ignorada pelo código antigo). Progresso, trava
     de progressão, padaria e meta diária não são tocados.
   - state.reviews continua [{key,next,interval}]; só colapsamos duplicatas
     da mesma aula (antes eram 4 entradas por aula e o contador inflava).
   - Hooks defensivos (typeof) em state/save/render/go/toast/updateShell/
     home/settings/perfilPage/reviews quando existirem. Sem eles, o módulo
     ainda expõe window.CarneA e trabalha direto no localStorage.
   - NÃO chama playResultTone/recordPerf de propósito: o playResultTone
     captura erro novo em state.errors e mexeria no termômetro; a sessão
     de revisão não deve duplicar erro nem distorcer o desempenho das aulas.
   ============================================================================ */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__carneA) return;
  window.__carneA = true;

  var DAY = 86400000;
  var INTERVALS = [1, 3, 7, 14, 30];      // escada do SRS, em dias
  var SESSION_CAP = 25;                    // teto da sessão do dia
  var LS_KEY = 'trilhaV5';
  var BEFORE_KEY = 'trilhaV5.beforeImport'; // cópia de segurança pré-importação
  var SESSION_KEY = 'carneSrsSession';      // sessionStorage: retomar sessão

  /* ---------------- utilidades ---------------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function startOfDay(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function dueIn(days, from) { return startOfDay((from || Date.now()) + days * DAY); }
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }); }
    catch (e) { return ''; }
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function hashStr(s) {
    var h = 2166136261;
    s = String(s || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function seededShuffle(arr, seedStr) {
    var a = arr.slice(), seed = parseInt(hashStr(seedStr), 36) || 1;
    function rnd() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function notify(msg) {
    try { if (typeof toast === 'function') { toast(msg); return; } } catch (e) {}
    var t = $('#toast');
    if (t) { t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 2300); }
  }
  function beep(ok) {
    try {
      var st = getState();
      if (st && st.sounds === false) return;
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx(), osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.frequency.value = ok ? 660 : 220; gain.gain.value = 0.04;
      osc.connect(gain); gain.connect(ctx.destination); osc.start();
      osc.stop(ctx.currentTime + 0.12); osc.onended = function () { ctx.close(); };
    } catch (e) {}
  }

  /* ---------------- acesso ao estado ---------------- */
  function getState() {
    try { if (typeof state !== 'undefined' && state && typeof state === 'object') return state; } catch (e) {}
    try { return JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { return null; }
  }
  function setState(next) {
    try { state = next; return true; } catch (e) { /* sem global state: grava direto */ }
    try { localStorage.setItem(LS_KEY, JSON.stringify(next)); return true; } catch (e) { return false; }
  }
  var syncing = false;
  function persist() {
    try { if (typeof save === 'function') { save(); return; } } catch (e) {}
    try { var st = getState(); if (st) localStorage.setItem(LS_KEY, JSON.stringify(st)); } catch (e) {}
  }
  function currentPageName() {
    try { if (typeof currentPage !== 'undefined') return currentPage; } catch (e) {}
    return '';
  }

  /* ==========================================================================
     REVISÃO ESPAÇADA (SRS)
     Formatos reais inspecionados na v37:
       state.errors  = [{id,key,cat,question,chosen,correct,options[],lesson,at}]
       state.vocab   = [{word,meaning,date}]
       state.reviews = [{key:'unidade-aula',next,interval,done?}] (4 por aula)
     Novo: state.srs = {v:1, items:{ id:{id,kind,ref,step,due,last,reps,lapses,created} }}
       kind: 'error' | 'vocab' | 'lesson' · step: índice em INTERVALS.
     Acerto sobe um degrau (1→3→7→14→30, teto 30). Erro volta pro degrau 0
     (1 dia) e o item reaparece uma vez no fim da sessão, só pra treinar.
     ========================================================================== */
  function ensureSrs(st) {
    if (!st.srs || typeof st.srs !== 'object') st.srs = {};
    st.srs.v = 1;
    if (!st.srs.items || typeof st.srs.items !== 'object') st.srs.items = {};
    return st.srs;
  }
  function stepForInterval(days) {
    var step = 0;
    INTERVALS.forEach(function (d, i) { if (days >= d) step = i; });
    return step;
  }

  function syncSrs() {
    var st = getState();
    if (!st) return { due: 0, total: 0, nextDue: null };
    if (!Array.isArray(st.errors)) st.errors = [];
    if (!Array.isArray(st.vocab)) st.vocab = [];
    if (!Array.isArray(st.reviews)) st.reviews = [];
    var items = ensureSrs(st).items;
    var seen = {}, changed = false, now = Date.now();

    // Colapsa as 4 entradas por aula numa só (a mais cedo), mesmo formato.
    var byKey = {};
    st.reviews.forEach(function (r) {
      if (r && r.key && (!byKey[r.key] || r.next < byKey[r.key].next)) byKey[r.key] = r;
    });
    var collapsed = Object.keys(byKey).map(function (k) { return byKey[k]; });
    if (collapsed.length !== st.reviews.length) { st.reviews = collapsed; changed = true; }

    function ensure(id, kind, ref, step, due) {
      seen[id] = true;
      if (!items[id]) {
        items[id] = { id: id, kind: kind, ref: ref, step: step, due: due, last: null, reps: 0, lapses: 0, created: now };
        changed = true;
      }
      return items[id];
    }
    st.errors.forEach(function (e) {
      if (!e || !e.question) return;
      ensure('e:' + (e.id || hashStr(e.key || e.question)), 'error', e.id || '', 0, dueIn(1, e.at || now));
    });
    st.vocab.forEach(function (v) {
      if (!v || !v.word) return;
      ensure('v:' + String(v.word).trim().toLowerCase(), 'vocab', v.word, 0, dueIn(1, v.date || now));
    });
    st.reviews.forEach(function (r) {
      if (!r || !r.key) return;
      var it = ensure('l:' + r.key, 'lesson', r.key, stepForInterval(r.interval || 1), r.next || dueIn(1, now));
      // Se a entrada antiga foi reagendada por fora (botão Revisar antigo), acompanha.
      if (it.last == null && r.next && r.next !== it.due) { it.due = r.next; changed = true; }
    });
    // Item cuja fonte sumiu (erro removido, palavra apagada) sai da fila.
    Object.keys(items).forEach(function (id) { if (!seen[id]) { delete items[id]; changed = true; } });

    if (changed && !syncing) {
      syncing = true;
      try { persist(); } finally { syncing = false; }
    }
    return srsStats();
  }

  function allItems() {
    var st = getState(); if (!st) return [];
    var items = ensureSrs(st).items;
    return Object.keys(items).map(function (id) { return items[id]; })
      .sort(function (a, b) { return a.due - b.due; });
  }
  function dueItems() {
    var now = Date.now();
    return allItems().filter(function (it) { return it.due <= now; });
  }
  function srsStats() {
    var all = allItems(), due = dueItems();
    var future = all.filter(function (it) { return it.due > Date.now(); });
    return { due: due.length, total: all.length, nextDue: future.length ? future[0].due : null };
  }

  function grade(itemId, ok, practiceOnly) {
    var st = getState(); if (!st) return null;
    var it = ensureSrs(st).items[itemId]; if (!it) return null;
    if (practiceOnly) return { item: it, interval: INTERVALS[it.step], due: it.due, practice: true };
    it.reps = (it.reps || 0) + 1;
    it.last = Date.now();
    if (ok) it.step = Math.min((it.step || 0) + 1, INTERVALS.length - 1);
    else { it.step = 0; it.lapses = (it.lapses || 0) + 1; }
    var interval = INTERVALS[it.step];
    it.due = dueIn(interval);
    if (it.kind === 'lesson' && Array.isArray(st.reviews)) {
      st.reviews.forEach(function (r) {
        if (r && r.key === it.ref) { r.next = it.due; r.interval = interval; delete r.done; }
      });
    }
    syncing = true;
    try { persist(); } finally { syncing = false; }
    paintReviewCount();
    return { item: it, interval: interval, due: it.due, practice: false };
  }

  /* ----- cartão de cada item ----- */
  function lessonTopic(key) {
    var parts = String(key).split('-'), u = Number(parts[0]), l = Number(parts[1]);
    var topic = null, unitTitle = null;
    try {
      if (typeof units !== 'undefined' && units[u]) {
        unitTitle = units[u].title;
        if (units[u].topics) topic = units[u].topics[l];
      }
    } catch (e) {}
    return { u: u, l: l, topic: topic || ('Aula ' + (l + 1)), unitTitle: unitTitle || ('Unidade ' + (u + 1)) };
  }
  function itemTitle(it) {
    var st = getState();
    if (it.kind === 'error') {
      var e = (st.errors || []).filter(function (x) { return x && (x.id === it.ref || ('e:' + (x.id || hashStr(x.key || x.question))) === it.id); })[0];
      return e ? e.question : 'Questão errada';
    }
    if (it.kind === 'vocab') return it.ref;
    var lt = lessonTopic(it.ref);
    return lt.topic;
  }
  function kindLabel(kind) {
    return kind === 'error' ? 'Erro salvo' : kind === 'vocab' ? 'Palavra' : 'Aula';
  }
  function cardFor(it) {
    var st = getState();
    if (it.kind === 'error') {
      var e = (st.errors || []).filter(function (x) { return x && (x.id === it.ref || ('e:' + (x.id || hashStr(x.key || x.question))) === it.id); })[0];
      if (!e) return null;
      var opts = [];
      (e.options || []).forEach(function (o) { if (o && opts.indexOf(o) < 0) opts.push(o); });
      if (e.correct && opts.indexOf(e.correct) < 0) opts.push(e.correct);
      var explain = (e.cat ? 'Tipo: ' + e.cat + '. ' : '') + (e.lesson ? e.lesson + '. ' : '') +
        (e.chosen ? 'Da outra vez você respondeu: ' + e.chosen + '.' : '');
      if (opts.length >= 2 && e.correct) {
        return { kind: 'error', prompt: e.question, sub: 'Você errou essa antes. Qual é a certa?',
                 options: seededShuffle(opts, it.id + ':' + it.reps), correct: e.correct, explain: explain };
      }
      return { kind: 'error', prompt: e.question, sub: 'Você errou essa antes. Tenta lembrar a resposta.',
               reveal: e.correct || '(sem resposta certa registrada)', explain: explain };
    }
    if (it.kind === 'vocab') {
      var v = (st.vocab || []).filter(function (x) { return x && String(x.word).trim().toLowerCase() === String(it.ref).trim().toLowerCase(); })[0];
      if (!v) return null;
      var reverse = (it.reps || 0) % 2 === 1;
      var pool = (st.vocab || []).filter(function (x) { return x && x.word !== v.word && x.meaning; });
      if (pool.length >= 3) {
        var distract = seededShuffle(pool, it.id + ':' + it.reps).slice(0, 3);
        if (reverse) {
          return { kind: 'vocab', prompt: 'Como se diz “' + v.meaning + '” em inglês?', sub: 'Do seu caderno de vocabulário.',
                   options: seededShuffle([v.word].concat(distract.map(function (x) { return x.word; })), it.id + 'r:' + it.reps),
                   correct: v.word, explain: v.word + ' = ' + v.meaning };
        }
        return { kind: 'vocab', prompt: 'O que significa “' + v.word + '”?', sub: 'Do seu caderno de vocabulário.',
                 options: seededShuffle([v.meaning].concat(distract.map(function (x) { return x.meaning; })), it.id + 'r:' + it.reps),
                 correct: v.meaning, explain: v.word + ' = ' + v.meaning };
      }
      return { kind: 'vocab', prompt: reverse ? ('Como se diz “' + v.meaning + '” em inglês?') : ('O que significa “' + v.word + '”?'),
               sub: 'Do seu caderno de vocabulário. (Com 4+ palavras salvas, vira múltipla escolha.)',
               reveal: reverse ? v.word : v.meaning, explain: v.word + ' = ' + v.meaning };
    }
    var lt = lessonTopic(it.ref);
    return { kind: 'lesson', prompt: lt.topic,
             sub: lt.unitTitle + ' · Aula ' + (lt.l + 1) + '. Antes de abrir: você lembra do conteúdo principal dessa aula?',
             reveal: lt.topic + ' — ' + lt.unitTitle,
             explain: 'Se travou, abre a aula, dá uma olhada rápida e volta pra cá: a sessão fica guardada.',
             lessonKey: it.ref };
  }

  /* ----- sessão do dia ----- */
  var session = null; // {queue:[{id,practice,requeued}],idx,ok,wrong,anticipated,total}
  function saveSession() {
    try {
      if (session) sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }
  function loadSession() {
    try {
      var s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      if (s && Array.isArray(s.queue) && s.idx < s.queue.length) return s;
    } catch (e) {}
    return null;
  }
  function startSession(anticipated) {
    syncSrs();
    var pool = anticipated ? allItems() : dueItems();
    if (!pool.length) return false;
    session = {
      queue: pool.slice(0, SESSION_CAP).map(function (it) { return { id: it.id, practice: false, requeued: false }; }),
      idx: 0, ok: 0, wrong: 0, anticipated: !!anticipated, total: Math.min(pool.length, SESSION_CAP)
    };
    saveSession();
    drawSession();
    return true;
  }
  function sessionRoot() { return $('#carneSrsRoot'); }
  function drawSession() {
    var root = sessionRoot(); if (!root || !session) return;
    if (session.idx >= session.queue.length) { drawSummary(root); return; }
    var entry = session.queue[session.idx];
    var st = getState();
    var it = st && ensureSrs(st).items[entry.id];
    var card = it && cardFor(it);
    if (!card) { session.idx++; saveSession(); drawSession(); return; }
    var doneCount = session.ok + session.wrong;
    var pct = session.total ? Math.round(doneCount / session.total * 100) : 0;
    var html = '<section class="panel carne-session" aria-live="polite">' +
      '<div class="carne-progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="carne-session-meta"><span class="chip">' + esc(kindLabel(card.kind)) + '</span>' +
      '<span class="chip">Item ' + (doneCount + 1) + ' de ' + session.total + '</span>' +
      (entry.practice ? '<span class="chip">Treino de novo (não muda o prazo)</span>' : '') +
      (session.anticipated ? '<span class="chip">Revisão antecipada</span>' : '') + '</div>' +
      '<p class="carne-prompt">' + esc(card.prompt) + '</p>' +
      '<p class="carne-prompt-sub">' + esc(card.sub || '') + '</p>';
    if (card.options) {
      html += card.options.map(function (o) {
        return '<button type="button" class="quiz-option carne-opt" data-carne="srs-option" data-value="' + esc(o) + '">' + esc(o) + '</button>';
      }).join('');
    } else {
      html += '<div class="carne-reveal" id="carneReveal" hidden><small>Resposta</small><br><b>' + esc(card.reveal) + '</b>' +
        (card.explain ? '<p class="carne-small">' + esc(card.explain) + '</p>' : '') + '</div>' +
        '<div class="carne-actions" id="carneRevealActions">' +
        '<button type="button" class="btn btn-primary" data-carne="srs-reveal">Mostrar resposta</button>' +
        (card.lessonKey ? '<button type="button" class="btn" data-carne="srs-open-lesson" data-key="' + esc(card.lessonKey) + '">Abrir a aula pra conferir</button>' : '') +
        '</div>' +
        '<div class="carne-actions" id="carneGradeActions" hidden>' +
        '<button type="button" class="btn" data-carne="srs-grade" data-ok="0">Não lembrei</button>' +
        '<button type="button" class="btn btn-primary" data-carne="srs-grade" data-ok="1">Lembrei</button></div>';
    }
    html += '<p class="carne-feedback" id="carneFeedback" aria-live="polite"></p>' +
      '<div class="carne-actions" id="carneNextActions" hidden>' +
      '<button type="button" class="btn btn-primary" data-carne="srs-next">' +
      (session.idx + 1 >= session.queue.length ? 'Ver resultado' : 'Próxima') + '</button></div>' +
      '<div class="carne-actions"><button type="button" class="btn btn-soft" data-carne="srs-quit">Pausar e voltar pra fila</button></div>' +
      '</section>';
    root.innerHTML = html;
    root.dataset.carneCard = JSON.stringify({ id: entry.id, correct: card.correct || null, explain: card.explain || '' });
  }
  function answerCurrent(ok, feedbackText) {
    if (!session) return;
    var entry = session.queue[session.idx];
    var result = grade(entry.id, ok, entry.practice);
    if (!entry.practice) { if (ok) session.ok++; else session.wrong++; }
    if (!ok && !entry.practice && !entry.requeued) {
      session.queue.push({ id: entry.id, practice: true, requeued: true });
    }
    session.idx++;               // avança já: se sair no meio, não corrige 2x
    saveSession();
    beep(ok);
    var fb = $('#carneFeedback');
    if (fb) {
      fb.className = 'carne-feedback ' + (ok ? 'ok' : 'err');
      fb.textContent = feedbackText + (result && !result.practice
        ? (ok ? ' Próxima revisão em ' + plural(result.interval, 'dia', 'dias') + ' (' + fmtDate(result.due) + ').'
              : ' Volta amanhã pra fixar.')
        : '');
    }
    var next = $('#carneNextActions');
    if (next) {
      next.hidden = false;
      var nextBtn = next.querySelector('[data-carne="srs-next"]');
      if (nextBtn) nextBtn.textContent = session.idx >= session.queue.length ? 'Ver resultado' : 'Próxima';
    }
    var gradeBox = $('#carneGradeActions'); if (gradeBox) gradeBox.hidden = true;
    var revealBox = $('#carneRevealActions'); if (revealBox) revealBox.hidden = true;
  }
  function drawSummary(root) {
    var stats = srsStats();
    var total = session.ok + session.wrong;
    root.innerHTML = '<section class="panel carne-session carne-summary">' +
      '<div class="eyebrow">REVISÃO DO DIA</div>' +
      '<b>' + session.ok + '/' + total + ' de acertos</b>' +
      '<p>' + (session.wrong
        ? plural(session.wrong, 'item voltou', 'itens voltaram') + ' pra amanhã — é assim que fixa.'
        : 'Tudo certo. A memória agradece.') +
      (stats.due ? ' Ainda restam ' + plural(stats.due, 'revisão vencida', 'revisões vencidas') + ' na fila.'
                 : (stats.nextDue ? ' Próxima revisão: ' + fmtDate(stats.nextDue) + '.' : '')) + '</p>' +
      '<div class="carne-actions" style="justify-content:center">' +
      (stats.due ? '<button type="button" class="btn btn-primary" data-carne="srs-start">Continuar revisando</button>' : '') +
      '<button type="button" class="btn" data-carne="srs-queue">Ver a fila</button>' +
      '<button type="button" class="btn btn-soft" data-page="inicio">Voltar pro início</button></div></section>';
    session = null; saveSession();
    paintReviewCount();
  }

  /* ----- página de revisões (substitui a antiga, mantendo a agenda) ----- */
  function whenLabel(it) {
    var now = Date.now();
    if (it.due <= now) {
      var days = Math.floor((startOfDay(now) - startOfDay(it.due)) / DAY);
      return { text: days <= 0 ? 'Vence hoje' : 'Vencida há ' + plural(days, 'dia', 'dias'), due: true };
    }
    var d = Math.round((startOfDay(it.due) - startOfDay(now)) / DAY);
    return { text: d === 1 ? 'Amanhã' : fmtDate(it.due) + ' · em ' + plural(d, 'dia', 'dias'), due: false };
  }
  function srsRow(it) {
    var w = whenLabel(it);
    return '<div class="carne-srs-row"><span class="carne-kind">' + esc(kindLabel(it.kind)) + '</span>' +
      '<div><b>' + esc(itemTitle(it)) + '</b><small>Intervalo atual: ' + plural(INTERVALS[it.step || 0], 'dia', 'dias') +
      (it.reps ? ' · ' + plural(it.reps, 'revisão feita', 'revisões feitas') : ' · ainda não revisado') + '</small></div>' +
      '<span class="carne-when' + (w.due ? ' due' : '') + '">' + esc(w.text) + '</span></div>';
  }
  function reviewsPage() {
    var root = $('#pageContent'); if (!root) return;
    var stats = syncSrs();
    var head = '';
    try {
      if (typeof heading === 'function') {
        head = heading('REVISÃO ESPAÇADA', 'Revisões',
          'Seus erros, suas palavras e suas aulas voltam em 1, 3, 7, 14 e 30 dias. Acertou, o prazo estica; errou, volta pra amanhã. É assim que a memória fixa.');
      }
    } catch (e) {}
    if (!head) head = '<div class="page-heading"><div><div class="eyebrow">REVISÃO ESPAÇADA</div><h1>Revisões</h1></div></div>';

    var saved = loadSession();
    var html = head +
      '<section class="panel" style="margin-bottom:16px"><div class="carne-srs-top">' +
      '<div class="carne-srs-nums">' +
      '<div class="carne-srs-num"><b>' + stats.due + '</b><small>vencidas pra hoje</small></div>' +
      '<div class="carne-srs-num"><b>' + stats.total + '</b><small>itens na fila</small></div>' +
      '<div class="carne-srs-num"><b>' + (stats.nextDue ? fmtDate(stats.nextDue) : '—') + '</b><small>próxima revisão</small></div>' +
      '</div><div class="carne-actions">' +
      (saved ? '<button type="button" class="btn btn-primary" data-carne="srs-resume">Continuar sessão (' +
        (saved.ok + saved.wrong) + ' de ' + saved.total + ')</button>' : '') +
      (stats.due ? '<button type="button" class="btn btn-primary" data-carne="srs-start">Começar revisão do dia</button>' : '') +
      (!stats.due && stats.total ? '<button type="button" class="btn" data-carne="srs-anticipated">Treinar antecipado</button>' : '') +
      '</div></div>' +
      (stats.due > SESSION_CAP ? '<p class="carne-small">A sessão do dia pega até ' + SESSION_CAP +
        ' itens, os mais vencidos primeiro. O resto continua na fila pra próxima sessão — sem pressa, mas sem sumir.</p>' : '') +
      '</section><div id="carneSrsRoot">';

    if (!stats.total) {
      html += '<section class="panel empty-state">Nenhum item na fila ainda — e tudo bem, ela nasce do seu estudo.<br>' +
        'Quando você <b>errar uma questão</b> numa aula, ela cai aqui automaticamente. ' +
        'Palavras que você <b>adicionar no Vocabulário</b> e <b>aulas concluídas</b> também entram, ' +
        'pra voltar em 1, 3, 7, 14 e 30 dias.' +
        '<div class="carne-actions" style="justify-content:center;margin-top:14px">' +
        '<button type="button" class="btn btn-primary" data-page="aprender">Ir pra uma aula</button>' +
        '<button type="button" class="btn" data-page="vocabulario">Adicionar palavra</button></div></section>';
    } else {
      var due = dueItems(), future = allItems().filter(function (it) { return it.due > Date.now(); });
      if (!due.length) {
        html += '<section class="panel empty-state">Tudo em dia por aqui. Nenhuma revisão vencida.' +
          (stats.nextDue ? '<br>A próxima chega em <b>' + fmtDate(stats.nextDue) + '</b>. Se quiser, dá pra treinar antecipado no botão acima.' : '') +
          '</section>';
      } else {
        html += '<div class="section-head"><h2>Vencidas pra hoje</h2><span class="chip">' + due.length + '</span></div>' +
          '<div class="carne-srs-list">' + due.slice(0, 30).map(srsRow).join('') + '</div>' +
          (due.length > 30 ? '<p class="carne-small">…e mais ' + (due.length - 30) + ' na fila.</p>' : '');
      }
      if (future.length) {
        html += '<div class="section-head"><h2>Próximas</h2><span class="chip">' + future.length + '</span></div>' +
          '<div class="carne-srs-list">' + future.slice(0, 10).map(srsRow).join('') + '</div>';
      }
      var st = getState();
      var lessons = (st.reviews || []).slice().sort(function (a, b) { return a.next - b.next; });
      if (lessons.length) {
        html += '<div class="section-head"><h2>Agenda das aulas</h2><span class="chip">' + lessons.length + '</span></div>' +
          '<div class="carne-srs-list">' + lessons.slice(0, 15).map(function (r) {
            var lt = lessonTopic(r.key);
            var w = whenLabel({ due: r.next });
            return '<div class="carne-srs-row"><span class="carne-kind">Aula</span><div><b>' + esc(lt.topic) + '</b>' +
              '<small>' + esc(lt.unitTitle) + ' · Aula ' + (lt.l + 1) + ' · intervalo de ' + plural(r.interval || 1, 'dia', 'dias') + '</small></div>' +
              '<span class="carne-when' + (w.due ? ' due' : '') + '">' + esc(w.text) + '</span>' +
              '<button type="button" class="btn" data-carne="srs-open-lesson" data-key="' + esc(r.key) + '">Abrir aula</button></div>';
          }).join('') + '</div>';
      }
    }
    html += '</div>';
    root.innerHTML = html;
    try { if (typeof bindActions === 'function') bindActions(); } catch (e) {}
    paintReviewCount();
  }

  function openLesson(key) {
    var parts = String(key).split('-'), u = Number(parts[0]), l = Number(parts[1]);
    try {
      if (typeof openUnit === 'function') { openUnit(u, l); return; }
    } catch (e) {}
    notify('Não consegui abrir a aula daqui. Vai em Aprender e abre a Unidade ' + (u + 1) + ', Aula ' + (l + 1) + '.');
  }

  /* ----- contador + meta diária ----- */
  function paintReviewCount() {
    var el = $('#reviewCount'); if (!el) return;
    var stats = srsStats();
    el.textContent = stats.due;
    el.title = stats.due ? plural(stats.due, 'revisão vencida', 'revisões vencidas') + ' pra hoje' : 'Nenhuma revisão vencida';
  }
  function injectGoalSrs() {
    var card = $('.goal-card'); if (!card) return;
    var stats = syncSrs();
    var el = card.querySelector('.carne-goal-srs');
    if (!el) { el = document.createElement('div'); el.className = 'carne-goal-srs'; card.appendChild(el); }
    el.innerHTML = stats.due
      ? '<span>Revisão espaçada: <b>' + plural(stats.due, 'vencida', 'vencidas') + '</b> pra hoje, junto da meta.</span>' +
        '<button type="button" class="btn btn-soft btn-small" data-page="revisoes">Revisar</button>'
      : '<span>Revisão espaçada em dia. Nada vencido junto da meta.</span>' +
        (stats.total ? '<button type="button" class="btn btn-soft btn-small" data-page="revisoes">Ver fila</button>' : '');
    // Cartão de estatística "Revisões pendentes" passa a contar a fila inteira.
    $$('.stat-card').forEach(function (sc) {
      if (sc.textContent.indexOf('Revisões pendentes') >= 0) {
        var val = sc.querySelector('.stat-value'); if (val) val.textContent = stats.due;
        var foot = sc.querySelector('.stat-foot');
        if (foot) foot.textContent = stats.total
          ? plural(stats.total, 'item na fila', 'itens na fila') + ' (erros, palavras e aulas)'
          : 'Erre uma questão ou salve uma palavra pra começar';
      }
    });
    paintReviewCount();
  }

  /* ==========================================================================
     BACKUP E RECUPERAÇÃO
     Arquivo JSON: estado completo (inclusive foto do perfil).
     Código: estado essencial (sem a foto, que é pesada), gzip quando o
     navegador suporta, base64url, com CRC32 pra pegar código cortado/errado.
     Formato: TRILHA1.<g|u>.<base64url>.<crc32hex>
     ========================================================================== */
  function summaryOf(st) {
    st = st || {};
    return {
      aulas: Array.isArray(st.done) ? st.done.length : 0,
      palavras: Array.isArray(st.vocab) ? st.vocab.length : 0,
      erros: Array.isArray(st.errors) ? st.errors.length : 0,
      nivel: st.level || 'A1'
    };
  }
  function buildBackup() {
    var st = getState() || {};
    var payload = {
      app: 'trilha-ao-ingles', kind: 'backup', version: 1,
      exportedAt: new Date().toISOString(), state: st
    };
    var d = new Date();
    var name = 'trilha-backup-' + d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
    return { filename: name, json: JSON.stringify(payload, null, 2), summary: summaryOf(st) };
  }
  function exportBackup() {
    var b = buildBackup();
    try {
      var blob = new Blob([b.json], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = b.filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 4000);
      setBackupStatus('Backup baixado: ' + b.filename + ' (' + plural(b.summary.aulas, 'aula', 'aulas') + ', ' +
        plural(b.summary.palavras, 'palavra', 'palavras') + '). Guarda esse arquivo num lugar seguro.', true);
      return b;
    } catch (e) {
      setBackupStatus('Não consegui baixar o arquivo neste navegador. Usa o código de recuperação abaixo.', false);
      return null;
    }
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    var st = {};
    Object.keys(raw).forEach(function (k) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') return;
      st[k] = raw[k];
    });
    var looksLikeProgress = Array.isArray(st.done) || Array.isArray(st.vocab) || Array.isArray(st.errors) ||
      typeof st.level === 'string' || st.setup === true;
    if (!looksLikeProgress) return null;
    st.done = (Array.isArray(st.done) ? st.done : []).filter(function (k) { return /^\d+-\d+$/.test(String(k)); }).map(String);
    st.completionLog = (Array.isArray(st.completionLog) ? st.completionLog : [])
      .filter(function (x) { return x && x.key && x.at; });
    st.vocab = (Array.isArray(st.vocab) ? st.vocab : [])
      .filter(function (v) { return v && v.word && v.meaning; })
      .map(function (v) { return { word: String(v.word), meaning: String(v.meaning), date: Number(v.date) || Date.now() }; });
    st.errors = (Array.isArray(st.errors) ? st.errors : []).filter(function (e) { return e && e.question; }).slice(0, 300);
    st.reviews = (Array.isArray(st.reviews) ? st.reviews : [])
      .filter(function (r) { return r && /^\d+-\d+$/.test(String(r.key)) && isFinite(Number(r.next)); })
      .map(function (r) { return { key: String(r.key), next: Number(r.next), interval: Number(r.interval) || 1 }; });
    if (!st.answers || typeof st.answers !== 'object') st.answers = {};
    if (!st.profile || typeof st.profile !== 'object') st.profile = { name: '', photo: '' };
    if (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(st.level) < 0) st.level = 'A1';
    st.minutes = Math.min(240, Math.max(5, Number(st.minutes) || 30));
    if (typeof st.theme !== 'string') st.theme = 'sage';
    ['dark', 'animations', 'hints', 'sounds'].forEach(function (k) {
      if (st[k] !== undefined) st[k] = !!st[k];
    });
    if (st.animations === undefined) st.animations = true;
    if (st.hints === undefined) st.hints = true;
    if (!isFinite(Number(st.fontScale))) st.fontScale = 1;
    if (!isFinite(Number(st.audioRate))) st.audioRate = 0.88;
    if (typeof st.accentVoice !== 'string') st.accentVoice = 'en-US';
    if (st.srs && (typeof st.srs !== 'object' || !st.srs.items || typeof st.srs.items !== 'object')) delete st.srs;
    if (st.done.length || st.vocab.length || st.errors.length) st.setup = true;
    if (st.setup === undefined) st.setup = false;
    return st;
  }

  function applyImported(rawState, sourceLabel) {
    var next = sanitizeState(rawState);
    if (!next) {
      setBackupStatus('Esse ' + sourceLabel + ' não parece um backup da Trilha. Nada foi alterado.', false);
      return false;
    }
    var cur = summaryOf(getState()), inc = summaryOf(next);
    var msg = 'Restaurar esse backup?\n\n' +
      'Backup: nível ' + inc.nivel + ', ' + plural(inc.aulas, 'aula concluída', 'aulas concluídas') + ', ' +
      plural(inc.palavras, 'palavra', 'palavras') + ', ' + plural(inc.erros, 'erro salvo', 'erros salvos') + '.\n' +
      'Agora neste navegador: nível ' + cur.nivel + ', ' + plural(cur.aulas, 'aula', 'aulas') + ', ' +
      plural(cur.palavras, 'palavra', 'palavras') + '.\n\n' +
      'O progresso atual é substituído (fica uma cópia guardada pra desfazer, aqui mesmo).';
    var ok = true;
    try { ok = window.confirm(msg); } catch (e) { ok = true; }
    if (!ok) { setBackupStatus('Importação cancelada. Nada foi alterado.', false); return false; }
    try {
      var current = getState();
      if (current) localStorage.setItem(BEFORE_KEY, JSON.stringify(current));
    } catch (e) {}
    if (!setState(next)) {
      setBackupStatus('Não consegui gravar o backup neste navegador (armazenamento cheio ou bloqueado).', false);
      return false;
    }
    session = null; saveSession();
    syncSrs();
    persist();
    try { if (typeof updateShell === 'function') updateShell(); } catch (e) {}
    try { if (typeof applyProfile === 'function') applyProfile(); } catch (e) {}
    try { if (typeof render === 'function') render(); } catch (e) {}
    injectBackupIfNeeded(); injectGoalSrs(); paintReviewCount();
    setBackupStatus('Progresso restaurado: nível ' + inc.nivel + ', ' + plural(inc.aulas, 'aula', 'aulas') +
      '. Se foi engano, usa “Desfazer importação”.', true);
    notify('Backup restaurado. Bem-vindo de volta!');
    return true;
  }
  function importBackupText(text) {
    var data;
    try { data = JSON.parse(String(text || '')); }
    catch (e) { setBackupStatus('Arquivo inválido: não é um JSON legível. Nada foi alterado.', false); return false; }
    var raw = data && data.app === 'trilha-ao-ingles' && data.state ? data.state : data;
    return applyImported(raw, 'arquivo');
  }
  function undoImport() {
    var prev = null;
    try { prev = JSON.parse(localStorage.getItem(BEFORE_KEY) || 'null'); } catch (e) {}
    if (!prev) { setBackupStatus('Não há importação pra desfazer.', false); return false; }
    var ok = true;
    try { ok = window.confirm('Voltar pro progresso de antes da última importação?'); } catch (e) {}
    if (!ok) return false;
    try { localStorage.removeItem(BEFORE_KEY); } catch (e) {}
    setState(sanitizeState(prev) || prev);
    session = null; saveSession();
    syncSrs(); persist();
    try { if (typeof updateShell === 'function') updateShell(); } catch (e) {}
    try { if (typeof render === 'function') render(); } catch (e) {}
    injectBackupIfNeeded(); injectGoalSrs(); paintReviewCount();
    setBackupStatus('Pronto: voltei pro progresso anterior à importação.', true);
    return true;
  }

  /* ----- código de recuperação ----- */
  var ESSENTIAL_KEYS = ['setup', 'level', 'minutes', 'theme', 'dark', 'animations', 'hints', 'sounds',
    'fontScale', 'audioRate', 'accentVoice', 'customAccent', 'done', 'completionLog', 'answers',
    'vocab', 'reviews', 'errors', 'perf', 'unitScores', 'missionsDone', 'missionListenDone',
    'missionScrambleDone', 'missionCreateDone', 'missionPhrase', 'studyLog', 'goalToastDay',
    'levelTestAt', 'startedAt', 'production', 'srs'];
  function essentialState() {
    var st = getState() || {}, out = {};
    ESSENTIAL_KEYS.forEach(function (k) { if (st[k] !== undefined) out[k] = st[k]; });
    // A foto do perfil é pesada e não entra no código (o arquivo JSON leva tudo).
    out.profile = { name: (st.profile && st.profile.name) || '', photo: '' };
    return out;
  }
  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function bytesToB64Url(bytes) {
    var bin = '', CH = 0x8000;
    for (var i = 0; i < bytes.length; i += CH) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64UrlToBytes(s) {
    var b64 = s.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    var bin = atob(b64), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function gzipBytes(bytes) {
    var cs = new CompressionStream('gzip');
    var stream = new Blob([bytes]).stream().pipeThrough(cs);
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }
  function gunzipBytes(bytes) {
    var ds = new DecompressionStream('gzip');
    var stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Response(stream).arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  }
  function makeRecoveryCode() {
    var json = JSON.stringify(essentialState());
    var bytes = new TextEncoder().encode(json);
    var crc = crc32(bytes).toString(16).padStart(8, '0');
    var finish = function (payload, mode) { return 'TRILHA1.' + mode + '.' + bytesToB64Url(payload) + '.' + crc; };
    if (typeof CompressionStream === 'function' && typeof Blob !== 'undefined' && Blob.prototype.stream) {
      return gzipBytes(bytes).then(function (gz) { return finish(gz, 'g'); })
        .catch(function () { return finish(bytes, 'u'); });
    }
    return Promise.resolve(finish(bytes, 'u'));
  }
  function restoreFromCode(code) {
    var clean = String(code || '').replace(/\s+/g, '');
    var parts = clean.split('.');
    if (parts.length !== 4 || parts[0] !== 'TRILHA1' || (parts[1] !== 'g' && parts[1] !== 'u')) {
      setBackupStatus('Código não reconhecido. Confere se colou o código inteiro, começando com TRILHA1.', false);
      return Promise.resolve(false);
    }
    var payload;
    try { payload = b64UrlToBytes(parts[2]); }
    catch (e) { setBackupStatus('Código quebrado no meio. Cola de novo, inteiro. Nada foi alterado.', false); return Promise.resolve(false); }
    var decode = parts[1] === 'g'
      ? (typeof DecompressionStream === 'function' ? gunzipBytes(payload)
          : Promise.reject(new Error('sem DecompressionStream')))
      : Promise.resolve(payload);
    return decode.then(function (bytes) {
      if (crc32(bytes).toString(16).padStart(8, '0') !== parts[3].toLowerCase()) {
        setBackupStatus('O código não bate com a soma de conferência — provavelmente faltou um pedaço ao copiar. Nada foi alterado.', false);
        return false;
      }
      var data;
      try { data = JSON.parse(new TextDecoder().decode(bytes)); }
      catch (e) { setBackupStatus('Código ilegível. Nada foi alterado.', false); return false; }
      return applyImported(data, 'código');
    }).catch(function () {
      setBackupStatus('Não consegui abrir esse código neste navegador. Tenta num navegador atualizado, ou usa o arquivo JSON.', false);
      return false;
    });
  }

  /* ==========================================================================
     NUVEM (estrutura pronta, sem credencial inventada)
     Hoje NÃO há sincronização: o progresso mora neste navegador.
     Pra ligar um dia, o dono do site cria um projeto gratuito dele
     (ex.: Supabase ou Firebase), e aí:
       CarneA.cloud.endpoint = 'https://<projeto-dele>/...';
       CarneA.cloud.authToken = <token da sessão do usuário, nunca fixo no código>;
     syncPush manda {code: await makeRecoveryCode(), updatedAt} pro endpoint;
     syncPull busca e passa o código por restoreFromCode(), com confirmação.
     Nenhuma senha/chave fica guardada neste arquivo publicado.
     ========================================================================== */
  var cloud = { endpoint: null, authToken: null };
  function syncPush() {
    if (!cloud.endpoint) {
      return Promise.resolve({ ok: false, reason: 'not-configured',
        message: 'Nuvem ainda não configurada: falta o projeto gratuito do dono do site. Por enquanto, usa backup em arquivo ou código.' });
    }
    return makeRecoveryCode().then(function (code) {
      return fetch(cloud.endpoint, {
        method: 'POST',
        headers: Object.assign({ 'Content-Type': 'application/json' },
          cloud.authToken ? { Authorization: 'Bearer ' + cloud.authToken } : {}),
        body: JSON.stringify({ code: code, updatedAt: new Date().toISOString() })
      }).then(function (r) { return { ok: r.ok, status: r.status }; });
    }).catch(function (e) { return { ok: false, reason: 'network', message: String(e && e.message || e) }; });
  }
  function syncPull() {
    if (!cloud.endpoint) {
      return Promise.resolve({ ok: false, reason: 'not-configured',
        message: 'Nuvem ainda não configurada: falta o projeto gratuito do dono do site. Por enquanto, usa backup em arquivo ou código.' });
    }
    return fetch(cloud.endpoint, {
      headers: cloud.authToken ? { Authorization: 'Bearer ' + cloud.authToken } : {}
    }).then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.code) return { ok: false, reason: 'empty' };
        return restoreFromCode(data.code).then(function (ok) { return { ok: ok }; });
      })
      .catch(function (e) { return { ok: false, reason: 'network', message: String(e && e.message || e) }; });
  }

  /* ----- UI do backup (injeção em Configurações e Perfil) ----- */
  function setBackupStatus(msg, ok) {
    var el = $('#carneBackupStatus');
    if (el) { el.textContent = msg; el.className = 'carne-status ' + (ok ? 'ok' : 'err'); }
    else if (msg) notify(msg);
  }
  function backupHtml() {
    var s = summaryOf(getState());
    var hasBefore = false;
    try { hasBefore = !!localStorage.getItem(BEFORE_KEY); } catch (e) {}
    return '<section class="setting-section carne-backup" id="carneBackup">' +
      '<div class="eyebrow">BACKUP E RECUPERAÇÃO</div>' +
      '<h3>Seu progresso, guardado por você</h3>' +
      '<p class="carne-note">Hoje seu progresso mora <b>neste navegador, neste aparelho</b> (armazenamento local). ' +
      'Se limpar os dados do navegador, trocar de celular ou o aparelho quebrar sem backup, ele se perde. ' +
      'Baixa o arquivo ou guarda o código de vez em quando — leva 10 segundos.</p>' +
      '<div class="carne-chips">' +
      '<span class="chip">Nível ' + esc(s.nivel) + '</span>' +
      '<span class="chip">' + plural(s.aulas, 'aula concluída', 'aulas concluídas') + '</span>' +
      '<span class="chip">' + plural(s.palavras, 'palavra salva', 'palavras salvas') + '</span>' +
      '<span class="chip">' + plural(s.erros, 'erro pra revisar', 'erros pra revisar') + '</span></div>' +
      '<div class="carne-actions">' +
      '<button type="button" class="btn btn-primary" data-carne="backup-export">Baixar backup (arquivo)</button>' +
      '<label class="btn carne-file-btn">Importar backup<input type="file" id="carneImportFile" accept=".json,application/json" hidden></label>' +
      '<button type="button" class="btn" data-carne="backup-code">Gerar código de recuperação</button>' +
      (hasBefore ? '<button type="button" class="btn btn-soft" data-carne="backup-undo">Desfazer importação</button>' : '') +
      '</div>' +
      '<label class="carne-code-label" for="carneCode">Código de recuperação (pra colar em outro aparelho, ou restaurar aqui)</label>' +
      '<textarea class="carne-code" id="carneCode" rows="3" spellcheck="false" ' +
      'placeholder="Gera um código e guarda onde quiser — ou cola um código aqui pra restaurar."></textarea>' +
      '<div class="carne-actions" style="margin-top:10px">' +
      '<button type="button" class="btn btn-soft" data-carne="backup-copy">Copiar código</button>' +
      '<button type="button" class="btn" data-carne="backup-restore">Restaurar pelo código</button></div>' +
      '<p class="carne-small">O <b>arquivo</b> leva tudo, inclusive a foto do perfil. O <b>código</b> leva o progresso ' +
      'essencial (aulas, palavras, erros, revisões, meta e preferências), sem a foto, pra caber numa mensagem. ' +
      'Quem tiver o arquivo ou o código tem seu progresso — guarda como guarda uma senha.</p>' +
      '<div class="carne-cloud">' +
      '<p class="carne-note"><b>E a nuvem?</b> Ainda não. Sincronizar sozinho entre aparelhos exige um projeto ' +
      'gratuito seu (tipo Supabase ou Firebase) ligado ao site — a estrutura já está pronta aqui no código ' +
      '(syncPush/syncPull), sem nenhuma senha guardada na página. Quando você criar esse projeto, a gente liga. ' +
      'Até lá, arquivo e código são seu backup de verdade.</p>' +
      '<button type="button" class="btn" disabled title="Precisa do seu projeto gratuito ligado ao site">Sincronização na nuvem — em breve</button>' +
      '</div>' +
      '<p class="carne-status" id="carneBackupStatus" aria-live="polite"></p>' +
      '</section>';
  }
  function injectBackupIfNeeded() {
    var page = currentPageName();
    var host = $('#pageContent');
    if (!host || $('#carneBackup')) return;
    var inSettings = page === 'configuracoes' || !!$('.settings-layout', host);
    var inProfile = page === 'perfil' || !!$('.profile-card', host);
    if (!inSettings && !inProfile) return;
    host.insertAdjacentHTML('beforeend', backupHtml());
  }
  function refreshBackupSection() {
    var old = $('#carneBackup');
    if (!old) return;
    var status = $('#carneBackupStatus');
    var text = status ? status.textContent : '', cls = status ? status.className : '';
    old.outerHTML = backupHtml();
    var fresh = $('#carneBackupStatus');
    if (fresh && text) { fresh.textContent = text; fresh.className = cls; }
  }

  /* ----- ações (delegação única) ----- */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-carne]') : null;
    if (!b) return;
    var action = b.dataset.carne;
    if (action === 'backup-export') { exportBackup(); }
    else if (action === 'backup-undo') { undoImport(); refreshBackupSection(); }
    else if (action === 'backup-code') {
      makeRecoveryCode().then(function (code) {
        var ta = $('#carneCode'); if (ta) { ta.value = code; ta.focus(); ta.select(); }
        setBackupStatus('Código gerado (' + code.length + ' caracteres). Copia e guarda num lugar seguro.', true);
      });
    }
    else if (action === 'backup-copy') {
      var ta2 = $('#carneCode');
      if (!ta2 || !ta2.value.trim()) { setBackupStatus('Gera o código primeiro, depois copia.', false); return; }
      var done = function () { setBackupStatus('Código copiado. Cola onde você guarda suas coisas importantes.', true); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta2.value.trim()).then(done, function () {
          ta2.focus(); ta2.select(); setBackupStatus('Não consegui copiar sozinho: o código tá selecionado, copia na mão.', false);
        });
      } else { ta2.focus(); ta2.select(); try { document.execCommand('copy'); done(); } catch (err) {} }
    }
    else if (action === 'backup-restore') {
      var ta3 = $('#carneCode');
      restoreFromCode(ta3 ? ta3.value : '').then(function (ok) { if (ok) refreshBackupSection(); });
    }
    else if (action === 'srs-start') { startSession(false); }
    else if (action === 'srs-anticipated') { startSession(true); }
    else if (action === 'srs-resume') {
      session = loadSession();
      if (session) drawSession(); else reviewsPage();
    }
    else if (action === 'srs-queue') { session = null; saveSession(); reviewsPage(); }
    else if (action === 'srs-quit') { saveSession(); reviewsPage(); }
    else if (action === 'srs-next') { drawSession(); }
    else if (action === 'srs-reveal') {
      var rv = $('#carneReveal'); if (rv) rv.hidden = false;
      var ra = $('#carneRevealActions'); if (ra) ra.hidden = true;
      var ga = $('#carneGradeActions'); if (ga) ga.hidden = false;
    }
    else if (action === 'srs-grade') {
      var okGrade = b.dataset.ok === '1';
      try{if(window.rewardSound)window.rewardSound(okGrade)}catch(e){}
      answerCurrent(okGrade, okGrade ? 'Boa, lembrou!' : 'Sem problema: é pra isso que a revisão existe.');
    }
    else if (action === 'srs-option') {
      var root = sessionRoot();
      var info = {};
      try { info = JSON.parse(root && root.dataset.carneCard || '{}'); } catch (err) {}
      var chosen = b.dataset.value;
      var okOpt = chosen === info.correct;
      $$('.carne-opt', root).forEach(function (o) {
        o.disabled = true;
        if (o.dataset.value === info.correct) o.classList.add('correct');
        else if (o === b) o.classList.add('wrong');
      });
      try{if(window.rewardSound)window.rewardSound(okOpt)}catch(e){}
      answerCurrent(okOpt, okOpt
        ? 'Correto!' + (info.explain ? ' ' + info.explain : '')
        : 'Ainda não. A certa é: ' + info.correct + (info.explain ? ' — ' + info.explain : ''));
    }
    else if (action === 'srs-open-lesson') { saveSession(); openLesson(b.dataset.key); }
  });
  document.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'carneImportFile') return;
    var file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      if (importBackupText(String(reader.result || ''))) refreshBackupSection();
    };
    reader.onerror = function () { setBackupStatus('Não consegui ler esse arquivo. Tenta de novo.', false); };
    reader.readAsText(file);
  });

  /* ----- CSS embutido de reserva (se o <link> não entrar no index) ----- */
  function ensureCss() {
    if (document.querySelector('link[href*="carne-a.css"]') || $('#carneAStyle')) return;
    var style = document.createElement('style');
    style.id = 'carneAStyle';
    style.textContent = "/* carne-a.css \u2014 v38 Frente A: backup/recupera\u00e7\u00e3o + revis\u00e3o espa\u00e7ada (SRS).\n   Usa as vari\u00e1veis e classes do design atual (styles.css); prefixo carne- pra n\u00e3o colidir. */\n\n.carne-backup{margin-top:16px}\n.carne-backup .carne-note{color:var(--muted);font-size:13px;margin:0 0 12px;max-width:72ch}\n.carne-backup .carne-note b{color:var(--ink)}\n.carne-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}\n.carne-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}\n.carne-actions .btn{margin:0}\n.carne-file-btn{display:inline-flex;align-items:center;cursor:pointer}\n.carne-code-label{display:block;font-size:12px;font-weight:700;color:var(--muted);margin:6px 0 6px}\n.carne-code{width:100%;min-height:74px;resize:vertical;border:1px solid var(--line);background:var(--paper);color:var(--ink);\n  border-radius:11px;padding:12px 14px;font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;word-break:break-all;outline:none}\n.carne-code:focus{border-color:var(--accent)}\n.carne-small{color:var(--muted);font-size:12px;margin:8px 0 0;max-width:72ch}\n.carne-status{font-size:13px;font-weight:700;margin-top:12px;min-height:20px}\n.carne-status.ok{color:var(--accent-dark)}\n.carne-status.err{color:#b0563f}\n.carne-cloud{margin-top:16px;padding-top:14px;border-top:1px dashed var(--line)}\n.carne-cloud .btn[disabled]{opacity:.55;cursor:not-allowed;transform:none;box-shadow:none}\n\n/* Linha da revis\u00e3o espa\u00e7ada dentro do cart\u00e3o da meta di\u00e1ria (home) */\n.carne-goal-srs{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;padding-top:10px;\n  border-top:1px dashed var(--line);font-size:12px;color:var(--muted)}\n.carne-goal-srs b{color:var(--ink)}\n.carne-goal-srs .btn{margin:0 0 0 auto}\n\n/* P\u00e1gina de revis\u00f5es / sess\u00e3o SRS */\n.carne-srs-top{display:flex;flex-wrap:wrap;gap:14px;align-items:center}\n.carne-srs-top .carne-srs-nums{display:flex;flex-wrap:wrap;gap:18px}\n.carne-srs-num b{display:block;font:800 26px Manrope,sans-serif;line-height:1.1}\n.carne-srs-num small{color:var(--muted);font-size:11px}\n.carne-srs-top .carne-actions{margin:0 0 0 auto}\n.carne-srs-list{display:grid;gap:10px;margin:0 0 18px}\n.carne-srs-row{display:flex;align-items:center;gap:14px;padding:14px 15px;background:var(--paper);\n  border:1px solid var(--line);border-radius:14px}\n.carne-srs-row .carne-kind{flex:none;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;\n  color:var(--accent-dark);background:var(--accent-soft);border-radius:20px;padding:5px 9px}\n.carne-srs-row b{display:block;font-size:13px;overflow-wrap:anywhere}\n.carne-srs-row small{color:var(--muted);font-size:11px}\n.carne-srs-row .carne-when{margin-left:auto;flex:none;font-size:11px;font-weight:700;color:var(--muted);text-align:right}\n.carne-srs-row .carne-when.due{color:#b0563f}\n.carne-session{max-width:720px;margin:0 auto}\n.carne-progress{height:8px;border-radius:20px;background:var(--paper2);overflow:hidden;margin:0 0 14px}\n.carne-progress i{display:block;height:100%;background:var(--accent-dark);border-radius:20px;transition:width .3s}\n.carne-session-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}\n.carne-session-meta .chip{margin:0}\n.carne-prompt{font:700 20px/1.35 Manrope,sans-serif;margin:6px 0 4px;overflow-wrap:anywhere}\n.carne-prompt-sub{color:var(--muted);font-size:13px;margin:0 0 12px}\n.carne-reveal{border:1px dashed var(--line);border-radius:14px;padding:16px;margin:12px 0;background:var(--paper)}\n.carne-reveal b{font-size:17px;overflow-wrap:anywhere}\n.carne-feedback{font-size:13px;font-weight:700;margin:12px 0 0;min-height:20px}\n.carne-feedback.ok{color:var(--accent-dark)}\n.carne-feedback.err{color:#b0563f}\n.carne-session .carne-actions{margin-top:14px}\n.carne-summary{text-align:center;padding:8px 0}\n.carne-summary b{font:800 30px Manrope,sans-serif;display:block}\n.carne-summary p{color:var(--muted);font-size:13px}\n.carne-session .quiz-option{margin:8px 0}\n.carne-session .quiz-option[disabled]{cursor:default;opacity:.92}\n\n@media (max-width:640px){\n  .carne-actions .btn,.carne-actions .carne-file-btn{flex:1 1 auto;justify-content:center;text-align:center}\n  .carne-srs-top .carne-actions{margin-left:0;width:100%}\n  .carne-goal-srs .btn{margin-left:0}\n  .carne-prompt{font-size:18px}\n  .carne-srs-row{align-items:flex-start}\n  .carne-srs-row .carne-when{margin-left:0}\n}\n";
    document.head.appendChild(style);
  }

  /* ----- hooks nos globais existentes (defensivo, uma vez só) ----- */
  function afterRender() {
    try {
      syncSrs();
      paintReviewCount();
      var page = currentPageName();
      if (page === 'inicio' || $('.goal-card')) injectGoalSrs();
      if (page === 'configuracoes' || page === 'perfil') injectBackupIfNeeded();
    } catch (e) {}
  }
  function wrap(name, after) {
    // render/home/settings/perfilPage/updateShell são function declarations:
    // vivem em window e o código antigo já as reatribui pelo nome puro.
    try {
      var orig = window[name];
      if (typeof orig !== 'function' || orig.__carneWrapped) return false;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        try { after(); } catch (e) {}
        return r;
      };
      wrapped.__carneWrapped = true;
      window[name] = wrapped;
      return window[name] === wrapped;
    } catch (e) { return false; }
  }
  function installHooks() {
    // Página de revisões nova no lugar da antiga (render() lê o global a cada vez).
    try {
      if (typeof reviews === 'function' && !reviews.__carneWrapped) {
        var origReviews = reviews;
        reviews = function () { reviewsPage(); };
        reviews.__carneWrapped = true;
        reviews.__carneOriginal = origReviews;
      }
    } catch (e) {}
    wrap('render', afterRender);
    wrap('home', function () { injectGoalSrs(); });
    wrap('settings', function () { injectBackupIfNeeded(); });
    wrap('perfilPage', function () { injectBackupIfNeeded(); });
    wrap('updateShell', function () { if (!syncing) { syncSrs(); } paintReviewCount(); });
  }
  function injectPopoverShortcut() {
    var pop = $('#profilePopover');
    if (!pop || pop.querySelector('[data-carne-popover]')) return;
    var btn = document.createElement('button');
    btn.className = 'pop-item';
    btn.setAttribute('data-page', 'configuracoes');
    btn.setAttribute('data-carne-popover', '1');
    btn.innerHTML = '<span class="pop-ico" aria-hidden="true">⤓</span><span class="pop-txt">Backup do progresso' +
      '<small>Baixar arquivo ou código de recuperação</small></span>';
    pop.appendChild(btn);
  }

  /* ----- API pública ----- */
  window.CarneA = {
    version: '38-A',
    intervals: INTERVALS.slice(),
    buildBackup: buildBackup,
    exportBackup: exportBackup,
    importBackupText: importBackupText,
    undoImport: undoImport,
    makeRecoveryCode: makeRecoveryCode,
    restoreFromCode: restoreFromCode,
    cloud: cloud,
    syncPush: syncPush,
    syncPull: syncPull,
    srs: {
      sync: syncSrs,
      stats: srsStats,
      all: allItems,
      due: dueItems,
      grade: grade,
      cardFor: function (id) {
        var st = getState(); var it = st && ensureSrs(st).items[id];
        return it ? cardFor(it) : null;
      },
      startSession: startSession,
      session: function () { return session; },
      openPage: reviewsPage
    }
  };

  /* ----- início ----- */
  ensureCss();
  installHooks();
  injectPopoverShortcut();
  afterRender(); // a home já pode ter sido desenhada antes deste script entrar
})();
