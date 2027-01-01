/* v41 · fotos reais, sem azul ao tocar, voz imediata, arara clara.
   Fotos: Pexels (licença livre) e Wikimedia Commons, recortes em fotos*.js. */
(function(){
'use strict';if(window.__correcoesV41)return;window.__correcoesV41=true;
var F=window.FOTOS_REAIS||{};
function q(s,r){return (r||document).querySelector(s)}
function qq(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- arara clara em tudo ---------- */
function fixArara(root){
  if(!F['arara-clara'])return;
  qq('img[src*="arara.png"],img[src*="frame-acerto"],img[src*="frame-erro"],img[src*="arara-silhueta"]',root||document)
    .forEach(function(img){img.src=F['arara-clara'];img.classList.add('arara-clara-img')});
  try{if(typeof EMBEDDED_IMGS!=='undefined'){EMBEDDED_IMGS['arara.png']=F['arara-clara'];
    for(var i=1;i<=6;i++){EMBEDDED_IMGS['frame-acerto-'+i+'.png']=F['arara-clara'];EMBEDDED_IMGS['frame-erro-'+i+'.png']=F['arara-clara']}}}catch(e){}
}
fixArara();
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)fixArara(n.parentNode||document)})})})
  .observe(document.documentElement,{childList:true,subtree:true});
/* monte-a-frase: animação por movimento, imagem clara única */
try{playAraraFrames=function(kind){var a=q('#orderArara');if(!a)return;
  var img=a.querySelector('img')||a;if(img.tagName==='IMG')img.src=F['arara-clara'];
  a.classList.remove('arara-nod','arara-shake');void a.offsetWidth;
  a.classList.add(kind==='acerto'?'arara-nod':'arara-shake');
  setTimeout(function(){a.classList.remove('arara-nod','arara-shake')},900)}}catch(e){}

/* ---------- memória: foto real na frente, verso limpo sem arara ---------- */
function photoFor(icon,word){
  var keys=[icon,String(word||'').toLowerCase()];
  for(var i=0;i<keys.length;i++)if(F[keys[i]])return F[keys[i]];
  return null;
}
function decorateMemory(){
  qq('.mem-card').forEach(function(card){
    var back=card.querySelector('.mem-back');
    if(back&&!back.dataset.v41){back.dataset.v41='1';
      back.innerHTML='<span class="mem-back-pattern" aria-hidden="true"><i></i><i></i><i></i></span><small>Trilha</small>'}
    var front=card.querySelector('.mem-front');
    if(front&&!front.dataset.v41){
      var nameEl=front.querySelector('.cx-mem-name,.cx-mem-word');
      var word=nameEl?nameEl.textContent.trim().toLowerCase():'';
      var pic=photoFor(word,word);
      var holder=front.querySelector('.cx-mem-pic,.cx-mem-mini');
      if(pic&&holder){holder.innerHTML='<img class="mem-photo" src="'+pic+'" alt="" loading="lazy">'}
      front.dataset.v41='1';
    }
  });
}
new MutationObserver(function(){decorateMemory()}).observe(document.documentElement,{childList:true,subtree:true});
decorateMemory();

/* ---------- home: foto real que roda por hora/dia + palavra do dia ---------- */
var HOME_SCENES=[
  {from:5,to:9,img:'home-beach-sunrise',label:'Manhã · recomeço'},
  {from:9,to:12,img:'home-morning-city',label:'Manhã · cidade acordando'},
  {from:12,to:15,img:'home-study-cafe',label:'Pausa · café e estudo'},
  {from:15,to:18,img:'home-afternoon-park',label:'Tarde · ar livre'},
  {from:18,to:21,img:'home-evening-city',label:'Noite chegando · luzes da cidade'},
  {from:21,to:24,img:'home-night-study',label:'Noite · revisão tranquila'},
  {from:0,to:5,img:'home-library',label:'Madrugada · biblioteca'}];
var DAY_SCENES=['home-travel-airport','home-mountain-road','home-library','home-morning-city','home-afternoon-park','home-beach-sunrise','home-study-cafe'];
function homeScene(){
  var now=new Date(),h=now.getHours();
  var byHour=HOME_SCENES.filter(function(s){return h>=s.from&&h<s.to})[0]||HOME_SCENES[1];
  /* alterna cena do horário com cena do dia a cada 3 horas */
  if(Math.floor(h/3)%2===1){
    var d=DAY_SCENES[now.getDay()%DAY_SCENES.length];
    return{img:d,label:'Foto do dia'};
  }
  return byHour;
}
function wordPhoto(word){
  var w=String(word||'').toLowerCase().trim();
  if(w.indexOf('cross')>=0&&w.indexOf('street')>=0)return F['home-cross-street'];
  if(F[w])return F[w];
  var parts=w.split(/\s+/);
  for(var i=parts.length-1;i>=0;i--)if(F[parts[i]])return F[parts[i]];
  return F['home-library'];
}
var wordAudioCache={};
function prefetchWordAudio(word){
  var w=String(word||'').toLowerCase().trim().split(/\s+/).slice(-1)[0];
  if(!w||wordAudioCache[w])return;
  wordAudioCache[w]='loading';
  fetch('https://api.opendictionary.dev/api/v2/entries/en/'+encodeURIComponent(w))
    .then(function(r){return r.ok?r.json():Promise.reject()})
    .then(function(j){
      var e=Array.isArray(j)?j[0]:j,best='';
      (e.phonetics||[]).forEach(function(p){if(p.audio&&(!best||/en[-_]us/i.test(p.audio)))best=p.audio});
      wordAudioCache[w]=best||'';
      if(best){var a=new Audio(best);a.preload='auto';wordAudioCache[w+'-el']=a}
    }).catch(function(){wordAudioCache[w]=''});
}
function decorateHome(){
  var scene=q('.cx-hero-scene');
  if(scene&&!scene.dataset.v41){
    var s=homeScene();
    if(F[s.img]){
      scene.dataset.v41='1';
      scene.innerHTML='<img class="cx-hero-photo" src="'+F[s.img]+'" alt="">'+
        '<span class="cx-scene-chip cx-chip-a"><img src="foto-maya.jpg" alt=""><b>Hello!</b></span>'+
        '<span class="cx-scene-chip cx-chip-b"><img src="foto-leo.jpg" alt=""><b>Let’s practice</b></span>'+
        (F['arara-clara']?'<img class="cx-scene-arara arara-clara-img" src="'+F['arara-clara']+'" alt="">':'')+
        '<span class="cx-scene-caption">'+esc(s.label)+'</span>';
    }
  }
  var wordCard=q('.cx-card-word');
  if(wordCard&&!wordCard.dataset.v41){
    var nameEl=wordCard.querySelector('.cx-word-name');
    var word=nameEl?nameEl.textContent.trim():'';
    var holder=wordCard.querySelector('.cx-word-draw');
    var pic=wordPhoto(word);
    if(holder&&pic)holder.innerHTML='<img class="word-day-photo" src="'+pic+'" alt="">';
    wordCard.dataset.v41='1';
    prefetchWordAudio(word);
    var btn=wordCard.querySelector('.audio-btn,button');
    if(btn){
      btn.addEventListener('click',function(ev){
        var w=word.toLowerCase().trim().split(/\s+/).slice(-1)[0];
        var el=wordAudioCache[w+'-el'];
        if(el){ev.preventDefault();ev.stopImmediatePropagation();
          try{el.currentTime=0;el.play()}catch(e){}}
      },true);
    }
  }
}
new MutationObserver(function(){decorateHome()}).observe(document.documentElement,{childList:true,subtree:true});
decorateHome();

/* ---------- voz imediata: sem esperar 700ms ---------- */
if('speechSynthesis' in window){
  try{speechSynthesis.getVoices()}catch(e){}
  if(speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',function(){try{speechSynthesis.getVoices()}catch(e){}});
}
/* aquece vozes no primeiro toque em qualquer lugar */
document.addEventListener('pointerdown',function warm(){
  document.removeEventListener('pointerdown',warm);
  if('speechSynthesis' in window){try{speechSynthesis.getVoices()}catch(e){}}
},{once:true});

window.CorrecoesV41={homeScene:homeScene,wordPhoto:wordPhoto,decorateMemory:decorateMemory,decorateHome:decorateHome};
})();

/* ---------- sons de recompensa (WebAudio sintetizado) ---------- */
(function(){
  var ctx=null,master=null,combo=0,lastAt=0;
  function soundsOn(){try{return typeof state==='undefined'||state.sounds!==false}catch(e){return true}}
  function ac(){
    if(!ctx){
      var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
      ctx=new AC();
      /* v46: volume audível de verdade no alto-falante do celular.
         Master alto + compressor/limiter segurando o pico pra não
         estourar nem distorcer quando as notas se somam. */
      var comp=ctx.createDynamicsCompressor();
      comp.threshold.value=-14;comp.knee.value=18;comp.ratio.value=12;
      comp.attack.value=0.002;comp.release.value=0.18;
      master=ctx.createGain();master.gain.value=1.0;
      master.connect(comp);comp.connect(ctx.destination);
    }
    if(ctx.state==='suspended'){try{ctx.resume()}catch(e){}}
    return ctx;
  }
  /* Chrome/Android: áudio só destrava com gesto. No primeiro toque em
     qualquer lugar, cria e retoma o contexto (com um buffer silencioso)
     pra o primeiro acerto já sair audível, sem atraso. */
  function unlock(){
    var c=ac();if(!c)return;
    try{
      var b=c.createBuffer(1,1,c.sampleRate),s=c.createBufferSource();
      s.buffer=b;s.connect(c.destination);s.start(0);
    }catch(e){}
    if(c.state==='running'){
      document.removeEventListener('pointerdown',unlock,true);
      document.removeEventListener('touchend',unlock,true);
      document.removeEventListener('keydown',unlock,true);
    }
  }
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('touchend',unlock,true);
  document.addEventListener('keydown',unlock,true);
  /* Marimba quente em registro médio: fundamental redonda + harmônicos
     suaves (2x bem baixo, 4x quase nada, como barra de madeira), filtro
     passa-baixa tirando qualquer brilho estridente, ataque macio e
     decaimento curto. Nada de sino agudo: tem que aguentar repetição. */
  function note(c,freq,at,vol,dur){
    var g=c.createGain(),f=c.createBiquadFilter();
    f.type='lowpass';f.frequency.value=1900;f.Q.value=0.4;
    g.gain.setValueAtTime(0.0001,at);
    g.gain.exponentialRampToValueAtTime(vol,at+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,at+dur);
    g.connect(f);f.connect(master||c.destination);
    [[1,1],[2,0.16],[4,0.035]].forEach(function(h){
      var o=c.createOscillator(),hg=c.createGain();
      o.type='sine';o.frequency.value=freq*h[0];
      hg.gain.value=h[1];
      o.connect(hg);hg.connect(g);
      o.start(at);o.stop(at+dur+0.05);
    });
  }
  function play(ok){
    var c=ac();if(!c)return;
    var t=c.currentTime+0.001;
    if(ok){
      /* Desenho aprovado por Ryu ouvindo as amostras (era o som de
         erro): marimba quente Ré4→Si3→Mi4, desce e resolve pra cima,
         satisfatório sem irritar repetindo. Sempre igual, sem subir
         de tom na sequência. v46: ~4x o volume anterior (0,10 era
         inaudível no celular), limiter segura o pico. */
      note(c,293.7,t,0.40,0.30);
      note(c,246.9,t+0.11,0.38,0.30);
      note(c,329.6,t+0.22,0.42,0.40);
    }else{
      /* Mesmo timbre, mais grave e mais baixo que o acerto: duas notas
         suaves descendo sem resolver, convidando a consertar — sem
         buzzer, sem punição, sem agudo. Audível, sem punir. */
      note(c,261.6,t,0.26,0.32);
      note(c,220,t+0.13,0.24,0.42);
    }
    lastAt=Date.now();
  }
  window.rewardSound=function(ok){
    if(!soundsOn()){if(!ok)combo=0;return}
    if(ok)combo++;else combo=0;
    var c=ac();if(!c)return;
    /* Se o contexto ainda estiver suspenso (política do Chrome),
       espera retomar antes de agendar — agendar suspenso pode
       engolir/atrasar o som no aparelho. */
    if(c.state==='suspended'&&c.resume){
      c.resume().then(function(){play(ok)},function(){play(ok)});
    }else play(ok);
  };
  /* fluxo central: aulas, revisão de erros, missões, nível */
  try{
    var prev=playResultTone;
    playResultTone=function(ok){
      var on=soundsOn();
      if(!on){try{recordPerf(ok)}catch(e){} combo=0; return}
      prev(ok);
      window.rewardSound(ok);
    };
  }catch(e){}
  /* memória: par certo/errado */
  try{
    var prevFlip=flipCard;
    flipCard=function(card){
      var before=(typeof memState!=='undefined'&&memState)?memState.found:-1;
      var movesBefore=(typeof memState!=='undefined'&&memState)?memState.moves:-1;
      prevFlip(card);
      try{
        if(memState&&memState.moves>movesBefore){
          window.rewardSound(memState.found>before);
        }
      }catch(e){}
    };
  }catch(e){}
})();
