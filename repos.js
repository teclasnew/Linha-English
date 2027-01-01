/* ===== v40 · Dicionário com áudio real + nível CEFR + "Que nível é meu texto?" =====
   Fontes gratuitas:
   - Open Dictionary API (api.opendictionary.dev) e Free Dictionary API
     (dictionaryapi.dev): definições/IPA do Wiktionary e áudios do Wikimedia
     Commons, CC BY-SA — atribuição mostrada no cartão.
   - Openjam (github.com/amirj4m/openjam, MIT) e Words-CEFR-Dataset
     (github.com/Maximax67/Words-CEFR-Dataset, MIT): nível CEFR e frequência
     em cefr-dados.js. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var LEVELS=['A1','A2','B1','B2','C1','C2'];
var LEVEL_NAME={A1:'Iniciante',A2:'Básico',B1:'Intermediário',B2:'Intermediário avançado',C1:'Avançado',C2:'Proficiente'};

function cefrInfo(word){
  if(typeof CEFR_WORDS==='undefined')return null;
  var w=String(word||'').toLowerCase().trim();
  var v=CEFR_WORDS[w];
  if(!v){var first=w.split(/[\s/]+/)[0];v=CEFR_WORDS[first];if(v)w=first;}
  if(!v)return null;
  var p=String(v).split('|');
  return{word:w,level:p[0],rank:p[1]?parseInt(p[1],10):null};
}
function freqLabel(rank){
  if(!rank)return'';
  if(rank<=500)return'muito comum — top 500';
  if(rank<=1500)return'muito comum — top 1.500';
  if(rank<=3000)return'comum — top 3.000';
  if(rank<=6000)return'razoavelmente comum';
  if(rank<=12000)return'menos comum';
  return'palavra rara';
}

/* ---------- cache local do dicionário ---------- */
var CACHE_KEY='trilhaDictCacheV1';
function cacheGet(w){try{var c=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');return c[w]||null}catch(e){return null}}
function cacheSet(w,data){try{var c=JSON.parse(localStorage.getItem(CACHE_KEY)||'{}');c[w]=data;var ks=Object.keys(c);if(ks.length>200){ks.slice(0,ks.length-200).forEach(function(k){delete c[k]})}localStorage.setItem(CACHE_KEY,JSON.stringify(c))}catch(e){}}

/* ---------- cartão da palavra ---------- */
var sheet=null,audioEl=null;
function ensureSheet(){
  if(sheet)return sheet;
  sheet=document.createElement('div');sheet.id='wordSheet';sheet.className='word-sheet hidden';
  sheet.innerHTML='<div class="word-sheet-backdrop" data-ws-close></div>'+
    '<section class="word-card" role="dialog" aria-modal="true" aria-label="Cartão da palavra">'+
    '<button type="button" class="word-card-x" data-ws-close aria-label="Fechar">×</button>'+
    '<div id="wordCardBody"></div></section>';
  document.body.appendChild(sheet);
  sheet.addEventListener('click',function(e){if(e.target.closest('[data-ws-close]'))closeSheet()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet()});
  return sheet;
}
function closeSheet(){if(sheet)sheet.classList.add('hidden');if(audioEl){audioEl.pause();audioEl=null}document.body.classList.remove('word-sheet-open')}
function openSheet(html){
  ensureSheet();$('#wordCardBody').innerHTML=html;
  sheet.classList.remove('hidden');document.body.classList.add('word-sheet-open');
}
function speakFallback(word){
  try{
    if(typeof speak==='function'){speak(word);return}
    var u=new SpeechSynthesisUtterance(word);u.lang='en-US';speechSynthesis.speak(u);
  }catch(e){}
}
function pickAudio(entry){
  var best=null,bestScore=-1;
  (entry.phonetics||[]).forEach(function(p){
    if(!p.audio)return;
    var url=p.audio,score=0;
    if(/en[-_]us/i.test(url))score+=10;
    else if(/en[-_]uk|en[-_]gb/i.test(url))score+=6;
    else if(/en[-_]au/i.test(url))score+=4;
    else score+=2;
    if(p.text)score+=1;
    if(score>bestScore){bestScore=score;best={url:url,text:p.text||'',license:p.license||null,sourceUrl:p.sourceUrl||''}}
  });
  return best;
}
function renderCard(word,data,fromCache){
  var info=cefrInfo(word);
  var chips='';
  if(info)chips+='<span class="word-chip word-chip-level">'+info.level+' · '+esc(LEVEL_NAME[info.level]||'')+'</span>';
  if(info&&info.rank)chips+='<span class="word-chip">'+esc(freqLabel(info.rank))+'</span>';
  var html='<div class="word-head"><h3>'+esc(word)+'</h3>'+(data&&data.ipa?'<span class="word-ipa">'+esc(data.ipa)+'</span>':'')+'</div>';
  if(chips)html+='<div class="word-chips">'+chips+'</div>';
  if(data&&data.audio){
    html+='<button type="button" class="btn btn-primary word-play" id="wordPlayBtn">▶ Ouvir pessoa de verdade</button>';
  }else{
    html+='<button type="button" class="btn btn-primary word-play" id="wordPlayBtn">▶ Ouvir (voz do aparelho)</button>';
    if(data)html+='<p class="word-note">Sem gravação real pra essa palavra — vai a voz do aparelho mesmo.</p>';
  }
  if(data&&data.meanings&&data.meanings.length){
    html+=data.meanings.slice(0,3).map(function(m){
      return '<div class="word-meaning"><span class="word-pos">'+esc(m.pos)+'</span><p>'+esc(m.def)+'</p>'+
        (m.example?'<small>“'+esc(m.example)+'”</small>':'')+'</div>';
    }).join('');
  }else if(!data){
    html+='<p class="word-note">Não consegui buscar a definição agora (sem internet?). O nível e a frequência acima já estão no aparelho.</p>';
  }
  html+='<p class="word-attr">Definição e áudio: Wiktionary/Wikimedia Commons (CC BY-SA)'+
    (data&&data.audioLicense?' · áudio '+esc(data.audioLicense):'')+
    ' · nível/frequência: Openjam e Words-CEFR-Dataset (MIT)'+(fromCache?' · do cache':'')+'</p>';
  openSheet(html);
  var btn=$('#wordPlayBtn');
  if(btn)btn.addEventListener('click',function(){
    if(data&&data.audio){
      if(audioEl)audioEl.pause();
      audioEl=new Audio(data.audio);
      btn.textContent='♪ tocando…';
      audioEl.onended=function(){btn.textContent='▶ Ouvir pessoa de verdade'};
      audioEl.onerror=function(){btn.textContent='▶ Ouvir (voz do aparelho)';speakFallback(word)};
      audioEl.play().catch(function(){speakFallback(word)});
    }else speakFallback(word);
  });
}
function normalizeEntry(json){
  var entry=Array.isArray(json)?json[0]:json;
  if(!entry)return null;
  var audio=pickAudio(entry);
  var ipa=entry.phonetic||(audio&&audio.text)||'';
  if(!ipa){var p=(entry.phonetics||[]).filter(function(x){return x.text})[0];ipa=p?p.text:''}
  var meanings=[];
  (entry.meanings||[]).forEach(function(m){
    var d=(m.definitions||[])[0];
    if(d)meanings.push({pos:m.partOfSpeech||'',def:d.definition||'',example:d.example||''});
  });
  return{ipa:ipa,audio:audio?audio.url:'',audioLicense:audio&&audio.license?audio.license.name:'',meanings:meanings};
}
function fetchDict(word){
  var w=encodeURIComponent(word);
  return fetch('https://api.opendictionary.dev/api/v2/entries/en/'+w)
    .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
    .catch(function(){
      return fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+w)
        .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()});
    });
}
function openWord(raw){
  var word=String(raw||'').toLowerCase().replace(/\s*\(.*?\)\s*/g,'').trim();
  if(!word)return;
  var lookup=word.split(/\s+/).length>2?word.split(/\s+/)[0]:word;
  var cached=cacheGet(lookup);
  if(cached){renderCard(lookup,cached,true);return}
  openSheet('<div class="word-head"><h3>'+esc(lookup)+'</h3></div><p class="word-note">Buscando definição e áudio real…</p>');
  fetchDict(lookup).then(function(json){
    var data=normalizeEntry(json);
    if(data)cacheSet(lookup,data);
    renderCard(lookup,data,false);
  }).catch(function(){renderCard(lookup,null,false)});
}
window.openWordCard=openWord;

/* tocar numa palavra do vocabulário/aula abre o cartão */
document.addEventListener('click',function(e){
  if(e.target.closest('button,a,input,textarea,select,.word-sheet'))return;
  var card=e.target.closest('.lesson-vocab-card,.vocab-card');
  if(card){var b=card.querySelector('b');if(b){openWord(b.textContent);return}}
  var ex=e.target.closest('.example b');
  if(ex){var t=ex.textContent.split('—')[0].trim();if(t&&t.split(/\s+/).length<=3)openWord(t)}
});

/* ---------- Que nível é meu texto? ---------- */
function analyzeText(text){
  var tokens=String(text||'').toLowerCase().match(/[a-z']+/g)||[];
  var counts={A1:0,A2:0,B1:0,B2:0,C1:0,C2:0,unknown:0};
  var seen={};
  var items=tokens.map(function(tok){
    var w=tok.replace(/^'+|'+$/g,'').replace(/'s$/,'');
    var info=cefrInfo(w);
    if(!info&&w.length>3){ /* tenta forma base simples */
      var tries=[w.replace(/ies$/,'y'),w.replace(/es$/,''),w.replace(/s$/,''),w.replace(/ing$/,'e'),w.replace(/ing$/,''),w.replace(/ed$/,'e'),w.replace(/ed$/,'')];
      for(var i=0;i<tries.length;i++){info=cefrInfo(tries[i]);if(info)break}
    }
    var lvl=info?info.level:'unknown';
    counts[lvl]++;
    if(info&&!seen[w])seen[w]=info.level;
    return{token:tok,level:lvl};
  });
  var known=tokens.length-counts.unknown;
  var weighted=0;
  LEVELS.forEach(function(l,i){weighted+=counts[l]*(i+1)});
  var avg=known?weighted/known:0;
  var overall=known?LEVELS[Math.max(0,Math.min(5,Math.round(avg)-1))]:null;
  var hard=Object.keys(seen).filter(function(w){return LEVELS.indexOf(seen[w])>=3})
    .sort(function(a,b){return LEVELS.indexOf(seen[b])-LEVELS.indexOf(seen[a])}).slice(0,24);
  return{tokens:tokens,items:items,counts:counts,known:known,overall:overall,hard:hard};
}
function levelTextPage(){
  var root=$('#pageContent');if(!root)return;
  root.innerHTML=(typeof heading==='function'?heading('FERRAMENTA','Que nível é meu texto?','Cole um texto em inglês e veja de que nível são as palavras — A1 até C2, sem sair do aparelho.'):'<h1>Que nível é meu texto?</h1>')+
  '<section class="panel level-text-panel">'+
  '<textarea id="levelTextInput" rows="7" placeholder="Cole ou escreva seu texto em inglês aqui…"></textarea>'+
  '<div class="level-text-actions"><button type="button" class="btn btn-primary" id="levelTextBtn">Analisar</button>'+
  '<button type="button" class="btn" id="levelTextExample">Usar texto de exemplo</button></div>'+
  '<div id="levelTextResult"></div>'+
  '<p class="word-attr">Níveis por palavra: Openjam e Words-CEFR-Dataset (MIT), recorte embutido no site. É uma estimativa pelo vocabulário — gramática e fluidez contam também.</p></section>';
  var input=$('#levelTextInput');
  $('#levelTextExample').addEventListener('click',function(){
    input.value='I wake up early and drink coffee with my family. Yesterday we went to the market to buy bread and cheese. Although the weather was terrible, we decided to walk because the bus was late. The government should invest in better public transport to reduce pollution in big cities.';
    run();
  });
  $('#levelTextBtn').addEventListener('click',run);
  function run(){
    var r=analyzeText(input.value),box=$('#levelTextResult');
    if(!r.tokens.length){box.innerHTML='<p class="word-note">Escreva ou cole um texto primeiro.</p>';return}
    var total=r.tokens.length;
    var bars=LEVELS.map(function(l){
      var pct=total?Math.round(r.counts[l]/total*100):0;
      return '<div class="lt-bar-row"><span class="lt-bar-label lt-'+l.toLowerCase()+'">'+l+'</span>'+
        '<div class="lt-bar-track"><div class="lt-bar-fill lt-bg-'+l.toLowerCase()+'" style="width:'+pct+'%"></div></div>'+
        '<span class="lt-bar-num">'+r.counts[l]+' · '+pct+'%</span></div>';
    }).join('');
    var unknownPct=Math.round(r.counts.unknown/total*100);
    var highlighted=r.items.map(function(it){
      return '<span class="lt-word lt-'+(it.level==='unknown'?'unknown':it.level.toLowerCase())+'" title="'+it.level+'">'+esc(it.token)+'</span>';
    }).join(' ');
    box.innerHTML='<div class="lt-overall">Nível geral estimado: <b>'+(r.overall||'—')+'</b>'+
      (r.overall?' <small>'+esc(LEVEL_NAME[r.overall])+'</small>':'')+
      ' <span class="lt-meta">'+total+' palavras · '+r.known+' reconhecidas'+(r.counts.unknown?' · '+r.counts.unknown+' fora da base ('+unknownPct+'%)':'')+'</span></div>'+
      bars+
      (r.hard.length?'<h4>Palavras mais avançadas do texto</h4><div class="lt-hard">'+r.hard.map(function(w){
        return '<button type="button" class="lt-hard-chip" data-word="'+esc(w)+'">'+esc(w)+' <small>'+esc(cefrInfo(w).level)+'</small></button>';
      }).join('')+'</div>':'')+
      '<h4>Texto pintado por nível</h4><p class="lt-highlighted">'+highlighted+'</p>';
    box.querySelectorAll('.lt-hard-chip').forEach(function(b){
      b.addEventListener('click',function(){openWord(b.dataset.word)});
    });
  }
}
window.levelTextPage=levelTextPage;

/* entrada da ferramenta no perfil/vocabulário */
function injectEntry(){
  var anchor=$('#perfilVocabulario')||$('#vocabList');
  if(!anchor||$('#levelTextEntry'))return;
  var sec=document.createElement('section');
  sec.className='panel level-text-entry';sec.id='levelTextEntry';
  sec.innerHTML='<h3>Que nível é meu texto?</h3><p class="panel-sub">Cole um texto em inglês e descubra se as palavras são A1, B2, C1… Toque numa palavra do vocabulário pra ouvir uma pessoa de verdade falando.</p>'+
    '<button type="button" class="btn btn-primary" id="levelTextOpen">Abrir a ferramenta</button>';
  anchor.parentNode.insertBefore(sec,anchor);
  $('#levelTextOpen').addEventListener('click',function(){
    if(typeof go==='function'){window.__levelText=true;go('nivel-texto')}
  });
}
if(typeof go==='function'){
  var _goRepos=go;
  go=function(page){
    if(page==='nivel-texto'){
      _goRepos('vocabulario');
      levelTextPage();
      var crumb=$('#crumb');if(crumb)crumb.textContent='Que nível é meu texto?';
      window.scrollTo({top:0});
      return;
    }
    _goRepos(page);
    setTimeout(injectEntry,60);
  };
}
setTimeout(injectEntry,400);
})();
