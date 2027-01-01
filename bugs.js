/* v44 · correções dos bugs que Ryu viu no celular (2027-01-01).
   Carregar por último: sincroniza o menu ativo com a página real,
   devolve a página própria de Palavras, deixa o perfil claro no
   cabeçalho e põe o backup numa área própria das configurações. */
(function () {
  'use strict';
  if (window.__bugsV44) return;
  window.__bugsV44 = true;
  function q(s, r) { return (r || document).querySelector(s); }
  function qq(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function page() { try { return currentPage; } catch (e) { return ''; } }

  /* ================= 4) menu ativo = página atual, sempre =================
     Vários caminhos desenham página sem passar pelo go() (aula, prova,
     render direto), e o destaque ficava na página anterior — ex.: home
     com "Jogos" destacado. Aqui o destaque é derivado da página real
     toda vez que a tela muda. */
  var NAV_OF = {
    inicio: 'inicio', aprender: 'aprender', aula: 'aprender',
    missoes: 'missoes', revisoes: 'revisoes', prova: 'revisoes',
    vocabulario: 'vocabulario', jogos: 'jogos', simulacao: 'jogos',
    configuracoes: 'configuracoes', perfil: '', nivel: '', progresso: ''
  };
  function syncNav() {
    var target = NAV_OF[page()];
    if (target === undefined) target = '';
    qq('.nav-item[data-page]').forEach(function (b) {
      var on = b.dataset.page === target;
      if (b.classList.contains('active') !== on) b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    var av = q('.avatar');
    if (av) av.classList.toggle('nav-active', page() === 'perfil');
  }

  /* ================= 6) Palavras tem página própria =================
     O roteador antigo mandava vocabulario/progresso direto pro perfil,
     então apertar em "Palavras" abria o perfil. Agora Palavras abre o
     caderno de vocabulário; perfil fica na entrada própria do topo. */
  function goVocab() {
    try { currentPage = 'vocabulario'; } catch (e) {}
    try { render(); } catch (e) {}
    var crumb = q('#crumb'); if (crumb) crumb.textContent = 'Vocabulário';
    syncNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-page="vocabulario"]');
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    goVocab();
  }, true);

  /* perfil claro no cabeçalho: foto/iniciais + rótulo "Perfil" */
  function decorateAvatar() {
    var av = q('.avatar');
    if (!av || av.dataset.bugsProfile) return;
    var img = av.querySelector('img');
    var initials = img ? '' : (av.textContent || 'EU').trim();
    av.innerHTML = (img ? img.outerHTML
      : '<span class="avatar-initials">' + initials + '</span>') +
      '<span class="avatar-label">Perfil</span>';
    av.dataset.bugsProfile = '1';
    av.setAttribute('aria-label', 'Abrir meu perfil');
    av.title = 'Meu perfil';
  }
  /* applyProfile() reescreve o avatar: se ele apagar o rótulo, refaz */
  function watchAvatar() {
    var av = q('.avatar');
    if (!av) return;
    if (!av.querySelector('.avatar-label')) {
      delete av.dataset.bugsProfile;
      decorateAvatar();
    }
  }

  /* ================= 7) backup só nas configurações, área própria =====
     Fora da tela inicial e do perfil: some o atalho do menu do perfil
     e qualquer seção de backup fora das configurações. Dentro das
     configurações, ganha aba própria "Backup e recuperação". */
  function removeBackupOutsideSettings() {
    qq('#profilePopover [data-carne-popover]').forEach(function (b) { b.remove(); });
    if (page() !== 'configuracoes') {
      var sec = q('#carneBackup');
      if (sec) sec.remove();
    }
  }
  function injectBackupTab() {
    if (page() !== 'configuracoes') return;
    var menu = q('.settings-menu');
    var panel = q('#settingsPanel');
    var backup = q('#carneBackup');
    if (!menu || !panel) return;
    var tab = menu.querySelector('[data-bugs-tab="backup"]');
    if (!tab) {
      tab = document.createElement('button');
      tab.type = 'button';
      tab.dataset.bugsTab = 'backup';
      tab.textContent = 'Backup e recuperação';
      menu.appendChild(tab);
      tab.addEventListener('click', function () { showBackup(true); });
      qq('button[data-action="setting-tab"]', menu).forEach(function (b) {
        b.addEventListener('click', function () { showBackup(false); });
      });
    }
    if (backup && !backup.dataset.bugsHosted) {
      backup.dataset.bugsHosted = '1';
      var host = document.createElement('div');
      host.className = 'bugs-backup-host';
      host.id = 'bugsBackupHost';
      panel.parentNode.appendChild(host);
      host.appendChild(backup);
    }
    function showBackup(on) {
      var host = q('#bugsBackupHost');
      if (host) host.classList.toggle('show', on);
      panel.style.display = on ? 'none' : '';
      tab.classList.toggle('active', on);
      if (on) qq('button[data-action="setting-tab"]', menu).forEach(function (b) {
        b.classList.remove('active');
      });
    }
    window.__bugsShowBackup = showBackup;
  }

  /* ================= v45) menu inferior sempre abre a página =================
     No celular do Ryu, tocar em "Jogos" destacava o item mas a tela
     continuava na anterior (print: home com Jogos aceso) — sinal de
     render que tropeçou no meio ou clique perdido entre os vários
     handlers/observadores. Agora o toque no menu é tratado aqui, em
     captura, com conferência: se a página não trocar de verdade,
     tenta de novo; se a página de jogos quebrar, mostra uma versão
     simples e jogável em vez de deixar a tela anterior. */
  function jogosFallback() {
    var root = q('#pageContent');
    if (!root) return;
    root.innerHTML =
      '<div class="page-heading"><div><span class="eyebrow">PRATICAR BRINCANDO E VIVENDO</span>' +
      '<h1>Jogos e simulação</h1>' +
      '<p>A sala de jogos tropeçou ao abrir neste aparelho. Toque abaixo pra tentar de novo.</p></div></div>' +
      '<section class="panel"><h3>Jogo da memória e padaria</h3>' +
      '<p class="panel-sub">Seu progresso está salvo. Recarregar costuma resolver.</p>' +
      '<button type="button" class="btn btn-primary" id="jogosRetry">Abrir os jogos</button> ' +
      '<button type="button" class="btn btn-soft" id="jogosReload">Recarregar a página</button></section>';
    var retry = q('#jogosRetry');
    if (retry) retry.addEventListener('click', function () { safeGo('jogos'); });
    var reload = q('#jogosReload');
    if (reload) reload.addEventListener('click', function () { location.reload(); });
  }
  function safeGo(target) {
    if (target === 'vocabulario') { goVocab(); return; }
    try {
      go(target);
    } catch (e) {
      try { currentPage = target; render(); } catch (e2) {
        if (target === 'jogos') jogosFallback();
      }
    }
    /* confere se trocou de verdade; se o conteúdo ficou o da página
       anterior, força a renderização uma vez */
    setTimeout(function () {
      try {
        if (page() !== target) return;
        var root = q('#pageContent');
        var h1 = root && root.querySelector('h1');
        var empty = !root || !root.children.length || !h1;
        if (empty) {
          try { render(); } catch (e) { if (target === 'jogos') jogosFallback(); }
        }
      } catch (e) {}
      syncNav();
    }, 350);
    syncNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.nav-item[data-page]');
    if (!b) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    /* fecha qualquer camada que possa estar por cima do conteúdo */
    var pop = q('#profilePopover');
    if (pop) pop.classList.remove('open');
    safeGo(b.dataset.page);
  }, true);

  /* ================= observador geral (throttled) ================= */
  var scheduled = false;
  function refresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      try {
        syncNav();
        watchAvatar();
        removeBackupOutsideSettings();
        injectBackupTab();
      } catch (e) {}
    });
  }
  new MutationObserver(refresh).observe(document.documentElement,
    { childList: true, subtree: true });
  document.addEventListener('click', function () { setTimeout(refresh, 60); }, true);
  refresh();
  window.BugsV44 = { syncNav: syncNav, goVocab: goVocab };
})();
