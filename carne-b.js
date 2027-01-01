/* ===== v38 · Frente B: áudio/pronúncia, conquistas e certificado =====
   Arquivo auto-contido e defensivo: não edita index.html nem os outros
   scripts. Integração: carregar DEPOIS de padaria.js —
     <link rel="stylesheet" href="carne-b.css?v=38">
     <script src="carne-b.js?v=38"></script>
   (se o <link> faltar, este script injeta o carne-b.css sozinho.)
   A UI entra por injeção em "Jogos e simulação", no perfil e no menu do
   perfil. O progresso continua no mesmo localStorage 'trilhaV5': só
   acrescenta state.carneB e sincroniza state.audioRate (a velocidade que
   o site inteiro já usa). Padaria, meta diária e trava não são tocadas;
   o resultado perfeito da padaria é OBSERVADO na tela de análise porque
   ela não salvava resultado nenhum no state. */
(function () {
  'use strict';
  if (window.__carneBLoaded) return;
  window.__carneBLoaded = true;

  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

  /* ---------------- constantes ---------------- */
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LEVEL_NAME = { A1: 'Iniciante', A2: 'Básico', B1: 'Intermediário',
    B2: 'Intermediário alto', C1: 'Avançado', C2: 'Proficiente' };
  var LEVEL_COLOR = { A1: '#718b76', A2: '#5b8e7d', B1: '#4f7f9e',
    B2: '#7c3aed', C1: '#5b21b6', C2: '#831843' };
  /* state.done guarda "unidade-aula": A1 = unidades 0–9, A2 = 10–19,
     B1 = 20–29, B2 = 30–39, C1 = 40–49, C2 = 50–59 (10 aulas cada). */
  function levelUnitRange(level) {
    var i = LEVELS.indexOf(level);
    return i < 0 ? [0, 9] : [i * 10, i * 10 + 9];
  }
  var RATES = [0.7, 0.85, 1, 1.15];

  var PHRASES = {
    A1: [
      ['I would like a cup of coffee, please.', 'Eu gostaria de uma xícara de café, por favor.'],
      ['Where is the nearest bus stop?', 'Onde fica o ponto de ônibus mais perto?'],
      ['She gets up at seven every day.', 'Ela acorda às sete todos os dias.'],
      ['Can you help me, please?', 'Você pode me ajudar, por favor?'],
      ['I am looking for my keys.', 'Estou procurando minhas chaves.'],
      ['We live in a small house near the park.', 'Moramos numa casa pequena perto do parque.'],
      ['How much does this shirt cost?', 'Quanto custa esta camisa?'],
      ['They are watching a movie tonight.', 'Eles vão assistir a um filme hoje à noite.']
    ],
    A2: [
      ['Yesterday we visited my grandparents in the countryside.', 'Ontem visitamos meus avós no interior.'],
      ['I have never tried sushi before.', 'Eu nunca experimentei sushi antes.'],
      ['If it rains tomorrow, we will stay at home.', 'Se chover amanhã, ficaremos em casa.'],
      ['She is taller than her brother.', 'Ela é mais alta que o irmão dela.'],
      ['We were cooking dinner when the phone rang.', 'Estávamos fazendo o jantar quando o telefone tocou.'],
      ['You should drink more water during the day.', 'Você deveria beber mais água durante o dia.'],
      ['I am going to travel to the beach next month.', 'Vou viajar para a praia no mês que vem.'],
      ['The movie was more interesting than the book.', 'O filme foi mais interessante que o livro.']
    ],
    B1: [
      ['I have been learning English for two years.', 'Estou aprendendo inglês há dois anos.'],
      ['Although it was raining, we decided to go for a walk.', 'Embora estivesse chovendo, decidimos sair para caminhar.'],
      ['The report must be finished by Friday afternoon.', 'O relatório precisa estar pronto até sexta à tarde.'],
      ['He asked me where I had bought my jacket.', 'Ele me perguntou onde eu tinha comprado minha jaqueta.'],
      ['By the time we arrived, the meeting had already started.', 'Quando chegamos, a reunião já tinha começado.'],
      ['I would rather stay home than go out tonight.', 'Prefiro ficar em casa a sair hoje à noite.'],
      ['The new bridge was built to reduce traffic in the city.', 'A ponte nova foi construída para reduzir o trânsito na cidade.'],
      ['She suggested taking a break before continuing.', 'Ela sugeriu fazer uma pausa antes de continuar.']
    ],
    B2: [
      ['Despite the setback, the team remained confident about the outcome.', 'Apesar do revés, a equipe continuou confiante no resultado.'],
      ['Had I known about the delay, I would have left earlier.', 'Se eu soubesse do atraso, teria saído mais cedo.'],
      ['The policy is likely to have a significant impact on small businesses.', 'A política provavelmente terá um impacto significativo nas pequenas empresas.'],
      ['He denied having taken the documents from the office.', 'Ele negou ter pegado os documentos do escritório.'],
      ['Not only did she pass the exam, but she also earned a scholarship.', 'Ela não só passou na prova, como também ganhou uma bolsa.'],
      ['The findings suggest that sleep affects memory more than we thought.', 'Os resultados sugerem que o sono afeta a memória mais do que pensávamos.'],
      ['I wish I had taken that opportunity when it came up.', 'Queria ter aproveitado aquela oportunidade quando ela apareceu.'],
      ['Unless we act now, the problem will only get worse.', 'A menos que a gente aja agora, o problema só vai piorar.']
    ],
    C1: [
      ['The proposal, however well intentioned, fails to address the underlying issue.', 'A proposta, por mais bem-intencionada que seja, não enfrenta o problema de fundo.'],
      ['Rarely have we seen such a dramatic shift in public opinion.', 'Raramente vimos uma mudança tão dramática na opinião pública.'],
      ['It was the lack of preparation, rather than the difficulty, that caused the failure.', 'Foi a falta de preparo, e não a dificuldade, que causou o fracasso.'],
      ['The author subtly undermines the argument she appears to support.', 'A autora enfraquece sutilmente o argumento que parece apoiar.'],
      ['Were the funding to be withdrawn, the project would collapse within months.', 'Se o financiamento fosse retirado, o projeto desabaria em meses.'],
      ['His remarks were widely interpreted as a criticism of the policy.', 'Os comentários dele foram amplamente interpretados como crítica à política.'],
      ['The evidence, taken as a whole, points to a different conclusion.', 'As evidências, tomadas em conjunto, apontam para outra conclusão.'],
      ['She insisted that the report be revised before publication.', 'Ela insistiu que o relatório fosse revisado antes da publicação.']
    ],
    C2: [
      ['The distinction, though seemingly trivial, carries considerable legal weight.', 'A distinção, embora pareça trivial, tem peso jurídico considerável.'],
      ['His prose achieves a rare balance between precision and restraint.', 'A prosa dele alcança um equilíbrio raro entre precisão e contenção.'],
      ['What the data reveal is less a trend than a series of exceptions.', 'O que os dados revelam é menos uma tendência do que uma série de exceções.'],
      ['The committee stopped short of endorsing the proposal outright.', 'O comitê parou antes de endossar a proposta de vez.'],
      ['Few would dispute that the measure, for all its flaws, was necessary.', 'Poucos contestariam que a medida, com todas as falhas, era necessária.'],
      ['She spoke with a candor that disarmed even her critics.', 'Ela falou com uma franqueza que desarmou até os críticos.'],
      ['The argument hinges on an assumption the author never defends.', 'O argumento depende de uma suposição que o autor nunca defende.'],
      ['In hindsight, the warning signs were there for anyone willing to look.', 'Olhando para trás, os sinais de alerta estavam lá para quem quisesse ver.']
    ]
  };

  /* ---------------- state (trilhaV5) ---------------- */
  var liveState = null; /* referência ao state global do site, se existir */
  function getState() {
    try {
      if (typeof state !== 'undefined' && state && typeof state === 'object') {
        liveState = state; return state;
      }
    } catch (e) { /* sem state global: cai para o localStorage */ }
    if (window.state && typeof window.state === 'object') { liveState = window.state; return window.state; }
    try {
      var raw = localStorage.getItem('trilhaV5');
      var parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) { return {}; }
  }
  function saveState(st) {
    st = st || getState();
    try { localStorage.setItem('trilhaV5', JSON.stringify(st)); } catch (e) { /* quota/modo privado */ }
    /* Se é o state vivo do site, deixa o save() dele atualizar a casca. */
    if (liveState && st === liveState) {
      try { if (typeof save === 'function') save(); } catch (e) { /* casca ausente */ }
    }
  }
  function carne(st) {
    st = st || getState();
    if (!st.carneB || typeof st.carneB !== 'object') st.carneB = {};
    return st.carneB;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- voz en-US: pontuação neural/feminina ---------------- */
  var FEMALE = ['aria', 'jenny', 'ava', 'samantha', 'emma', 'joanna', 'salli',
    'kendra', 'kimberly', 'amy', 'nicole', 'michelle', 'ana', 'zira'];
  var MALE = ['andrew', 'guy', 'christopher', 'david', 'alex', 'matthew',
    'justin', 'joey', 'brian', 'eric', 'daniel', 'fred', 'ryan', 'roger'];
  function voiceScore(v) {
    if (!v) return -999;
    var name = String(v.name || '').toLowerCase();
    var lang = String(v.lang || '').toLowerCase().replace('_', '-');
    var score = 0;
    if (lang === 'en-us') score += 130;
    else if (lang.indexOf('en-us') === 0) score += 115;
    else if (lang.indexOf('en') === 0) score += 35;
    else score -= 120;
    if (/natural|neural|premium|enhanced/.test(name)) score += 55;
    if (name.indexOf('google us english') >= 0) score += 48;
    var i;
    for (i = 0; i < FEMALE.length; i++) {
      if (name.indexOf(FEMALE[i]) >= 0) { score += FEMALE[i] === 'zira' ? 16 : 45; break; }
    }
    if (/\bfemale\b|\bwoman\b/.test(name)) score += 30;
    for (i = 0; i < MALE.length; i++) {
      if (name.indexOf(MALE[i]) >= 0) { score -= 45; break; }
    }
    if (/\bmale\b/.test(name) && !/\bfemale\b/.test(name)) score -= 30;
    if (v.localService === false) score += 10; /* voz de nuvem costuma ser neural */
    if (v.default) score += 4;
    if (/espeak|eloquence|compact|festival/.test(name)) score -= 70;
    return score;
  }
  function bestVoice(voices) {
    var list = voices;
    if (!list) {
      if (!('speechSynthesis' in window)) return null;
      try { list = speechSynthesis.getVoices() || []; } catch (e) { return null; }
    }
    var en = list.filter(function (v) {
      return String(v.lang || '').toLowerCase().replace('_', '-').indexOf('en') === 0;
    });
    var pool = en.length ? en : list.slice();
    if (!pool.length) return null;
    return pool.slice().sort(function (a, b) {
      return voiceScore(b) - voiceScore(a) || String(a.name).localeCompare(String(b.name));
    })[0];
  }
  /* Melhora a escolha do site inteiro sem quebrar os diálogos: sem
     personagem, vale a melhor voz en-US; com personagem, o site decide. */
  (function wrapSiteVoice() {
    try {
      if (typeof bestVoice !== 'undefined') { /* nome local: nada a fazer aqui */ }
    } catch (e) { /* ok */ }
    try {
      if (typeof window !== 'undefined' && typeof voiceForSpeaker === 'function' &&
          !voiceForSpeaker.__carneB) {
        var original = voiceForSpeaker;
        var wrapped = function (speaker) {
          if (!speaker) { var v = bestVoice(); if (v) return v; }
          return original(speaker);
        };
        wrapped.__carneB = true;
        voiceForSpeaker = wrapped; /* binding global do script-main */
      }
    } catch (e) { /* site sem essa função: nossa fala usa bestVoice direto */ }
  })();

  /* ---------------- velocidade da escuta (persistida) ---------------- */
  function getRate(st) {
    st = st || getState();
    var c = st.carneB || {};
    if (RATES.indexOf(Number(c.rate)) >= 0) return Number(c.rate);
    var cur = Number(st.audioRate);
    if (!isFinite(cur) || cur <= 0) return 0.85;
    return RATES.slice().sort(function (a, b) {
      return Math.abs(a - cur) - Math.abs(b - cur);
    })[0];
  }
  function setRate(rate) {
    if (RATES.indexOf(Number(rate)) < 0) return getRate();
    var st = getState();
    carne(st).rate = Number(rate);
    st.audioRate = Number(rate); /* o TTS do site inteiro passa a usar */
    saveState(st);
    return Number(rate);
  }
  function speak(text) {
    if (!('speechSynthesis' in window) || !text) return false;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      var v = bestVoice();
      if (v) { u.voice = v; u.lang = v.lang || 'en-US'; } else u.lang = 'en-US';
      u.rate = getRate();
      u.pitch = 1;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- comparação palavra por palavra ---------------- */
  var CONTRACTIONS = {
    "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is',
    "it's": 'it is', "we're": 'we are', "they're": 'they are',
    "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
    "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will',
    "we'll": 'we will', "they'll": 'they will', "it'll": 'it will',
    "i'd": 'i would', "you'd": 'you would', "he'd": 'he would', "she'd": 'she would',
    "we'd": 'we would', "they'd": 'they would',
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
    "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
    "can't": 'cannot', 'cannot': 'cannot', "couldn't": 'could not',
    "won't": 'will not', "wouldn't": 'would not', "shouldn't": 'should not',
    "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
    "let's": 'let us', "that's": 'that is', "there's": 'there is',
    "what's": 'what is', "where's": 'where is', "who's": 'who is',
    "here's": 'here is', "ain't": 'is not', "gonna": 'going to', "wanna": 'want to'
  };
  var HOMOPHONES = {};
  [['to', 'too', 'two'], ['there', 'their'], ['your', 'youre'], ['its'],
   ['right', 'write'], ['hear', 'here'], ['see', 'sea'], ['buy', 'by', 'bye'],
   ['for', 'four'], ['ate', 'eight'], ['know', 'no'], ['week', 'weak'],
   ['meet', 'meat'], ['sun', 'son'], ['one', 'won'], ['hour', 'our'],
   ['flour', 'flower'], ['piece', 'peace'], ['break', 'brake'],
   ['weather', 'whether'], ['through', 'threw'], ['allowed', 'aloud'],
   ['bare', 'bear'], ['cell', 'sell'], ['deer', 'dear'], ['die', 'dye'],
   ['fair', 'fare'], ['hair', 'hare'], ['hole', 'whole'], ['knew', 'new'],
   ['mail', 'male'], ['pair', 'pear'], ['plain', 'plane'], ['rain', 'reign'],
   ['road', 'rode'], ['sail', 'sale'], ['scene', 'seen'], ['tail', 'tale'],
   ['wait', 'weight'], ['wear', 'where'], ['wood', 'would'], ['aisle', 'isle'],
   ['berth', 'birth'], ['board', 'bored'], ['brake', 'break'], ['cent', 'scent', 'sent'],
   ['cheap', 'cheep'], ['coarse', 'course'], ['cue', 'queue'], ['days', 'daze'],
   ['desert', 'dessert'], ['dew', 'due'], ['dual', 'duel'], ['earn', 'urn'],
   ['feat', 'feet'], ['flea', 'flee'], ['flew', 'flu'], ['forth', 'fourth'],
   ['grate', 'great'], ['groan', 'grown'], ['guessed', 'guest'], ['heal', 'heel'],
   ['him', 'hymn'], ['hoarse', 'horse'], ['idle', 'idol'], ['knight', 'night'],
   ['knot', 'not'], ['lead', 'led'], ['lessen', 'lesson'], ['loan', 'lone'],
   ['made', 'maid'], ['main', 'mane'], ['manner', 'manor'], ['marshal', 'martial'],
   ['medal', 'meddle'], ['miner', 'minor'], ['missed', 'mist'], ['morning', 'mourning'],
   ['naval', 'navel'], ['none', 'nun'], ['oar', 'or', 'ore'], ['pail', 'pale'],
   ['pain', 'pane'], ['passed', 'past'], ['patience', 'patients'], ['pause', 'paws'],
   ['peak', 'peek'], ['peer', 'pier'], ['pole', 'poll'], ['pore', 'pour'],
   ['praise', 'prays'], ['principal', 'principle'], ['profit', 'prophet'],
   ['rain', 'rein'], ['raise', 'rays'], ['rap', 'wrap'], ['read', 'red'],
   ['real', 'reel'], ['ring', 'wring'], ['role', 'roll'], ['root', 'route'],
   ['rose', 'rows'], ['saw', 'soar', 'sore'], ['seam', 'seem'], ['seas', 'sees', 'seize'],
   ['sew', 'so', 'sow'], ['side', 'sighed'], ['sight', 'site'], ['sole', 'soul'],
   ['some', 'sum'], ['stair', 'stare'], ['stake', 'steak'], ['stationary', 'stationery'],
   ['steel', 'steal'], ['suite', 'sweet'], ['tacks', 'tax'], ['taught', 'taut'],
   ['tea', 'tee'], ['team', 'teem'], ['their', 'there'], ['threw', 'through'],
   ['throne', 'thrown'], ['tide', 'tied'], ['vain', 'vane', 'vein'], ['vale', 'veil'],
   ['waist', 'waste'], ['wave', 'waive'], ['way', 'weigh'], ['we', 'wee'],
   ['weak', 'week'], ['weird'], ['whale', 'wail'], ['which', 'witch'],
   ['whine', 'wine'], ['whoa', 'woe'], ['whose', 'whos'], ['yoke', 'yolk'],
   ['you', 'ewe', 'yew'], ['your', 'youre'], ['allowed', 'aloud']
  ].forEach(function (group) {
    group.forEach(function (w) { HOMOPHONES[w] = group[0]; });
  });
  var NUMBERS = { '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four',
    '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten',
    '11': 'eleven', '12': 'twelve', '20': 'twenty', '30': 'thirty', '100': 'one hundred' };

  /* Devolve tokens canônicos com a palavra de exibição de origem. */
  function tokenize(text) {
    var raw = String(text || '').toLowerCase()
      .replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s-]/g, ' ')
      .split(/\s+/).filter(Boolean);
    var tokens = [];
    raw.forEach(function (word, wi) {
      var clean = word.replace(/^-+|-+$/g, '');
      if (!clean) return;
      var expanded = CONTRACTIONS[clean] ? CONTRACTIONS[clean].split(' ') : [clean];
      expanded.forEach(function (part) {
        var canon = NUMBERS[part] || part;
        canon.split(' ').forEach(function (piece) {
          tokens.push({ canon: HOMOPHONES[piece] || piece, display: clean, wordIndex: wi });
        });
      });
    });
    return tokens;
  }
  function normalizeWords(text) {
    return tokenize(text).map(function (t) { return t.canon; });
  }

  function compare(targetText, heardText) {
    var target = tokenize(targetText);
    var heard = tokenize(heardText);
    var n = target.length, m = heard.length;
    /* DP de edição: match 0, substituição/falta/extra 1. */
    var dp = [], i, j;
    for (i = 0; i <= n; i++) { dp.push([i]); }
    for (j = 1; j <= m; j++) dp[0][j] = j;
    for (i = 1; i <= n; i++) {
      for (j = 1; j <= m; j++) {
        var cost = target[i - 1].canon === heard[j - 1].canon ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j - 1] + cost, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
      }
    }
    var ops = [];
    i = n; j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && target[i - 1].canon === heard[j - 1].canon &&
          dp[i][j] === dp[i - 1][j - 1]) {
        ops.push({ type: 'ok', t: target[i - 1], h: heard[j - 1] }); i--; j--;
      } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
        ops.push({ type: 'wrong', t: target[i - 1], h: heard[j - 1] }); i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        ops.push({ type: 'missing', t: target[i - 1], h: null }); i--;
      } else if (j > 0) {
        ops.push({ type: 'extra', t: null, h: heard[j - 1] }); j--;
      } else break;
    }
    ops.reverse();
    var matched = ops.filter(function (o) { return o.type === 'ok'; }).length;
    var score = n === 0 ? 0 : Math.round(100 * matched / Math.max(n, m));
    /* Agrupa por palavra original da frase-alvo (contração vira 1 chip). */
    var byWord = {}, order = [];
    ops.forEach(function (o) {
      if (!o.t) return;
      var key = o.t.wordIndex;
      if (!byWord[key]) {
        byWord[key] = { word: o.t.display, status: 'ok', heard: [] };
        order.push(key);
      }
      var rank = { ok: 0, missing: 1, wrong: 2 };
      if (rank[o.type] > rank[byWord[key].status]) byWord[key].status = o.type;
      if (o.type === 'wrong' && o.h) byWord[key].heard.push(o.h.display);
    });
    return {
      score: score, matched: matched, total: n, heardCount: m,
      words: order.map(function (k) { return byWord[k]; }),
      extra: ops.filter(function (o) { return o.type === 'extra'; })
        .map(function (o) { return o.h.display; })
    };
  }

  /* ---------------- progresso real / conquistas ---------------- */
  function doneSet(st) {
    var set = {};
    (Array.isArray(st.done) ? st.done : []).forEach(function (key) {
      var parts = String(key).split('-');
      var u = Number(parts[0]), l = Number(parts[1]);
      if (isFinite(u) && isFinite(l) && u >= 0 && u <= 59 && l >= 0 && l <= 9) {
        set[u + '-' + l] = true;
      }
    });
    return set;
  }
  function levelProgress(st, level) {
    st = st || getState();
    var set = doneSet(st), range = levelUnitRange(level), count = 0;
    for (var u = range[0]; u <= range[1]; u++) {
      for (var l = 0; l <= 9; l++) if (set[u + '-' + l]) count++;
    }
    return { level: level, done: count, total: 100, complete: count >= 100 };
  }
  function levelCompletedAt(st, level) {
    var range = levelUnitRange(level), latest = 0;
    (Array.isArray(st.completionLog) ? st.completionLog : []).forEach(function (x) {
      if (!x) return;
      var u = Number(String(x.key).split('-')[0]);
      if (u >= range[0] && u <= range[1] && Number(x.at) > latest) latest = Number(x.at);
    });
    return latest || null;
  }
  function dayNumber(y, mo, d) { return Math.floor(Date.UTC(y, mo - 1, d) / 86400000); }
  function studyDayNumbers(st) {
    var days = {};
    var log = (st.studyLog && typeof st.studyLog === 'object') ? st.studyLog : {};
    Object.keys(log).forEach(function (key) {
      var p = key.split('-').map(Number);
      if (p.length === 3 && p[0] > 2000 && Number(log[key]) > 0) {
        days[dayNumber(p[0], p[1], p[2])] = true;
      }
    });
    (Array.isArray(st.completionLog) ? st.completionLog : []).forEach(function (x) {
      if (!x || !Number(x.at)) return;
      var d = new Date(Number(x.at));
      days[dayNumber(d.getFullYear(), d.getMonth() + 1, d.getDate())] = true;
    });
    return Object.keys(days).map(Number).sort(function (a, b) { return a - b; });
  }
  function streaks(st) {
    var days = studyDayNumbers(st);
    var best = 0, run = 0, prev = null;
    days.forEach(function (d) {
      run = (prev !== null && d === prev + 1) ? run + 1 : 1;
      if (run > best) best = run;
      prev = d;
    });
    var now = new Date();
    var today = dayNumber(now.getFullYear(), now.getMonth() + 1, now.getDate());
    var set = {}; days.forEach(function (d) { set[d] = true; });
    var current = 0, cursor = set[today] ? today : today - 1;
    while (set[cursor]) { current++; cursor--; }
    return { best: best, current: current, totalDays: days.length };
  }
  function goalDaysHit(st) {
    var goal = (Number(st.minutes) || 30) * 60;
    var log = (st.studyLog && typeof st.studyLog === 'object') ? st.studyLog : {};
    var hit = {};
    Object.keys(log).forEach(function (key) {
      if (Number(log[key]) >= goal) hit[key] = true;
    });
    if (st.goalToastDay) hit[String(st.goalToastDay)] = true;
    return Object.keys(hit).length;
  }
  function simPerfect(st) {
    var c = st.carneB || {};
    return !!(c.simPerfectAt || st.padariaPerfect || st.simuladorPerfeito ||
      Number(c.simBest) >= 100 || Number(st.padariaBest) >= 100 ||
      Number(st.simBest) >= 100 || Number(st.bakeryBest) >= 100);
  }

  var ICONS = {
    book: '<path d="M4 4.5A3.5 3.5 0 0 1 7.5 1H20v18H7.5A3.5 3.5 0 0 0 4 22z"/><path d="M4 4.5V22M8 5h8M8 9h8"/>',
    trail: '<path d="M4 20c5-1 3-6 8-7s3-6 8-8"/><circle cx="4" cy="20" r="1.6"/><circle cx="12" cy="13" r="1.6"/><circle cx="20" cy="5" r="1.6"/>',
    flame: '<path d="M12 3c1 3-2 4.5-2 7a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-5-.3 1.2-1 2-2 2.5C14.5 5.5 13.5 4 12 3z"/><path d="M12 21a6.5 6.5 0 0 1-6.5-6.5c0-2 1-3.8 2.2-5.3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    medal: '<circle cx="12" cy="14" r="6"/><path d="m8.5 9-2-6h4l1.5 3L13.5 3h4l-2 6"/><path d="m9.5 14 2 2 3.5-3.5"/>',
    croissant: '<path d="M4 15c-1.5-1-2-3.5-.5-5C5 8.5 7 9 8 10c.8-2.4 2.2-4 4-4s3.2 1.6 4 4c1-1 3-1.5 4.5 0C22 11.5 21.5 14 20 15c-1.8 1.2-4 .5-5-1-.8 1.8-1.8 3-3 3s-2.2-1.2-3-3c-1 1.5-3.2 2.2-5 1z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    share: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 13v7h14v-7"/>',
    download: '<path d="M12 4v11M7.5 11 12 15.5 16.5 11"/><path d="M5 20h14"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 1M4 17l2-1a7 7 0 0 0 12.5-3"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.medal) + '</svg>';
  }

  function achievements(st) {
    st = st || getState();
    var lessons = Object.keys(doneSet(st)).length;
    var sk = streaks(st);
    var goal = goalDaysHit(st);
    var levelsDone = LEVELS.filter(function (lv) {
      return levelProgress(st, lv).complete;
    }).length;
    var pronBest = Number((st.carneB || {}).pron && st.carneB.pron.best) || 0;
    var list = [
      { id: 'primeira-aula', icon: 'book', title: 'Primeiro passo',
        desc: 'Concluir a primeira aula da trilha.', current: lessons, target: 1 },
      { id: 'aulas-100', icon: 'trail', title: 'Um nível inteiro',
        desc: 'Concluir 100 aulas no total.', current: lessons, target: 100 },
      { id: 'aulas-300', icon: 'trail', title: 'Metade da trilha',
        desc: 'Concluir 300 aulas no total.', current: lessons, target: 300 },
      { id: 'aulas-600', icon: 'medal', title: 'Trilha completa',
        desc: 'Concluir as 600 aulas, do A1 ao C2.', current: lessons, target: 600 },
      { id: 'nivel-fechado', icon: 'medal', title: 'Nível fechado',
        desc: 'Fechar um nível inteiro e liberar o certificado dele.',
        current: levelsDone, target: 1 },
      { id: 'sequencia-3', icon: 'flame', title: 'Pegando o ritmo',
        desc: 'Estudar 3 dias seguidos.', current: sk.best, target: 3 },
      { id: 'sequencia-7', icon: 'flame', title: 'Uma semana de chama',
        desc: 'Estudar 7 dias seguidos.', current: sk.best, target: 7 },
      { id: 'sequencia-30', icon: 'flame', title: 'Constância de verdade',
        desc: 'Estudar 30 dias seguidos.', current: sk.best, target: 30 },
      { id: 'meta-7', icon: 'target', title: 'Meta batida: 7 dias',
        desc: 'Bater sua meta diária de minutos em 7 dias.',
        current: goal, target: 7 },
      { id: 'meta-30', icon: 'target', title: 'Meta batida: 30 dias',
        desc: 'Bater sua meta diária de minutos em 30 dias.',
        current: goal, target: 30 },
      { id: 'padaria-perfeita', icon: 'croissant', title: 'Compra perfeita',
        desc: 'Terminar o simulador da padaria sem nenhum tropeço (100%).',
        current: simPerfect(st) ? 1 : 0, target: 1 },
      { id: 'pronuncia-90', icon: 'mic', title: 'Pronúncia afiada',
        desc: 'Acertar 90% ou mais numa frase do treino de pronúncia, falando no microfone.',
        current: pronBest, target: 90, unit: '%' }
    ];
    list.forEach(function (a) {
      a.got = a.current >= a.target;
      a.pct = Math.min(100, Math.round(100 * a.current / a.target));
      a.progLabel = a.got ? 'Conquista obtida' :
        Math.min(a.current, a.target) + (a.unit || '') + ' de ' + a.target + (a.unit || '');
    });
    return list;
  }

  /* ---------------- certificado (canvas) ---------------- */
  function drawCertificate(canvas, opts) {
    opts = opts || {};
    if (!canvas || !canvas.getContext) return false;
    var ctx = canvas.getContext('2d');
    if (!ctx) return false;
    var W = 1600, H = 1131;
    canvas.width = W; canvas.height = H;
    var level = LEVELS.indexOf(opts.level) >= 0 ? opts.level : 'A1';
    var color = LEVEL_COLOR[level];
    var name = String(opts.name || '').trim() || 'Seu nome';
    var date = opts.date ? new Date(opts.date) : new Date();
    var dateText = date.toLocaleDateString('pt-BR',
      { day: 'numeric', month: 'long', year: 'numeric' });

    ctx.fillStyle = '#f4f3ed'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fffefa'; ctx.fillRect(56, 56, W - 112, H - 112);
    ctx.strokeStyle = color; ctx.lineWidth = 5;
    ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.lineWidth = 1.5; ctx.strokeRect(78, 78, W - 156, H - 156);
    /* pontinhos da trilha nos cantos */
    ctx.fillStyle = color;
    [[56, 56], [W - 56, 56], [56, H - 56], [W - 56, H - 56]].forEach(function (p) {
      ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, Math.PI * 2); ctx.fill();
    });
    /* caminho tracejado da trilha, embaixo */
    ctx.save();
    ctx.strokeStyle = color; ctx.globalAlpha = 0.45; ctx.lineWidth = 4;
    ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(150, H - 150);
    ctx.bezierCurveTo(520, H - 235, 760, H - 95, 1080, H - 175);
    ctx.bezierCurveTo(1260, H - 220, 1380, H - 150, 1452, H - 185);
    ctx.stroke(); ctx.restore();

    ctx.textAlign = 'center'; ctx.fillStyle = '#526c58';
    ctx.font = '800 30px Manrope, "DM Sans", sans-serif';
    ctx.fillText('T R I L H A   A O   I N G L Ê S', W / 2, 185);
    ctx.fillStyle = '#29332e';
    ctx.font = '800 74px Manrope, "DM Sans", sans-serif';
    ctx.fillText('Certificado de conclusão', W / 2, 292);
    ctx.fillStyle = '#68736c';
    ctx.font = '500 31px "DM Sans", sans-serif';
    ctx.fillText('Certificamos que', W / 2, 385);

    var nameSize = 84;
    ctx.font = '800 ' + nameSize + 'px Manrope, "DM Sans", sans-serif';
    while (ctx.measureText(name).width > 1120 && nameSize > 36) {
      nameSize -= 4;
      ctx.font = '800 ' + nameSize + 'px Manrope, "DM Sans", sans-serif';
    }
    ctx.fillStyle = '#29332e';
    ctx.fillText(name, W / 2, 492);
    ctx.strokeStyle = color; ctx.lineWidth = 3;
    var nameW = Math.min(1120, ctx.measureText(name).width + 90);
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameW / 2, 522); ctx.lineTo(W / 2 + nameW / 2, 522); ctx.stroke();

    ctx.fillStyle = '#29332e';
    ctx.font = '500 34px "DM Sans", sans-serif';
    ctx.fillText('concluiu as 100 aulas do nível', W / 2, 600);
    ctx.font = '800 92px Manrope, "DM Sans", sans-serif';
    ctx.fillStyle = color;
    ctx.fillText(level + ' · ' + LEVEL_NAME[level], W / 2, 712);
    ctx.fillStyle = '#68736c';
    ctx.font = '500 29px "DM Sans", sans-serif';
    ctx.fillText('um passo por vez, até aqui — e a trilha continua.', W / 2, 782);
    ctx.fillText(dateText, W / 2, 862);

    /* selo do nível */
    var sx = W - 265, sy = 300;
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx, sy, 96, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(sx, sy, 82, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = '800 58px Manrope, "DM Sans", sans-serif';
    ctx.fillText(level, sx, sy + 8);
    ctx.font = '700 19px "DM Sans", sans-serif';
    ctx.fillText('100 AULAS', sx, sy + 42);
    /* louros simples dos dois lados do selo */
    ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = 'round';
    [-1, 1].forEach(function (side) {
      var base = side > 0 ? 0 : Math.PI;
      for (var k = 0; k < 5; k++) {
        var ang = base + (k - 2) * 0.34;
        var lx = sx + Math.cos(ang) * 120, ly = sy + Math.sin(ang) * 120;
        ctx.beginPath();
        ctx.ellipse(lx, ly, 19, 7.5, ang + side * 0.65, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    ctx.restore();

    ctx.fillStyle = '#929b92';
    ctx.font = '500 21px "DM Sans", sans-serif';
    ctx.fillText('Progresso registrado no Trilha ao Inglês, neste navegador.',
      W / 2, H - 118);

    if (opts.preview) {
      ctx.save();
      ctx.translate(W / 2, H / 2); ctx.rotate(-0.32);
      ctx.globalAlpha = 0.13; ctx.fillStyle = color;
      ctx.font = '800 210px Manrope, "DM Sans", sans-serif';
      ctx.fillText('PRÉVIA', 0, 70);
      ctx.restore();
      ctx.fillStyle = '#9c3222';
      ctx.font = '700 24px "DM Sans", sans-serif';
      ctx.fillText('Prévia: conclua as 100 aulas do ' + level +
        ' para o certificado valer de verdade.', W / 2, 928);
    }
    return true;
  }
  function certificateBlob(canvas) {
    return new Promise(function (resolve, reject) {
      if (!canvas) { reject(new Error('canvas ausente')); return; }
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob); else reject(new Error('não gerou o PNG'));
        }, 'image/png');
        return;
      }
      try {
        var data = canvas.toDataURL('image/png').split(',')[1];
        var bin = atob(data), bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (e) { reject(e); }
    });
  }
  function downloadBlob(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /* ---------------- UI: tela própria ---------------- */
  var overlay = null, lastFocus = null, activeTab = 'pronuncia';
  var pron = { level: null, idx: 0, rec: null, listening: false, result: null };

  function ensureCss() {
    if (document.querySelector('link[href*="carne-b.css"]')) return;
    if (!/carne-b\.js/.test(SCRIPT_SRC)) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = SCRIPT_SRC.replace(/carne-b\.js(\?.*)?$/, 'carne-b.css$1');
    document.head.appendChild(link);
  }
  function buildOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'cb-overlay';
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="cb-sheet" role="dialog" aria-modal="true" aria-labelledby="cbTitle">' +
        '<div class="cb-head"><div>' +
          '<div class="cb-eyebrow">Trilha ao Inglês · seu espaço</div>' +
          '<h2 id="cbTitle">Pronúncia, conquistas e certificado</h2>' +
          '<p>Treine falando, veja o que você já conquistou de verdade e baixe o certificado dos níveis fechados.</p>' +
        '</div><button type="button" class="cb-close" data-cb-close aria-label="Fechar">✕</button></div>' +
        '<div class="cb-tabs" role="tablist">' +
          '<button type="button" class="cb-tab" role="tab" data-cb-tab="pronuncia">Treino de pronúncia</button>' +
          '<button type="button" class="cb-tab" role="tab" data-cb-tab="conquistas">Conquistas</button>' +
          '<button type="button" class="cb-tab" role="tab" data-cb-tab="certificado">Certificado</button>' +
        '</div>' +
        '<div class="cb-body" id="cbBody"></div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay || e.target.closest('[data-cb-close]')) close();
      var tab = e.target.closest('[data-cb-tab]');
      if (tab) { activeTab = tab.dataset.cbTab; renderTab(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay && !overlay.hidden) close();
    });
    return overlay;
  }
  function open(tab) {
    buildOverlay();
    lastFocus = document.activeElement;
    activeTab = ['pronuncia', 'conquistas', 'certificado'].indexOf(tab) >= 0 ? tab : 'pronuncia';
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    renderTab();
    var closeBtn = overlay.querySelector('[data-cb-close]');
    if (closeBtn) closeBtn.focus();
  }
  function close() {
    if (!overlay) return;
    stopListening();
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ok */ }
    overlay.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function renderTab() {
    overlay.querySelectorAll('[data-cb-tab]').forEach(function (b) {
      b.setAttribute('aria-selected', b.dataset.cbTab === activeTab ? 'true' : 'false');
    });
    var body = overlay.querySelector('#cbBody');
    if (activeTab === 'conquistas') renderAchievements(body);
    else if (activeTab === 'certificado') renderCertificate(body);
    else renderPronunciation(body);
    overlay.scrollTop = 0;
  }

  /* ----- pronúncia ----- */
  function speechRecCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }
  function currentPhrase() {
    var list = PHRASES[pron.level] || PHRASES.A1;
    return list[pron.idx % list.length];
  }
  function renderPronunciation(body) {
    var st = getState();
    if (!pron.level) {
      pron.level = LEVELS.indexOf(st.level) >= 0 ? st.level : 'A1';
      pron.idx = Math.floor(Date.now() / 86400000) % PHRASES[pron.level].length;
    }
    var phrase = currentPhrase();
    var rate = getRate(st);
    var voice = bestVoice();
    var hasRec = !!speechRecCtor();
    var hasTts = 'speechSynthesis' in window;
    body.innerHTML =
      '<section class="cb-panel">' +
        '<h3>Ouça, repita e confira palavra por palavra</h3>' +
        '<p class="cb-sub">Frases do nível ' + pron.level + '. Ouça o modelo, fale no microfone e veja o que saiu certo, errado ou faltando. Contrações e palavras que soam iguais (to/too/two) contam como certas.</p>' +
        '<div class="cb-levels" role="group" aria-label="Nível das frases">' +
          LEVELS.map(function (lv) {
            return '<button type="button" class="cb-level-chip" data-cb-level="' + lv +
              '" aria-pressed="' + (lv === pron.level) + '">' + lv + '</button>';
          }).join('') +
        '</div>' +
        '<p class="cb-phrase" lang="en">' + esc(phrase[0]) + '</p>' +
        '<p class="cb-phrase-pt">' + esc(phrase[1]) + '</p>' +
        '<div class="cb-row">' +
          '<button type="button" class="cb-btn cb-btn-primary" id="cbListen" ' +
            (hasTts ? '' : 'disabled') + '>' + icon('play') + 'Ouvir modelo</button>' +
          (hasRec
            ? '<button type="button" class="cb-btn" id="cbMic">' + icon('mic') + 'Falar no microfone</button>'
            : '') +
          '<button type="button" class="cb-btn" id="cbNext">' + icon('refresh') + 'Outra frase</button>' +
        '</div>' +
        '<div class="cb-row" style="margin-top:16px">' +
          '<span class="cb-speed-label" id="cbSpeedLabel">Velocidade da escuta</span>' +
          '<span class="cb-seg" role="group" aria-labelledby="cbSpeedLabel">' +
            RATES.map(function (r) {
              return '<button type="button" data-cb-rate="' + r + '" aria-pressed="' +
                (r === rate) + '">' + String(r).replace('.', ',') + '×</button>';
            }).join('') +
          '</span>' +
        '</div>' +
        '<p class="cb-note" style="margin-top:10px">' +
          (hasTts
            ? (voice
              ? 'Voz do aparelho: <b>' + esc(voice.name) + '</b> (' + esc(voice.lang) + '), a melhor em inglês americano encontrada aqui. A velocidade escolhida vale para os áudios do site inteiro.'
              : 'As vozes ainda estão carregando; se nenhuma voz americana aparecer, o navegador usa a voz padrão dele.')
            : 'Este navegador não oferece leitura em voz alta, então não dá para ouvir o modelo aqui.') +
        '</p>' +
        '<div class="cb-rec-line" aria-live="polite">' +
          '<span class="cb-rec-dot" id="cbRecDot"></span>' +
          '<span class="cb-heard" id="cbHeard">' +
            (hasRec ? 'Microfone desligado. Aperte “Falar no microfone” quando estiver pronto.'
              : 'Este navegador não reconhece fala (o Chrome e o Edge reconhecem). Sem problema: digite a frase abaixo para conferir palavra por palavra — só não mede sua voz.') +
          '</span>' +
        '</div>' +
        '<div class="cb-type">' +
          '<label for="cbTyped">' + (hasRec ? 'Prefere digitar? Escreva o que você falaria:' : 'Digite a frase em inglês:') + '</label>' +
          '<div class="cb-type-row">' +
            '<input id="cbTyped" type="text" lang="en" autocomplete="off" placeholder="Type the sentence here…">' +
            '<button type="button" class="cb-btn" id="cbCheckTyped">Conferir</button>' +
          '</div>' +
        '</div>' +
        '<div id="cbResult"></div>' +
      '</section>';

    body.querySelectorAll('[data-cb-level]').forEach(function (b) {
      b.addEventListener('click', function () {
        stopListening();
        pron.level = b.dataset.cbLevel;
        pron.idx = Math.floor(Math.random() * PHRASES[pron.level].length);
        pron.result = null;
        renderPronunciation(body);
      });
    });
    body.querySelectorAll('[data-cb-rate]').forEach(function (b) {
      b.addEventListener('click', function () {
        setRate(Number(b.dataset.cbRate));
        body.querySelectorAll('[data-cb-rate]').forEach(function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        speak(currentPhrase()[0]);
      });
    });
    var listenBtn = body.querySelector('#cbListen');
    if (listenBtn) listenBtn.addEventListener('click', function () {
      if (!speak(currentPhrase()[0])) setHeard('Não consegui tocar o áudio neste navegador.');
    });
    body.querySelector('#cbNext').addEventListener('click', function () {
      stopListening();
      var list = PHRASES[pron.level];
      var next = pron.idx;
      while (list.length > 1 && next === pron.idx) next = Math.floor(Math.random() * list.length);
      pron.idx = next; pron.result = null;
      renderPronunciation(body);
    });
    var micBtn = body.querySelector('#cbMic');
    if (micBtn) micBtn.addEventListener('click', function () {
      if (pron.listening) stopListening(); else startListening(body);
    });
    var typed = body.querySelector('#cbTyped');
    function checkTyped() {
      var value = typed.value.trim();
      if (!value) { setHeard('Digite a frase primeiro, aí eu confiro.'); typed.focus(); return; }
      showResult(body, compare(currentPhrase()[0], value), value, 'typed');
    }
    body.querySelector('#cbCheckTyped').addEventListener('click', checkTyped);
    typed.addEventListener('keydown', function (e) { if (e.key === 'Enter') checkTyped(); });
    if (pron.result) showResult(body, pron.result.cmp, pron.result.heard, pron.result.source, true);
  }
  function setHeard(html) {
    var el = overlay && overlay.querySelector('#cbHeard');
    if (el) el.innerHTML = html;
  }
  function setRecUi(listening, label) {
    pron.listening = listening;
    var dot = overlay && overlay.querySelector('#cbRecDot');
    if (dot) dot.classList.toggle('on', listening);
    var mic = overlay && overlay.querySelector('#cbMic');
    if (mic) {
      mic.classList.toggle('cb-btn-rec', listening);
      mic.innerHTML = icon('mic') + (label || (listening ? 'Parar de ouvir' : 'Falar no microfone'));
    }
  }
  function startListening(body) {
    var Ctor = speechRecCtor();
    if (!Ctor) return;
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ok */ }
    var rec;
    try { rec = new Ctor(); } catch (e) {
      setHeard('Não consegui abrir o microfone aqui. Digite a frase abaixo para conferir.');
      return;
    }
    pron.rec = rec;
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;
    var finalText = '';
    rec.onstart = function () {
      setRecUi(true);
      setHeard('<b>Ouvindo…</b> fale a frase agora. (O reconhecimento é do navegador e pode usar a internet.)');
    };
    rec.onresult = function (event) {
      var interim = '', best = null, bestScore = -1;
      for (var i = event.resultIndex; i < event.results.length; i++) {
        var res = event.results[i];
        if (res.isFinal) {
          for (var a = 0; a < res.length; a++) {
            var alt = res[a].transcript;
            var sc = compare(currentPhrase()[0], alt).score;
            if (sc > bestScore) { bestScore = sc; best = alt; }
          }
          if (best) finalText = best;
        } else interim += res[0].transcript;
      }
      if (interim) setHeard('Ouvindo: “<b>' + esc(interim) + '</b>”');
      if (finalText) {
        setHeard('Você falou: “<b>' + esc(finalText) + '</b>”');
        showResult(body, compare(currentPhrase()[0], finalText), finalText, 'voice');
      }
    };
    rec.onerror = function (event) {
      setRecUi(false);
      var msg = {
        'not-allowed': 'O microfone foi bloqueado. Libere o microfone para este site nas permissões do navegador, ou digite a frase abaixo.',
        'service-not-allowed': 'O navegador não deixou usar o reconhecimento de fala aqui. Digite a frase abaixo para conferir.',
        'no-speech': 'Não ouvi nada. Aperte o microfone e fale pertinho dele.',
        'audio-capture': 'Não achei um microfone neste aparelho. Digite a frase abaixo para conferir.',
        'network': 'O reconhecimento de fala precisa de internet neste navegador e a conexão falhou. Tente de novo ou digite a frase.',
        'aborted': 'Escuta interrompida.'
      }[event.error] || 'O reconhecimento falhou (' + esc(event.error || 'erro') + '). Digite a frase abaixo para conferir.';
      setHeard(msg);
    };
    rec.onend = function () { setRecUi(false); pron.rec = null; };
    try { rec.start(); } catch (e) {
      setRecUi(false);
      setHeard('Não consegui começar a ouvir. Tente de novo ou digite a frase abaixo.');
    }
  }
  function stopListening() {
    if (pron.rec) {
      try { pron.rec.stop(); } catch (e) { /* já parou */ }
      pron.rec = null;
    }
    if (pron.listening) setRecUi(false);
  }
  function showResult(body, cmp, heard, source, restoring) {
    pron.result = { cmp: cmp, heard: heard, source: source };
    if (!restoring) {
      var st = getState(), c = carne(st);
      c.pron = c.pron || { attempts: 0, best: 0, bestTyped: 0 };
      c.pron.attempts = (Number(c.pron.attempts) || 0) + 1;
      if (source === 'voice') c.pron.best = Math.max(Number(c.pron.best) || 0, cmp.score);
      else c.pron.bestTyped = Math.max(Number(c.pron.bestTyped) || 0, cmp.score);
      c.pron.last = { score: cmp.score, phrase: currentPhrase()[0], source: source, at: Date.now() };
      saveState(st);
    }
    var verdict = cmp.score >= 90 ? 'Excelente — saiu natural!'
      : cmp.score >= 70 ? 'Muito bem! Só ajustar os detalhes em vermelho.'
      : cmp.score >= 45 ? 'Você está no caminho. Ouça o modelo e tente de novo devagar.'
      : 'Sem pressa: ouça o modelo na velocidade 0,7× e repita junto.';
    var scoreClass = cmp.score >= 70 ? '' : cmp.score >= 45 ? ' mid' : ' low';
    var el = body.querySelector('#cbResult');
    if (!el) return;
    el.innerHTML =
      '<div class="cb-result">' +
        '<div class="cb-score-line"><span class="cb-score' + scoreClass + '">' + cmp.score + '%</span>' +
        '<span class="cb-verdict">' + verdict + '</span></div>' +
        '<div class="cb-words">' + cmp.words.map(function (w) {
          var sub = w.status === 'wrong' && w.heard.length
            ? '<small>você: <span class="cb-said">' + esc(w.heard.join(' ')) + '</span></small>'
            : w.status === 'missing' ? '<small>faltou</small>' : '';
          return '<span class="cb-word ' + w.status + '">' + esc(w.word) + sub + '</span>';
        }).join('') + '</div>' +
        (cmp.extra.length
          ? '<p class="cb-note">Palavras a mais que apareceram: <b>' + esc(cmp.extra.join(', ')) + '</b>.</p>' : '') +
        '<div class="cb-legend">' +
          '<span><i class="lg-ok"></i>certa</span>' +
          '<span><i class="lg-wrong"></i>errada (mostra o que saiu)</span>' +
          '<span><i class="lg-missing"></i>faltando</span>' +
        '</div>' +
        (source === 'typed'
          ? '<p class="cb-note" style="margin-top:8px">Conferência pelo texto digitado: mede as palavras, não a sua voz. Para medir a pronúncia de verdade, fale no microfone.</p>' : '') +
      '</div>';
  }

  /* ----- conquistas ----- */
  function renderAchievements(body) {
    var st = getState();
    var list = achievements(st);
    var got = list.filter(function (a) { return a.got; }).length;
    var sk = streaks(st);
    var lessons = Object.keys(doneSet(st)).length;
    body.innerHTML =
      '<div class="cb-ach-summary">' +
        '<span><b>' + got + ' de ' + list.length + '</b> conquistas obtidas</span>' +
        '<span><b>' + lessons + '</b> aulas concluídas</span>' +
        '<span>Sequência atual: <b>' + sk.current + (sk.current === 1 ? ' dia' : ' dias') + '</b></span>' +
        '<span>Melhor sequência: <b>' + sk.best + (sk.best === 1 ? ' dia' : ' dias') + '</b></span>' +
      '</div>' +
      '<div class="cb-ach-grid">' + list.map(function (a) {
        return '<article class="cb-ach ' + (a.got ? 'got' : 'locked') + '">' +
          '<span class="cb-ach-ico">' + icon(a.icon) + '</span>' +
          '<div class="cb-ach-main"><b>' + esc(a.title) + '</b>' +
          '<small>' + esc(a.desc) + '</small>' +
          '<div class="cb-ach-bar"><i style="width:' + a.pct + '%"></i></div>' +
          '<div class="cb-ach-prog">' + esc(a.progLabel) + '</div></div></article>';
      }).join('') + '</div>' +
      '<p class="cb-note" style="margin-top:14px">Tudo calculado do seu progresso real neste navegador: aulas em <b>state.done</b>, dias de estudo e meta no registro diário. A compra perfeita da padaria passa a contar a partir desta versão, porque antes o simulador não salvava o resultado.</p>';
  }

  /* ----- certificado ----- */
  var cert = { level: null };
  function renderCertificate(body) {
    var st = getState();
    if (!cert.level) {
      cert.level = LEVELS.filter(function (lv) {
        return levelProgress(st, lv).complete;
      })[0] || (LEVELS.indexOf(st.level) >= 0 ? st.level : 'A1');
    }
    var name = (st.profile && st.profile.name) || '';
    body.innerHTML =
      '<section class="cb-panel">' +
        '<h3>Certificado por nível concluído</h3>' +
        '<p class="cb-sub">Fechou as 100 aulas de um nível? O certificado sai limpo, com seu nome e a data da última aula. Antes disso, dá para ver a prévia — ela vem marcada como prévia.</p>' +
        '<div class="cb-cert-levels">' + LEVELS.map(function (lv) {
          var p = levelProgress(st, lv);
          return '<button type="button" class="cb-cert-level" data-cb-cert-level="' + lv +
            '" aria-pressed="' + (lv === cert.level) + '">' +
            '<b>' + lv + '</b><small>' + LEVEL_NAME[lv] + '</small>' +
            '<span class="cb-ach-bar"><i style="width:' + p.done + '%"></i></span>' +
            '<span class="cb-cert-status' + (p.complete ? ' done' : '') + '">' +
            (p.complete ? 'Concluído · certificado liberado' : p.done + ' de 100 aulas') +
            '</span></button>';
        }).join('') + '</div>' +
        '<div class="cb-name-row">' +
          '<label for="cbCertName">Nome no certificado' +
            '<input id="cbCertName" type="text" maxlength="60" autocomplete="name" ' +
            'placeholder="Ex.: Ryu" value="' + esc(name) + '"></label>' +
        '</div>' +
        '<div class="cb-cert-canvas-wrap"><canvas id="cbCertCanvas" width="1600" height="1131" ' +
          'role="img" aria-label="Prévia do certificado"></canvas></div>' +
        '<div class="cb-row cb-cert-actions">' +
          '<button type="button" class="cb-btn cb-btn-primary" id="cbCertDownload">' +
            icon('download') + 'Baixar PNG</button>' +
          '<button type="button" class="cb-btn" id="cbCertShare">' +
            icon('share') + 'Compartilhar</button>' +
          '<span class="cb-note" id="cbCertNote"></span>' +
        '</div>' +
      '</section>';

    var canvas = body.querySelector('#cbCertCanvas');
    var nameInput = body.querySelector('#cbCertName');
    var note = body.querySelector('#cbCertNote');
    function redraw() {
      var stNow = getState();
      var p = levelProgress(stNow, cert.level);
      var at = p.complete ? levelCompletedAt(stNow, cert.level) : null;
      drawCertificate(canvas, {
        name: nameInput.value, level: cert.level,
        date: at || Date.now(), preview: !p.complete
      });
      note.textContent = p.complete
        ? 'Nível ' + cert.level + ' concluído: certificado válido para baixar e compartilhar.'
        : 'Prévia do ' + cert.level + ': faltam ' + (100 - p.done) + ' aulas para valer de verdade.';
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(redraw).catch(function () { /* desenha mesmo assim */ });
    }
    redraw();
    body.querySelectorAll('[data-cb-cert-level]').forEach(function (b) {
      b.addEventListener('click', function () {
        cert.level = b.dataset.cbCertLevel;
        body.querySelectorAll('[data-cb-cert-level]').forEach(function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        redraw();
      });
    });
    var nameTimer = null;
    nameInput.addEventListener('input', function () {
      clearTimeout(nameTimer);
      nameTimer = setTimeout(function () {
        var stNow = getState();
        stNow.profile = stNow.profile || {};
        stNow.profile.name = nameInput.value.trim();
        saveState(stNow);
        redraw();
      }, 350);
    });
    function requireName() {
      if (nameInput.value.trim()) return true;
      note.textContent = 'Escreva seu nome primeiro, para o certificado sair com ele.';
      nameInput.focus();
      return false;
    }
    body.querySelector('#cbCertDownload').addEventListener('click', function () {
      if (!requireName()) return;
      redraw();
      certificateBlob(canvas).then(function (blob) {
        downloadBlob(blob, 'certificado-trilha-' + cert.level.toLowerCase() + '.png');
        note.textContent = 'PNG baixado. Parabéns pelo caminho até aqui!';
      }).catch(function () {
        note.textContent = 'Não consegui gerar o PNG neste navegador.';
      });
    });
    body.querySelector('#cbCertShare').addEventListener('click', function () {
      if (!requireName()) return;
      redraw();
      certificateBlob(canvas).then(function (blob) {
        var file = null;
        try {
          file = new File([blob], 'certificado-trilha-' + cert.level.toLowerCase() + '.png',
            { type: 'image/png' });
        } catch (e) { file = null; }
        var payload = { title: 'Certificado Trilha ao Inglês ' + cert.level,
          text: 'Concluí o nível ' + cert.level + ' no Trilha ao Inglês!' };
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          payload.files = [file];
        }
        if (navigator.share && (payload.files || navigator.canShare === undefined ||
            navigator.canShare(payload))) {
          return navigator.share(payload).then(function () {
            note.textContent = 'Compartilhado!';
          }).catch(function (err) {
            if (err && err.name === 'AbortError') return;
            downloadBlob(blob, 'certificado-trilha-' + cert.level.toLowerCase() + '.png');
            note.textContent = 'O compartilhamento não rolou aqui, então baixei o PNG para você enviar.';
          });
        }
        downloadBlob(blob, 'certificado-trilha-' + cert.level.toLowerCase() + '.png');
        note.textContent = 'Este navegador não compartilha arquivos, então baixei o PNG para você enviar.';
        return null;
      }).catch(function () {
        note.textContent = 'Não consegui gerar o PNG neste navegador.';
      });
    });
  }

  /* ---------------- injeção nas telas existentes ---------------- */
  function entryHtml() {
    return '<div class="cb-entry" data-cb-entry>' +
      '<button type="button" class="cb-entry-card" data-cb-open="pronuncia">' +
        '<span class="cb-entry-ico">' + icon('mic') + '</span><span>' +
        '<b>Treino de pronúncia</b>' +
        '<small>Ouça o modelo na velocidade que quiser, fale no microfone e confira palavra por palavra.</small>' +
        '<span class="cb-entry-go">Treinar agora →</span></span></button>' +
      '<button type="button" class="cb-entry-card" data-cb-open="conquistas">' +
        '<span class="cb-entry-ico">' + icon('medal') + '</span><span>' +
        '<b>Conquistas e certificado</b>' +
        '<small>Sequência, meta, aulas e compra perfeita — e o certificado de cada nível fechado.</small>' +
        '<span class="cb-entry-go">Ver meu progresso →</span></span></button>' +
    '</div>';
  }
  function injectEntry() {
    var page = document.querySelector('#pageContent');
    if (!page || page.querySelector('[data-cb-entry]')) return;
    var heading = page.querySelector('.page-heading h1');
    var title = heading ? heading.textContent.trim() : '';
    if (title !== 'Jogos e simulação' && title !== 'Meu perfil') return;
    var head = page.querySelector('.page-heading');
    if (!head) return;
    head.insertAdjacentHTML('afterend', entryHtml());
    page.querySelectorAll('[data-cb-open]').forEach(function (b) {
      b.addEventListener('click', function () { open(b.dataset.cbOpen); });
    });
  }
  function injectProfileMenu() {
    var pop = document.querySelector('#profilePopover');
    if (!pop || pop.querySelector('[data-cb-open]')) return;
    var html =
      '<button class="pop-item" type="button" data-cb-open="pronuncia">' +
        '<span class="pop-ico" aria-hidden="true">🎙</span>' +
        '<span class="pop-txt">Treino de pronúncia<small>Ouvir, falar e conferir palavra por palavra</small></span></button>' +
      '<button class="pop-item" type="button" data-cb-open="conquistas">' +
        '<span class="pop-ico" aria-hidden="true">🏅</span>' +
        '<span class="pop-txt">Conquistas e certificado<small>Seu progresso real e os níveis fechados</small></span></button>';
    pop.insertAdjacentHTML('beforeend', html);
    pop.querySelectorAll('[data-cb-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        pop.classList.remove('open');
        open(b.dataset.cbOpen);
      });
    });
  }
  /* A padaria não salvava resultado: observamos a análise dela. */
  function observeBakery() {
    var analysis = document.querySelector('.bk2-analysis');
    if (!analysis) return;
    var ring = analysis.querySelector('.bk2-ring b[data-count]');
    var pct = ring ? Number(ring.dataset.count) : NaN;
    var perfect = !!analysis.querySelector('.bk2-perfect') || pct >= 100;
    if (!perfect && !(pct >= 0)) return;
    var st = getState(), c = carne(st), changed = false;
    if (pct >= 0 && pct > (Number(c.simBest) || 0)) { c.simBest = pct; changed = true; }
    if (perfect && !c.simPerfectAt) { c.simPerfectAt = Date.now(); changed = true; }
    if (changed) saveState(st);
  }

  var observerTimer = null;
  function scheduleInject() {
    clearTimeout(observerTimer);
    observerTimer = setTimeout(function () {
      try { injectEntry(); injectProfileMenu(); observeBakery(); }
      catch (e) { /* injeção nunca pode quebrar o site */ }
    }, 120);
  }
  function init() {
    ensureCss();
    scheduleInject();
    if (window.MutationObserver && document.body) {
      new MutationObserver(scheduleInject)
        .observe(document.body, { childList: true, subtree: true });
    }
    if ('speechSynthesis' in window && speechSynthesis.addEventListener) {
      var lastVoiceName = null;
      speechSynthesis.addEventListener('voiceschanged', function () {
        var v = bestVoice();
        var name = v ? v.name : '';
        if (name === lastVoiceName) return; /* evita loop de re-render */
        lastVoiceName = name;
        if (overlay && !overlay.hidden && activeTab === 'pronuncia') renderTab();
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else init();

  window.CarneB = {
    open: open, close: close,
    phrases: PHRASES, rates: RATES,
    getRate: getRate, setRate: setRate,
    voiceScore: voiceScore, bestVoice: bestVoice, speak: speak,
    compare: compare, normalizeWords: normalizeWords,
    levelProgress: levelProgress, achievements: achievements,
    streaks: streaks, goalDaysHit: goalDaysHit,
    drawCertificate: drawCertificate, certificateBlob: certificateBlob,
    getState: getState
  };
})();
