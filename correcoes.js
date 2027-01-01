/* ============================================================================
   correcoes.js — Trilha ao Inglês v39 · Frente VOZES + HOME + MEMÓRIA
   Reclamações do Ryu (2027-01-01): (4) vozes das aulas horríveis — começam
   bem, depois sem diferença masculino/feminino, lentas e robotizadas;
   (5) home pobre, só a caneta escrevendo; (6) memória feia, símbolos sem
   relação com a palavra.

   INTEGRAÇÃO (quem monta o index.html):
   - <link rel="stylesheet" href="correcoes.css?v=39"> depois de carne-c.css
   - <script src="correcoes.js?v=39"></script> por ÚLTIMO, depois de carne-c.js
   Sem o <link>, este arquivo injeta o CSS sozinho (reserva, igual carne-a/b).

   DIAGNÓSTICO DAS VOZES (o que estava errado na v38):
   1) Velocidade: padrão state.audioRate=0.88 e frase curta ainda ×0.92
      (=0,81×) — lento e robotizado. O carne-b ainda "encaixava" 0,88→0,85.
   2) Gênero: femaleVoiceRe tinha "female|woman" e maleVoiceRe tinha
      "male|man" como SUBSTRING — "…Female" contém "male" e "…Woman"
      contém "man", então essas vozes eram excluídas dos DOIS lados.
      No Android (celular do Ryu) as vozes do Google TTS têm nome genérico
      ("English (United States)") sem gênero no nome: caía no pool geral,
      o MESMO pool pra homem e mulher, e um hash do nome escolhia entre as
      3 melhores — homem e mulher podiam cair na mesma voz, ou em sotaque
      aleatório (en-GB/AU/IN). Por isso "sem diferença".
   3) Hash entre as 3 melhores também rebaixava a qualidade por personagem
      (um caía na voz neural boa, o próximo numa voz velha tipo Zira/David):
      "começam bem, depois piora".
   4) getVoices() pode vir vazio no primeiro uso (Chrome Android carrega
      async) e nada esperava: a fala saía na voz padrão do aparelho.
      A padaria ainda sobrescrevia speechSynthesis.onvoiceschanged.
   5) Pitch 1.05 × 0.92 era pouco pra diferenciar quando a voz era a mesma,
      e a pausa era fixa de 650ms entre falas, sem olhar pontuação.
   6) speakerGender não conhecia Rita/Lia (viravam "homem" no hash) nem
      Kai (virava "mulher") — personagens reais dos diálogos B1–C2.

   O QUE ESTE MÓDULO FAZ:
   - Classifica voz por nome com fronteira de palavra + voiceURI (no Android
     o voiceURI traz "female"/"male" mesmo com nome genérico).
   - Voz distinta por gênero quando o aparelho tem; variedade por personagem
     só entre vozes de qualidade equivalente (nunca rebaixa pra voz ruim).
   - Se só houver vozes sem gênero identificável, homem e mulher usam vozes
     DIFERENTES do aparelho (se houver 2+); se houver uma só, pitch
     perceptível e não caricato (F 1.12 × M 0.86).
   - Rate natural ~1.0 (migra o padrão antigo 0,88→1,0 uma única vez;
     escolha explícita do usuário no controle continua valendo, com piso
     de 0,92 pra não voltar o robô lento), pausas por pontuação/troca de
     quem fala, frases longas quebradas em sentenças, espera as vozes
     carregarem (máx. 700ms) e vigia utterance que nunca termina.
   - Home nova: cena com arara + padaria + personagens, cards vivos
     (continuar aula, meta de hoje contando de verdade via studyLog,
     revisão do dia, palavra do dia desenhada, conquista, sequência) e
     trilha de unidades do nível. Mantém .goal-card/.stat-card que o
     carne-a usa pra injetar a revisão espaçada.
   - Memória nova: desenho SVG rabiscado colorido que REPRESENTA a palavra,
     nome em inglês ao virar nas duas cartas do par, vocabulário A1–C2
     (B2/C1/C2 ganham pool próprio), fallback desenhado pra palavra fora
     da lista. Virar/embaralhar/pontos/timer mantidos (mesmos ids/classes).
   Não edita outros arquivos; estado continua em localStorage 'trilhaV5'
   (só acrescenta state.correcoesV39, ignorado pelo código antigo).
   ============================================================================ */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__correcoesV39) return;
  window.__correcoesV39 = true;

  function q(s, r) { return (r || document).querySelector(s); }
  function qq(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function escH(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function hasState() { try { return typeof state === 'object' && state !== null; } catch (e) { return false; } }
  function persist() { try { if (typeof save === 'function') save(); } catch (e) { /* segue */ } }
  function hashStr(s) {
    var h = 0; s = String(s || '');
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  /* ======================================================================
     1) VOZES — seleção por personagem, gênero, rate e pausas naturais
     ====================================================================== */
  var FEMALE_SPEAKERS = {};
  ('maya mia ana anna emma lucy sarah sara maria julia laura sofia sophia alice clara helena ' +
   'beatriz camila fernanda gabriela isabela larissa mariana patricia renata tatiane vanessa ' +
   'amanda bruna carla daniela elisa fabiana giovana ines jessica karina leticia monica natalia ' +
   'olivia priscila raquel sabrina thais viviane yara zoe lily ella ava grace chloe emily hannah ' +
   'isabella charlotte amelia evelyn abigail harper gianna aria luna aubrey addison natalie leah ' +
   'savannah brooklyn bella claire skylar paisley everly caroline nova emilia stella aurora zoey ' +
   'penelope lillian layla nora eva nina iris rita lia karen moira tessa fiona veena lekha ' +
   'teacher mom mother sister girl woman waitress actress queen princess grandma grandmother ' +
   'aunt daughter wife girlfriend mrs miss ms lady female seller customer student friend neighbor ' +
   'doctor nurse clerk cashier receptionist secretary librarian manager boss chef cook driver ' +
   'farmer singer artist writer player runner swimmer dancer painter reader speaker visitor ' +
   'traveler tourist guest host examiner interviewer server').split(' ')
    .forEach(function (n) { FEMALE_SPEAKERS[n] = 1; });
  var MALE_SPEAKERS = {};
  ('rafael leo ben mark lucas daniel pedro joao gabriel mateus felipe bruno carlos diego eduardo ' +
   'fernando gustavo henrique igor jose kai kaique leandro marcelo nicolas otavio paulo renan ' +
   'samuel thiago vinicius wesley yuri andre bernardo caio davi enzo fabio guilherme hugo ivan ' +
   'jonas kevin luiz marcos nathan oscar pietro raul rodrigo sergio tomas victor william alex ' +
   'noah liam oliver elijah mateo theodore levi ezra asher james benjamin henry jack owen luke ' +
   'caleb isaac ryan adam dylan hunter christian jonathan aaron charles thomas connor josiah ' +
   'isaiah andrew joshua christopher joseph david matthew anthony donald steven paul kenneth ' +
   'brian george edward ronald timothy jason jeffrey jacob gary nicholas eric stephen larry ' +
   'justin scott frank brandon gregory alexander patrick raymond dennis jerry tyler juan albert ' +
   'willie randy philip vincent russell louis bobby johnny bradley tom max sam ravi jordan ' +
   'father dad brother boy man waiter actor king prince grandpa grandfather uncle son husband ' +
   'boyfriend mr sir gentleman male worker local').split(' ')
    .forEach(function (n) { MALE_SPEAKERS[n] = 1; });

  function cxSpeakerGender(name) {
    var n = String(name || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').trim().split(/\s+/)[0];
    if (!n) return null;
    if (FEMALE_SPEAKERS[n]) return 'f';
    if (MALE_SPEAKERS[n]) return 'm';
    return hashStr(name) % 2 ? 'f' : 'm';
  }

  /* Nomes de voz conhecidos por gênero (Microsoft/Apple/Google/Amazon).
     Fronteira de palavra: "female" NÃO casa com "male", "woman" não casa
     com "man" — era o bug que excluía as vozes dos dois pools. */
  var FEMALE_VOICE_NAMES = ['aria', 'jenny', 'ava', 'samantha', 'emma', 'joanna', 'salli',
    'kendra', 'kimberly', 'amy', 'nicole', 'michelle', 'ana', 'zira', 'karen', 'moira',
    'tessa', 'fiona', 'veena', 'lekha', 'catherine', 'allison', 'susan', 'vicki', 'victoria',
    'kate', 'serena', 'stephanie', 'yelda', 'google us english'];
  var MALE_VOICE_NAMES = ['andrew', 'guy', 'christopher', 'david', 'alex', 'matthew',
    'justin', 'joey', 'brian', 'eric', 'daniel', 'fred', 'ryan', 'roger', 'thomas', 'jorge',
    'arthur', 'gordon', 'lee', 'rishi', 'aaron', 'nicky', 'bruce', 'junior', 'ralph', 'albert'];
  function nameHas(name, list) {
    for (var i = 0; i < list.length; i++) {
      var re = new RegExp('(^|[^a-z])' + list[i].replace(/ /g, '\\s+') + '([^a-z]|$)');
      if (re.test(name)) return list[i];
    }
    return null;
  }
  function voiceGender(v) {
    var name = String((v && v.name) || '').toLowerCase();
    var uri = String((v && v.voiceURI) || '').toLowerCase();
    /* Android/Google TTS: nome genérico, mas voiceURI tipo
       "en-us-x-sfg#female_1-local" / "en-us-x-tpc#male_1-local". */
    if (/(^|[^a-z])female([^a-z]|$)/.test(name) || /female/.test(uri)) return 'f';
    if (/(^|[^a-z])male([^a-z]|$)/.test(name) || /(^|[^a-z])male/.test(uri)) return 'm';
    if (/(^|[^a-z])woman([^a-z]|$)/.test(name)) return 'f';
    if (/(^|[^a-z])man([^a-z]|$)/.test(name)) return 'm';
    if (nameHas(name, FEMALE_VOICE_NAMES)) return 'f';
    if (nameHas(name, MALE_VOICE_NAMES)) return 'm';
    return null; /* nome genérico: gênero desconhecido, não chuta */
  }
  function accentWanted() {
    var a = hasState() && state.accentVoice;
    return (a === 'en-GB' ? 'en-gb' : 'en-us');
  }
  function voiceQuality(v) {
    var name = String(v.name || '').toLowerCase();
    var lang = String(v.lang || '').toLowerCase().replace('_', '-');
    var want = accentWanted();
    var score = 0;
    if (lang === want) score += 130;
    else if (lang.indexOf(want) === 0) score += 115;
    else if (lang.indexOf('en') === 0) {
      score += 35;
      var variant = { 'en-gb': 9, 'en-au': 6, 'en-ca': 5, 'en-ie': 4, 'en-nz': 3, 'en-in': 1 };
      score += variant[lang.slice(0, 5)] || 0;
    }
    else score -= 200;
    if (/natural|neural|premium|enhanced/.test(name)) score += 55;
    if (name.indexOf('google us english') >= 0) score += 48;
    if (nameHas(name, ['aria', 'jenny', 'ava', 'samantha', 'emma', 'andrew', 'guy',
      'christopher', 'joanna', 'matthew', 'michelle', 'ana'])) score += 42;
    if (nameHas(name, ['zira', 'david'])) score += 6; /* antigas: só se não houver melhor */
    if (v.localService === false) score += 10; /* nuvem costuma ser neural */
    if (v.default) score += 3;
    if (/espeak|eloquence|compact|festival|pico/.test(name)) score -= 80;
    return score;
  }
  function englishVoices() {
    if (!('speechSynthesis' in window)) return [];
    var all = [];
    try { all = speechSynthesis.getVoices() || []; } catch (e) { all = []; }
    return all.filter(function (v) {
      return String(v.lang || '').toLowerCase().replace('_', '-').indexOf('en') === 0;
    });
  }
  function byQuality(list) {
    return list.slice().sort(function (a, b) {
      return voiceQuality(b) - voiceQuality(a) ||
        String(a.name).localeCompare(String(b.name));
    });
  }
  /* Escolha central: devolve {f, m, narrator, mode, en:[...]}.
     mode: 'generos' (vozes distintas identificadas), 'distintas' (sem
     gênero no nome, mas vozes diferentes por personagem), 'unica' (uma
     voz só — diferencia no pitch), 'nenhuma'. */
  function pickVoices() {
    var en = englishVoices();
    if (!en.length) return { f: null, m: null, narrator: null, mode: 'nenhuma', en: en };
    var sorted = byQuality(en);
    var fem = sorted.filter(function (v) { return voiceGender(v) === 'f'; });
    var mal = sorted.filter(function (v) { return voiceGender(v) === 'm'; });
    var unk = sorted.filter(function (v) { return !voiceGender(v); });
    var f = fem[0] || null, m = mal[0] || null, mode;
    if (f && m) mode = 'generos';
    else if (f && !m) { m = unk.filter(function (v) { return v !== f; })[0] || null; mode = m ? 'distintas' : 'unica'; }
    else if (m && !f) { f = unk.filter(function (v) { return v !== m; })[0] || null; mode = f ? 'distintas' : 'unica'; }
    else if (unk.length >= 2) {
      /* Nenhum nome denuncia gênero (Android típico): a melhor voz fica
         com a personagem feminina/narradora e a segunda melhor, DIFERENTE,
         com o masculino — nunca a mesma pros dois. */
      f = unk[0]; m = unk[1]; mode = 'distintas';
    } else { f = m = sorted[0]; mode = 'unica'; }
    if (!f) f = sorted[0];
    if (!m) m = sorted[0];
    return { f: f, m: m, narrator: sorted[0], mode: mode, en: en, fem: fem, mal: mal, unk: unk };
  }
  /* Variedade por personagem só entre vozes quase tão boas quanto a melhor
     do gênero (margem de 14 pontos): Maya e Sara podem diferir, mas ninguém
     cai numa voz velha/ruim só por causa do hash do nome. */
  function voiceForSpeakerCx(speaker) {
    var pick = pickVoices();
    if (!pick.en.length) return null;
    if (!speaker) return pick.narrator;
    var g = cxSpeakerGender(speaker);
    var pool = (g === 'f' ? pick.fem : pick.mal) || [];
    if (pool.length > 1) {
      var best = voiceQuality(pool[0]);
      var peers = pool.filter(function (v) { return voiceQuality(v) >= best - 14; });
      if (peers.length > 1) return peers[hashStr(speaker) % peers.length];
      return pool[0];
    }
    return g === 'f' ? pick.f : pick.m;
  }
  function pitchFor(speaker) {
    if (!speaker) return 1;
    var pick = pickVoices();
    var g = cxSpeakerGender(speaker);
    if (pick.mode === 'unica' || pick.mode === 'nenhuma') {
      /* Uma voz só no aparelho: diferença perceptível, sem caricatura. */
      return g === 'f' ? 1.12 : 0.86;
    }
    /* Vozes já distintas: só um toque pra separar personagens do mesmo
       gênero que caíram na mesma voz. */
    var base = g === 'f' ? 1.03 : 0.97;
    var jitter = (hashStr(speaker) % 5 - 2) * 0.012;
    return Math.round((base + jitter) * 1000) / 1000;
  }
  /* Rate: migra o padrão antigo 0,88 (lento/robotizado) pra 1,0 uma vez;
     depois vale a escolha do usuário, com piso 0,92 e teto 1,2. */
  function migrateRate() {
    if (!hasState()) return;
    state.correcoesV39 = state.correcoesV39 || {};
    if (state.correcoesV39.rateMigrated) return;
    state.correcoesV39.rateMigrated = true;
    if (Number(state.audioRate) === 0.88) state.audioRate = 1;
    persist();
  }
  function baseRate() {
    var r = hasState() ? Number(state.audioRate) : NaN;
    if (!isFinite(r) || r <= 0) r = 1;
    return Math.min(1.2, Math.max(0.92, r));
  }
  function rateFor(text) {
    var words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
    var r = baseRate();
    if (words <= 2) r *= 0.96; /* palavra solta: um respiro, não câmera lenta */
    return Math.round(r * 1000) / 1000;
  }
  /* Quebra fala longa em sentenças (e sentenças enormes em vírgulas) pra
     não estourar o limite de utterance nem soar robô de uma vez só. */
  function chunkText(text) {
    var parts = String(text || '').replace(/\s+/g, ' ').trim()
      .match(/[^.!?…]+[.!?…]+["')\]]*|[^.!?…]+$/g) || [];
    var out = [];
    parts.forEach(function (p) {
      p = p.trim(); if (!p) return;
      if (p.length <= 170) { out.push(p); return; }
      var buf = '';
      p.split(/,\s+/).forEach(function (seg) {
        if ((buf + ', ' + seg).length > 150 && buf) { out.push(buf + ','); buf = seg; }
        else buf = buf ? buf + ', ' + seg : seg;
      });
      if (buf) out.push(buf);
    });
    return out.length ? out : [String(text || '').trim()];
  }
  function pauseAfter(text, sameSpeakerNext, hasNext) {
    if (!hasNext) return 0;
    var t = String(text || '').trim();
    var p = /[?]$/.test(t) ? 340 : /[!]$/.test(t) ? 300 : /[.…]$/.test(t) ? 260 : 220;
    if (!sameSpeakerNext) p += 120; /* troca de quem fala: respiro de conversa */
    return p;
  }

  var cxQueue = [], cxTimer = null, cxButton = null, cxToken = 0, cxWatchdog = null;
  function cxStop() {
    cxQueue = []; cxToken++;
    clearTimeout(cxTimer); clearTimeout(cxWatchdog);
    if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) {} }
    qq('.audio-btn.speaking').forEach(function (x) { x.classList.remove('speaking'); });
    var el = q('#ttsControl'); if (el) el.classList.remove('show');
    cxButton = null;
  }
  function cxNext() {
    clearTimeout(cxWatchdog);
    if (!cxQueue.length) { cxStop(); return; }
    var item = cxQueue.shift();
    var token = cxToken;
    var u = new SpeechSynthesisUtterance(item.text);
    var voice = voiceForSpeakerCx(item.speaker);
    u.lang = accentWanted() === 'en-gb' ? 'en-GB' : 'en-US';
    if (voice) { try { u.voice = voice; } catch (e) {} u.lang = voice.lang || u.lang; }
    u.rate = rateFor(item.text);
    u.pitch = pitchFor(item.speaker);
    var advanced = false;
    function done() {
      if (advanced || token !== cxToken) return;
      advanced = true;
      clearTimeout(cxWatchdog);
      cxTimer = setTimeout(cxNext, item.pause || 0);
    }
    u.onend = done; u.onerror = done;
    /* Android às vezes nunca dispara onend: vigia pelo tempo estimado. */
    var estMs = Math.max(1800, (item.text.length / (13 * u.rate)) * 1000 + 2500);
    cxWatchdog = setTimeout(done, estMs);
    try { speechSynthesis.speak(u); } catch (e) { done(); }
  }
  function waitVoices(cb) {
    if (englishVoices().length || !('speechSynthesis' in window)) { cb(); return; }
    var done = false;
    function finish() { if (!done) { done = true; cb(); } }
    try { speechSynthesis.getVoices(); } catch (e) {}
    if (speechSynthesis.addEventListener) {
      speechSynthesis.addEventListener('voiceschanged', function h() {
        speechSynthesis.removeEventListener('voiceschanged', h); finish();
      });
    }
    setTimeout(finish, 120);
  }
  function cxSpeakLines(lines, button) {
    if (!('speechSynthesis' in window)) {
      try { if (typeof toast === 'function') toast('Este navegador não oferece leitura em voz alta.'); } catch (e) {}
      return;
    }
    cxStop();
    var clean = (lines || []).filter(function (x) { return x && x[1] && String(x[1]).trim(); });
    if (!clean.length) return;
    var items = [];
    clean.forEach(function (line, li) {
      var chunks = chunkText(line[1]);
      chunks.forEach(function (c, ci) {
        var lastChunk = ci === chunks.length - 1;
        var hasNext = !(li === clean.length - 1 && lastChunk);
        var sameNext = lastChunk
          ? (clean[li + 1] && clean[li + 1][0] === line[0])
          : true;
        items.push({
          speaker: line[0] || '', text: c,
          pause: pauseAfter(c, sameNext, hasNext)
        });
      });
    });
    cxQueue = items;
    if (button) { button.classList.add('speaking'); cxButton = button; }
    try {
      if (typeof ttsControl === 'function') {
        var el = ttsControl();
        var pb = el.querySelector('#ttsPause');
        if (pb) pb.textContent = '⏸ Pausar';
        el.classList.add('show');
      }
    } catch (e) {}
    var token = cxToken;
    waitVoices(function () { if (token === cxToken) cxNext(); });
    try {
      if (hasState() && !state.missionListenDone) { state.missionListenDone = true; persist(); }
    } catch (e) {}
  }
  function cxVoiceLabel() {
    var pick = pickVoices();
    if (!pick.en.length) {
      return 'As vozes ainda estão carregando; ao ouvir, o site escolhe a melhor ' +
        'voz em inglês deste aparelho — uma pra personagem feminina e outra pro masculino.';
    }
    function nm(v) { return v ? v.name + ' (' + v.lang + ')' : '—'; }
    if (pick.mode === 'unica') {
      return 'Este aparelho tem uma voz em inglês só: ' + nm(pick.f) +
        '. Pra diferenciar quem fala, o site ajusta o tom (mais agudo pra ela, mais grave pra ele). ' +
        'Instalar outra voz em inglês nas configurações do aparelho melhora os diálogos.';
    }
    return 'Vozes escolhidas automaticamente neste aparelho — feminina: ' + nm(pick.f) +
      ' · masculina: ' + nm(pick.m) + '. Velocidade natural; ajuste no controle abaixo se quiser.';
  }
  function installVoices() {
    migrateRate();
    try { speakerGender = cxSpeakerGender; } catch (e) {}
    try { voiceForSpeaker = voiceForSpeakerCx; } catch (e) {}
    try { speakLines = cxSpeakLines; } catch (e) {}
    try { speak = function (text, button, speaker) { cxSpeakLines([[speaker || '', text]], button); }; } catch (e) {}
    try { speakNext = cxNext; } catch (e) {}
    try { stopSpeak = cxStop; } catch (e) {}
    try { voiceLabel = cxVoiceLabel; } catch (e) {}
    if ('speechSynthesis' in window) {
      try { speechSynthesis.getVoices(); } catch (e) {} /* aquece a lista */
      if (speechSynthesis.addEventListener) {
        speechSynthesis.addEventListener('voiceschanged', function () {
          var el = q('#voiceName'); if (el) el.textContent = cxVoiceLabel();
        });
      }
    }
  }

  /* ======================================================================
     2) DESENHOS RABISCADOS — SVG colorido que representa a palavra.
        Usado na memória e na palavra do dia da home. viewBox 100×100,
        traço de caneta (stroke escuro, pontas redondas) + preenchimento.
     ====================================================================== */
  var INK = '#29332e';
  function gSun(cx, cy, r) {
    var rays = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      rays += '<path d="M' + (cx + Math.cos(a) * (r + 3)).toFixed(1) + ' ' + (cy + Math.sin(a) * (r + 3)).toFixed(1) +
        ' L' + (cx + Math.cos(a) * (r + 8)).toFixed(1) + ' ' + (cy + Math.sin(a) * (r + 8)).toFixed(1) + '"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f6c453"/>' + rays;
  }
  function gCloud(x, y, s, fill) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + (fill || '#ffffff') +
      '" d="M14 30 a11 11 0 0 1 2-21 a14 14 0 0 1 26-3 a10 10 0 0 1 8 10 a9 9 0 0 1-6 14 Z"/>';
  }
  function gTree(x, y, s, leaf) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M0 0 L0 -22" stroke="#7a5230" stroke-width="6"/>' +
      '<circle cx="0" cy="-34" r="17" fill="' + (leaf || '#5da05f') + '"/>' +
      '<circle cx="-13" cy="-24" r="11" fill="' + (leaf || '#5da05f') + '"/>' +
      '<circle cx="13" cy="-24" r="11" fill="' + (leaf || '#5da05f') + '"/></g>';
  }
  function gWaves(y, color) {
    return '<path d="M6 ' + y + ' q8 -7 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="' +
      (color || '#3e7cb1') + '" stroke-width="3.4"/>' +
      '<path d="M14 ' + (y + 10) + ' q8 -7 16 0 t16 0 t16 0 t16 0" fill="none" stroke="' +
      (color || '#3e7cb1') + '" stroke-width="3.4" opacity=".65"/>';
  }
  function gStars(list) {
    return list.map(function (p) {
      return '<path transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + (p[2] || 1) +
        ')" fill="#f6c453" d="M0 -7 L2 -2 L7 -2 L3 1.4 L4.4 6.4 L0 3.4 L-4.4 6.4 L-3 1.4 L-7 -2 L-2 -2 Z"/>';
    }).join('');
  }
  function gHill(color) {
    return '<path d="M4 88 Q30 66 52 80 T96 84 L96 94 L4 94 Z" fill="' + (color || '#a8c69a') + '"/>';
  }
  var DRAW = {
    /* ---- A1 ---- */
    apple: ['#fde8e0', '<path d="M50 34 C38 22 18 30 19 50 C20 70 36 86 44 83 C48 82 52 82 56 83 C64 86 80 70 81 50 C82 30 62 22 50 34Z" fill="#e4572e"/><path d="M50 32 C50 24 54 18 60 15" fill="none"/><path d="M52 24 C60 14 74 16 76 17 C74 27 62 31 52 24Z" fill="#5da05f"/><path d="M32 44 q-3 10 3 18" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>'],
    house: ['#e3ecf7', gSun(82, 18, 8) + '<path d="M22 52 L50 26 L78 52" fill="none" stroke-width="5"/><path d="M30 48 L50 32 L70 48 L70 84 L30 84Z" fill="#f2d492"/><path d="M44 84 L44 62 L58 62 L58 84Z" fill="#a9713f"/><circle cx="54" cy="73" r="2" fill="' + INK + '"/><rect x="34" y="54" width="9" height="9" fill="#bcd9ea"/><rect x="60" y="54" width="7" height="9" fill="#bcd9ea"/>' + gHill('#b7d3a8')],
    dog: ['#fdeeda', '<ellipse cx="50" cy="62" rx="26" ry="20" fill="#d9a05b"/><circle cx="50" cy="38" r="19" fill="#e8b877"/><path d="M34 28 q-10 4 -7 20 q8 4 12 -6Z" fill="#a9713f"/><path d="M66 28 q10 4 7 20 q-8 4 -12 -6Z" fill="#a9713f"/><circle cx="43" cy="37" r="2.6" fill="' + INK + '"/><circle cx="57" cy="37" r="2.6" fill="' + INK + '"/><ellipse cx="50" cy="45" rx="5" ry="3.6" fill="' + INK + '"/><path d="M50 49 q0 5 -6 5 M50 49 q0 5 6 5" fill="none"/><path d="M74 58 q14 -8 12 -20" fill="none" stroke="#a9713f" stroke-width="5"/><path d="M38 80 v7 M62 80 v7" stroke="#a9713f" stroke-width="6"/>'],
    book: ['#e8e4f5', '<path d="M50 26 C40 18 26 17 16 21 L16 78 C26 74 40 75 50 83 C60 75 74 74 84 78 L84 21 C74 17 60 18 50 26Z" fill="#fffefa"/><path d="M50 26 L50 83" fill="none"/><path d="M23 32 q10 -3 19 2 M23 43 q10 -3 19 2 M23 54 q10 -3 19 2 M58 34 q9 -5 19 -2 M58 45 q9 -5 19 -2 M58 56 q9 -5 19 -2" fill="none" stroke="#9aa7b8" stroke-width="2.6"/><path d="M16 21 C26 17 40 18 50 26 C60 18 74 17 84 21 L84 27 C74 23 60 24 50 32 C40 24 26 23 16 27Z" fill="#7c5cbf"/>'],
    sun: ['#fdf3d8', gSun(50, 48, 21) + '<circle cx="43" cy="45" r="2.4" fill="' + INK + '"/><circle cx="57" cy="45" r="2.4" fill="' + INK + '"/><path d="M42 54 q8 7 16 0" fill="none"/>' + gHill('#b7d3a8')],
    car: ['#e0eef5', '<path d="M14 66 L20 46 Q22 40 30 39 L66 39 Q76 39 82 50 L88 60 Q90 66 84 66Z" fill="#e4572e"/><path d="M28 46 L34 34 Q36 30 42 30 L60 30 Q66 30 70 37 L74 46Z" fill="#f0764a"/><path d="M36 44 L40 34 L49 34 L49 44Z M53 44 L53 34 L61 34 L67 44Z" fill="#cfe8f5"/><circle cx="30" cy="68" r="10" fill="' + INK + '"/><circle cx="30" cy="68" r="4.4" fill="#dfe6ea"/><circle cx="72" cy="68" r="10" fill="' + INK + '"/><circle cx="72" cy="68" r="4.4" fill="#dfe6ea"/><path d="M8 82 h84" stroke-dasharray="7 6" fill="none"/>'],
    fish: ['#dff2f7', '<path d="M14 52 C28 34 48 28 64 38 L86 24 L80 52 L86 80 L64 66 C48 76 28 70 14 52Z" fill="#f2994a"/><path d="M38 36 q8 16 0 32" fill="none" stroke="#d97a2b"/><path d="M52 33 q8 19 0 38" fill="none" stroke="#d97a2b"/><circle cx="28" cy="47" r="3" fill="' + INK + '"/><circle cx="84" cy="30" r="4" fill="none" stroke="#7fb6c9"/><circle cx="90" cy="20" r="2.6" fill="none" stroke="#7fb6c9"/>' + gWaves(86)],
    key: ['#fdf3d8', '<circle cx="34" cy="50" r="19" fill="#f6c453"/><circle cx="34" cy="50" r="9" fill="#fdf3d8"/><path d="M48 40 L84 14" stroke="#d99a26" stroke-width="8"/><path d="M72 22 l8 9 M60 31 l7 8" stroke="#d99a26" stroke-width="7"/>' + gStars([[20, 18, 1], [86, 66, 0.8]])],
    tree: ['#e4f2e2', gSun(84, 16, 7) + gTree(50, 88, 1.35) + '<circle cx="38" cy="42" r="3.4" fill="#e4572e"/><circle cx="60" cy="36" r="3.4" fill="#e4572e"/><circle cx="52" cy="52" r="3.4" fill="#e4572e"/>' + gHill()],
    cup: ['#fdeeda', '<path d="M26 34 L74 34 L69 82 Q68 87 62 87 L38 87 Q32 87 31 82Z" fill="#7fb6c9"/><path d="M74 44 q16 2 13 15 q-3 12 -16 10" fill="none" stroke-width="5"/><path d="M26 34 q24 8 48 0 l-1.4 12 q-22 7 -45 0Z" fill="#8a5a33"/><path d="M40 24 q-4 -7 0 -13 M54 24 q-4 -7 0 -13" fill="none" stroke="#b08968" stroke-width="3.4"/>'],
    bird: ['#e0f0f7', '<path d="M28 66 C24 48 38 32 56 34 L78 26 L68 40 C72 58 60 74 44 74 C36 74 30 72 28 66Z" fill="#3e9bc4"/><path d="M40 52 q14 -12 26 -4 q-8 14 -24 12Z" fill="#2b7ba3"/><circle cx="60" cy="42" r="3" fill="' + INK + '"/><path d="M28 66 L14 76 L26 78 L18 86 L34 80" fill="#2b7ba3"/><path d="M46 76 v8 M56 75 v8" fill="none"/><path d="M18 88 h64" stroke="#7a5230" stroke-width="4"/>'],
    star: ['#ece7f7', gStars([[50, 46, 4.4], [18, 20, 1], [84, 24, 1.2], [22, 78, 0.9], [82, 80, 1]]) + '<circle cx="44" cy="44" r="2.2" fill="' + INK + '"/><circle cx="56" cy="44" r="2.2" fill="' + INK + '"/><path d="M44 52 q6 5 12 0" fill="none"/>'],
    heart: ['#fde4e4', '<path d="M50 84 C22 64 14 48 18 34 C22 20 42 18 50 32 C58 18 78 20 82 34 C86 48 78 64 50 84Z" fill="#e05252"/><path d="M30 36 q-4 8 2 16" fill="none" stroke="#fff" stroke-width="4.4" opacity=".75"/>' + gStars([[16, 16, 0.9], [86, 18, 1]]) ],
    music: ['#e8e4f5', '<path d="M38 74 L38 28 L76 18 L76 64" fill="none" stroke-width="4.6"/><path d="M38 28 L76 18 L76 32 L38 42Z" fill="#7c5cbf"/><ellipse cx="30" cy="76" rx="10" ry="7.4" fill="#5b4396" transform="rotate(-14 30 76)"/><ellipse cx="68" cy="66" rx="10" ry="7.4" fill="#5b4396" transform="rotate(-14 68 66)"/>' + gStars([[18, 24, 0.9], [88, 44, 0.8]])],
    /* ---- A2 ---- */
    plane: ['#e0eef5', gCloud(8, 62, 0.8) + gCloud(58, 8, 0.7) + '<path d="M10 58 Q44 40 88 30 Q94 29 92 36 Q88 48 58 56 L38 74 L30 72 L36 58 L20 64 L14 66Z" fill="#f2f5f7"/><path d="M48 48 L40 30 L50 29 L60 44Z" fill="#3e7cb1"/><circle cx="58" cy="44" r="2.6" fill="#3e7cb1"/><circle cx="68" cy="41" r="2.6" fill="#3e7cb1"/><circle cx="78" cy="38" r="2.6" fill="#3e7cb1"/><path d="M12 74 q14 6 30 2" fill="none" stroke="#9fc6da" stroke-dasharray="5 5"/>'],
    boat: ['#dff2f7', gSun(16, 16, 7) + '<path d="M50 14 L50 58" stroke="#7a5230" stroke-width="4"/><path d="M53 18 L53 54 L78 54Z" fill="#ffffff"/><path d="M47 24 L47 54 L28 54Z" fill="#f6c453"/><path d="M16 62 L84 62 L74 80 L28 80Z" fill="#b0563f"/><path d="M16 62 L84 62 L80 70 L20 70Z" fill="#8a4230"/>' + gWaves(86)],
    clock: ['#fdf3d8', '<circle cx="50" cy="52" r="34" fill="#fffefa"/><circle cx="50" cy="52" r="34" fill="none" stroke-width="4.4"/><path d="M50 24 v6 M50 74 v6 M22 52 h6 M72 52 h6" stroke-width="3.6"/><path d="M50 52 L50 34 M50 52 L64 60" fill="none" stroke-width="4.6"/><circle cx="50" cy="52" r="3.6" fill="#e4572e"/><path d="M34 22 q-8 -10 -16 -8 M66 22 q8 -10 16 -8" fill="none"/>'],
    phone: ['#e3ecf7', '<rect x="32" y="10" width="36" height="76" rx="8" fill="' + INK + '"/><rect x="37" y="20" width="26" height="52" rx="3" fill="#bcd9ea"/><circle cx="50" cy="79" r="3" fill="#dfe6ea"/><path d="M42 34 h16 M42 44 h16 M42 54 h10" stroke="#5b7a99" stroke-width="3.4"/><circle cx="50" cy="15" r="1.8" fill="#dfe6ea"/>'],
    gift: ['#fde4ec', '<rect x="24" y="44" width="52" height="42" fill="#c95d7b"/><rect x="18" y="32" width="64" height="14" rx="3" fill="#e0789a"/><path d="M50 32 L50 86" stroke="#f6c453" stroke-width="7"/><path d="M50 32 C38 32 32 20 40 15 C48 10 52 22 50 32 C48 22 52 10 60 15 C68 20 62 32 50 32Z" fill="#f6c453"/>' + gStars([[14, 20, 0.9], [88, 24, 1]])],
    flower: ['#fdeef2', '<path d="M50 52 L50 88" stroke="#4e8a4e" stroke-width="4.6"/><path d="M50 72 q-16 -2 -20 -16 q16 0 20 16 M50 78 q16 -2 20 -16 q-16 0 -20 16" fill="#5da05f"/><g fill="#e0789a"><circle cx="50" cy="22" r="11"/><circle cx="33" cy="34" r="11"/><circle cx="67" cy="34" r="11"/><circle cx="40" cy="50" r="11"/><circle cx="60" cy="50" r="11"/></g><circle cx="50" cy="38" r="10" fill="#f6c453"/><circle cx="46" cy="36" r="1.8" fill="' + INK + '"/><circle cx="54" cy="36" r="1.8" fill="' + INK + '"/><path d="M45 42 q5 4 10 0" fill="none"/>' + gHill()],
    moon: ['#2c3a55', gStars([[18, 20, 1], [84, 16, 1.2], [78, 76, 0.9], [16, 80, 0.8]]) + '<path d="M66 14 a38 38 0 1 0 20 58 A44 44 0 0 1 66 14Z" fill="#f6d67c"/><circle cx="42" cy="44" r="2.4" fill="' + INK + '"/><path d="M36 56 q7 5 13 1" fill="none"/>'],
    rain: ['#e3ecf7', gCloud(18, 8, 1.35, '#c9d6e2') + '<path d="M30 56 l-5 14 M48 58 l-5 14 M66 56 l-5 14 M38 74 l-5 12 M58 76 l-5 12" stroke="#3e7cb1" stroke-width="4.2" fill="none"/>' + gWaves(90)],
    beach: ['#fdf3d8', gSun(84, 16, 8) + '<path d="M14 44 a36 36 0 0 1 72 0 q-9 -8 -18 0 q-9 -8 -18 0 q-9 -8 -18 0 q-9 -8 -18 0Z" fill="#e4572e"/><path d="M32 44 a36 36 0 0 1 14 -30 l4 30 q-9 -8 -18 0 M68 44 a36 36 0 0 0 -14 -30 l-4 30 q9 -8 18 0" fill="#f6c453"/><path d="M50 44 L50 78 a6 6 0 0 0 12 0" fill="none" stroke-width="4.4"/><path d="M4 88 Q30 80 54 87 T96 86 L96 94 L4 94Z" fill="#f2d492"/>' + gWaves(70)],
    snow: ['#e8f2f8', '<g stroke="#7fb6c9" stroke-width="4.4"><path d="M50 14 v64 M20 30 l60 36 M80 30 L20 66"/></g><path d="M50 14 l-8 10 M50 14 l8 10 M50 78 l-8 -10 M50 78 l8 -10 M20 30 l13 2 M20 30 l3 12 M80 66 l-13 -2 M80 66 l-3 -12 M80 30 l-13 2 M80 30 l-3 12 M20 66 l13 -2 M20 66 l3 -12" stroke="#7fb6c9" stroke-width="3.6" fill="none"/><circle cx="50" cy="46" r="6" fill="#ffffff"/>'],
    fire: ['#fdeeda', '<path d="M50 8 C56 24 76 34 74 56 a24 24 0 0 1 -48 0 C24 42 34 32 38 22 C41 29 45 33 48 34 C46 24 47 15 50 8Z" fill="#e4572e"/><path d="M50 38 C55 47 64 52 62 64 a13 13 0 0 1 -26 0 C34 54 44 48 50 38Z" fill="#f6c453"/><path d="M28 86 L72 78 M30 78 L70 87" stroke="#7a5230" stroke-width="6"/>'],
    camera: ['#e3ecf7', '<rect x="14" y="32" width="72" height="50" rx="9" fill="#5b7a99"/><path d="M34 32 L40 20 L60 20 L66 32Z" fill="#45617c"/><circle cx="50" cy="57" r="17" fill="#2c3a55"/><circle cx="50" cy="57" r="10" fill="#7fb6c9"/><circle cx="45" cy="52" r="3.4" fill="#ffffff"/><circle cx="76" cy="42" r="3" fill="#f6c453"/><path d="M20 42 h8" stroke="#dfe6ea" stroke-width="3.6"/>'],
    train: ['#e8f2e8', '<rect x="28" y="14" width="44" height="52" rx="12" fill="#3e7cb1"/><rect x="36" y="24" width="28" height="18" rx="4" fill="#cfe8f5"/><circle cx="40" cy="56" r="4.6" fill="#f6c453"/><circle cx="60" cy="56" r="4.6" fill="#f6c453"/><path d="M28 66 L72 66" stroke-width="4"/><path d="M36 72 L24 90 M64 72 L76 90 M30 82 h40" fill="none" stroke="#7a6a55"/>'],
    money: ['#e4f2e2', '<rect x="12" y="34" width="62" height="36" rx="5" fill="#7fbf7f" transform="rotate(-8 43 52)"/><circle cx="43" cy="52" r="11" fill="#cdeac8"/><path d="M43 45 v14 M48 48 c-1 -3 -10 -3 -10 1 c0 5 10 3 10 7 c0 4 -9 4 -10 1" fill="none" stroke="#3f7a3f"/><circle cx="76" cy="70" r="15" fill="#f6c453"/><path d="M76 61 v18 M81 65 c-1 -3 -10 -3 -10 1 c0 5 10 3 10 7 c0 4 -9 4 -10 1" fill="none" stroke="#a9713f"/>'],
    mountain: ['#e3ecf7', gSun(16, 16, 7) + '<path d="M6 88 L42 26 L58 52 L68 38 L94 88Z" fill="#8fa8b8"/><path d="M42 26 L50 40 L44 45 L38 39 L33 44Z" fill="#ffffff"/><path d="M68 38 L74 48 L69 52 L64 47Z" fill="#ffffff"/>' + gTree(22, 90, 0.55) + gTree(84, 90, 0.5)],
    leaf: ['#e4f2e2', '<path d="M82 16 C50 16 24 34 20 70 C19 79 22 83 30 82 C64 78 84 50 82 16Z" fill="#5da05f"/><path d="M24 80 C38 58 58 38 78 22" fill="none" stroke="#3f7a3f"/><path d="M40 62 q10 1 16 -4 M52 48 q10 0 15 -5" fill="none" stroke="#3f7a3f" stroke-width="2.6"/>'],
    /* ---- B1 ---- */
    harbor: ['#dff2f7', gSun(84, 15, 7) + '<path d="M14 88 L14 44 L26 44 L26 88Z" fill="#e4572e"/><path d="M14 56 h12 M14 70 h12" stroke="#ffffff" stroke-width="5"/><path d="M10 44 L30 44 L26 34 L14 34Z" fill="' + INK + '"/><path d="M46 66 L46 40 M46 44 L64 62 L46 62 M44 50 L32 62 L44 62" fill="#ffffff"/><path d="M28 66 L72 66 L64 78 L36 78Z" fill="#b0563f"/>' + gWaves(86)],
    schedule: ['#fdf3d8', '<rect x="18" y="18" width="64" height="68" rx="8" fill="#fffefa"/><path d="M18 36 h64" stroke-width="4"/><rect x="18" y="18" width="64" height="18" rx="8" fill="#e4572e"/><path d="M32 12 v12 M68 12 v12" stroke-width="5"/><circle cx="50" cy="62" r="15" fill="#fdf3d8"/><path d="M50 62 L50 52 M50 62 L58 66" fill="none" stroke-width="3.6"/><path d="M27 46 h6 M40 46 h6 M66 46 h6" stroke="#9aa7b8" stroke-width="3.4"/>'],
    laptop: ['#e3ecf7', '<rect x="24" y="22" width="52" height="40" rx="5" fill="' + INK + '"/><rect x="29" y="27" width="42" height="30" rx="3" fill="#bcd9ea"/><path d="M40 50 l8 -12 l6 8 l5 -6 l7 10Z" fill="#5da05f"/><circle cx="62" cy="34" r="3.4" fill="#f6c453"/><path d="M16 72 L84 72 L90 84 L10 84Z" fill="#8fa8b8"/>'],
    celebration: ['#fdeef2', '<path d="M28 86 L28 56 L72 56 L72 86Z" fill="#f2a7bb"/><path d="M28 56 q7 8 14 0 q7 8 14 0 q7 8 16 0 l0 -8 L28 48Z" fill="#ffffff"/><path d="M36 48 L36 36 M50 48 L50 32 M64 48 L64 36" stroke="#7fb6c9" stroke-width="4"/><path d="M36 28 q4 -6 0 -11 q-4 5 0 11 M50 24 q4 -6 0 -11 q-4 5 0 11 M64 28 q4 -6 0 -11 q-4 5 0 11" fill="#f6c453"/><path d="M16 26 l5 5 M84 22 l-5 5 M14 48 h7 M86 48 h-7" stroke="#c95d7b" stroke-width="3.6"/>'],
    blossom: ['#fdeef2', '<path d="M18 90 C34 66 40 48 44 26" fill="none" stroke="#7a5230" stroke-width="5"/><path d="M38 52 q16 -8 30 -6 M42 36 q-14 -8 -26 -6" fill="none" stroke="#7a5230" stroke-width="4"/><g fill="#f2a7bb"><circle cx="46" cy="22" r="10"/><circle cx="70" cy="44" r="9"/><circle cx="16" cy="28" r="8"/><circle cx="58" cy="62" r="7"/><circle cx="30" cy="70" r="6"/></g><g fill="#e0789a"><circle cx="46" cy="22" r="3.6"/><circle cx="70" cy="44" r="3.2"/><circle cx="16" cy="28" r="3"/></g>'],
    midnight: ['#2c3a55', gStars([[16, 18, 1], [86, 22, 1.1]]) + '<path d="M34 12 a30 30 0 1 0 14 44 A36 36 0 0 1 34 12Z" fill="#f6d67c"/><circle cx="66" cy="64" r="20" fill="#fffefa"/><path d="M66 64 L66 50 M66 64 L76 68" fill="none" stroke-width="3.8"/><path d="M66 48 v4 M66 76 v4 M50 64 h4 M78 64 h4" stroke-width="3"/>'],
    forecast: ['#e3ecf7', gSun(26, 26, 11) + gCloud(34, 30, 1.15, '#d7e3ee') + '<path d="M44 66 l-4 11 M62 66 l-4 11 M80 66 l-4 11" stroke="#3e7cb1" stroke-width="4" fill="none"/><path d="M18 88 q10 -8 20 0 t20 0 t20 0" fill="none" stroke="#3e7cb1" stroke-width="3.4"/>'],
    summit: ['#e3ecf7', '<path d="M8 90 L50 20 L92 90Z" fill="#8fa8b8"/><path d="M50 20 L62 40 L54 46 L47 39 L40 45Z" fill="#ffffff"/><path d="M50 20 L50 6" stroke-width="3.6"/><path d="M50 6 L66 11 L50 17Z" fill="#e4572e"/>' + gTree(20, 92, 0.5) + gTree(82, 92, 0.55)],
    currency: ['#e4f2e2', '<circle cx="36" cy="40" r="20" fill="#f6c453"/><path d="M36 29 v22 M42 34 c-1 -4 -12 -4 -12 1 c0 6 12 4 12 8 c0 5 -11 5 -12 1" fill="none" stroke="#a9713f"/><circle cx="66" cy="62" r="20" fill="#e8b84b"/><path d="M66 51 v22 M72 56 c-1 -4 -12 -4 -12 1 c0 6 12 4 12 8 c0 5 -11 5 -12 1" fill="none" stroke="#a9713f"/><circle cx="72" cy="28" r="12" fill="#f6d67c"/>'],
    portrait: ['#f3ead9', '<rect x="20" y="12" width="60" height="76" rx="4" fill="#c9a227"/><rect x="27" y="19" width="46" height="62" fill="#e8f0f5"/><circle cx="50" cy="44" r="13" fill="#f2c094"/><path d="M37 42 a13 13 0 0 1 26 0 l0 -4 a13 10 0 0 0 -26 0Z" fill="#5b3a29"/><path d="M32 81 q4 -16 18 -16 q14 0 18 16Z" fill="#3e7cb1"/><circle cx="45" cy="44" r="1.8" fill="' + INK + '"/><circle cx="55" cy="44" r="1.8" fill="' + INK + '"/><path d="M45 51 q5 4 10 0" fill="none"/>'],
    railway: ['#e8f2e8', '<rect x="30" y="12" width="40" height="46" rx="11" fill="#c95d7b"/><rect x="37" y="20" width="26" height="16" rx="4" fill="#fdeef2"/><circle cx="41" cy="48" r="4" fill="#f6c453"/><circle cx="59" cy="48" r="4" fill="#f6c453"/><path d="M38 64 L22 92 M62 64 L78 92 M28 78 h44 M24 88 h52" fill="none" stroke="#7a6a55" stroke-width="3.6"/>' + gTree(14, 62, 0.6) + gTree(88, 62, 0.6)],
    shelter: ['#e3ecf7', '<path d="M16 40 a34 34 0 0 1 68 0 q-8 -7 -17 0 q-8 -7 -17 0 q-8 -7 -17 0 q-8 -7 -17 0Z" fill="#3e7cb1"/><path d="M50 40 L50 66" stroke-width="4.4"/><path d="M36 88 L36 66 L64 66 L64 88Z" fill="#f2d492"/><path d="M32 66 L50 54 L68 66" fill="none" stroke-width="4.4"/><path d="M45 88 L45 74 L56 74 L56 88Z" fill="#a9713f"/><path d="M22 52 l-3 8 M78 52 l-3 8" stroke="#7fb6c9" stroke-width="3.6"/>'],
    snowfall: ['#e8f2f8', gCloud(16, 4, 1.25, '#eef4f9') + '<g fill="#7fb6c9"><circle cx="30" cy="58" r="3.4"/><circle cx="50" cy="66" r="3.4"/><circle cx="70" cy="58" r="3.4"/><circle cx="40" cy="80" r="3.4"/><circle cx="62" cy="82" r="3.4"/></g><path d="M6 92 Q30 82 52 90 T96 90 L96 96 L6 96Z" fill="#ffffff"/>'],
    bonfire: ['#2c3a55', gStars([[16, 16, 0.9], [84, 20, 1], [66, 10, 0.7]]) + '<path d="M50 22 C55 34 70 42 68 58 a19 19 0 0 1 -38 0 C28 47 38 39 41 31 C44 37 47 40 49 41 C47 33 48 27 50 22Z" fill="#e4572e"/><path d="M50 46 C54 52 60 56 58 64 a9 9 0 0 1 -18 0 C38 57 45 52 50 46Z" fill="#f6c453"/><path d="M24 84 L76 74 M26 74 L74 85" stroke="#a9713f" stroke-width="6.4"/><circle cx="34" cy="70" r="2.4" fill="#f6c453"/><circle cx="66" cy="64" r="2" fill="#f6c453"/>'],
    idea: ['#fdf3d8', '<path d="M34 62 a22 22 0 1 1 32 0 l-3 12 L37 74Z" fill="#f6d67c"/><path d="M40 82 h20 M43 90 h14" stroke-width="4.4"/><path d="M44 58 q6 -14 12 0" fill="none" stroke="#d99a26"/><path d="M18 30 l-7 -6 M82 30 l7 -6 M50 12 V4" stroke="#d99a26" stroke-width="4"/>'],
    achievement: ['#fdf3d8', '<path d="M32 16 h36 v16 a18 18 0 0 1 -36 0Z" fill="#f6c453"/><path d="M32 22 H18 a14 14 0 0 0 15 14 M68 22 h14 a14 14 0 0 1 -15 14" fill="none" stroke="#d99a26" stroke-width="4.4"/><path d="M50 50 L50 64 M36 78 h28 M42 64 h16 l3 14 H39Z" fill="#e8b84b"/><path transform="translate(50 32) scale(1.5)" fill="#fff3cf" d="M0 -7 L2 -2 L7 -2 L3 1.4 L4.4 6.4 L0 3.4 L-4.4 6.4 L-3 1.4 L-7 -2 L-2 -2 Z"/>' + gStars([[16, 66, 0.9], [86, 68, 1]])],
    headline: ['#f3ead9', '<rect x="16" y="16" width="58" height="72" rx="3" fill="#fffefa"/><path d="M74 28 h8 v52 a6 6 0 0 1 -8 6" fill="#e8e2d2"/><path d="M23 28 h44" stroke-width="6"/><rect x="23" y="38" width="20" height="18" fill="#bcd9ea"/><path d="M48 42 h19 M48 50 h19 M23 64 h44 M23 73 h44 M23 82 h30" stroke="#9aa7b8" stroke-width="3.2"/>'],
    wellness: ['#e4f2e2', '<path d="M50 86 C28 68 20 55 23 42 C26 30 42 28 50 40 C58 28 74 30 77 42 C80 55 72 68 50 86Z" fill="#7fbf7f"/><path d="M44 40 h12 v9 h9 v11 h-9 v10 h-12 v-10 h-9 v-11 h9Z" fill="#ffffff"/>'],
    environment: ['#dff2f7', '<circle cx="50" cy="50" r="34" fill="#7fb6c9"/><path d="M30 36 q12 -10 24 -2 q-4 12 -16 12 q-10 0 -8 -10 M56 58 q14 -4 20 6 q-8 12 -20 8 q-8 -6 0 -14 M34 66 q8 8 2 14 q-12 -2 -12 -12 q4 -6 10 -2" fill="#5da05f"/><path d="M78 24 C66 24 58 32 57 44 C68 42 76 36 78 24Z" fill="#7fbf7f"/>'],
    /* ---- B2 ---- */
    lighthouse: ['#dff2f7', '<path d="M42 88 L47 34 L59 34 L64 88Z" fill="#ffffff"/><path d="M45 52 h16 M43.6 70 h18.8" stroke="#e4572e" stroke-width="9"/><rect x="44" y="22" width="18" height="13" fill="#2c3a55"/><circle cx="53" cy="28" r="4.4" fill="#f6c453"/><path d="M40 22 L53 12 L66 22Z" fill="#e4572e"/><path d="M66 26 L90 16 M66 32 L90 40" stroke="#f6c453" stroke-width="4" opacity=".8"/>' + gWaves(90)],
    waterfall: ['#dff2f7', '<path d="M8 88 L8 30 L38 30 L38 88Z" fill="#8fa8b8"/><path d="M62 88 L62 30 L92 30 L92 88Z" fill="#7d99ab"/><path d="M38 30 L62 30 L60 78 q-10 6 -20 0Z" fill="#a8d4ea"/><path d="M46 36 v36 M54 36 v40" stroke="#ffffff" stroke-width="3.6"/><ellipse cx="50" cy="84" rx="20" ry="7" fill="#cfe8f5"/>' + gTree(20, 32, 0.55) + gTree(80, 32, 0.55)],
    rainbow: ['#e8f4fb', '<path d="M14 82 a36 36 0 0 1 72 0" fill="none" stroke="#e4572e" stroke-width="7"/><path d="M22 82 a28 28 0 0 1 56 0" fill="none" stroke="#f6c453" stroke-width="7"/><path d="M30 82 a20 20 0 0 1 40 0" fill="none" stroke="#5da05f" stroke-width="7"/><path d="M38 82 a12 12 0 0 1 24 0" fill="none" stroke="#3e7cb1" stroke-width="7"/>' + gCloud(2, 66, 0.85) + gCloud(62, 66, 0.85)],
    volcano: ['#fdeeda', '<path d="M14 90 L40 34 L60 34 L86 90Z" fill="#8a6a55"/><path d="M40 34 q10 8 20 0 l-4 14 q-6 5 -12 0Z" fill="#e4572e"/><path d="M46 48 q2 14 -4 24 M56 48 q-1 12 4 20" fill="none" stroke="#e4572e" stroke-width="4.4"/><path d="M42 26 q-6 -8 2 -14 M54 26 q6 -8 -2 -14" fill="none" stroke="#9aa7b8" stroke-width="4"/>'],
    camping: ['#2c3a55', gStars([[16, 16, 1], [84, 14, 1.1], [66, 30, 0.7]]) + '<path d="M50 34 L86 86 L14 86Z" fill="#e07856"/><path d="M50 34 L68 86 L32 86Z" fill="#c95d3f"/><path d="M50 56 L62 86 L38 86Z" fill="#2c3a55"/><path d="M50 34 v-8" stroke-width="3.4"/><path d="M50 26 l12 4 l-12 5Z" fill="#f6c453"/>' + gTree(10, 88, 0.6, '#3f7a5f') + gTree(92, 88, 0.6, '#3f7a5f')],
    bakery: ['#fdeeda', '<path d="M20 88 L20 46 L80 46 L80 88Z" fill="#f7e3c3"/><path d="M14 46 a12 12 0 0 1 24 0 a12 12 0 0 1 24 0 a12 12 0 0 1 24 0 l0 -10 L14 36Z" fill="#c95d7b"/><rect x="30" y="58" width="18" height="18" fill="#bcd9ea"/><path d="M58 88 L58 62 L72 62 L72 88Z" fill="#a9713f"/><ellipse cx="39" cy="67" rx="7" ry="4.6" fill="#d9a05b"/><path d="M34 64 q5 -3 10 0" fill="none" stroke="#a9713f"/>'],
    library: ['#f3ead9', '<path d="M14 88 L14 30 L50 16 L86 30 L86 88Z" fill="#e8dcc3"/><path d="M8 32 L50 14 L92 32" fill="none" stroke-width="5"/><rect x="24" y="48" width="10" height="34" fill="#c95d7b"/><rect x="36" y="44" width="10" height="38" fill="#3e7cb1"/><rect x="48" y="50" width="10" height="32" fill="#5da05f"/><rect x="60" y="46" width="10" height="36" fill="#f6c453" transform="rotate(8 65 82)"/><path d="M20 88 h60" stroke-width="4.4"/>'],
    museum: ['#f3ead9', '<path d="M10 34 L50 14 L90 34Z" fill="#d9c9a3"/><circle cx="50" cy="27" r="4" fill="#fffefa"/><path d="M16 42 v36 M34 42 v36 M50 42 v36 M66 42 v36 M84 42 v36" stroke="#c9b98f" stroke-width="7"/><path d="M10 42 h80 M8 84 h84 M12 92 h76" stroke-width="4.4"/>'],
    bridge: ['#dff2f7', gSun(84, 15, 7) + '<path d="M6 62 Q50 34 94 62" fill="none" stroke="#b0563f" stroke-width="6"/><path d="M6 70 Q50 44 94 70" fill="none" stroke="#b0563f" stroke-width="4"/><path d="M24 54 v14 M40 46 v18 M60 46 v18 M76 54 v14" stroke="#8a4230" stroke-width="3.6"/><path d="M14 62 v26 M86 62 v26" stroke="#8a6a55" stroke-width="6"/>' + gWaves(88)],
    island: ['#dff2f7', gSun(16, 16, 8) + '<path d="M18 76 Q50 60 82 76 Q78 88 50 88 Q22 88 18 76Z" fill="#f2d492"/><path d="M50 70 C48 54 44 44 34 36 M50 70 C52 52 58 42 68 34" fill="none" stroke="#7a5230" stroke-width="4.6"/><path d="M34 36 q-14 -10 -24 -2 q12 10 24 2 M34 36 q2 -16 14 -20 q2 14 -14 20 M68 34 q14 -10 24 -2 q-12 10 -24 2 M68 34 q-2 -16 -14 -20 q-2 14 14 20" fill="#5da05f"/>' + gWaves(90)],
    forest: ['#e4f2e2', gSun(84, 15, 7) + gTree(26, 90, 1.05, '#4e8a4e') + gTree(54, 92, 1.35, '#5da05f') + gTree(80, 90, 0.95, '#3f7a3f') + gHill()],
    desert: ['#fdf0d5', gSun(50, 26, 13) + '<path d="M4 78 Q34 62 58 74 T96 72 L96 94 L4 94Z" fill="#f2d492"/><path d="M76 74 L76 44 M76 56 q-12 0 -12 -12 M76 50 q12 0 12 -12" fill="none" stroke="#4e8a4e" stroke-width="7"/><path d="M18 86 q10 -5 20 0" fill="none" stroke="#d9b877"/>'],
    castle: ['#e8e4f5', '<path d="M26 88 L26 34 L36 34 L36 26 L46 26 L46 34 L54 34 L54 26 L64 26 L64 34 L74 34 L74 88Z" fill="#b8b3cc"/><path d="M50 26 L50 12" stroke-width="3.4"/><path d="M50 12 l14 4 l-14 5Z" fill="#c95d7b"/><path d="M42 88 L42 66 a8 8 0 0 1 16 0 L58 88Z" fill="#5b4a6e"/><rect x="33" y="46" width="8" height="12" fill="#5b4a6e"/><rect x="59" y="46" width="8" height="12" fill="#5b4a6e"/>' + gHill('#c3cdb9')],
    market: ['#fdeeda', '<path d="M14 40 L22 20 L78 20 L86 40 q-9 7 -18 0 q-9 7 -18 0 q-9 7 -18 0 q-9 7 -18 0Z" fill="#e4572e"/><path d="M32 40 q-2 -14 2 -20 M50 40 L50 20 M68 40 q2 -14 -2 -20" fill="none" stroke="#f6c453" stroke-width="6"/><path d="M22 88 L22 52 L78 52 L78 88Z" fill="#f7e3c3"/><rect x="28" y="62" width="20" height="16" fill="#a9713f"/><circle cx="34" cy="60" r="5" fill="#e4572e"/><circle cx="44" cy="60" r="5" fill="#f2994a"/><rect x="54" y="62" width="20" height="16" fill="#a9713f"/><circle cx="60" cy="60" r="5" fill="#5da05f"/><circle cx="70" cy="60" r="5" fill="#7fbf7f"/>'],
    garden: ['#e4f2e2', gSun(16, 16, 8) + '<path d="M10 88 h80" stroke="#7a5230" stroke-width="4"/><path d="M20 88 V64 M36 88 V64 M64 88 V64 M80 88 V64 M14 72 h72" stroke="#c9a877" stroke-width="4.4"/><g><circle cx="28" cy="52" r="8" fill="#e0789a"/><circle cx="50" cy="44" r="9" fill="#f6c453"/><circle cx="72" cy="52" r="8" fill="#c95d7b"/></g><path d="M28 60 v14 M50 53 v21 M72 60 v14" stroke="#4e8a4e" stroke-width="3.8"/>' + gHill()],
    bicycle: ['#e0eef5', '<circle cx="28" cy="70" r="17" fill="none" stroke-width="4"/><circle cx="74" cy="70" r="17" fill="none" stroke-width="4"/><path d="M28 70 L46 44 L68 44 L74 70 L50 70 L40 50 M46 44 L42 36 M36 36 h12 M68 44 L74 34 M68 34 h11" fill="none" stroke="#c95d7b" stroke-width="4.2"/><circle cx="50" cy="70" r="4" fill="' + INK + '"/>'],
    guitar: ['#fdeeda', '<path d="M38 88 C24 84 16 70 22 58 C26 50 34 48 38 42 C42 36 52 34 58 40 L84 14 q6 6 0 12 L58 52 C64 58 62 70 54 76 C50 84 44 90 38 88Z" fill="#d9a05b"/><circle cx="44" cy="62" r="10" fill="#5b3a29"/><path d="M52 54 L82 24 M48 58 L78 28" stroke="#f7e3c3" stroke-width="2.2"/><path d="M76 12 l12 12" stroke="#7a5230" stroke-width="6"/>'],
    /* ---- C1 ---- */
    horizon: ['#fdeeda', '<path d="M8 66 h84" stroke-width="3.6"/><path d="M28 66 a22 22 0 0 1 44 0Z" fill="#f2994a"/><path d="M50 30 v-8 M28 38 l-6 -6 M72 38 l6 -6" stroke="#f2994a" stroke-width="4"/>' + gWaves(76, '#7fb6c9') + '<path d="M20 30 q5 -5 10 0 q5 -5 10 0 M62 22 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#8fa8b8"/>'],
    shadow: ['#ece7f7', gSun(20, 18, 8) + gTree(42, 78, 1.05) + '<path d="M42 80 L92 92 L58 94 L34 84Z" fill="#b8b3cc" opacity=".85"/><path d="M10 88 h84" stroke-dasharray="6 6" fill="none"/>'],
    mirror: ['#e8f0f5', '<rect x="28" y="10" width="44" height="66" rx="22" fill="#c9a227"/><rect x="34" y="16" width="32" height="54" rx="16" fill="#cfe8f5"/><path d="M42 62 L58 30 M50 66 L62 42" stroke="#ffffff" stroke-width="4.4"/><path d="M50 76 L50 86 M38 90 h24" stroke-width="4.4"/>'],
    ladder: ['#f3ead9', '<path d="M34 92 L44 10 M66 92 L56 10" stroke="#a9713f" stroke-width="5.4"/><path d="M42 26 h16 M40 42 h20 M38 58 h24 M36 74 h28" stroke="#c98d54" stroke-width="5"/><circle cx="72" cy="18" r="7" fill="#f6c453"/>' + gStars([[18, 24, 0.9]])],
    anchor: ['#dff2f7', '<circle cx="50" cy="18" r="8" fill="none" stroke-width="4.6"/><path d="M50 26 L50 82 M32 40 h36" stroke-width="5.4" fill="none"/><path d="M20 62 a32 32 0 0 0 60 0 M20 62 l-3 -13 M20 62 l13 -3 M80 62 l3 -13 M80 62 l-13 -3" fill="none" stroke-width="5.4"/>' + gWaves(90)],
    feather: ['#e8f4fb', '<path d="M76 12 C48 16 28 40 26 74 L20 90 L34 82 C64 78 82 48 76 12Z" fill="#a8d4ea"/><path d="M28 80 C42 56 58 36 74 18" fill="none" stroke="#5b8fb0"/><path d="M40 62 q12 0 20 -6 M50 48 q12 -1 19 -7" fill="none" stroke="#5b8fb0" stroke-width="2.6"/>'],
    candle: ['#2c3a55', '<ellipse cx="50" cy="40" rx="26" ry="24" fill="#f6c453" opacity=".28"/><rect x="38" y="46" width="24" height="42" rx="4" fill="#f7e3c3"/><path d="M38 52 q6 8 12 0 q6 8 12 0 l0 -6 L38 46Z" fill="#ffffff"/><path d="M50 18 C56 27 57 35 50 42 C43 35 44 27 50 18Z" fill="#f2994a"/><path d="M50 30 C53 34 53 38 50 41 C47 38 47 34 50 30Z" fill="#f6d67c"/><path d="M30 90 h40" stroke="#c9a877" stroke-width="4.4"/>'],
    compass: ['#f3ead9', '<circle cx="50" cy="52" r="36" fill="#fffefa"/><circle cx="50" cy="52" r="36" fill="none" stroke="#c9a227" stroke-width="4.6"/><path d="M50 24 L58 52 L50 80 L42 52Z" fill="#e4572e"/><path d="M22 52 L50 44 L78 52 L50 60Z" fill="#b8b3cc"/><circle cx="50" cy="52" r="4.6" fill="' + INK + '"/><path d="M50 8 a7 7 0 1 1 0.1 0" fill="none" stroke="#c9a227" stroke-width="4"/>'],
    harvest: ['#fdf3d8', gSun(84, 16, 8) + '<g stroke="#d99a26" stroke-width="3.6" fill="#f6c453"><path d="M34 90 C34 66 32 50 26 34"/><path d="M50 90 C50 64 50 46 50 28"/><path d="M66 90 C66 66 68 50 74 34"/></g><g fill="#f6d67c"><ellipse cx="26" cy="30" rx="6" ry="10" transform="rotate(-18 26 30)"/><ellipse cx="50" cy="24" rx="6" ry="11"/><ellipse cx="74" cy="30" rx="6" ry="10" transform="rotate(18 74 30)"/><ellipse cx="31" cy="46" rx="5" ry="9" transform="rotate(-24 31 46)"/><ellipse cx="69" cy="46" rx="5" ry="9" transform="rotate(24 69 46)"/></g><path d="M30 78 q20 8 40 0 l0 9 q-20 8 -40 0Z" fill="#b0563f"/>'],
    glacier: ['#e8f4fb', '<path d="M8 84 L30 40 L44 58 L58 30 L74 54 L92 84Z" fill="#cfe8f5"/><path d="M58 30 L66 44 L59 50 L53 42Z M30 40 L37 52 L31 57 L25 50Z" fill="#ffffff"/><path d="M44 58 L40 84 M74 54 L78 84" stroke="#9fc6da" fill="none"/>' + gWaves(90)],
    meadow: ['#e4f2e2', gSun(16, 16, 8) + gHill('#a8c69a') + '<g><circle cx="28" cy="68" r="6" fill="#e0789a"/><circle cx="50" cy="76" r="6" fill="#f6c453"/><circle cx="72" cy="66" r="6" fill="#c95d7b"/><circle cx="86" cy="80" r="5" fill="#ffffff"/></g><path d="M28 74 v10 M50 82 v8 M72 72 v12 M86 85 v7" stroke="#4e8a4e" stroke-width="3.4"/><path d="M62 34 q6 -8 12 0 q6 -8 12 0" fill="none" stroke="#c95d7b"/>'],
    cliff: ['#e3ecf7', '<path d="M8 92 L8 26 L52 26 L44 52 L58 66 L48 92Z" fill="#b08968"/><path d="M8 26 L52 26 L48 38 L8 40Z" fill="#5da05f"/><path d="M20 52 h16 M16 70 h20" stroke="#8a6a4a" fill="none"/>' + gWaves(86) + '<path d="M66 30 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#8fa8b8"/>'],
    tide: ['#dff2f7', '<path d="M34 12 a26 26 0 1 0 12 38 A32 32 0 0 1 34 12Z" fill="#f6d67c"/>' + gWaves(64) + '<path d="M14 88 q10 -7 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#3e7cb1" stroke-width="3.4"/><path d="M70 30 l14 8 M84 30 l-14 8" stroke="#9fc6da" stroke-width="3"/>'],
    ember: ['#2c3a55', '<path d="M26 78 L74 70 M28 68 L72 79" stroke="#5b3a29" stroke-width="7"/><g fill="#f2994a"><circle cx="38" cy="62" r="5"/><circle cx="52" cy="56" r="6.4"/><circle cx="64" cy="63" r="4.6"/></g><g fill="#f6c453"><circle cx="45" cy="44" r="2.6"/><circle cx="58" cy="36" r="2.2"/><circle cx="36" cy="32" r="2"/><circle cx="68" cy="46" r="2"/></g><path d="M50 62 C54 52 60 48 58 38 C64 46 64 56 56 62Z" fill="#e4572e" opacity=".9"/>'],
    breeze: ['#e8f4fb', '<path d="M12 36 h44 a10 10 0 1 0 -10 -10 M8 54 h58 a10 10 0 1 1 -10 10 M16 72 h34" fill="none" stroke="#7fb6c9" stroke-width="4.6"/><path d="M70 24 C60 24 52 31 51 42 C62 40 69 34 70 24Z" fill="#7fbf7f"/><path d="M84 58 C76 58 70 64 69 72 C78 71 83 66 84 58Z" fill="#a8c69a"/>'],
    roots: ['#f3ead9', gTree(50, 52, 1.0) + '<path d="M8 54 h84" stroke="#7a5230" stroke-width="4"/><path d="M50 54 C46 66 38 72 28 76 M50 54 C50 68 48 78 44 88 M50 54 C54 66 62 72 72 76 M50 54 C56 64 58 76 58 88" fill="none" stroke="#a9713f" stroke-width="4"/>'],
    pearl: ['#e8f0f5', '<path d="M14 62 a38 30 0 0 1 72 0 q-36 12 -72 0Z" fill="#c9a8c0"/><path d="M14 62 a38 34 0 0 0 72 0 q-36 14 -72 0Z" fill="#e3c8da"/><circle cx="50" cy="56" r="13" fill="#ffffff"/><circle cx="45" cy="51" r="4" fill="#e8f4fb"/>' + gStars([[18, 22, 0.9], [84, 26, 1]])],
    /* ---- C2 ---- */
    labyrinth: ['#f3ead9', '<path d="M18 18 h64 v64 h-64 Z M30 30 h40 v40 h-40 Z M42 42 h18 v18 h-18" fill="none" stroke="#8a6a4a" stroke-width="5"/><path d="M18 50 h12 M70 62 h12 M50 82 v-12" stroke="#f3ead9" stroke-width="7"/><circle cx="51" cy="51" r="5" fill="#e4572e"/>'],
    eclipse: ['#2c3a55', gStars([[14, 16, 0.9], [86, 18, 1], [16, 82, 0.8], [84, 80, 0.9]]) + '<circle cx="50" cy="50" r="30" fill="#f6c453" opacity=".35"/><circle cx="50" cy="50" r="24" fill="#f6d67c"/><circle cx="58" cy="44" r="21" fill="#2c3a55"/>'],
    aurora: ['#22304a', gStars([[14, 14, 0.9], [86, 12, 1], [66, 22, 0.7]]) + '<path d="M8 44 Q30 18 52 34 T94 26 L94 44 Q70 58 48 46 T8 58Z" fill="#5fd68a" opacity=".75"/><path d="M8 58 Q32 36 54 48 T94 42 L94 54 Q68 68 46 58 T8 70Z" fill="#7fb6c9" opacity=".6"/><path d="M6 92 L30 66 L46 84 L62 64 L94 92Z" fill="#16223a"/>'],
    mosaic: ['#f3ead9', '<g stroke="#fffefa" stroke-width="2.4"><rect x="18" y="18" width="20" height="20" fill="#3e7cb1"/><rect x="40" y="18" width="20" height="20" fill="#f6c453"/><rect x="62" y="18" width="20" height="20" fill="#c95d7b"/><rect x="18" y="40" width="20" height="20" fill="#5da05f"/><rect x="40" y="40" width="20" height="20" fill="#e4572e"/><rect x="62" y="40" width="20" height="20" fill="#7c5cbf"/><rect x="18" y="62" width="20" height="20" fill="#f2994a"/><rect x="40" y="62" width="20" height="20" fill="#7fb6c9"/><rect x="62" y="62" width="20" height="20" fill="#a8c69a"/></g>'],
    quill: ['#f3ead9', '<path d="M80 10 C50 12 30 34 27 68 L20 90 L42 80 C70 74 84 44 80 10Z" fill="#ffffff"/><path d="M28 82 C44 56 60 34 78 16" fill="none" stroke="#c9a877"/><ellipse cx="76" cy="80" rx="13" ry="9" fill="#2c3a55"/><path d="M66 76 h20" stroke="#7fb6c9" stroke-width="3.4"/>'],
    constellation: ['#22304a', '<path d="M18 74 L34 52 L48 60 L60 36 L78 28 L86 44" fill="none" stroke="#7fb6c9" stroke-width="2.6" stroke-dasharray="5 5"/>' + gStars([[18, 74, 1.2], [34, 52, 1.4], [48, 60, 1.1], [60, 36, 1.5], [78, 28, 1.2], [86, 44, 1], [14, 22, 0.8], [88, 78, 0.9]]) ],
    hourglass: ['#f3ead9', '<path d="M32 12 h36 M32 88 h36" stroke="#a9713f" stroke-width="6"/><path d="M36 16 C36 36 46 42 50 50 C54 42 64 36 64 16Z" fill="#cfe8f5"/><path d="M36 84 C36 64 46 58 50 50 C54 58 64 64 64 84Z" fill="#cfe8f5"/><path d="M42 24 q8 8 16 0 q-3 10 -8 14 q-5 -4 -8 -14Z" fill="#f6c453"/><path d="M38 82 q12 -10 24 0Z" fill="#f6c453"/><path d="M50 50 v14" stroke="#d99a26" stroke-width="2.6"/>'],
    willow: ['#e4f2e2', '<path d="M50 88 C48 70 48 58 50 44" fill="none" stroke="#7a5230" stroke-width="6"/><path d="M50 44 C34 40 24 52 22 74 M50 42 C42 34 34 44 34 68 M50 40 C50 30 44 40 44 64 M50 40 C56 30 62 42 60 66 M50 42 C64 36 74 48 76 72" fill="none" stroke="#5da05f" stroke-width="4.6"/>' + gWaves(90, '#9fc6da')],
    threshold: ['#f3ead9', '<rect x="30" y="12" width="40" height="78" rx="3" fill="#8a6a4a"/><path d="M36 18 L64 18 L64 90 L36 90Z" fill="#f6d67c"/><path d="M64 18 L84 28 L84 90 L64 90Z" fill="#a9713f"/><circle cx="76" cy="58" r="3" fill="#f6c453"/><path d="M14 92 h72" stroke-width="4"/>'],
    echo: ['#e8e4f5', '<path d="M12 90 L12 44 a26 26 0 0 1 52 0 L64 90Z" fill="#8a7fa8"/><path d="M24 90 L24 50 a14 14 0 0 1 28 0 L52 90Z" fill="#2c3a55"/><path d="M72 38 a18 18 0 0 1 0 26 M82 30 a28 28 0 0 1 0 42" fill="none" stroke="#7c5cbf" stroke-width="4.4"/>'],
    orchard: ['#e4f2e2', gSun(84, 15, 7) + gTree(28, 88, 0.95) + gTree(56, 90, 1.15) + gTree(82, 88, 0.85) + '<g fill="#e4572e"><circle cx="22" cy="52" r="3.2"/><circle cx="34" cy="46" r="3.2"/><circle cx="50" cy="42" r="3.4"/><circle cx="62" cy="50" r="3.4"/><circle cx="78" cy="54" r="3"/><circle cx="88" cy="48" r="3"/></g>' + gHill()],
    beacon: ['#22304a', gStars([[14, 14, 0.9], [88, 12, 0.8]]) + '<path d="M42 90 L46 40 L58 40 L62 90Z" fill="#e8e2d2"/><path d="M44.6 58 h14.8 M43.4 74 h17.2" stroke="#c95d7b" stroke-width="8"/><circle cx="52" cy="32" r="8" fill="#f6d67c"/><path d="M60 28 L92 16 M60 36 L92 46 M44 28 L14 16 M44 36 L14 46" stroke="#f6d67c" stroke-width="3.6" opacity=".75"/>' + gWaves(92, '#5b8fb0')],
    cascade: ['#dff2f7', '<path d="M6 30 L44 30 L44 52 L66 52 L66 74 L94 74 L94 92 L6 92Z" fill="#8fa8b8"/><path d="M44 30 q14 4 14 22 M66 52 q12 4 12 22" fill="none" stroke="#a8d4ea" stroke-width="9"/><path d="M14 30 h30 M50 52 h16" stroke="#ffffff" stroke-width="4"/>' + gTree(20, 32, 0.6)],
    monsoon: ['#dfe9f2', gCloud(10, 2, 1.3, '#aebfd0') + '<path d="M26 52 L14 78 M46 54 L34 80 M66 52 L54 78 M84 50 L72 74" stroke="#3e7cb1" stroke-width="4.6" fill="none"/><path d="M12 34 h40 a9 9 0 1 0 -9 -9" fill="none" stroke="#7fb6c9" stroke-width="4"/>' + gWaves(90)],
    tapestry: ['#f3ead9', '<path d="M16 14 h68" stroke="#a9713f" stroke-width="5"/><path d="M22 14 L22 78 q14 8 28 0 q14 8 28 0 L78 14Z" fill="#7c5cbf"/><path d="M22 34 q14 8 28 0 q14 8 28 0 M22 54 q14 8 28 0 q14 8 28 0" fill="none" stroke="#f6c453" stroke-width="4"/><path transform="translate(50 44) scale(1.3)" fill="#f6d67c" d="M0 -7 L2 -2 L7 -2 L3 1.4 L4.4 6.4 L0 3.4 L-4.4 6.4 L-3 1.4 L-7 -2 L-2 -2 Z"/><path d="M26 82 v7 M38 85 v7 M50 82 v7 M62 85 v7 M74 82 v7" stroke="#c95d7b" stroke-width="3.4"/>'],
    zenith: ['#fdf3d8', gSun(50, 26, 13) + '<path d="M8 92 L38 52 L52 70 L64 56 L92 92Z" fill="#8fa8b8"/><path d="M50 44 v10" stroke="#f2994a" stroke-width="4" stroke-dasharray="3 4"/>'],
    ocean: ['#dff2f7', gSun(82, 16, 8) + '<path d="M6 52 q11 -12 22 0 t22 0 t22 0 t22 0 l0 40 L6 92Z" fill="#3e7cb1"/><path d="M6 66 q11 -10 22 0 t22 0 t22 0 t22 0" fill="none" stroke="#a8d4ea" stroke-width="4"/><path d="M18 34 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#8fa8b8"/>'],
    village: ['#e4f2e2', gSun(16, 15, 7) + '<path d="M12 88 L12 58 L30 44 L48 58 L48 88Z" fill="#f2d492"/><path d="M8 60 L30 42 L52 60" fill="none" stroke-width="4.4"/><path d="M54 88 L54 64 L70 52 L86 64 L86 88Z" fill="#f7e3c3"/><path d="M50 66 L70 50 L90 66" fill="none" stroke-width="4.4"/><path d="M25 88 L25 70 L36 70 L36 88Z M65 88 L65 74 L75 74 L75 88Z" fill="#a9713f"/>' + gHill()],
    backpack: ['#fdeeda', '<path d="M30 88 L30 38 a20 20 0 0 1 40 0 L70 88Z" fill="#c95d7b"/><path d="M42 24 a8 8 0 0 1 16 0" fill="none" stroke-width="4.4"/><rect x="40" y="58" width="20" height="20" rx="5" fill="#e0789a"/><path d="M30 48 h40" stroke="#a34a64" stroke-width="4.4"/><circle cx="50" cy="68" r="3.4" fill="#f6c453"/>'],
    ticket: ['#fdf3d8', '<path d="M14 34 h72 v14 a8 8 0 0 0 0 16 v14 h-72 v-14 a8 8 0 0 0 0 -16Z" fill="#f6d67c" transform="rotate(-6 50 56)"/><path d="M62 36 v40" stroke="#d99a26" stroke-dasharray="4 5" transform="rotate(-6 50 56)"/><path transform="translate(38 54) scale(1.6)" fill="#e4572e" d="M0 -7 L2 -2 L7 -2 L3 1.4 L4.4 6.4 L0 3.4 L-4.4 6.4 L-3 1.4 L-7 -2 L-2 -2 Z"/>'],
    passport: ['#e3ecf7', '<rect x="28" y="12" width="44" height="76" rx="6" fill="#2c4a73"/><circle cx="50" cy="42" r="14" fill="none" stroke="#f6c453" stroke-width="3.4"/><path d="M36 42 h28 M50 28 c6 8 6 20 0 28 c-6 -8 -6 -20 0 -28" fill="none" stroke="#f6c453" stroke-width="2.6"/><path d="M38 70 h24 M42 78 h16" stroke="#f6d67c" stroke-width="3.6"/>'],
    owl: ['#ece7f7', '<ellipse cx="50" cy="54" rx="27" ry="32" fill="#8a6a9e"/><path d="M28 34 l-4 -14 l16 8 M72 34 l4 -14 l-16 8" fill="#8a6a9e"/><circle cx="39" cy="46" r="10" fill="#ffffff"/><circle cx="61" cy="46" r="10" fill="#ffffff"/><circle cx="39" cy="46" r="4" fill="' + INK + '"/><circle cx="61" cy="46" r="4" fill="' + INK + '"/><path d="M46 58 h8 l-4 6Z" fill="#f6c453"/><path d="M36 76 q14 8 28 0" fill="none" stroke="#6e5482"/><path d="M24 88 h52" stroke="#7a5230" stroke-width="4.4"/>'],
    lion: ['#fdf0d5', '<circle cx="50" cy="50" r="34" fill="#d97a2b"/><circle cx="50" cy="52" r="23" fill="#f2c094"/><circle cx="42" cy="48" r="2.8" fill="' + INK + '"/><circle cx="58" cy="48" r="2.8" fill="' + INK + '"/><path d="M45 58 h10 l-5 6Z" fill="#b0563f"/><path d="M50 64 q0 6 -8 5 M50 64 q0 6 8 5" fill="none"/><path d="M28 30 q4 6 2 12 M72 30 q-4 6 -2 12 M50 18 v10" stroke="#b0563f" fill="none"/>'],
    silence: ['#2c3a55', gStars([[18, 18, 0.9], [84, 22, 1]]) + '<path d="M36 14 a28 28 0 1 0 12 40 A34 34 0 0 1 36 14Z" fill="#f6d67c"/><text x="66" y="66" font-family="Manrope,Arial,sans-serif" font-size="17" font-weight="800" fill="#a8c8e8">z</text><text x="76" y="52" font-family="Manrope,Arial,sans-serif" font-size="13" font-weight="800" fill="#a8c8e8">z</text><text x="84" y="40" font-family="Manrope,Arial,sans-serif" font-size="10" font-weight="800" fill="#a8c8e8">z</text>'],
    freedom: ['#e8f4fb', '<path d="M30 88 L30 44 a20 20 0 0 1 40 0 L70 88" fill="none" stroke="#8fa8b8" stroke-width="3.6"/><path d="M42 88 L42 30 M58 88 L58 30" stroke="#b8c9d4" stroke-width="3"/><path d="M70 44 L88 34 L88 88 L70 88Z" fill="none" stroke="#8fa8b8" stroke-width="3.6"/><path d="M44 52 C48 40 60 34 70 38 L84 30 L76 42 C78 54 68 62 56 60 C50 59 45 57 44 52Z" fill="#3e9bc4"/><circle cx="68" cy="43" r="2.4" fill="' + INK + '"/>'],
    memory: ['#f3ead9', '<rect x="18" y="22" width="52" height="44" rx="4" fill="#ffffff" transform="rotate(-6 44 44)"/><rect x="24" y="28" width="40" height="28" fill="#cfe8f5" transform="rotate(-6 44 44)"/><circle cx="36" cy="38" r="5" fill="#f6c453"/><path d="M24 56 l14 -12 l10 8 l8 -6 l8 10Z" fill="#5da05f" transform="rotate(-6 44 44)"/><path d="M58 66 q14 -8 24 2 q-6 14 -20 12Z" fill="#f2a7bb"/>'],
    journey: ['#fdf0d5', gSun(78, 18, 9) + '<path d="M30 96 L46 40 L54 40 L70 96Z" fill="#8a9a8e"/><path d="M50 88 v-9 M50 70 v-9 M50 54 v-7" stroke="#f6d67c" stroke-width="3.6"/>' + gTree(16, 76, 0.9) + '<path d="M64 44 L64 26" stroke-width="3.4"/><path d="M64 26 l14 4 l-14 5Z" fill="#e4572e"/>' + gHill()],
    lotus: ['#e8f4fb', '<path d="M50 30 C58 44 58 58 50 70 C42 58 42 44 50 30Z" fill="#f2a7bb"/><path d="M28 44 C42 46 50 56 50 70 C36 68 27 58 28 44Z" fill="#e0789a"/><path d="M72 44 C58 46 50 56 50 70 C64 68 73 58 72 44Z" fill="#e0789a"/><path d="M14 62 C28 58 42 64 50 72 C58 64 72 58 86 62 C78 78 64 84 50 84 C36 84 22 78 14 62Z" fill="#c95d7b"/>' + gWaves(90, '#9fc6da')],
    bubble: ['#e8f4fb', '<circle cx="44" cy="48" r="27" fill="#cfe8f5" opacity=".65"/><path d="M30 36 a18 18 0 0 1 12 -10" fill="none" stroke="#ffffff" stroke-width="5"/><circle cx="76" cy="30" r="11" fill="#cfe8f5" opacity=".65"/><circle cx="72" cy="74" r="8" fill="#cfe8f5" opacity=".65"/><circle cx="24" cy="82" r="6" fill="#cfe8f5" opacity=".65"/>'],
    fog: ['#e8ecef', '<path d="M14 40 h56 a12 12 0 1 0 -12 -12 M8 58 h72 a12 12 0 1 1 -12 12 M18 76 h48" fill="none" stroke="#aebfd0" stroke-width="5.4"/><circle cx="82" cy="22" r="9" fill="#f6d67c" opacity=".55"/>'],
    radiance: ['#fdf3d8', gSun(50, 50, 19) + '<circle cx="50" cy="50" r="27" fill="none" stroke="#f6c453" stroke-width="3" stroke-dasharray="3 7"/>'],
    solitude: ['#fdeeda', gSun(20, 20, 9) + gHill('#c3cdb9') + gTree(62, 86, 1.15, '#5da05f')],
    tempest: ['#dfe9f2', gCloud(14, 2, 1.25, '#8fa8b8') + '<path d="M52 44 L40 68 h11 L42 90 L66 60 h-12 L62 44Z" fill="#f6c453"/>' + gWaves(88)],
    /* ---- extras pra palavra do dia / vocabulário comum ---- */
    bread: ['#fdeeda', '<path d="M18 58 a32 24 0 0 1 64 0 l0 18 a6 6 0 0 1 -6 6 L24 82 a6 6 0 0 1 -6 -6Z" fill="#d9a05b"/><path d="M34 46 q6 6 2 12 M50 42 q6 6 2 12 M66 46 q6 6 2 12" fill="none" stroke="#a9713f"/>'],
    coffee: ['#f3ead9', '<path d="M24 38 L76 38 L71 84 Q70 89 64 89 L36 89 Q30 89 29 84Z" fill="#ffffff"/><path d="M76 48 q15 2 12 14 q-3 11 -15 9" fill="none" stroke-width="5"/><ellipse cx="50" cy="38" rx="26" ry="6" fill="#8a5a33"/><path d="M40 26 q-4 -7 0 -13 M56 26 q-4 -7 0 -13" fill="none" stroke="#b08968" stroke-width="3.4"/>'],
    cat: ['#fdeeda', '<circle cx="50" cy="54" r="27" fill="#f2994a"/><path d="M30 38 L26 16 L46 28 M70 38 L74 16 L54 28" fill="#f2994a"/><path d="M33 34 L31 23 L42 29 M67 34 L69 23 L58 29" fill="#f2a7bb"/><circle cx="41" cy="52" r="3" fill="' + INK + '"/><circle cx="59" cy="52" r="3" fill="' + INK + '"/><path d="M47 61 h6 l-3 4Z" fill="#c95d7b"/><path d="M50 65 q0 5 -7 4 M50 65 q0 5 7 4 M18 58 h14 M20 68 l13 -3 M82 58 H68 M80 68 l-13 -3" fill="none"/>'],
    school: ['#e3ecf7', '<path d="M18 88 L18 44 L82 44 L82 88Z" fill="#f2d492"/><path d="M12 46 L50 24 L88 46Z" fill="#b0563f"/><rect x="42" y="62" width="16" height="26" fill="#a9713f"/><rect x="26" y="54" width="11" height="11" fill="#bcd9ea"/><rect x="63" y="54" width="11" height="11" fill="#bcd9ea"/><path d="M50 24 L50 12" stroke-width="3.4"/><path d="M50 12 l13 4 l-13 5Z" fill="#3e7cb1"/><circle cx="50" cy="52" r="5" fill="#fffefa"/>'],
    city: ['#e3ecf7', gSun(16, 15, 7) + '<rect x="14" y="42" width="20" height="48" fill="#8fa8b8"/><rect x="38" y="24" width="24" height="66" fill="#5b7a99"/><rect x="66" y="50" width="20" height="40" fill="#a8bcc9"/><g fill="#f6d67c"><rect x="44" y="32" width="5" height="6"/><rect x="53" y="32" width="5" height="6"/><rect x="44" y="44" width="5" height="6"/><rect x="53" y="56" width="5" height="6"/><rect x="19" y="50" width="5" height="6"/><rect x="71" y="58" width="5" height="6"/></g>'],
    river: ['#dff2f7', gTree(16, 52, 0.8) + gTree(86, 46, 0.7) + '<path d="M38 12 C30 34 62 44 54 66 C48 80 56 88 54 96 L86 96 C84 76 70 66 76 44 C80 28 72 18 74 12Z" fill="#a8d4ea"/><path d="M56 24 q-4 14 8 24 M60 66 q-4 10 2 18" fill="none" stroke="#ffffff" stroke-width="3.6"/>'],
    road: ['#e8f2e8', gSun(84, 15, 7) + '<path d="M38 96 L47 34 L53 34 L62 96Z" fill="#6b7a72"/><path d="M50 88 v-8 M50 70 v-8 M50 54 v-7 M50 42 v-5" stroke="#f6d67c" stroke-width="3.6"/>' + gTree(18, 70, 0.85) + gTree(84, 64, 0.75) + gHill()],
    window: ['#e8f0f5', '<rect x="24" y="12" width="52" height="64" rx="4" fill="#a9713f"/><rect x="30" y="18" width="40" height="52" fill="#cfe8f5"/><path d="M50 18 v52 M30 44 h40" stroke="#a9713f" stroke-width="4.6"/><circle cx="61" cy="30" r="6" fill="#f6c453"/><path d="M30 62 q10 -12 20 -4 q10 -10 20 0 l0 12 L30 70Z" fill="#a8c69a"/><path d="M18 82 h64" stroke="#a9713f" stroke-width="5"/>'],
    chair: ['#f3ead9', '<path d="M32 12 L32 52 L68 52 L68 12" fill="none" stroke="#a9713f" stroke-width="6"/><path d="M32 28 h36 M32 40 h36" stroke="#c98d54" stroke-width="5"/><rect x="26" y="52" width="48" height="9" rx="3" fill="#b0563f"/><path d="M32 61 L30 88 M68 61 L70 88" stroke="#a9713f" stroke-width="5.4"/>'],
    table: ['#f3ead9', '<rect x="12" y="38" width="76" height="10" rx="3" fill="#a9713f"/><path d="M22 48 L20 88 M78 48 L80 88" stroke="#8a5a33" stroke-width="6"/><ellipse cx="50" cy="32" rx="16" ry="6" fill="#ffffff"/><circle cx="44" cy="29" r="4" fill="#e4572e"/><circle cx="54" cy="28" r="4" fill="#f2994a"/>'],
    morning: ['#fdf0d5', '<path d="M24 72 a26 26 0 0 1 52 0Z" fill="#f6c453"/><path d="M50 30 v-9 M28 40 l-7 -7 M72 40 l7 -7" stroke="#f2994a" stroke-width="4.4"/>' + gHill('#b7d3a8') + '<path d="M18 26 q5 -5 10 0 q5 -5 10 0" fill="none" stroke="#8fa8b8"/>'],
    happy: ['#fdf3d8', '<circle cx="50" cy="50" r="34" fill="#f6d67c"/><circle cx="38" cy="44" r="3.4" fill="' + INK + '"/><circle cx="62" cy="44" r="3.4" fill="' + INK + '"/><path d="M34 58 q16 16 32 0" fill="none" stroke-width="4.6"/><circle cx="30" cy="56" r="5" fill="#f2a7bb" opacity=".8"/><circle cx="70" cy="56" r="5" fill="#f2a7bb" opacity=".8"/>'],
    friend: ['#e8f4fb', '<circle cx="36" cy="38" r="14" fill="#f2c094"/><path d="M22 36 a14 14 0 0 1 28 0 l0 -5 a14 11 0 0 0 -28 0Z" fill="#5b3a29"/><path d="M18 86 q3 -24 18 -24 q15 0 18 24Z" fill="#3e7cb1"/><circle cx="66" cy="38" r="14" fill="#c98d64"/><path d="M52 34 a14 14 0 0 1 28 0 l2 14 l-8 0 l-1 -10 l-14 0 l-1 10 l-8 0Z" fill="' + INK + '"/><path d="M48 86 q3 -24 18 -24 q15 0 18 24Z" fill="#c95d7b"/><circle cx="31" cy="38" r="1.9" fill="' + INK + '"/><circle cx="41" cy="38" r="1.9" fill="' + INK + '"/><path d="M31 45 q5 4 10 0" fill="none"/><circle cx="61" cy="38" r="1.9" fill="' + INK + '"/><circle cx="71" cy="38" r="1.9" fill="' + INK + '"/><path d="M61 45 q5 4 10 0" fill="none"/>'],
    work: ['#e3ecf7', '<rect x="16" y="36" width="68" height="46" rx="8" fill="#a9713f"/><path d="M16 54 h68" stroke="#8a5a33" stroke-width="4.6"/><rect x="42" y="49" width="16" height="11" rx="3" fill="#f6c453"/><path d="M38 36 v-7 a6 6 0 0 1 6 -6 h12 a6 6 0 0 1 6 6 v7" fill="none" stroke-width="4.6"/>'],
    water: ['#dff2f7', '<path d="M50 12 C50 12 24 44 24 62 a26 26 0 0 0 52 0 C76 44 50 12 50 12Z" fill="#7fb6c9"/><path d="M38 60 a13 13 0 0 0 10 14" fill="none" stroke="#ffffff" stroke-width="4.4"/>'],
    egg: ['#fdf3d8', '<ellipse cx="50" cy="56" rx="30" ry="24" fill="#ffffff"/><circle cx="50" cy="56" r="13" fill="#f6c453"/><circle cx="45" cy="51" r="3.6" fill="#f6d67c"/>'],
    cheese: ['#fdf3d8', '<path d="M14 72 L86 40 L86 72 a6 6 0 0 1 -6 6 L20 78 a6 6 0 0 1 -6 -6Z" fill="#f6c453"/><circle cx="36" cy="66" r="6" fill="#e8b84b"/><circle cx="60" cy="60" r="8" fill="#e8b84b"/><circle cx="74" cy="70" r="4.6" fill="#e8b84b"/>'],
    milk: ['#e8f0f5', '<path d="M36 26 L50 12 L64 26 L64 88 L36 88Z" fill="#ffffff"/><path d="M36 26 L64 26 L64 44 L36 44Z" fill="#7fb6c9"/><path d="M50 12 L50 26" stroke-width="3.4"/><circle cx="50" cy="64" r="10" fill="#dff2f7"/><path d="M50 57 c0 0 -6 7 -6 11 a6 6 0 0 0 12 0 c0 -4 -6 -11 -6 -11Z" fill="#7fb6c9"/>']
  };
  var DRAW_SYNONYM = {
    breakfast: 'bread', lunch: 'table', dinner: 'table', tea: 'cup', juice: 'cup',
    hello: 'happy', thanks: 'heart', please: 'heart', family: 'friend', mother: 'friend',
    father: 'friend', sister: 'friend', brother: 'friend', teacher: 'book', student: 'book',
    kitchen: 'table', bedroom: 'house', bathroom: 'house', living: 'house', garden2: 'garden',
    travel: 'plane', journey: 'plane', beach2: 'beach', weather: 'forecast', time: 'clock',
    money2: 'money', present: 'gift', photo: 'camera', nature: 'leaf', world: 'environment',
    worldwide: 'environment', software: 'laptop', device: 'phone', idea2: 'idea',
    sleep: 'moon', night: 'moon', day: 'sun', morning2: 'morning', food: 'bread',
    fruit: 'apple', vegetable: 'leaf', animal: 'dog', pet: 'cat', music2: 'music',
    song: 'music', story: 'book', word: 'book', question: 'idea', answer: 'idea',
    happy2: 'happy', love: 'heart', home: 'house', room: 'window', door: 'threshold',
    street: 'road', town: 'city', village: 'house', country: 'environment', sea: 'waves',
    ocean: 'waves', wave: 'waves', sky: 'cloud', wind: 'breeze', storm: 'monsoon',
    winter: 'snow', summer: 'sun', spring: 'blossom', autumn: 'leaf', fall: 'leaf'
  };
  function drawKeyFor(word) {
    var w = String(word || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, '').trim();
    if (DRAW[w]) return w;
    if (DRAW_SYNONYM[w] && DRAW[DRAW_SYNONYM[w]]) return DRAW_SYNONYM[w];
    var parts = w.split(/\s+/);
    for (var i = 0; i < parts.length; i++) {
      if (DRAW[parts[i]]) return parts[i];
      if (DRAW_SYNONYM[parts[i]] && DRAW[DRAW_SYNONYM[parts[i]]]) return DRAW_SYNONYM[parts[i]];
    }
    return null;
  }
  /* Fallback bonito: etiqueta rabiscada com a inicial da palavra, estrelas
     e caminho tracejado — nunca um símbolo aleatório sem relação. */
  function fallbackDraw(word) {
    var letter = (String(word || '?').trim().charAt(0) || '?').toUpperCase();
    var hues = ['#fde8e0', '#e3ecf7', '#e4f2e2', '#fdf3d8', '#fdeef2', '#ece7f7'];
    var bg = hues[hashStr(word) % hues.length];
    return [bg,
      '<path d="M14 84 Q34 60 50 74 T88 30" fill="none" stroke="#b8c4ae" stroke-width="3.4" stroke-dasharray="2 8" stroke-linecap="round"/>' +
      '<rect x="28" y="22" width="44" height="52" rx="9" fill="#fffefa" transform="rotate(-4 50 48)"/>' +
      '<circle cx="50" cy="32" r="4.6" fill="none" stroke="#c95d7b" stroke-width="3.4"/>' +
      '<text x="50" y="66" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="34" font-weight="800" fill="#526c58">' + escH(letter) + '</text>' +
      gStars([[16, 20, 0.9], [86, 78, 1]])];
  }
  function drawSvg(word, cls) {
    var key = drawKeyFor(word);
    var d = key ? DRAW[key] : fallbackDraw(word);
    return '<svg class="cx-draw ' + (cls || '') + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<rect x="2" y="2" width="96" height="96" rx="18" fill="' + d[0] + '"/>' +
      '<g fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      d[1] + '</g></svg>';
  }

  /* ======================================================================
     3) MEMÓRIA — desenho que representa a palavra + nome em inglês.
        Mantém ids/classes/mecânica da v38 (.mem-card/.mem-inner/.mem-back/
        .mem-front/.open/.matched, #memBoard/#memMsg/#memTime/#memMoves/
        #memFound/#memScore, embaralhar animado, pontos e bônus de tempo).
        Pools novos: a palavra É a coisa desenhada (antes: avião=TRAVEL,
        guarda-sol=BEACH, lâmpada=IDEA — símbolo sem relação direta).
        B2/C1/C2 ganham vocabulário próprio (antes caíam no pool do B1).
     ====================================================================== */
  var MEM_POOLS = {
    A1: [['apple', 'APPLE', 'maçã'], ['house', 'HOUSE', 'casa'], ['dog', 'DOG', 'cachorro'],
      ['book', 'BOOK', 'livro'], ['sun', 'SUN', 'sol'], ['car', 'CAR', 'carro'],
      ['fish', 'FISH', 'peixe'], ['key', 'KEY', 'chave'], ['tree', 'TREE', 'árvore'],
      ['cup', 'CUP', 'xícara'], ['bird', 'BIRD', 'pássaro'], ['star', 'STAR', 'estrela'],
      ['heart', 'HEART', 'coração'], ['music', 'MUSIC', 'música']],
    A2: [['plane', 'PLANE', 'avião'], ['boat', 'BOAT', 'barco'], ['clock', 'CLOCK', 'relógio'],
      ['phone', 'PHONE', 'celular'], ['gift', 'GIFT', 'presente'], ['flower', 'FLOWER', 'flor'],
      ['moon', 'MOON', 'lua'], ['rain', 'RAIN', 'chuva'], ['beach', 'BEACH', 'praia'],
      ['snow', 'SNOW', 'neve'], ['fire', 'FIRE', 'fogo'], ['camera', 'CAMERA', 'câmera'],
      ['train', 'TRAIN', 'trem'], ['money', 'MONEY', 'dinheiro'], ['mountain', 'MOUNTAIN', 'montanha'],
      ['leaf', 'LEAF', 'folha']],
    B1: [['harbor', 'HARBOR', 'porto'], ['schedule', 'SCHEDULE', 'cronograma'], ['laptop', 'LAPTOP', 'notebook'],
      ['celebration', 'CELEBRATION', 'celebração'], ['blossom', 'BLOSSOM', 'florada'], ['midnight', 'MIDNIGHT', 'meia-noite'],
      ['forecast', 'FORECAST', 'previsão do tempo'], ['summit', 'SUMMIT', 'cume'], ['currency', 'CURRENCY', 'moeda (dinheiro)'],
      ['portrait', 'PORTRAIT', 'retrato'], ['railway', 'RAILWAY', 'ferrovia'], ['shelter', 'SHELTER', 'abrigo'],
      ['snowfall', 'SNOWFALL', 'queda de neve'], ['bonfire', 'BONFIRE', 'fogueira'], ['idea', 'IDEA', 'ideia'],
      ['achievement', 'ACHIEVEMENT', 'conquista'], ['headline', 'HEADLINE', 'manchete'],
      ['environment', 'ENVIRONMENT', 'meio ambiente']],
    B2: [['lighthouse', 'LIGHTHOUSE', 'farol'], ['waterfall', 'WATERFALL', 'cachoeira'], ['rainbow', 'RAINBOW', 'arco-íris'],
      ['volcano', 'VOLCANO', 'vulcão'], ['camping', 'CAMPING', 'acampamento'], ['bakery', 'BAKERY', 'padaria'],
      ['library', 'LIBRARY', 'biblioteca'], ['museum', 'MUSEUM', 'museu'], ['bridge', 'BRIDGE', 'ponte'],
      ['island', 'ISLAND', 'ilha'], ['forest', 'FOREST', 'floresta'], ['desert', 'DESERT', 'deserto'],
      ['castle', 'CASTLE', 'castelo'], ['market', 'MARKET', 'mercado'], ['garden', 'GARDEN', 'jardim'],
      ['bicycle', 'BICYCLE', 'bicicleta'], ['guitar', 'GUITAR', 'violão'], ['ocean', 'OCEAN', 'oceano'],
      ['village', 'VILLAGE', 'vilarejo'], ['river', 'RIVER', 'rio'], ['backpack', 'BACKPACK', 'mochila'],
      ['ticket', 'TICKET', 'passagem'], ['passport', 'PASSPORT', 'passaporte']],
    C1: [['horizon', 'HORIZON', 'horizonte'], ['shadow', 'SHADOW', 'sombra'], ['mirror', 'MIRROR', 'espelho'],
      ['ladder', 'LADDER', 'escada'], ['anchor', 'ANCHOR', 'âncora'], ['feather', 'FEATHER', 'pena'],
      ['candle', 'CANDLE', 'vela'], ['compass', 'COMPASS', 'bússola'], ['harvest', 'HARVEST', 'colheita'],
      ['glacier', 'GLACIER', 'geleira'], ['meadow', 'MEADOW', 'campo florido'], ['cliff', 'CLIFF', 'penhasco'],
      ['tide', 'TIDE', 'maré'], ['ember', 'EMBER', 'brasa'], ['breeze', 'BREEZE', 'brisa'],
      ['roots', 'ROOTS', 'raízes'], ['pearl', 'PEARL', 'pérola'], ['owl', 'WISDOM', 'sabedoria'],
      ['lion', 'COURAGE', 'coragem'], ['silence', 'SILENCE', 'silêncio'], ['freedom', 'FREEDOM', 'liberdade'],
      ['memory', 'MEMORY', 'memória'], ['journey', 'JOURNEY', 'jornada']],
    C2: [['labyrinth', 'LABYRINTH', 'labirinto'], ['eclipse', 'ECLIPSE', 'eclipse'], ['aurora', 'AURORA', 'aurora'],
      ['mosaic', 'MOSAIC', 'mosaico'], ['quill', 'QUILL', 'pena de escrever'], ['constellation', 'CONSTELLATION', 'constelação'],
      ['hourglass', 'HOURGLASS', 'ampulheta'], ['willow', 'WILLOW', 'salgueiro'], ['threshold', 'THRESHOLD', 'soleira / limiar'],
      ['echo', 'ECHO', 'eco'], ['orchard', 'ORCHARD', 'pomar'], ['beacon', 'BEACON', 'farol de sinalização'],
      ['cascade', 'CASCADE', 'cascata'], ['monsoon', 'MONSOON', 'monção'], ['tapestry', 'TAPESTRY', 'tapeçaria'],
      ['zenith', 'ZENITH', 'zênite'], ['lotus', 'SERENITY', 'serenidade'], ['bubble', 'EPHEMERAL', 'efêmero'],
      ['fog', 'OBLIVION', 'esquecimento'], ['radiance', 'RADIANCE', 'resplendor'],
      ['solitude', 'SOLITUDE', 'solidão'], ['tempest', 'TEMPEST', 'tempestade']]
  };
  function cxMemLevel() {
    var lv = hasState() ? state.level : 'A1';
    return MEM_POOLS[lv] ? lv : 'A1';
  }
  function cxMemDefaultPairs() {
    var lv = cxMemLevel();
    return lv === 'A1' ? 6 : lv === 'A2' ? 9 : lv === 'B1' ? 12 :
      lv === 'B2' ? 15 : lv === 'C1' ? 18 : 21;
  }
  function memCardFront(c) {
    if (c.kind === 'icon') {
      return '<span class="cx-mem-pic">' + drawSvg(c.icon) + '</span>' +
        '<b class="cx-mem-name' + (c.word.length > 8 ? ' cx-long' : '') + '">' + escH(c.word) + '</b>' +
        '<small class="cx-mem-pt">' + escH(c.pt) + '</small>';
    }
    return '<span class="cx-mem-mini">' + drawSvg(c.icon) + '</span>' +
      '<b class="cx-mem-word' + (c.word.length > 8 ? ' cx-long' : '') + '">' + escH(c.word) + '</b>' +
      '<small class="cx-mem-pt">' + escH(c.pt) + '</small>';
  }
  function cxStartMemory(pairs) {
    try { clearInterval(memTimer); } catch (e) {}
    var pool = MEM_POOLS[cxMemLevel()] || MEM_POOLS.A1;
    pairs = Math.max(3, Math.min(pairs || cxMemDefaultPairs(), pool.length));
    var chosen = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, pairs);
    var cards = [];
    chosen.forEach(function (p) {
      cards.push({ id: p[1], kind: 'icon', icon: p[0], word: p[1], pt: p[2] });
      cards.push({ id: p[1], kind: 'word', icon: p[0], word: p[1], pt: p[2] });
    });
    cards.sort(function () { return Math.random() - 0.5; });
    try {
      memState = { pairs: pairs, cards: cards, open: [], found: 0, moves: 0, score: 0, seconds: 0, lock: true };
    } catch (e) { return; }
    var board = q('#memBoard'); if (!board) return;
    board.style.setProperty('--mem-cols', pairs <= 6 ? 4 : 6);
    board.classList.add('cx-mem-board');
    board.classList.toggle('cx-cols-6', pairs > 12);
    var arara = '';
    try {
      if (typeof EMBEDDED_IMGS !== 'undefined' && EMBEDDED_IMGS['arara.png']) arara = EMBEDDED_IMGS['arara.png'];
    } catch (e) {}
    board.innerHTML = cards.map(function (c, i) {
      return '<button class="mem-card cx-mem-card" data-i="' + i + '" aria-label="Carta virada">' +
        '<span class="mem-inner"><span class="mem-back cx-mem-back">' +
        (arara ? '<img src="' + arara + '" alt="" aria-hidden="true">' : '<span class="cx-mem-back-star">✦</span>') +
        '<small>Trilha</small></span>' +
        '<span class="mem-front cx-mem-front cx-mem-kind-' + c.kind + '">' + memCardFront(c) + '</span>' +
        '</span></button>';
    }).join('');
    var msg = q('#memMsg'); if (msg) msg.textContent = 'Embaralhando as cartas…';
    if (typeof updateMemStats === 'function') updateMemStats();
    qq('.mem-card', board).forEach(function (card) {
      card.addEventListener('click', function () { cxFlipCard(card); });
    });
    /* embaralhar animado mantido: cartas nascem empilhadas e voam */
    var reduced = document.body.classList.contains('no-motion') ||
      (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var els = qq('.mem-card', board);
    if (reduced || !els.length) {
      memState.lock = false;
      if (msg) msg.textContent = 'Toque numa carta pra começar.';
    } else {
      var br = board.getBoundingClientRect(), cx = br.left + br.width / 2, cy = br.top + br.height / 2;
      els.forEach(function (el, i) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + (cx - (r.left + r.width / 2)) + 'px,' +
          (cy - (r.top + r.height / 2)) + 'px) rotate(' + ((i % 2 ? 1 : -1) * (8 + Math.random() * 14)) + 'deg) scale(.72)';
        el.style.zIndex = String(20 + i); el.style.transition = 'none';
      });
      void board.offsetHeight;
      els.forEach(function (el, i) {
        el.style.transition = 'transform .72s cubic-bezier(.22,1.25,.36,1) ' + (i * 38) + 'ms';
        el.style.transform = '';
      });
      setTimeout(function () {
        els.forEach(function (el) { el.style.transition = ''; el.style.zIndex = ''; });
        if (memState) {
          memState.lock = false;
          var m = q('#memMsg'); if (m) m.textContent = 'Toque numa carta pra começar.';
        }
      }, 760 + els.length * 38);
    }
    try {
      memTimer = setInterval(function () {
        if (!memState || memState.found >= memState.pairs) return;
        memState.seconds++;
        var t = q('#memTime');
        if (t) t.textContent = Math.floor(memState.seconds / 60) + ':' + String(memState.seconds % 60).padStart(2, '0');
      }, 1000);
    } catch (e) {}
  }
  function cxFlipCard(card) {
    var st;
    try { st = memState; } catch (e) { return; }
    if (!st || st.lock || card.classList.contains('open') || card.classList.contains('matched')) return;
    card.classList.add('open');
    var c0 = st.cards[Number(card.dataset.i)];
    if (c0) card.setAttribute('aria-label', c0.word + ' — ' + c0.pt);
    st.open.push(card);
    if (st.open.length < 2) return;
    st.moves++;
    var a = st.open[0], b = st.open[1];
    var ca = st.cards[Number(a.dataset.i)], cb = st.cards[Number(b.dataset.i)];
    var msg = q('#memMsg');
    if (ca.id === cb.id && ca.kind !== cb.kind) {
      a.classList.add('matched'); b.classList.add('matched');
      st.found++; st.score += 100; st.open = [];
      cxSpeakLines([['', ca.word.toLowerCase()]]);
      if (msg) msg.textContent = 'Par certo: ' + ca.word + ' = ' + ca.pt + '. +100 pontos!';
      if (st.found >= st.pairs) {
        var bonus = Math.max(0, 300 - st.seconds * 2);
        st.score += bonus;
        try { clearInterval(memTimer); } catch (e) {}
        if (msg) msg.textContent = 'Você achou todos os pares em ' + st.moves +
          ' jogadas! Bônus de tempo: +' + bonus + '. Pontuação final: ' + st.score + '.';
        var board = q('#memBoard'); if (board) board.classList.add('cx-mem-won');
      }
    } else {
      st.lock = true;
      st.score = Math.max(0, st.score - 10);
      if (msg) msg.textContent = 'Não é esse par. Memorize onde elas estão…';
      setTimeout(function () {
        a.classList.remove('open'); b.classList.remove('open');
        a.setAttribute('aria-label', 'Carta virada');
        b.setAttribute('aria-label', 'Carta virada');
        st.open = []; st.lock = false;
      }, 850);
    }
    if (typeof updateMemStats === 'function') updateMemStats();
  }
  function installMemory() {
    try {
      if (typeof MEMORY_BY_LEVEL !== 'undefined') {
        Object.keys(MEM_POOLS).forEach(function (lv) { MEMORY_BY_LEVEL[lv] = MEM_POOLS[lv]; });
      }
    } catch (e) {}
    try { memLevel = cxMemLevel; } catch (e) {}
    try { memDefaultPairs = cxMemDefaultPairs; } catch (e) {}
    try { startMemory = cxStartMemory; } catch (e) {}
    try { flipCard = cxFlipCard; } catch (e) {}
    /* Ajusta o texto da página de jogos pro jogo novo, sem tocar na
       estrutura (a v29 chama jogosPage 2× e cola a simulação embaixo). */
    try {
      if (typeof jogosPage === 'function' && !jogosPage.__correcoesV39) {
        var origJogos = jogosPage;
        var wrapped = function () {
          origJogos();
          var desc = q('#pageContent .page-heading p');
          if (desc) desc.textContent = 'Vire as cartas e junte o desenho com o nome em inglês — ' +
            'o desenho mostra a palavra de verdade. Vocabulário e dificuldade acompanham seu nível (' +
            cxMemLevel() + '). Memorize onde cada uma está!';
        };
        wrapped.__correcoesV39 = true;
        jogosPage = wrapped;
      }
    } catch (e) {}
  }

  /* ======================================================================
     4) HOME — cena viva (arara + padaria + personagens) e cards do dia.
        Mantém .goal-card (carne-a injeta a revisão espaçada nela),
        data-action="continue"/"open-next" e data-page que o site já usa.
     ====================================================================== */
  function todayKeyCx(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }
  function studyMinutesToday() {
    try {
      var sec = Number((state.studyLog || {})[todayKeyCx()]) || 0;
      return Math.floor(sec / 60);
    } catch (e) { return 0; }
  }
  function reviewDueCount() {
    try {
      if (window.CarneA && CarneA.srs && CarneA.srs.stats) {
        var s = CarneA.srs.stats();
        if (s && typeof s.due === 'number') return s.due;
      }
    } catch (e) {}
    try { return dueReviews().length; } catch (e) { return 0; }
  }
  function achievementCard() {
    try {
      if (window.CarneB && CarneB.achievements) {
        var list = CarneB.achievements() || [];
        var got = list.filter(function (a) { return a.got; });
        if (got.length) {
          var last = got[got.length - 1];
          return { title: last.title, sub: 'Conquista desbloqueada · ' + got.length +
            ' de ' + list.length, cta: 'Ver conquistas' };
        }
        var next = list.slice().sort(function (a, b) { return b.pct - a.pct; })[0];
        if (next) return { title: next.title, sub: 'Quase lá: ' + next.progLabel, cta: 'Ver conquistas' };
      }
    } catch (e) {}
    return { title: 'Primeiro passo', sub: 'Conclua a primeira aula pra desbloquear', cta: 'Começar' };
  }
  function levelBase() {
    var levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    var i = levels.indexOf(hasState() ? state.level : 'A1');
    return (i < 0 ? 0 : i) * 10;
  }
  function trailDots(next) {
    var base = levelBase(), html = '';
    for (var i = 0; i < 10; i++) {
      var u = base + i, doneLessons = 0;
      for (var l = 0; l < 10; l++) {
        try { if (state.done.indexOf(u + '-' + l) >= 0) doneLessons++; } catch (e) {}
      }
      var isCurrent = next && next.u === u;
      var cls = doneLessons >= 10 ? 'done' : isCurrent ? 'current' : doneLessons > 0 ? 'started' : 'locked';
      var label = 'Unidade ' + (i + 1) + (doneLessons >= 10 ? ' concluída' :
        isCurrent ? ' — você está aqui' : ' — ' + doneLessons + ' de 10 aulas');
      if (cls === 'locked') {
        html += '<span class="cx-dot ' + cls + '" title="' + label + '" aria-label="' + label + '">' + (i + 1) + '</span>';
      } else {
        html += '<button type="button" class="cx-dot ' + cls + '" data-action="unit" data-unit="' + u +
          '" title="' + label + '" aria-label="' + label + '">' + (doneLessons >= 10 ? '✓' : (i + 1)) + '</button>';
      }
      if (i < 9) html += '<span class="cx-dot-link' + (doneLessons >= 10 ? ' done' : '') + '" aria-hidden="true"></span>';
    }
    return html;
  }
  function cxHome() {
    var root = q('#pageContent'); if (!root) return;
    var next = null, wod = ['hello', 'olá'], streak = 0, todayDone = 0;
    try { next = firstUndone(); } catch (e) {}
    try { wod = wordOfDay(); } catch (e) {}
    try { streak = streakDays(); } catch (e) {}
    try {
      todayDone = (state.completionLog || []).filter(function (x) {
        return new Date(x.at).toDateString() === new Date().toDateString();
      }).length;
    } catch (e) {}
    var name = '';
    try { name = (state.profile && state.profile.name || '').trim(); } catch (e) {}
    var hour = new Date().getHours();
    var greet = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
    var level = hasState() ? state.level : 'A1';
    var levelLabel = level;
    try { if (typeof levelName !== 'undefined' && levelName[level]) levelLabel = level + ' · ' + levelName[level]; } catch (e) {}
    var doneLvl = 0, pct = 0;
    try { doneLvl = levelDoneCount(); } catch (e) { try { doneLvl = doneCount(); } catch (e2) {} }
    try { pct = percent(); } catch (e) { pct = Math.round(doneLvl); }
    var goalMin = hasState() ? (Number(state.minutes) || 30) : 30;
    var studied = studyMinutesToday();
    var goalPct = Math.min(100, Math.round(100 * studied / Math.max(1, goalMin)));
    var due = reviewDueCount();
    var ach = achievementCard();
    var topic = '', unitTitle = '';
    if (next) {
      try {
        unitTitle = units[next.u].title || '';
        topic = units[next.u].topics[next.l] || '';
      } catch (e) {}
    }
    var bakery = '';
    try { if (typeof BAKERY_IMG !== 'undefined' && BAKERY_IMG.shop) bakery = BAKERY_IMG.shop; } catch (e) {}
    var nextLabel = next
      ? level + ' · Unidade ' + (next.u % 10 + 1) + ' · Aula ' + (next.l + 1)
      : 'Percurso do nível concluído';
    root.innerHTML =
      '<section class="cx-hero">' +
        '<div class="cx-hero-copy">' +
          '<span class="showcase-kicker">TRILHA AO INGLÊS · ' + escH(levelLabel) + '</span>' +
          '<h1>' + greet + (name ? ', ' + escH(name) : '') + '! ' +
            (todayDone ? 'Você já avançou hoje.' : 'Vamos avançar?') + '</h1>' +
          '<p>' + (next
            ? 'Próxima parada: <b>' + escH(topic || unitTitle) + '</b>. Um passo de cada vez, inglês de verdade.'
            : 'Você fechou as aulas deste nível. Revisar mantém tudo vivo na memória.') + '</p>' +
          '<div class="cx-hero-actions">' +
            '<button class="btn btn-primary btn-large" data-action="continue">' +
              (doneLvl ? 'Continuar aprendendo' : 'Começar a aprender') + '</button>' +
            '<span class="cx-hero-meta">' + goalMin + ' min por dia · ' + streak +
              (streak === 1 ? ' dia' : ' dias') + ' de sequência</span>' +
          '</div>' +
        '</div>' +
        '<div class="cx-hero-scene" role="img" aria-label="A arara Bardou, a padaria do simulador e os personagens das aulas">' +
          (bakery
            ? '<img class="cx-scene-bakery" src="' + bakery + '" alt="">'
            : '<span class="cx-scene-bakery cx-scene-fallback">' + drawSvg('bakery') + '</span>') +
          '<img class="cx-scene-arara" src="arara.png" alt="">' +
          '<span class="cx-scene-chip cx-chip-a"><img src="foto-maya.jpg" alt=""><b>Hello!</b></span>' +
          '<span class="cx-scene-chip cx-chip-b"><img src="foto-leo.jpg" alt=""><b>Let’s practice</b></span>' +
          '<span class="cx-scene-caption">01 / SUA JORNADA</span>' +
        '</div>' +
      '</section>' +

      '<div class="cx-cards">' +
        '<article class="cx-card cx-card-continue">' +
          '<div class="cx-card-main">' +
            '<small class="extra-kicker">CONTINUE DE ONDE PAROU</small>' +
            '<b>' + escH(nextLabel) + '</b>' +
            '<small>' + escH(next ? (topic || unitTitle) : 'Revisões e jogos pra manter o ritmo') + '</small>' +
            '<div class="cx-bar"><i style="width:' + pct + '%"></i></div>' +
            '<small>' + doneLvl + ' de 100 aulas do ' + escH(level) + ' · ' + pct + '%</small>' +
          '</div>' +
          '<button class="btn btn-primary" data-action="open-next">' +
            (next ? 'Abrir aula' : 'Ver revisões') + '</button>' +
        '</article>' +

        '<article class="cx-card goal-card">' +
          '<span class="cx-card-ico">' + drawSvg('clock') + '</span>' +
          '<div class="cx-card-main">' +
            '<small class="extra-kicker">META DE HOJE</small>' +
            '<b>' + studied + ' de ' + goalMin + ' min</b>' +
            '<div class="cx-bar"><i style="width:' + goalPct + '%"></i></div>' +
            '<small>' + (goalPct >= 100 ? 'Meta batida hoje. A arara aprovou!'
              : studied > 0 ? 'Faltam ' + Math.max(0, goalMin - studied) + ' min pra bater a meta.'
              : 'Ainda não contou tempo hoje — uma aula já acende a chama.') + '</small>' +
          '</div>' +
        '</article>' +

        '<article class="cx-card">' +
          '<span class="cx-card-ico">' + drawSvg('schedule') + '</span>' +
          '<div class="cx-card-main">' +
            '<small class="extra-kicker">REVISÃO DO DIA</small>' +
            '<b>' + (due ? due + (due === 1 ? ' item esperando' : ' itens esperando') : 'Tudo em dia') + '</b>' +
            '<small>' + (due ? 'Erros, palavras e aulas na hora certa de rever.'
              : 'Nenhuma revisão vencida. Memória afiada!') + '</small>' +
          '</div>' +
          (due ? '<button class="btn btn-soft btn-small" data-page="revisoes">Revisar</button>' : '') +
        '</article>' +

        '<article class="cx-card cx-card-word">' +
          '<span class="cx-word-draw">' + drawSvg(wod[0]) + '</span>' +
          '<div class="cx-card-main">' +
            '<small class="extra-kicker">PALAVRA DO DIA</small>' +
            '<b class="cx-word-name">' + escH(wod[0]) + '</b>' +
            '<small>' + escH(wod[1] || '') + '</small>' +
          '</div>' +
          (typeof audioButton === 'function' ? audioButton(wod[0], 'Ouvir') : '') +
        '</article>' +

        '<article class="cx-card">' +
          '<span class="cx-card-ico">' + drawSvg('achievement') + '</span>' +
          '<div class="cx-card-main">' +
            '<small class="extra-kicker">CONQUISTA</small>' +
            '<b>' + escH(ach.title) + '</b>' +
            '<small>' + escH(ach.sub) + '</small>' +
          '</div>' +
          '<button class="btn btn-soft btn-small" type="button" data-cx-achievements>' + escH(ach.cta) + '</button>' +
        '</article>' +

        '<article class="cx-card">' +
          '<span class="cx-card-ico">' + drawSvg('fire') + '</span>' +
          '<div class="cx-card-main">' +
            '<small class="extra-kicker">SEQUÊNCIA</small>' +
            '<b>' + streak + (streak === 1 ? ' dia' : ' dias') + ' seguidos</b>' +
            '<small>' + (todayDone ? 'Hoje já contou. Amanhã a gente mantém.'
              : 'Faça uma aula hoje pra manter a chama acesa.') + '</small>' +
          '</div>' +
        '</article>' +
      '</div>' +

      '<section class="cx-trail">' +
        '<div class="cx-trail-head"><h2>Sua trilha no ' + escH(level) + '</h2>' +
        '<button class="text-link" data-page="aprender">Ver percurso completo</button></div>' +
        '<div class="cx-dots">' + trailDots(next) + '</div>' +
        '<p class="cx-trail-note">' + (next
          ? 'Você está na unidade ' + (next.u % 10 + 1) + (unitTitle ? ' — ' + escH(unitTitle) : '') +
            '. Uma unidade libera a próxima, sem pular de fase.'
          : 'Nível fechado! As revisões seguram o que você aprendeu.') + '</p>' +
      '</section>';
    try { if (typeof bindActions === 'function') bindActions(); } catch (e) {}
    try { if (typeof bindAudio === 'function') bindAudio(); } catch (e) {}
    var achBtn = q('[data-cx-achievements]', root);
    if (achBtn) achBtn.addEventListener('click', function () {
      try {
        if (window.CarneB && CarneB.open) { CarneB.open('conquistas'); return; }
      } catch (e) {}
      try { go('aprender'); } catch (e) {}
    });
  }
  function installHome() {
    try { home = cxHome; } catch (e) {}
  }

  /* ======================================================================
     Instalação + API pública (teste/diagnóstico)
     ====================================================================== */
  function ensureCss() {
    if (document.querySelector('link[href*="correcoes.css"]')) return;
    var src = (document.currentScript && document.currentScript.src) || '';
    var href = src ? src.replace(/correcoes\.js(\?.*)?$/, 'correcoes.css') : 'correcoes.css';
    var link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = href;
    document.head.appendChild(link);
  }
  ensureCss();
  installVoices();
  installMemory();
  installHome();
  /* Se a home antiga já foi desenhada antes deste script entrar, redesenha
     uma vez (só se o app já estiver aberto na página inicial). */
  try {
    var app = q('#app');
    if (app && !app.classList.contains('hidden') &&
        typeof currentPage !== 'undefined' && currentPage === 'inicio' &&
        q('#pageContent .home-showcase') && !q('#pageContent .cx-hero')) {
      /* via render() pra passar pelos hooks do carne-a (revisão no card) */
      if (typeof render === 'function') render(); else cxHome();
    }
  } catch (e) {}

  window.CorrecoesV39 = {
    version: '39-vozes-home-memoria',
    speakerGender: cxSpeakerGender,
    voiceGender: voiceGender,
    pickVoices: pickVoices,
    voiceForSpeaker: voiceForSpeakerCx,
    pitchFor: pitchFor,
    rateFor: rateFor,
    baseRate: baseRate,
    chunkText: chunkText,
    pauseAfter: pauseAfter,
    speakLines: cxSpeakLines,
    stopSpeak: cxStop,
    drawSvg: drawSvg,
    drawKeyFor: drawKeyFor,
    memoryPools: MEM_POOLS,
    memLevel: cxMemLevel,
    startMemory: cxStartMemory,
    flipCard: cxFlipCard,
    home: cxHome
  };
})();
