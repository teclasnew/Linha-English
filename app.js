const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// Conteúdo de cada nível: gramática e tipo de atividade
const niveis = {
  A1: ['Primeiros passos', 'verbo to be, presente simples, artigos, there is/are', 'Ouvir e apontar a imagem certa'],
  A2: ['Contar o dia', 'passado simples, presente contínuo, going to, comparativos', 'Montar a história do seu dia'],
  B1: ['Contar experiências', 'present perfect, will, 1ª condicional, modais', 'Diálogos com escolhas'],
  B2: ['Argumentar', '2ª e 3ª condicional, voz passiva, discurso indireto', 'Defender uma opinião'],
  C1: ['Nuances', 'inversão, frases clivadas, phrasal verbs avançados', 'Reescrever em outro tom'],
  C2: ['Domínio', 'registro, expressões idiomáticas, ambiguidade', 'Debater e resumir textos reais']
};

let dados = { min: 0, atual: 'A1', feitos: [], palavras: [] };
try { dados = { ...dados, ...JSON.parse(localStorage.getItem('linha') || '{}') }; } catch {}
const guardar = () => { try { localStorage.setItem('linha', JSON.stringify(dados)); } catch {} };

function navegar() {
  const id = location.hash.slice(1) || 'inicio';
  const alvo = document.getElementById(id) ? id : 'inicio';
  $$('section').forEach(s => s.classList.toggle('ativo', s.id === alvo));
  $$('nav a').forEach(a => a.classList.toggle('ativo', a.hash === '#' + alvo));
  if (alvo === 'aluno') aluno();
}
addEventListener('hashchange', navegar);

function tempos() {
  $$('#tempos button').forEach(b => b.classList.toggle('escolhido', +b.dataset.min === dados.min));
  $('#aviso').textContent = dados.min ? `Meta: ${dados.min} minutos por dia.` : '';
}
$$('#tempos button').forEach(b => b.onclick = () => { dados.min = +b.dataset.min; guardar(); tempos(); });

function mapa() {
  $('#mapa').replaceChildren(...Object.keys(niveis).map(n => {
    const b = document.createElement('button');
    b.textContent = n;
    if (dados.feitos.some(f => f.n === n)) b.className = 'feito';
    if (n === dados.atual) b.className = 'atual';
    b.onclick = () => { dados.atual = n; guardar(); mapa(); };
    return b;
  }));
  const [nome, gramatica, atividade] = niveis[dados.atual];
  $('#estacao').innerHTML = `<h3>${dados.atual}: ${nome}</h3><p><b>Gramática:</b> ${gramatica}.</p><p><b>Atividade do nível:</b> ${atividade}.</p><button class="botao">Marcar como concluída</button>`;
  $('#estacao button').onclick = () => {
    if (!dados.feitos.some(f => f.n === dados.atual)) {
      dados.feitos.push({ n: dados.atual, dia: new Date().toLocaleDateString('pt-BR') });
      guardar(); mapa();
    }
  };
}

const missoes = ['Aprender 5 palavras', 'Falar 3 frases em voz alta', 'Ouvir um áudio sem legenda', 'Escrever sobre o seu dia'];
missoes.forEach((m, i) => {
  const b = document.createElement('button');
  b.style.animationDelay = i * 0.12 + 's';
  b.innerHTML = `<span>${m}</span><span>Pendente</span>`;
  b.onclick = () => { b.classList.toggle('feito'); b.lastChild.textContent = b.classList.contains('feito') ? 'Cumprida' : 'Pendente'; };
  $('#painel').append(b);
});

$$('.discos button').forEach(b => b.onclick = () => $('#extraTexto').textContent = `${b.textContent}: atividade em construção, chega na próxima fase.`);

function lista() {
  $('#lista').replaceChildren(...dados.palavras.map(p => {
    const li = document.createElement('li');
    li.textContent = `${p.en}: ${p.pt}`;
    return li;
  }));
}
$('#salvar').onclick = async () => {
  const en = $('#palavra').value.trim();
  let pt = $('#sentido').value.trim();
  if (!en) return $('#palavra').focus();
  if (!pt) {
    try {
      const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(en)}&langpair=en|pt-BR`);
      const j = await r.json();
      if (+j.responseStatus === 200) pt = j.responseData.translatedText;
    } catch {}
  }
  if (!pt) { $('#sentido').placeholder = 'Não achei. Digite o significado.'; return $('#sentido').focus(); }
  dados.palavras.unshift({ en, pt });
  guardar(); lista();
  $('#palavra').value = $('#sentido').value = '';
};

function aluno() {
  const total = dados.feitos.length;
  $('#resumo').textContent = `Nível atual: ${dados.atual}. Estações concluídas: ${total} de 6. Palavras salvas: ${dados.palavras.length}.`;
  const pontos = [0, ...dados.feitos.map((_, i) => i + 1)];
  const xy = pontos.map((v, i) => `${20 + i * 280 / Math.max(total, 1)},${140 - v * 20}`).join(' ');
  $('#grafico').innerHTML = total
    ? `<polyline pathLength="1" points="${xy}"/>`
    : '<text x="160" y="85" text-anchor="middle">Conclua uma estação para ver sua evolução</text>';
}

tempos(); mapa(); lista(); navegar();
