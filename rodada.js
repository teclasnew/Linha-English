/* v43 · rodada Ryu (2027-01-01): ícones 3D aprovados, cartas padronizadas,
   onboarding sem arara e sem "login" inventado, dica sem travar, prova de
   nível cumulativa, tradução escondida por padrão (script-main) e inglês
   a partir do B1 com alavanca por aula. */
(function () {
  'use strict';
  if (window.__rodadaV43) return;
  window.__rodadaV43 = true;
  var I = window.ICONES3D || {};
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  function q(s, r) { return (r || document).querySelector(s); }
  function qq(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name) {
    return I[name] ? '<img class="ico3d" src="' + I[name] + '" alt="" aria-hidden="true">' : '';
  }
  function st() { try { return state; } catch (e) { return {}; } }
  function saveSt() {
    try { localStorage.setItem('trilhaV5', JSON.stringify(state)); } catch (e) {}
    try { if (typeof save === 'function') save(); } catch (e) {}
  }
  function levelIdx(lv) { return LEVELS.indexOf(lv); }
  function isB1Plus() { return levelIdx(st().level) >= 2; }

  /* ================= 1) ÍCONES 3D ================= */
  var NAV_ICONS = { inicio: 'casa', aprender: 'livro', missoes: 'trofeu',
    revisoes: 'revisar', vocabulario: 'palavras', jogos: 'jogos', configuracoes: 'config' };
  var HOME_ICONS = ['relogio', 'calendario', 'trofeu', 'fogo'];
  var ACH_ICONS = { book: 'livro', trail: 'foguete', flame: 'fogo', target: 'alvo',
    medal: 'medalha', croissant: 'padaria', mic: 'microfone' };
  function decorateIcons(root) {
    root = root || document;
    qq('.nav-item[data-page]', root).forEach(function (b) {
      var holder = b.querySelector('i');
      var name = NAV_ICONS[b.dataset.page];
      if (holder && name && !holder.dataset.ico3d) {
        holder.dataset.ico3d = '1'; holder.innerHTML = icon(name);
      }
    });
    var mini = q('.mini-goal-icon', root);
    if (mini && !mini.dataset.ico3d) { mini.dataset.ico3d = '1'; mini.innerHTML = icon('relogio'); }
    qq('.cx-card-ico', root).forEach(function (el, i) {
      if (el.dataset.ico3d) return;
      /* ordem dos cards da home: meta, revisão, conquista, sequência */
      var card = el.closest('.cx-card');
      var label = card ? (card.textContent || '') : '';
      var name = /META|GOAL/.test(label) ? 'relogio' :
        /REVIS|REVIEW/.test(label) ? 'calendario' :
        /CONQUISTA|ACHIEVEMENT/.test(label) ? 'trofeu' :
        /SEQU|STREAK/.test(label) ? 'fogo' : HOME_ICONS[i];
      if (name) { el.dataset.ico3d = '1'; el.innerHTML = icon(name); }
    });
    /* conquistas: o SVG de linha vira 3D pelo desenho original aproximado
       pela posição/título quando possível; senão medalha. */
    qq('.cb-ach', root).forEach(function (card) {
      var holder = card.querySelector('.cb-ach-ico');
      if (!holder || holder.dataset.ico3d) return;
      var t = (card.textContent || '').toLowerCase();
      var name = /padaria|compra/.test(t) ? 'padaria' :
        /pronúncia|pronuncia/.test(t) ? 'microfone' :
        /meta/.test(t) ? 'alvo' :
        /sequência|semana|constância|ritmo/.test(t) ? 'fogo' :
        /primeiro passo/.test(t) ? 'livro' :
        /nível inteiro|metade/.test(t) ? 'foguete' : 'medalha';
      holder.dataset.ico3d = '1'; holder.innerHTML = icon(name);
    });
    qq('.cb-entry-card', root).forEach(function (card) {
      var holder = card.querySelector('.cb-entry-ico');
      if (!holder || holder.dataset.ico3d) return;
      holder.dataset.ico3d = '1';
      holder.innerHTML = icon(card.dataset.cbOpen === 'pronuncia' ? 'microfone' : 'medalha');
    });
    /* menu do perfil + backup com nome claro */
    qq('#profilePopover .pop-item', root).forEach(function (b) {
      var holder = b.querySelector('.pop-ico');
      var t = b.textContent || '';
      if (/Backup/.test(t)) {
        var txt = b.querySelector('.pop-txt');
        if (txt && !b.dataset.renamed) {
          b.dataset.renamed = '1';
          txt.innerHTML = 'Outro aparelho / backup<small>Entrar com código de recuperação ou baixar arquivo</small>';
        }
        if (holder && !holder.dataset.ico3d) { holder.dataset.ico3d = '1'; holder.innerHTML = icon('cadeado'); }
      } else if (holder && !holder.dataset.ico3d) {
        holder.dataset.ico3d = '1';
        holder.innerHTML = icon(/Configura/.test(t) ? 'config' :
          /pronúncia|pronuncia/i.test(t) ? 'microfone' :
          /Conquistas/.test(t) ? 'medalha' : 'livro');
      }
    });
    var certHost = q('.cb-cert-levels', root);
    if (certHost && !q('[data-exam-cert-note]', root)) {
      var exams = st().exams || {};
      var parts = LEVELS.filter(function (lv) { return exams[lv]; })
        .map(function (lv) { return lv + ': ' + exams[lv].best + '%'; });
      if (parts.length) {
        certHost.insertAdjacentHTML('afterend',
          '<p class="cb-note" data-exam-cert-note>Prova de nível (melhor nota): ' +
          esc(parts.join(' · ')) + '</p>');
      }
    }
    qq('[data-ob-perk]', root).forEach(function (el) {
      if (!el.dataset.ico3d) {
        el.dataset.ico3d = '1';
        el.insertAdjacentHTML('afterbegin', icon(el.dataset.obPerk));
      }
    });
  }

  /* ================= 3+4) ONBOARDING sem arara, sem login falso ================= */
  function fixOnboarding() {
    qq('.onboard-bardou').forEach(function (img) { img.remove(); });
    var skip = q('#obSkipName');
    if (skip && !skip.dataset.bound) {
      skip.dataset.bound = '1';
      skip.addEventListener('click', function () {
        var name = q('#obName'); if (name) name.value = '';
        var next = q('#obNext'); if (next) next.click();
      });
    }
  }

  /* ================= 6) PROVA DE NÍVEL cumulativa ================= */
  function lessonsOfLevel(lv) {
    try {
      if (lv === 'A1') {
        var lists = [detailedLessons, familyLessons, houseLessons, timeLessons,
          routineLessons, questionLessons, foodLessons, abilityLessons,
          continuousLessons, directionsLessons];
        return lists.reduce(function (a, l) { return a.concat(l || []); }, []);
      }
      var map = { A2: A2_LESSONS, B1: B1_LESSONS, B2: B2_LESSONS, C1: C1_LESSONS, C2: C2_LESSONS };
      return (map[lv] || []).reduce(function (a, l) { return a.concat(l || []); }, []);
    } catch (e) { return []; }
  }
  function doneInLevel(lv) {
    var base = levelIdx(lv) * 10;
    return (st().done || []).filter(function (k) {
      var u = Number(String(k).split('-')[0]);
      return u >= base && u < base + 10;
    }).length;
  }
  function poolOfLevel(lv) {
    var out = [], seen = {};
    lessonsOfLevel(lv).forEach(function (d) {
      if (!d) return;
      (d.questions || []).concat(d.assessment || []).forEach(function (qqq) {
        if (!qqq || !qqq[0] || !Array.isArray(qqq[1]) || qqq[1].length < 2) return;
        var key = String(qqq[0]).toLowerCase();
        if (seen[key]) return; seen[key] = 1;
        out.push({ level: lv, q: qqq[0], opts: qqq[1].slice(), a: Number(qqq[2]) || 0,
          why: qqq[3] || '' });
      });
      (d.vocabUse || []).forEach(function (v) {
        var term = v[0], meaning = v.length > 3 ? v[3] : v[2];
        if (!term || !meaning || String(meaning).length > 60) return;
        var key = 'vocab:' + String(term).toLowerCase();
        if (seen[key]) return; seen[key] = 1;
        out.push({ level: lv, vocab: term, meaning: meaning });
      });
    });
    /* vocabulário vira questão de significado com distratores do nível */
    var meanings = out.filter(function (x) { return x.vocab; })
      .map(function (x) { return x.meaning; });
    out.forEach(function (x) {
      if (!x.vocab) return;
      var opts = [x.meaning];
      var shuffled = meanings.slice().sort(function () { return Math.random() - 0.5; });
      for (var i = 0; i < shuffled.length && opts.length < 3; i++) {
        if (opts.indexOf(shuffled[i]) < 0) opts.push(shuffled[i]);
      }
      opts.sort(function () { return Math.random() - 0.5; });
      x.q = 'O que significa “' + x.vocab + '”?';
      x.opts = opts; x.a = opts.indexOf(x.meaning);
      x.why = x.vocab + ' = ' + x.meaning + '.';
      delete x.vocab; delete x.meaning;
    });
    return out;
  }
  function buildExam(lv) {
    var idx = levelIdx(lv);
    var total = idx === 0 ? 20 : 30;
    var counts = {};
    if (idx === 0) counts[lv] = total;
    else {
      counts[lv] = Math.ceil(total * 0.5);
      var rest = total - counts[lv];
      /* anteriores resumidos: quem está mais perto pesa mais */
      var weights = [], sum = 0;
      for (var i = 0; i < idx; i++) { var w = i + 1; weights.push(w); sum += w; }
      var given = 0;
      for (var j = 0; j < idx; j++) {
        var c = j === idx - 1 ? rest - given : Math.max(2, Math.round(rest * weights[j] / sum));
        counts[LEVELS[j]] = c; given += c;
      }
    }
    var exam = [];
    Object.keys(counts).forEach(function (l) {
      var pool = poolOfLevel(l).sort(function () { return Math.random() - 0.5; });
      exam = exam.concat(pool.slice(0, counts[l]));
    });
    return exam.sort(function () { return Math.random() - 0.5; });
  }
  var examState = null;
  function examEntryHtml() {
    var exams = st().exams || {};
    var rows = LEVELS.map(function (lv) {
      var done = doneInLevel(lv), unlocked = done >= 100;
      var best = exams[lv] && exams[lv].best;
      var scope = LEVELS.slice(0, levelIdx(lv) + 1).join(' + ');
      return '<button type="button" class="exam-level" data-exam-level="' + lv + '"' +
        (unlocked ? '' : ' disabled') + '>' + icon(unlocked ? 'trofeu' : 'cadeado') +
        '<span><b>Prova do ' + lv + '</b><small>' +
        (unlocked ? 'Cumulativa e resumida: ' + scope
                  : 'Libera ao fechar 100/100 do ' + lv + ' · você tem ' + done + '/100') +
        '</small></span>' +
        (best != null ? '<span class="exam-best">melhor: ' + best + '%</span>' : '') +
        '</button>';
    }).join('');
    return '<section class="exam-entry" data-exam-entry>' +
      '<h3>Prova de nível</h3><p>Ao fechar um nível, a prova cobra ele e resume os anteriores: ' +
      'A2 cobra A1+A2, B1 cobra A1+A2+B1, e assim até o C2. Metade das questões é do nível atual.</p>' +
      '<div class="exam-levels">' + rows + '</div></section>';
  }
  function injectExamEntry() {
    var page = q('#pageContent');
    if (!page || page.querySelector('[data-exam-entry]')) return;
    var heading = page.querySelector('.page-heading h1');
    var title = heading ? heading.textContent.trim() : '';
    /* v44: prova mora na Revisão (Ryu: na área Aprender tomava espaço) */
    if (!/^(Revisões|Revisar|Reviews|Review)$/.test(title)) return;
    var host = page.querySelector('.page-heading');
    if (!host) return;
    host.insertAdjacentHTML('afterend', examEntryHtml());
    qq('[data-exam-level]', page).forEach(function (b) {
      b.addEventListener('click', function () { startExam(b.dataset.examLevel); });
    });
  }
  function startExam(lv) {
    var qs = buildExam(lv);
    if (!qs.length) { try { toast('Sem questões pra essa prova ainda.'); } catch (e) {} return; }
    examState = { level: lv, qs: qs, i: 0, answers: [] };
    try { currentPage = 'prova'; } catch (e) {}
    renderExam();
    window.scrollTo({ top: 0 });
  }
  function renderExam() {
    var page = q('#pageContent'); if (!page || !examState) return;
    var e = examState, item = e.qs[e.i];
    page.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">PROVA CUMULATIVA · ' +
      LEVELS.slice(0, levelIdx(e.level) + 1).join(' + ') + '</div>' +
      '<h1>Prova do ' + e.level + '</h1><p>Questão ' + (e.i + 1) + ' de ' + e.qs.length +
      ' · sem correção no meio, igual prova de verdade.</p></div></div>' +
      '<div class="exam-progress"><i style="width:' + Math.round(e.i / e.qs.length * 100) + '%"></i></div>' +
      '<section class="exam-q"><span class="exam-tag">' + item.level + '</span>' +
      '<h3>' + esc(item.q) + '</h3>' +
      item.opts.map(function (o, j) {
        return '<button type="button" class="exam-opt' +
          (e.answers[e.i] === j ? ' sel' : '') + '" data-exam-opt="' + j + '">' +
          String.fromCharCode(65 + j) + '. ' + esc(o) + '</button>';
      }).join('') +
      '<div style="display:flex;gap:10px;margin-top:14px">' +
      (e.i > 0 ? '<button type="button" class="btn" data-exam-back>← Voltar</button>' : '') +
      '<button type="button" class="btn btn-primary" data-exam-next ' +
      (e.answers[e.i] == null ? 'disabled' : '') + '>' +
      (e.i === e.qs.length - 1 ? 'Entregar a prova' : 'Próxima →') + '</button></div></section>';
    qq('[data-exam-opt]', page).forEach(function (b) {
      b.addEventListener('click', function () {
        e.answers[e.i] = Number(b.dataset.examOpt); renderExam();
      });
    });
    var back = q('[data-exam-back]', page);
    if (back) back.addEventListener('click', function () { e.i--; renderExam(); });
    var next = q('[data-exam-next]', page);
    if (next) next.addEventListener('click', function () {
      if (e.i < e.qs.length - 1) { e.i++; renderExam(); window.scrollTo({ top: 0 }); }
      else finishExam();
    });
  }
  function finishExam() {
    var e = examState, page = q('#pageContent');
    var right = 0, byLevel = {}, wrong = [];
    e.qs.forEach(function (item, i) {
      byLevel[item.level] = byLevel[item.level] || { right: 0, total: 0 };
      byLevel[item.level].total++;
      if (e.answers[i] === item.a) { right++; byLevel[item.level].right++; }
      else wrong.push({ item: item, chosen: e.answers[i] });
    });
    var pct = Math.round(right / e.qs.length * 100);
    var s = st(); s.exams = s.exams || {};
    var prev = s.exams[e.level] || {};
    s.exams[e.level] = { best: Math.max(pct, prev.best || 0), last: pct,
      attempts: (prev.attempts || 0) + 1, at: Date.now() };
    saveSt();
    try { if (window.rewardSound) rewardSound(pct >= 70); } catch (err) {}
    var byHtml = Object.keys(byLevel).sort().map(function (lv) {
      var b = byLevel[lv];
      return '<div><span>' + lv + '</span><b>' + b.right + '/' + b.total +
        ' · ' + Math.round(b.right / b.total * 100) + '%</b></div>';
    }).join('');
    var wrongHtml = wrong.length ? '<h3>Onde você errou</h3>' + wrong.map(function (w) {
      return '<div class="exam-wrong"><span class="exam-tag">' + w.item.level + '</span> ' +
        '<b>' + esc(w.item.q) + '</b><small>Você marcou: ' +
        esc(w.item.opts[w.chosen] || '—') + ' · Certo: ' + esc(w.item.opts[w.item.a]) +
        (w.item.why ? ' · ' + esc(w.item.why) : '') + '</small></div>';
    }).join('') : '<p>Prova perfeita. Nada pra revisar aqui.</p>';
    page.innerHTML =
      '<div class="page-heading"><div><div class="eyebrow">RESULTADO · PROVA DO ' + e.level +
      '</div><h1>' + (pct >= 90 ? 'Excelente!' : pct >= 70 ? 'Aprovado!' : 'Quase lá') +
      '</h1><p>Registrado no seu perfil. Dá pra refazer quando quiser — as questões mudam.</p></div></div>' +
      '<section class="exam-entry"><div class="exam-result-score">' + pct + '%</div>' +
      '<p style="text-align:center">' + right + ' de ' + e.qs.length + ' questões certas</p>' +
      '<div class="exam-by-level">' + byHtml + '</div>' + wrongHtml +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">' +
      '<button type="button" class="btn btn-primary" data-exam-again>Refazer a prova</button>' +
      '<button type="button" class="btn" data-exam-exit>Voltar pra trilha</button></div></section>';
    q('[data-exam-again]', page).addEventListener('click', function () { startExam(e.level); });
    q('[data-exam-exit]', page).addEventListener('click', function () {
      examState = null;
      try { go('revisoes'); } catch (err) {}
    });
    window.scrollTo({ top: 0 });
  }

  /* ================= 8) INGLÊS A PARTIR DO B1 ================= */
  var UI_EN = {
    'Visão geral': 'Overview', 'Aprender': 'Learn', 'Missões': 'Missions',
    'Revisões': 'Reviews', 'Revisar': 'Review', 'Vocabulário': 'Vocabulary',
    'Palavras': 'Words', 'Jogos': 'Games', 'Jogos e simulação': 'Games & simulation',
    'Configurações': 'Settings', 'Início': 'Home', 'SUA JORNADA': 'YOUR JOURNEY',
    'Seu compromisso diário': 'Your daily commitment', 'min por dia': 'min per day',
    'Meu perfil': 'My profile', 'Seu espaço': 'Your space',
    'Resumo, vocabulário, erros e personalizar': 'Summary, vocabulary, mistakes and settings',
    'Personalizar experiência': 'Customize your experience',
    'Treino de pronúncia': 'Pronunciation training',
    'Conquistas e certificado': 'Achievements & certificate',
    'Outro aparelho / backup': 'Another device / backup',
    'Entrar com código de recuperação ou baixar arquivo': 'Sign in with a recovery code or download a file',
    'Abertura e vocabulário': 'Opening & vocabulary',
    'Entenda sem decorar': 'Understand, don’t memorize',
    'Atenção aos erros': 'Watch out for mistakes',
    'Expressões e diálogo': 'Expressions & dialogue',
    'Monte a frase': 'Build the sentence',
    'Confira se entendeu': 'Check your understanding',
    'Avaliação da unidade': 'Unit assessment',
    'Produza suas frases': 'Produce your sentences',
    'Fale em voz alta': 'Speak out loud',
    'Conteúdo da unidade': 'Unit contents',
    'Todas as unidades': 'All units', 'Aula anterior': 'Previous lesson',
    'Concluir aula': 'Complete lesson', 'Concluída ✓ Continuar': 'Done ✓ Continue',
    'AO FINAL DESTA AULA': 'BY THE END OF THIS LESSON',
    'Ouvir': 'Listen', 'Ouvir abertura': 'Listen to the opening',
    'Mostrar tradução': 'Show translation', 'Esconder tradução': 'Hide translation',
    'Ver conquistas': 'See achievements', 'Revisar agora': 'Review now',
    'META DE HOJE': 'TODAY’S GOAL', 'REVISÃO DO DIA': 'REVIEW OF THE DAY',
    'PALAVRA DO DIA': 'WORD OF THE DAY', 'CONQUISTA': 'ACHIEVEMENT',
    'SEQUÊNCIA': 'STREAK', 'CONTINUE DE ONDE PAROU': 'CONTINUE WHERE YOU LEFT OFF',
    'Abrir aula': 'Open lesson', 'Tudo em dia': 'All caught up',
    'Prova de nível': 'Level exam', 'PRATICAR BRINCANDO E VIVENDO': 'PRACTICE BY PLAYING AND LIVING',
    'Fácil': 'Easy', 'Médio': 'Medium', 'Difícil': 'Hard', 'pares': 'pairs',
    'Jogadas': 'Moves', 'Pares': 'Pairs', 'Pontos': 'Points', 'Refazer a prova': 'Retake the exam',
    'Voltar pra trilha': 'Back to the trail'
  };
  var origText = new WeakMap();
  function uiLang() {
    if (!isB1Plus()) return 'pt';
    try { return localStorage.getItem('trilhaUiLang') || 'en'; } catch (e) { return 'en'; }
  }
  function translateUi() {
    var en = uiLang() === 'en';
    document.body.classList.toggle('ui-en', en);
    document.documentElement.lang = en ? 'en' : 'pt-BR';
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || /SCRIPT|STYLE|TEXTAREA/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest('.detailed-lesson,.exam-q,.exam-wrong')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var raw = node.nodeValue, trimmed = raw.trim();
      if (!origText.has(node)) origText.set(node, raw);
      var original = origText.get(node);
      if (en && UI_EN[trimmed]) node.nodeValue = raw.replace(trimmed, UI_EN[trimmed]);
      else if (en) {
        var t = trimmed
          .replace(/^Bom dia/, 'Good morning').replace(/^Boa tarde/, 'Good afternoon')
          .replace(/^Boa noite/, 'Good evening')
          .replace('Vamos avançar?', 'Ready to move forward?')
          .replace(/^Próxima parada:/, 'Next stop:')
          .replace('Um passo de cada vez, inglês de verdade.', 'One step at a time, real English.')
          .replace('Começar a aprender', 'Start learning')
          .replace(/(\d+) min por dia/g, '$1 min per day')
          .replace(/(\d+) dias de sequência/g, '$1-day streak')
          .replace(/(\d+) dia de sequência/g, '$1-day streak')
          .replace(/Aula (\d+) de 10/g, 'Lesson $1 of 10')
          .replace(/(\d+)\/10 aulas concluídas/g, '$1/10 lessons completed')
          .replace(/UNIDADE (\d+)/g, 'UNIT $1')
          .replace('Termine a anterior', 'Finish the previous one')
          .replace('Foto do dia', 'Photo of the day')
          .replace('O PERCURSO', 'THE PATH').replace('NÍVEL', 'LEVEL')
          .replace('Iniciante', 'Beginner').replace('Básico · fase 2', 'Basic · phase 2')
          .replace('Intermediário · fase 3', 'Intermediate · phase 3')
          .replace(/Termine o ([A-C][12])/g, 'Finish $1 first')
          .replace('Uma trilha progressiva. Avance por etapas e veja seu caminho ganhar forma.',
            'A progressive trail. Move step by step and watch your path take shape.')
          .replace('Dez unidades, cem aulas. Uma libera a próxima — sem pular fases.',
            'Ten units, one hundred lessons. Each one unlocks the next — no skipping.');
        if (t !== trimmed) node.nodeValue = raw.replace(trimmed, t);
      }
      else if (!en && node.nodeValue !== original) node.nodeValue = original;
    });
    var btn = q('#langToggle');
    if (btn) {
      btn.style.display = isB1Plus() ? '' : 'none';
      btn.textContent = en ? 'PT' : 'EN';
      btn.title = en ? 'Voltar a interface pra português' : 'Switch the interface to English';
    }
  }
  function injectLangToggle() {
    if (q('#langToggle')) return;
    var actions = q('.top-actions');
    if (!actions) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'langToggle'; btn.className = 'lang-toggle';
    btn.textContent = 'PT';
    btn.addEventListener('click', function () {
      var next = uiLang() === 'en' ? 'pt' : 'en';
      try { localStorage.setItem('trilhaUiLang', next); } catch (e) {}
      translateUi();
    });
    actions.insertBefore(btn, actions.firstChild);
  }

  /* alavanca da aula: toda aula nova volta ativada (inglês) */
  var leverKey = null, leverOn = true;
  function lessonData() {
    try { return activeDetailedLessons()[currentLesson]; } catch (e) { return null; }
  }
  function englishGuide(d) {
    if (!d) return '<p>Study the examples below in English first. Turn the lever off if you need the explanation in Portuguese.</p>';
    var ex = (d.examples || []).slice(0, 5).map(function (e) {
      return '<div class="example"><b>' + esc(e[0]) + '</b></div>';
    }).join('');
    var dlg = (d.dialogue || []).slice(0, 6).map(function (x) {
      return '<div class="example"><b>' + esc(x[0]) + ': ' + esc(x[1]) + '</b></div>';
    }).join('');
    var rw = (d.rightWrong || []).map(function (x) {
      return '<div class="example"><b>✓ ' + esc(x[0]) + '</b><small>✗ ' + esc(x[2]) + '</small></div>';
    }).join('');
    return '<div class="en-guide"><p><b>In English first.</b> Read the models, notice the pattern, ' +
      'then answer the questions. The full explanation in Portuguese is one lever away.</p>' +
      (ex ? '<h4>Models</h4>' + ex : '') +
      (rw ? '<h4>Right × wrong</h4>' + rw : '') +
      (dlg ? '<h4>Dialogue</h4>' + dlg : '') + '</div>';
  }
  function translateChunk(text) {
    var url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=pt&tl=en&dt=t&q=' +
      encodeURIComponent(text);
    return fetch(url).then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (j) {
        return (j[0] || []).map(function (p) { return p[0]; }).join('');
      });
  }
  function applyLever() {
    var content = q('.lesson-content');
    if (!content) return;
    var blocks = qq('.lesson-block', content);
    var explainBlock = blocks.filter(function (b) {
      return /Entenda sem decorar|Understand/.test(b.textContent);
    })[0];
    if (!explainBlock) return;
    if (!explainBlock.dataset.ptHtml) {
      var clone = explainBlock.cloneNode(true);
      var t = clone.querySelector('.block-title'); if (t) t.remove();
      explainBlock.dataset.ptHtml = clone.innerHTML;
    }
    var title = explainBlock.querySelector('.block-title');
    if (!leverOn) {
      explainBlock.innerHTML = (title ? title.outerHTML : '') + explainBlock.dataset.ptHtml;
      return;
    }
    var d = lessonData();
    var cacheKey = 'trilhaExplainEn:' + leverKey;
    var cached = null;
    try { cached = localStorage.getItem(cacheKey); } catch (e) {}
    explainBlock.innerHTML = (title ? title.outerHTML : '') +
      (cached ? '<div class="en-guide">' + cached + '</div>' : englishGuide(d));
    if (!cached && navigator.onLine) {
      var tmp = document.createElement('div');
      tmp.innerHTML = explainBlock.dataset.ptHtml;
      var paras = qq('p,h4', tmp).map(function (p) { return p.textContent.trim(); })
        .filter(Boolean).slice(0, 8);
      if (paras.length) {
        Promise.all(paras.map(function (p) {
          return translateChunk(p.slice(0, 1400)).catch(function () { return ''; });
        })).then(function (outs) {
          var good = outs.filter(Boolean);
          if (good.length < Math.ceil(paras.length / 2)) return;
          var html = good.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
          try { localStorage.setItem(cacheKey, html); } catch (e) {}
          if (leverOn && q('.lesson-content')) {
            var b = qq('.lesson-block', q('.lesson-content')).filter(function (x) {
              return /Entenda sem decorar|Understand/.test(x.textContent);
            })[0];
            if (b) {
              var tt = b.querySelector('.block-title');
              b.innerHTML = (tt ? tt.outerHTML : '') + '<div class="en-guide">' + html + '</div>';
            }
          }
        }).catch(function () {});
      }
    }
    /* questões continuam em inglês: traduz os enunciados quando dá */
    qq('.detailed-question > b, .review-question > b', content).forEach(function (el) {
      if (el.dataset.enDone) return;
      el.dataset.enDone = '1';
      var text = el.textContent.replace(/^\d+\.\s*/, '');
      if (!/[áéíóúâêôãõç]/i.test(text) || !navigator.onLine) return;
      translateChunk(text).then(function (t) {
        if (t && leverOn) el.textContent = el.textContent.replace(text, t);
      }).catch(function () {});
    });
  }
  function injectLever() {
    var content = q('.lesson-content');
    if (!content) return;
    var unit = 0, lesson = 0;
    try { unit = currentUnit; lesson = currentLesson; } catch (e) {}
    if (unit < 20) return; /* A1/A2: português + Mostrar tradução */
    var key = unit + '-' + lesson;
    if (key !== leverKey) { leverKey = key; leverOn = true; }
    if (content.querySelector('.lesson-lang-bar')) return;
    var bar = document.createElement('div');
    bar.className = 'lesson-lang-bar';
    bar.innerHTML = '<b>English mode</b><small id="leverLabel"></small>' +
      '<button type="button" class="lever on" id="lessonLever" role="switch" ' +
      'aria-checked="true" aria-label="English explanation"><i></i></button>';
    content.insertBefore(bar, content.firstChild);
    var lever = bar.querySelector('#lessonLever');
    var label = bar.querySelector('#leverLabel');
    function paint() {
      lever.classList.toggle('on', leverOn);
      lever.setAttribute('aria-checked', String(leverOn));
      label.textContent = leverOn
        ? 'Explanation and questions in English. Turn off for the explanation in Portuguese.'
        : 'Explicação em português. As questões continuam em inglês.';
    }
    lever.addEventListener('click', function () {
      leverOn = !leverOn; paint(); applyLever();
    });
    paint();
    applyLever();
  }

  /* ================= observador geral (throttled) ================= */
  var scheduled = false;
  function refresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      try {
        decorateIcons(); fixOnboarding(); injectExamEntry();
        injectLangToggle(); injectLever(); translateUi();
      } catch (e) {}
    });
  }
  new MutationObserver(refresh).observe(document.documentElement,
    { childList: true, subtree: true });
  refresh();
  window.RodadaV43 = { buildExam: buildExam, startExam: startExam,
    doneInLevel: doneInLevel, uiLang: uiLang, poolOfLevel: poolOfLevel };
})();
