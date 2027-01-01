/* Trilha ao Inglês · frente C v38
   PWA (registro do service worker + instalação), lembrete local da meta diária,
   estatísticas reais no perfil, "como funciona" no onboarding e acessibilidade.
   Carregar DEPOIS de padaria.js (usa state/save/toast/currentPage/recordPerf).
   Tudo defensivo: se algo faltar, esta frente desliga em silêncio e o site segue. */
(function () {
  'use strict';

  var LEVELS = [
    ['A1', 'Iniciante', 'Primeiras palavras, rotina, perguntas e o dia a dia.'],
    ['A2', 'Básico · fase 2', 'Passado, planos, comparações, conselhos e viagens.'],
    ['B1', 'Intermediário · fase 3', 'Experiências, histórias, opiniões e autonomia.'],
    ['B2', 'Intermediário alto · fase 4', 'Argumentação, hipóteses, mídia e precisão.'],
    ['C1', 'Avançado · fase 5', 'Nuance, registro, discurso acadêmico e profissional.'],
    ['C2', 'Proficiência · fase 6', 'Precisão quase nativa, estilo, mediação e domínio editorial.']
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hasState() { try { return typeof state === 'object' && state !== null; } catch (e) { return false; } }
  function persist() { try { if (typeof save === 'function') save(); } catch (e) { /* segue */ } }
  function say(msg) { try { if (typeof toast === 'function') toast(msg); } catch (e) { /* segue */ } }
  function page() { try { return currentPage; } catch (e) { return ''; } }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /* ================= PWA: service worker ================= */
  var swRegistration = null;
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return; /* file:// não registra */
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      swRegistration = reg;
      reg.addEventListener('updatefound', function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener('statechange', function () {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            say('Nova versão da Trilha pronta. Feche e abra de novo pra atualizar.');
          }
        });
      });
    }).catch(function (err) {
      if (window.console) console.warn('[trilha] service worker não registrou:', err);
    });
  }

  /* ================= PWA: instalar ================= */
  var deferredPrompt = null;
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
  }
  function platform() {
    var ua = navigator.userAgent || '';
    if (/iphone|ipad|ipod/i.test(ua) ||
        (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/android/i.test(ua)) return 'android';
    return 'desktop';
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    refreshInstallBox();
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    say('Aplicativo instalado. A arara agora mora na sua tela inicial!');
    refreshInstallBox();
  });

  function installBoxHTML() {
    if (isStandalone()) {
      return '<p class="cc-status">Você já está usando a Trilha como aplicativo instalado. ' +
        'As aulas que você já abriu funcionam mesmo sem internet.</p>';
    }
    if (deferredPrompt) {
      return '<p class="cc-sub">Instale a Trilha como aplicativo: abre em tela cheia, ' +
        'com ícone da arara, e as aulas já carregadas funcionam offline.</p>' +
        '<div class="cc-row"><button type="button" class="btn btn-primary" id="ccInstallBtn" ' +
        'aria-label="Instalar o aplicativo Trilha ao Inglês neste aparelho">Instalar aplicativo</button></div>';
    }
    var here = platform();
    var items = [
      ['ios', 'No iPhone/iPad (Safari)',
        'Toque em <b>Compartilhar</b> (o quadrado com a seta pra cima) e depois em ' +
        '<b>Adicionar à Tela de Início</b>. Confirme em <b>Adicionar</b>.'],
      ['android', 'No Android (Chrome)',
        'Toque no menu <b>⋮</b> do navegador e escolha <b>Instalar aplicativo</b> ' +
        '(ou <b>Adicionar à tela inicial</b>).'],
      ['desktop', 'No computador (Chrome/Edge)',
        'Clique no ícone de instalação na barra de endereço, ou no menu <b>⋮</b> → ' +
        '<b>Instalar Trilha ao Inglês</b>.']
    ];
    items.sort(function (a, b) { return (b[0] === here) - (a[0] === here); });
    return '<p class="cc-sub">Instale a Trilha como aplicativo: abre em tela cheia, com ícone ' +
      'da arara, e as aulas já carregadas funcionam offline. Neste navegador a instalação é ' +
      'feita pelo menu:</p><ul class="cc-steps">' +
      items.map(function (it) {
        var mine = it[0] === here;
        return '<li' + (mine ? ' class="cc-here"' : '') + '>' +
          (mine ? '<span class="cc-tag">Seu aparelho</span>' : '') +
          '<b>' + it[1] + '</b>' + it[2] + '</li>';
      }).join('') + '</ul>';
  }
  function refreshInstallBox() {
    var box = document.getElementById('ccInstallBox');
    if (!box) return;
    box.innerHTML = installBoxHTML();
    var btn = document.getElementById('ccInstallBtn');
    if (btn) btn.addEventListener('click', function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') deferredPrompt = null;
        refreshInstallBox();
      }).catch(function () { refreshInstallBox(); });
    });
  }

  /* ================= Lembrete local da meta =================
     Sem servidor: um relógio nesta página confere a cada 30s (e ao voltar pra
     aba). Honesto: só dispara com o site/app aberto ou em segundo plano
     recente; se estiver tudo fechado na hora marcada, o lembrete aparece
     quando abrir de novo no mesmo dia, se a meta ainda não tiver sido batida. */
  function reminderCfg() {
    if (!hasState()) return { enabled: false, time: '19:00' };
    state.reminder = state.reminder || {};
    if (typeof state.reminder.enabled !== 'boolean') state.reminder.enabled = false;
    if (!/^\d{2}:\d{2}$/.test(state.reminder.time || '')) state.reminder.time = '19:00';
    return state.reminder;
  }
  function studiedTodaySec() {
    if (!hasState()) return 0;
    return Number((state.studyLog || {})[todayKey()]) || 0;
  }
  function goalSec() { return ((hasState() && state.minutes) || 30) * 60; }
  function goalMet() { return studiedTodaySec() >= goalSec(); }

  function notifyGoal(test) {
    var falta = Math.max(1, Math.ceil((goalSec() - studiedTodaySec()) / 60));
    var title = test ? 'Lembrete de teste da Trilha' : 'Sua meta de hoje ainda te espera';
    var body = test
      ? 'É assim que o lembrete vai aparecer. A arara aprovou o teste!'
      : 'Faltam ' + falta + ' min pra bater sua meta de ' +
        ((hasState() && state.minutes) || 30) + ' minutos de inglês hoje.';
    var opts = { body: body, icon: 'icon-192.png', badge: 'icon-192.png',
                 tag: 'trilha-meta', lang: 'pt-BR' };
    function fallback() {
      try { new Notification(title, opts); return true; } catch (e) { return false; }
    }
    if (swRegistration && swRegistration.showNotification) {
      /* Android exige showNotification pelo service worker. */
      return swRegistration.showNotification(title, opts)
        .then(function () { return true; })
        .catch(function () { return fallback(); });
    }
    if ('serviceWorker' in navigator) {
      return navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.showNotification) {
          return reg.showNotification(title, opts).then(function () { return true; });
        }
        return fallback();
      }).catch(function () { return fallback(); });
    }
    return Promise.resolve(fallback());
  }

  function checkReminder(now) {
    try {
      if (!hasState() || !state.setup) return false;
      var cfg = reminderCfg();
      if (!cfg.enabled) return false;
      if (!('Notification' in window) || Notification.permission !== 'granted') return false;
      now = now || new Date();
      var parts = cfg.time.split(':');
      var due = new Date(now.getFullYear(), now.getMonth(), now.getDate(),
                         Number(parts[0]), Number(parts[1]), 0, 0);
      if (now < due) return false;
      if (goalMet()) return false;
      if (cfg.lastDay === todayKey(now)) return false;
      cfg.lastDay = todayKey(now);
      persist();
      notifyGoal(false);
      return true;
    } catch (e) { return false; }
  }

  function reminderStatusText() {
    if (!('Notification' in window)) {
      return platform() === 'ios'
        ? 'Neste aparelho, notificação só funciona com a Trilha instalada na tela inicial (iOS 16.4 ou mais novo). Instale primeiro, depois volte aqui.'
        : 'Este navegador não suporta notificações.';
    }
    if (Notification.permission === 'denied') {
      return 'As notificações estão bloqueadas pra este site. Pra liberar: toque no cadeado/ícone ao lado do endereço → Permissões → Notificações → Permitir. Depois volte e ligue o lembrete.';
    }
    if (Notification.permission === 'granted' && reminderCfg().enabled) {
      return 'Lembrete ligado para as ' + reminderCfg().time + ', nos dias em que a meta ainda não tiver sido batida.';
    }
    if (reminderCfg().enabled) {
      return 'Ligado para as ' + reminderCfg().time + ', mas falta permitir as notificações: desligue e ligue de novo pra o navegador pedir a permissão.';
    }
    return 'Desligado. Ao ligar, o navegador vai pedir permissão pra mostrar a notificação.';
  }
  function refreshReminderUI() {
    var cfg = reminderCfg();
    var toggle = document.getElementById('ccReminderToggle');
    var time = document.getElementById('ccReminderTime');
    var status = document.getElementById('ccReminderStatus');
    if (toggle) toggle.checked = !!cfg.enabled;
    if (time) { time.value = cfg.time; time.disabled = !cfg.enabled; }
    if (status) status.textContent = reminderStatusText();
  }

  function bindReminder() {
    var toggle = document.getElementById('ccReminderToggle');
    var time = document.getElementById('ccReminderTime');
    var test = document.getElementById('ccReminderTest');
    if (!toggle || toggle.dataset.ccBound) return;
    toggle.dataset.ccBound = '1';
    toggle.addEventListener('change', function () {
      var cfg = reminderCfg();
      if (!toggle.checked) {
        cfg.enabled = false; persist(); refreshReminderUI();
        say('Lembrete da meta desligado.');
        return;
      }
      if (!('Notification' in window)) {
        cfg.enabled = false; persist(); refreshReminderUI();
        return;
      }
      Notification.requestPermission().then(function (perm) {
        cfg.enabled = perm === 'granted';
        persist(); refreshReminderUI();
        if (perm === 'granted') {
          say('Lembrete ligado para as ' + cfg.time + '.');
          checkReminder();
        } else {
          say('Sem permissão de notificação, o lembrete não consegue aparecer.');
        }
      }).catch(function () { cfg.enabled = false; persist(); refreshReminderUI(); });
    });
    if (time) time.addEventListener('change', function () {
      if (/^\d{2}:\d{2}$/.test(time.value)) {
        reminderCfg().time = time.value;
        persist(); refreshReminderUI();
        say('Horário do lembrete: ' + time.value + '.');
        checkReminder();
      }
    });
    if (test) test.addEventListener('click', function () {
      if (!('Notification' in window)) { refreshReminderUI(); return; }
      if (Notification.permission === 'granted') { notifyGoal(true); return; }
      Notification.requestPermission().then(function (perm) {
        refreshReminderUI();
        if (perm === 'granted') notifyGoal(true);
        else say('Permissão negada: a notificação de teste não pode aparecer.');
      }).catch(function () { refreshReminderUI(); });
    });
    refreshReminderUI();
  }

  /* ================= Painel em Configurações ================= */
  function injectSettingsPanel() {
    var root = document.getElementById('pageContent');
    if (!root || document.getElementById('ccAppPanel')) return;
    var cfg = reminderCfg();
    var section = document.createElement('section');
    section.className = 'panel cc-panel';
    section.id = 'ccAppPanel';
    section.setAttribute('aria-labelledby', 'ccAppTitle');
    section.innerHTML =
      '<h3 id="ccAppTitle">Aplicativo e lembrete da meta</h3>' +
      '<div id="ccInstallBox"></div>' +
      '<fieldset class="cc-fieldset">' +
        '<legend>Lembrete da meta diária</legend>' +
        '<p class="cc-sub">No horário que você escolher, se a meta do dia ainda não tiver ' +
          'sido batida, a Trilha mostra uma notificação neste aparelho. Sem conta e sem servidor.</p>' +
        '<label class="cc-check"><input type="checkbox" id="ccReminderToggle"' +
          (cfg.enabled ? ' checked' : '') +
          ' aria-describedby="ccReminderStatus ccReminderNote"> Me lembrar de estudar</label>' +
        '<div class="cc-time">' +
          '<label for="ccReminderTime">Horário do lembrete</label>' +
          '<input type="time" id="ccReminderTime" value="' + esc(cfg.time) + '"' +
            (cfg.enabled ? '' : ' disabled') + '>' +
          '<button type="button" class="btn btn-soft" id="ccReminderTest" ' +
            'aria-label="Enviar uma notificação de teste agora">Testar lembrete</button>' +
        '</div>' +
        '<p class="cc-status" id="ccReminderStatus" role="status" aria-live="polite"></p>' +
        '<p class="cc-note" id="ccReminderNote"><b>Como funciona, sem letra miúda:</b> ' +
          'o lembrete é local, então só aparece com o site ou o aplicativo aberto (ou em ' +
          'segundo plano recente). Se estiver tudo fechado na hora marcada, ele aparece ' +
          'quando você abrir de novo no mesmo dia, se a meta ainda não tiver sido batida. ' +
          'Ele não acorda o aparelho sozinho.</p>' +
      '</fieldset>';
    var layout = root.querySelector('.settings-layout');
    if (layout && layout.parentNode === root) layout.after(section);
    else root.appendChild(section);
    refreshInstallBox();
    bindReminder();
  }

  /* ================= Estatísticas reais no perfil =================
     Fontes (tudo já salvo pelo site, nada inventado):
       state.studyLog     { 'AAAA-MM-DD': segundos }  (meta diária, padaria.js)
       state.done         ['unidade-aula', ...] unidade 0-59 => nível = unidade/10
       state.completionLog[{key, at}]                 dias com aula concluída
       state.perf         {right, wrong}              precisão geral
       state.perfByLevel  {A1:{right,wrong}, ...}     NOVO: passa a contar por nível
       state.unitScores   {unidade: nota}             avaliações de fim de unidade */
  function computeStats() {
    var st = hasState() ? state : {};
    var log = st.studyLog || {};
    var totalSec = 0, studyDays = {};
    Object.keys(log).forEach(function (k) {
      var v = Number(log[k]) || 0;
      if (v > 0) { totalSec += v; studyDays[k] = true; }
    });
    var activeDays = {};
    Object.keys(studyDays).forEach(function (k) { activeDays[k] = true; });
    var lastAt = 0;
    (st.completionLog || []).forEach(function (x) {
      if (x && x.at) {
        activeDays[todayKey(new Date(x.at))] = true;
        if (x.at > lastAt) lastAt = x.at;
      }
    });
    Object.keys(studyDays).forEach(function (k) {
      var t = new Date(k + 'T12:00:00').getTime();
      if (t > lastAt) lastAt = t;
    });
    /* sequência atual de dias ativos (hoje ou ontem contam como início) */
    var streak = 0, cursor = new Date();
    if (!activeDays[todayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (activeDays[todayKey(cursor)]) { streak++; cursor.setDate(cursor.getDate() - 1); }

    var doneByLevel = LEVELS.map(function () { return 0; });
    (st.done || []).forEach(function (key) {
      var unit = parseInt(String(key).split('-')[0], 10);
      if (!isNaN(unit) && unit >= 0 && unit < 60) doneByLevel[Math.floor(unit / 10)]++;
    });
    var scoresByLevel = LEVELS.map(function () { return []; });
    Object.keys(st.unitScores || {}).forEach(function (u) {
      var unit = parseInt(u, 10), v = Number(st.unitScores[u]);
      if (!isNaN(unit) && unit >= 0 && unit < 60 && !isNaN(v)) {
        scoresByLevel[Math.floor(unit / 10)].push(v);
      }
    });
    var perf = st.perf || { right: 0, wrong: 0 };
    var perfTotal = (perf.right || 0) + (perf.wrong || 0);
    return {
      totalSec: totalSec,
      todaySec: studiedTodaySec(),
      activeDayCount: Object.keys(activeDays).length,
      streak: streak,
      lastAt: lastAt,
      doneTotal: (st.done || []).length,
      doneByLevel: doneByLevel,
      scoresByLevel: scoresByLevel,
      perfByLevel: st.perfByLevel || {},
      accuracy: perfTotal ? Math.round(perf.right / perfTotal * 100) : null,
      answers: perfTotal,
      vocab: (st.vocab || []).length
    };
  }
  function fmtDuration(sec) {
    sec = Math.round(sec || 0);
    if (sec < 60) return sec + ' s';
    var min = Math.floor(sec / 60);
    if (min < 60) return min + ' min';
    var h = Math.floor(min / 60), m = min % 60;
    return m ? h + 'h ' + String(m).padStart(2, '0') + 'min' : h + 'h';
  }

  function injectStatsPanel() {
    var root = document.getElementById('pageContent');
    if (!root || document.getElementById('ccStatsPanel')) return;
    var s = computeStats();
    var avgPerDay = s.activeDayCount ? s.totalSec / s.activeDayCount : 0;
    var rows = LEVELS.map(function (lv, i) {
      var done = s.doneByLevel[i];
      var p = s.perfByLevel[lv[0]] || { right: 0, wrong: 0 };
      var pTotal = (p.right || 0) + (p.wrong || 0);
      var acc = pTotal ? Math.round(p.right / pTotal * 100) + '%' : '—';
      var scores = s.scoresByLevel[i];
      var avgScore = scores.length
        ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) + '%'
        : '—';
      return '<tr>' +
        '<th scope="row"><span class="cc-lvl">' + lv[0] + '<small>' + esc(lv[1].split(' · ')[0]) + '</small></span></th>' +
        '<td><span class="cc-bar" role="progressbar" aria-label="Aulas concluídas no ' + lv[0] +
          '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + done + '">' +
          '<i style="width:' + done + '%"></i></span></td>' +
        '<td class="cc-num">' + done + '/100</td>' +
        '<td class="cc-num" title="' + (pTotal ? p.right + ' acertos em ' + pTotal + ' respostas neste nível' : 'Sem respostas registradas neste nível ainda') + '">' + acc + '</td>' +
        '<td class="cc-num">' + avgScore + '</td></tr>';
    }).join('');
    var section = document.createElement('section');
    section.className = 'panel cc-panel';
    section.id = 'ccStatsPanel';
    section.setAttribute('aria-labelledby', 'ccStatsTitle');
    section.innerHTML =
      '<h3 id="ccStatsTitle">Suas estatísticas</h3>' +
      '<p class="cc-sub">Números reais do seu estudo neste aparelho — tempo, dias e acertos ' +
        'que o próprio site registrou. Nada é enviado pra lugar nenhum.</p>' +
      '<div class="cc-stats-grid">' +
        '<div class="cc-stat"><b>' + fmtDuration(s.totalSec) + '</b><span>tempo total de estudo</span></div>' +
        '<div class="cc-stat"><b>' + fmtDuration(s.todaySec) + '</b><span>estudado hoje (meta: ' +
          ((hasState() && state.minutes) || 30) + ' min)</span></div>' +
        '<div class="cc-stat"><b>' + s.activeDayCount + '</b><span>' +
          (s.activeDayCount === 1 ? 'dia ativo' : 'dias ativos') + '</span></div>' +
        '<div class="cc-stat"><b>' + s.streak + '</b><span>' +
          (s.streak === 1 ? 'dia de sequência' : 'dias de sequência') + '</span></div>' +
        '<div class="cc-stat"><b>' + (s.activeDayCount ? fmtDuration(avgPerDay) : '—') +
          '</b><span>média por dia ativo</span></div>' +
        '<div class="cc-stat"><b>' + (s.accuracy === null ? '—' : s.accuracy + '%') +
          '</b><span>precisão geral' + (s.answers ? ' (' + s.answers + ' respostas)' : '') + '</span></div>' +
        '<div class="cc-stat"><b>' + s.doneTotal + '</b><span>aulas concluídas (de 600)</span></div>' +
        '<div class="cc-stat"><b>' + s.vocab + '</b><span>palavras salvas</span></div>' +
      '</div>' +
      '<div class="cc-table-wrap"><table class="cc-table">' +
        '<caption>Progresso e precisão por nível</caption>' +
        '<thead><tr><th scope="col">Nível</th><th scope="col">Aulas</th>' +
        '<th scope="col" class="cc-num">Feitas</th><th scope="col" class="cc-num">Precisão</th>' +
        '<th scope="col" class="cc-num">Avaliações</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>' +
      '<p class="cc-note">A <b>precisão por nível</b> começou a ser contada agora, nível a nível; ' +
        'antes o site guardava só a precisão geral. <b>Avaliações</b> é a média das notas de fim ' +
        'de unidade que você já fez.' +
        (s.lastAt ? ' Última atividade: ' +
          esc(new Date(s.lastAt).toLocaleDateString('pt-BR')) + '.' : '') + '</p>' +
      '<div class="cc-row" style="margin-top:14px">' +
        '<button type="button" class="btn btn-soft" data-page="configuracoes" ' +
        'aria-label="Abrir configurações para instalar o aplicativo e ligar o lembrete da meta">' +
        'Instalar aplicativo e lembrete da meta</button></div>';
    var card = root.querySelector('.profile-card');
    if (card && card.parentNode === root) card.after(section);
    else root.appendChild(section);
  }

  /* Precisão por nível daqui pra frente: embrulha o recordPerf existente
     (tally antes, porque o original já salva o state inteiro). */
  function wrapRecordPerf() {
    try {
      if (typeof recordPerf !== 'function' || recordPerf.__ccWrapped) return;
      var original = recordPerf;
      recordPerf = function (ok) {
        try {
          if (hasState()) {
            state.perfByLevel = state.perfByLevel || {};
            var lv = state.level || 'A1';
            var p = state.perfByLevel[lv] = state.perfByLevel[lv] || { right: 0, wrong: 0 };
            if (ok) p.right++; else p.wrong++;
          }
        } catch (e) { /* nunca travar a resposta do aluno */ }
        return original(ok);
      };
      recordPerf.__ccWrapped = true;
    } catch (e) { /* segue sem o tally por nível */ }
  }

  /* ================= Onboarding: como funciona / níveis =================
     O onboarding já existe (nome → nível → ritmo → resumo). Aqui só entra uma
     seção dobrável "como funciona" no primeiro cartão, sem duplicar passo
     nenhum e sem mexer no fluxo. Só pra visitante novo (sem setup feito). */
  function injectHowItWorks() {
    if (!hasState() || state.setup) return;
    var form = document.getElementById('setupForm');
    if (!form || document.getElementById('ccHow')) return;
    var details = document.createElement('details');
    details.className = 'cc-how';
    details.id = 'ccHow';
    details.innerHTML =
      '<summary aria-label="Como funciona a Trilha ao Inglês e quais são os níveis">' +
        'Como funciona? Veja os níveis, do A1 ao C2</summary>' +
      '<div class="cc-how-body">' +
        '<p>São <b>seis níveis, 100 aulas em cada um</b> (10 unidades de 10 aulas), ' +
          'um liberando o próximo — sem pular etapa e sem se perder. Você começa no ' +
          'nível que escolher aqui (ou faz o teste animado) e avança no seu ritmo, ' +
          'com uma meta de minutos por dia.</p>' +
        '<ul class="cc-levels">' + LEVELS.map(function (lv) {
          return '<li><span class="cc-lvl">' + lv[0] + '</span><span><b>' + esc(lv[1]) +
            '</b><br><small>' + esc(lv[2]) + '</small></span></li>';
        }).join('') + '</ul>' +
        '<ul class="cc-perks">' +
          '<li><b>Meta diária de verdade:</b> o tempo de estudo conta sozinho e a barra enche até você bater a meta.</li>' +
          '<li><b>Revisões programadas:</b> o que você aprende volta depois de 1, 3, 7 e 30 dias, pra não esquecer.</li>' +
          '<li><b>Jogos e simulações</b> do seu nível — inclusive pedir comida numa padaria em inglês.</li>' +
          '<li><b>Sem conta e sem custo:</b> seu progresso fica salvo neste navegador. Dá pra instalar como aplicativo e estudar offline as aulas já abertas.</li>' +
        '</ul>' +
      '</div>';
    form.after(details);
  }

  /* ================= Acessibilidade: pular pro conteúdo ================= */
  function injectSkipLink() {
    if (document.getElementById('ccSkip')) return;
    var main = document.getElementById('pageContent');
    if (!main) return;
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
    var a = document.createElement('a');
    a.id = 'ccSkip';
    a.className = 'cc-skip';
    a.href = '#pageContent';
    a.textContent = 'Pular pro conteúdo';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      main.focus({ preventScroll: false });
      main.scrollIntoView({ block: 'start' });
    });
    document.body.insertBefore(a, document.body.firstChild);
  }

  /* ================= Injeção nas páginas (sem quebrar o render) =================
     Observa só os filhos diretos de #pageContent: cada render troca o
     innerHTML, e a gente recoloca o painel se a página for a nossa.
     (settings29() chamado por dentro também cai aqui.) */
  var injecting = false;
  function maybeInject() {
    if (injecting) return;
    injecting = true;
    try {
      if (page() === 'configuracoes') injectSettingsPanel();
      else if (page() === 'perfil') injectStatsPanel();
    } catch (e) { /* painel é extra: nunca quebrar a página */ }
    injecting = false;
  }
  function watchPages() {
    var root = document.getElementById('pageContent');
    if (!root || !window.MutationObserver) return;
    new MutationObserver(maybeInject).observe(root, { childList: true });
  }

  /* ================= Liga tudo ================= */
  function init() {
    try { registerSW(); } catch (e) { /* segue */ }
    try { wrapRecordPerf(); } catch (e) { /* segue */ }
    try { injectSkipLink(); } catch (e) { /* segue */ }
    try { injectHowItWorks(); } catch (e) { /* segue */ }
    try { watchPages(); maybeInject(); } catch (e) { /* segue */ }
    setInterval(checkReminder, 30000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) checkReminder();
    });
    window.addEventListener('focus', function () { checkReminder(); });
    checkReminder();
  }

  /* Gancho de conferência (testes headless / depuração), sem efeito no uso normal. */
  window.TrilhaC = {
    version: 'v38',
    stats: computeStats,
    checkReminder: checkReminder,
    reminderCfg: reminderCfg,
    goalMet: goalMet,
    isStandalone: isStandalone,
    swRegistration: function () { return swRegistration; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
