/* ===== v32 · Simulador de padaria + meta diária de verdade ===== */
const BK_ITEMS=[
 {id:'special',name:'special bread',label:'Special bread',price:4.50,img:'special'},
 {id:'french',name:'baguette',label:'French bread (baguette)',price:3.25,img:'french'},
 {id:'cheese',name:'cheese bread',label:'Cheese bread',price:2.75,img:'cheese'},
 {id:'croissant',name:'croissant',label:'Croissant',price:3.95,img:'croissant'},
 {id:'cake',name:'slice of cake',label:'Slice of cake',price:5.50,img:'cake'},
 {id:'cookieA',name:'chocolate chip cookie',label:'Chocolate chip cookie',price:2.50,img:'cookieA'},
 {id:'cookieB',name:'sugar cookie',label:'Sugar cookie',price:2.25,img:'cookieB'}];
let bk=null;
function bkMoney(v){return '$'+v.toFixed(2)}
function bkTotal(){return bk.cart.reduce((s,c)=>s+c.price*c.qty,0)}
function bkSay(text){
 if(!bk.voice||!('speechSynthesis'in window))return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=0.98;u.pitch=1.05;
 const vs=speechSynthesis.getVoices().filter(v=>/^en[-_]US/i.test(v.lang));
 const pref=['Samantha','Google US English','Microsoft Aria','Microsoft Jenny','Zira','Karen','Moira'];
 u.voice=vs.find(v=>pref.some(p=>v.name.includes(p)))||vs.find(v=>/female|woman/i.test(v.name))||vs[0]||null;
 if(u.voice)u.lang=u.voice.lang;
 speechSynthesis.speak(u);
}
/* ambiente: jazz suave + murmúrio sintetizados, sem arquivo */
let bkAudio=null,bkMusicTimer=null;
function bkAmbient(on){
 if(on&&!bkAudio){
  try{
   const AC=window.AudioContext||window.webkitAudioContext;bkAudio=new AC();
   const master=bkAudio.createGain();master.gain.value=0.05;master.connect(bkAudio.destination);bkAudio._master=master;
   const chords=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,349.2],[196,246.9,293.7,392]];
   let ci=0;
   const playChord=()=>{if(!bkAudio)return;const t=bkAudio.currentTime;
     chords[ci++%chords.length].forEach((f,i)=>{const o=bkAudio.createOscillator(),g=bkAudio.createGain();
       o.type=i?'sine':'triangle';o.frequency.value=f;
       g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(i?0.16:0.3,t+0.4);
       g.gain.exponentialRampToValueAtTime(0.001,t+3.8);
       o.connect(g);g.connect(master);o.start(t+i*0.12);o.stop(t+4);});
     /* murmúrio de café: ruído filtrado bem baixinho */
     const len=bkAudio.sampleRate*2,buf=bkAudio.createBuffer(1,len,bkAudio.sampleRate),d=buf.getChannelData(0);
     for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*0.25;
     const src=bkAudio.createBufferSource();src.buffer=buf;
     const flt=bkAudio.createBiquadFilter();flt.type='bandpass';flt.frequency.value=500+Math.random()*500;flt.Q.value=0.6;
     const ng=bkAudio.createGain();ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(0.05,t+0.6);
     ng.gain.linearRampToValueAtTime(0,t+2);
     src.connect(flt);flt.connect(ng);ng.connect(master);src.start(t);src.stop(t+2.1);
   };
   playChord();bkMusicTimer=setInterval(playChord,4000);
   /* sininho da porta */
   [1568,2093].forEach((f,i)=>{const o=bkAudio.createOscillator(),g=bkAudio.createGain(),t=bkAudio.currentTime+i*0.18;
     o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.25,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.9);
     o.connect(g);g.connect(master);o.start(t);o.stop(t+1);});
  }catch(e){}
 }else if(!on&&bkAudio){clearInterval(bkMusicTimer);bkAudio.close().catch(()=>{});bkAudio=null}
}
function bkStart(mode){
 bk={mode:mode||'easy',formal:false,voice:true,music:true,cart:[],step:'greet',right:0,wrong:0,skills:{},paid:0,tray:[],hintTimer:null,phoneTimer:null,recording:false};
 bkRender();bkAmbient(true);
}
function bkStop(){bkAmbient(false);if('speechSynthesis'in window)speechSynthesis.cancel();clearTimeout(bk&&bk.hintTimer);clearTimeout(bk&&bk.phoneTimer)}
function bkScore(skill,ok){bk.skills[skill]=bk.skills[skill]||{r:0,w:0};bk.skills[skill][ok?'r':'w']++;ok?bk.right++:bk.wrong++}
const BK_STEPS={
 greet:{img:'shop',skill:'Cumprimentar e pedir',
  casual:"Hey there! Welcome in. What can I get for you today?",
  formal:"Good morning, and welcome. How may I help you today?",
  hint:"Try: “Can I get a croissant, please?”",
  explain:"Pra pedir, o natural é “Can I get...?” ou “I'd like...”, sempre com “please” no fim.",
  options:()=>[
   {t:"Hi! Can I get a croissant, please?",ok:1,act:()=>bkAdd('croissant',1)},
   {t:"Hello! I'd like two cheese breads, please.",ok:1,act:()=>bkAdd('cheese',2)},
   {t:"Give me bread now.",trap:"Isso soa como ordem, bem rude. Peça com “Can I get... please?”"},
   {t:"I want buy a cookie.",trap:"Quase! Falta o “to”: “I want to buy...” — mas “Can I get...?” soa mais natural."},
   {t:"What do you recommend?",ok:1,act:()=>bkGoto('recommend')}]},
 recommend:{img:'special',skill:'Pedir recomendação',
  casual:"Oh, the special bread just came out of the oven — it's so good. Want to try one?",
  formal:"Our special bread is freshly baked this morning. Would you like to try one?",
  hint:"Try: “Sure, I'll take one.”",
  explain:"“I'll take one” = vou levar um. “Sure!” aceita a sugestão de um jeito natural.",
  options:()=>[
   {t:"Sure, I'll take one.",ok:1,act:()=>bkAdd('special',1)},
   {t:"Sounds good! Can I get two?",ok:1,act:()=>bkAdd('special',2)},
   {t:"Yes, I take bread special.",trap:"A ordem tá trocada: “special bread”. E o natural é “I'll take one.”"},
   {t:"No, thank you. Can I get a baguette instead?",ok:1,act:()=>bkAdd('french',1)}]},
 more:{img:'listening',skill:'Adicionar itens',
  casual:"Got it! Anything else for you?",
  formal:"Certainly. Would you like anything else?",
  hint:"Try: “Yeah, can I also get a cookie?” — or “That's it, thanks.”",
  explain:"“Anything else?” = mais alguma coisa? Responda “That's it” pra fechar, ou peça outro item com “also”.",
  options:()=>[
   {t:"Yeah, can I also get a chocolate chip cookie?",ok:1,act:()=>bkAdd('cookieA',1)},
   {t:"Can I get two croissants too?",ok:1,act:()=>bkAdd('croissant',2)},
   {t:"How much is the cake?",ok:1,act:()=>bkGoto('price')},
   {t:"That's it, thanks.",ok:1,act:()=>bkGoto('togo')},
   {t:"No, I don't want nothing more.",trap:"Dupla negação! O certo: “I don't want anything else.” ou só “That's it, thanks.”"}]},
 price:{img:'cake',skill:'Perguntar preço',
  casual:"The slice of cake is five fifty. Want one?",
  formal:"A slice of cake is five dollars and fifty cents. Would you like one?",
  hint:"Try: “Yes, please!” or “No, thanks. That's it.”",
  explain:"Preço falado: $5.50 vira “five fifty”. Simples assim, sem falar “dollars” toda hora.",
  options:()=>[
   {t:"Yes, please! One slice.",ok:1,act:()=>bkAdd('cake',1)},
   {t:"No, thanks. That's it.",ok:1,act:()=>bkGoto('togo')},
   {t:"How many is the cake?",trap:"Preço é “How much...?”, não “How many”. “Many” é pra contar coisas."}]},
 togo:{img:'happy',skill:'Pra viagem ou comer aqui',
  casual:"Perfect. Is that for here or to go?",
  formal:"Very well. Will you be eating here, or is it to go?",
  hint:"Try: “To go, please.”",
  explain:"“For here or to go?” você vai ouvir em toda padaria e café dos EUA. Responda curto: “To go.” ou “For here.”",
  options:()=>[
   {t:"To go, please.",ok:1,act:()=>bkGoto('pay')},
   {t:"For here, thanks.",ok:1,act:()=>bkGoto('pay')},
   {t:"I go to home with bread.",trap:"Entendi, mas o natural é só “To go, please.”"}]},
 pay:{img:'register',skill:'Pagar e entender o total',
  casual:()=>"Alright, your total is "+bkMoney(bkTotal())+". Cash or card?",
  formal:()=>"Your total comes to "+bkMoney(bkTotal())+". Will that be cash or card?",
  hint:"Try: “Cash, please.”",
  explain:"“Cash or card?” = dinheiro ou cartão? Aqui vamos treinar com dinheiro vivo.",
  options:()=>[
   {t:"Cash, please.",ok:1,act:()=>bkGoto('wallet')},
   {t:"I'll pay with cash.",ok:1,act:()=>bkGoto('wallet')},
   {t:"Money paper, please.",trap:"“Cash” é a palavra pra dinheiro vivo. “Cash, please.”"}]}
};
function bkPrompt(step){const s=BK_STEPS[step];const t=bk.formal?s.formal:s.casual;return typeof t==='function'?t():t}
function bkAdd(id,qty){
 const item=BK_ITEMS.find(i=>i.id===id);const ex=bk.cart.find(c=>c.id===id);
 if(ex)ex.qty+=qty;else bk.cart.push({...item,qty});
 bk.flash=item.img;bkGoto('more');
}
function bkGoto(step){bk.step=step;bkRender()}
function bkCartHtml(){
 if(!bk.cart.length)return '<div class="bk-cart-empty">Carrinho vazio — peça alguma coisa!</div>';
 return bk.cart.map(c=>`<div class="bk-cart-item"><img src="${BAKERY_IMG[c.img]}" alt=""><span>${c.qty} × ${c.label}</span><b>${bkMoney(c.price*c.qty)}</b></div>`).join('')
  +`<div class="bk-cart-total"><span>Total</span><b>${bkMoney(bkTotal())}</b></div>`;
}
function bkRender(){
 const el=document.getElementById('bkStage');if(!el)return;
 clearTimeout(bk.hintTimer);clearTimeout(bk.phoneTimer);
 const step=bk.step;
 const modes=[['easy','Fácil','balões prontos'],['medium','Médio','escrever a frase'],['hard','Difícil','falar no microfone']];
 let main='';
 if(step==='wallet')main=bkWalletHtml();
 else if(step==='done')main=bkDoneHtml();
 else{
  const s=BK_STEPS[step];const img=bk.flash||s.img;bk.flash=null;
  let answer='';
  if(bk.mode==='easy'){
   const opts=[...s.options()].sort(()=>Math.random()-0.5);
   answer='<div class="bk-options">'+opts.map((o,i)=>`<button class="bk-bubble" data-bk-opt="${i}">${esc(o.t)}</button>`).join('')+'</div>';
   bk._opts=opts;
  }else if(bk.mode==='medium'){
   answer=`<form id="bkWriteForm" class="bk-write"><input id="bkWriteInput" autocomplete="off" placeholder="Type your answer in English..."><button class="btn btn-primary">Send</button></form>
   <button class="text-link" id="bkHintBtn">Preciso de uma dica</button>`;
  }else{
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
   answer=SR?`<div class="bk-voice"><button id="bkRecBtn" class="bk-rec"><span class="bk-rec-light"></span><span id="bkRecLabel">Tap and speak</span></button>
     <button class="text-link" id="bkHintBtn">O que eu falo?</button><p class="bk-heard" id="bkHeard"></p></div>`
    :`<div class="bk-voice"><p>Este navegador não tem reconhecimento de voz. No Chrome do Android ele funciona — ou treine escrevendo:</p>
     <form id="bkWriteForm" class="bk-write"><input id="bkWriteInput" autocomplete="off" placeholder="Type your answer in English..."><button class="btn btn-primary">Send</button></form></div>`;
  }
  main=`<div class="bk-scene"><img class="bk-img" src="${BAKERY_IMG[img]}" alt="Atendente da padaria">
    <div class="bk-speech" id="bkSpeech">${esc(bkPrompt(step))}</div></div>
    <div class="bk-feedback" id="bkFeedback" aria-live="polite"></div>${answer}`;
 }
 el.innerHTML=`
 <div class="bk-top">
   <div class="bk-modes">${modes.map(m=>`<button class="bk-mode ${bk.mode===m[0]?'active':''}" data-bk-mode="${m[0]}"><b>${m[1]}</b><small>${m[2]}</small></button>`).join('')}</div>
   <div class="bk-toggles">
     <button class="bk-toggle" id="bkVoiceTgl" aria-pressed="${bk.voice}">${bk.voice?'Voz: ligada':'Voz: desligada'}</button>
     <button class="bk-toggle" id="bkToneTgl">${bk.formal?'Tom: formal':'Tom: casual'}</button>
     <button class="bk-toggle" id="bkMusicTgl" aria-pressed="${bk.music}">${bk.music?'Som da padaria: ligado':'Som da padaria: desligado'}</button>
   </div>
 </div>
 <div class="bk-layout"><div class="bk-main">${main}</div>
 <aside class="bk-cart"><h3>Seu pedido</h3><div id="bkCart">${bkCartHtml()}</div>
 <div class="bk-score">Acertos ${bk.right} · Erros ${bk.wrong}</div></aside></div>
 <div class="bk-phone" id="bkPhone" hidden><div class="bk-phone-notch"></div>
   <div class="bk-notif"><b>Bakery tip</b><p id="bkPhoneText"></p><small>now</small></div></div>`;
 bkBind();
 if(step!=='wallet'&&step!=='done')bkSay(bkPrompt(step));
 if(bk.mode==='medium'&&step!=='wallet'&&step!=='done'){
  bk.hintTimer=setTimeout(()=>bkShowPhone(BK_STEPS[step].hint),25000);
 }
}
function bkShowPhone(text){
 const p=document.getElementById('bkPhone');if(!p)return;document.body.appendChild(p);
 document.getElementById('bkPhoneText').textContent=text;
 p.hidden=false;p.classList.remove('bk-phone-in');void p.offsetWidth;p.classList.add('bk-phone-in');
 if(navigator.vibrate)navigator.vibrate(60);
 clearTimeout(bk.phoneTimer);bk.phoneTimer=setTimeout(()=>{p.hidden=true},15000);
}
function bkFeedback(kind,img,text,cb){
 const fb=document.getElementById('bkFeedback');const scene=document.querySelector('.bk-scene img');
 if(scene&&img)scene.src=BAKERY_IMG[img];
 if(fb){fb.className='bk-feedback show '+kind;fb.innerHTML=text}
 bkSay(text.replace(/<[^>]+>/g,''));
 if(cb)setTimeout(cb,2600);
}
function bkJudge(text){
 /* avalia resposta escrita/falada conforme o passo; devolve {ok,act,trap} */
 const t=' '+text.toLowerCase().replace(/[^a-z0-9' ]/g,' ')+' ';
 const has=(...ws)=>ws.some(w=>t.includes(w));
 const itemHit=BK_ITEMS.find(i=>t.includes(i.name)||(i.id==='french'&&has('french bread','baguette'))||(i.id==='cake'&&has('cake'))||(i.id==='cookieA'&&has('cookie'))||(i.id==='special'&&has('special')));
 const qty=has(' two ',' 2 ')?2:has(' three ',' 3 ')?3:1;
 const polite=has('please','thank');
 const rude=has('give me','now!')&&!polite;
 const badGrammar=has('i want buy','breads french','how many is','dont want nothing',"don't want nothing",'money paper');
 if(badGrammar)return{ok:false,trap:BK_STEPS[bk.step].explain};
 if(rude)return{ok:false,trap:'Soou como ordem. Tente “Can I get..., please?”'};
 switch(bk.step){
  case 'greet':
   if(has('recommend','suggest'))return{ok:true,act:()=>bkGoto('recommend')};
   if(itemHit&&has('can i get','can i have',"i'd like",'i would like','i want','i will take',"i'll take"))return{ok:true,act:()=>bkAdd(itemHit.id,qty)};
   return{ok:false,trap:'Peça assim: “Can I get a croissant, please?”'};
  case 'recommend':
   if(has('no','instead')&&itemHit)return{ok:true,act:()=>bkAdd(itemHit.id,qty)};
   if(has('sure','yes','sounds good',"i'll take",'i will take','ok'))return{ok:true,act:()=>bkAdd('special',qty)};
   return{ok:false,trap:'Aceite com “Sure, I\'ll take one.” ou peça outra coisa.'};
  case 'more':
   if(has('how much'))return{ok:true,act:()=>bkGoto('price')};
   if(has("that's it",'thats it','nothing else','no thanks','no, thank','all set'))return{ok:true,act:()=>bkGoto('togo')};
   if(itemHit)return{ok:true,act:()=>bkAdd(itemHit.id,qty)};
   return{ok:false,trap:'Peça outro item ou feche com “That\'s it, thanks.”'};
  case 'price':
   if(has('yes','please','one slice','i\'ll take'))return{ok:true,act:()=>bkAdd('cake',1)};
   if(has('no'))return{ok:true,act:()=>bkGoto('togo')};
   return{ok:false,trap:'Responda “Yes, please!” ou “No, thanks.”'};
  case 'togo':
   if(has('to go','for here','eat here','take away','takeaway'))return{ok:true,act:()=>bkGoto('pay')};
   return{ok:false,trap:'Responda curto: “To go, please.” ou “For here.”'};
  case 'pay':
   if(has('cash'))return{ok:true,act:()=>bkGoto('wallet')};
   if(has('card'))return{ok:true,act:()=>{bkFeedback('ok','happy','Card works too — but today let\'s practice with cash!',()=>bkGoto('wallet'))}};
   return{ok:false,trap:'Responda “Cash, please.”'};
 }
 return{ok:false,trap:BK_STEPS[bk.step].explain};
}
function bkAnswer(result,chosenBtn){
 const s=BK_STEPS[bk.step];
 if(result.ok){bkScore(s.skill,true);
   bkFeedback('ok','happy',bk.formal?'Very good.':'You got it!');
   setTimeout(()=>result.act&&result.act(),900);
 }else{bkScore(s.skill,false);
   if(chosenBtn)chosenBtn.classList.add('bk-wrong');
   bkFeedback('err','laugh','Ha! Close one...');
   setTimeout(()=>bkFeedback('explain','explain',result.trap||s.explain),1700);
 }
}
function bkWalletHtml(){
 const total=bkTotal();const traySum=bk.tray.reduce((a,b)=>a+b,0);
 const bills=[20,10,5,1],coins=[0.25,0.10,0.05,0.01];
 return `<div class="bk-scene"><img class="bk-img" src="${BAKERY_IMG.register}" alt="Caixa registradora">
  <div class="bk-speech">${bk.formal?'That will be':'Alright, that\'s'} ${bkMoney(total)}. Whenever you\'re ready.</div></div>
  <div class="bk-feedback" id="bkFeedback" aria-live="polite"></div>
  <div class="bk-wallet">
   <div class="bk-wallet-head"><b>Sua carteira</b><span>Toque nas notas e moedas pra pagar ${bkMoney(total)}</span></div>
   <div class="bk-bills">${bills.map(b=>`<button class="bk-bill" data-bk-money="${b}"><span class="bk-bill-corner">${b}</span><span class="bk-bill-center">$${b}</span><span class="bk-bill-corner br">${b}</span></button>`).join('')}</div>
   <div class="bk-coins">${coins.map(c=>`<button class="bk-coin ${c<0.1?'copper':''}" data-bk-money="${c}">${Math.round(c*100)}¢</button>`).join('')}</div>
   <div class="bk-tray"><span>Você entregou:</span><b id="bkTraySum">${bkMoney(traySum)}</b>
     <span class="bk-tray-items">${bk.tray.map(v=>v>=1?'$'+v:Math.round(v*100)+'¢').join(' · ')||'—'}</span></div>
   <div class="bk-wallet-actions"><button class="btn btn-soft" id="bkClearTray">Pegar de volta</button>
   <button class="btn btn-primary" id="bkPayBtn" ${traySum?'':'disabled'}>Entregar o dinheiro</button></div>
  </div>`;
}
function bkPay(){
 const total=bkTotal();const given=bk.tray.reduce((a,b)=>a+b,0);
 const fb=document.getElementById('bkFeedback');const scene=document.querySelector('.bk-scene img');
 if(given<total-0.001){bkScore('Pagar e entender o total',false);
   if(scene)scene.src=BAKERY_IMG.no;
   if(fb){fb.className='bk-feedback show err';fb.textContent=`Hmm, that's ${bkMoney(given)} — you're ${bkMoney(total-given)} short.`}
   bkSay(`Hmm, that's ${bkMoney(given)}. You're a little short.`);
   return;
 }
 bkScore('Pagar e entender o total',true);
 const change=given-total;
 if(scene)scene.src=BAKERY_IMG.bag;
 if(fb){fb.className='bk-feedback show ok';
   fb.textContent=change>0.001?`Perfect! Here's your change: ${bkMoney(change)}. Enjoy!`:'Exact change — love it! Enjoy!';}
 bkSay(change>0.001?`Perfect! Here's your change. Enjoy!`:'Exact change, love it! Enjoy!');
 bk.change=change;setTimeout(()=>bkGoto('done'),2800);
}
function bkDoneHtml(){
 const total=bk.right+bk.wrong;const pct=total?Math.round(bk.right/total*100):100;
 const weak=Object.entries(bk.skills).filter(([,v])=>v.w>0).sort((a,b)=>b[1].w-a[1].w);
 const tips={'Cumprimentar e pedir':'Pratique “Can I get...?” + item + “please” em voz alta 5 vezes.',
  'Pedir recomendação':'Treine “What do you recommend?” e “I\'ll take one.”',
  'Adicionar itens':'Reveja “Anything else?”, “also/too” e “That\'s it, thanks.”',
  'Perguntar preço':'Preço é “How much is...?” e $5.50 se fala “five fifty”.',
  'Pra viagem ou comer aqui':'Decore o par: “For here or to go?” → “To go, please.”',
  'Pagar e entender o total':'Pratique números e moedas: quarter 25¢, dime 10¢, nickel 5¢, penny 1¢.'};
 return `<div class="bk-scene"><img class="bk-img" src="${BAKERY_IMG.bag}" alt="Entregando a sacola">
  <div class="bk-speech">Thanks for stopping by! Come back soon!</div></div>
  <section class="bk-analysis"><h3>Como você foi</h3>
  <div class="bk-analysis-score"><b>${pct}%</b><span>${bk.right} acerto(s) · ${bk.wrong} erro(s) · pedido de ${bkMoney(bkTotal())}${bk.change>0.001?' · troco '+bkMoney(bk.change):''}</span></div>
  ${Object.entries(bk.skills).map(([k,v])=>`<div class="bk-skill"><span>${k}</span><span class="bk-skill-bar"><i style="width:${v.r+v.w?Math.round(v.r/(v.r+v.w)*100):100}%"></i></span><small>${v.r}✓ ${v.w}✗</small></div>`).join('')}
  ${weak.length?`<h4>Pra revisar antes da próxima</h4><ul>${weak.map(([k])=>`<li><b>${k}:</b> ${tips[k]||''}</li>`).join('')}</ul>`
   :'<p>Compra perfeita, sem erros. Tente o modo difícil falando no microfone!</p>'}
  <button class="btn btn-primary" id="bkAgain">Comprar de novo</button></section>`;
}
function bkBind(){
 $$('[data-bk-mode]').forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.bkMode;const keep={formal:bk.formal,voice:bk.voice,music:bk.music};bkStart(m);Object.assign(bk,keep);bkRender()}));
 const vt=document.getElementById('bkVoiceTgl');if(vt)vt.addEventListener('click',()=>{bk.voice=!bk.voice;if(!bk.voice&&'speechSynthesis'in window)speechSynthesis.cancel();bkRender()});
 const tt=document.getElementById('bkToneTgl');if(tt)tt.addEventListener('click',()=>{bk.formal=!bk.formal;bkRender()});
 const mt=document.getElementById('bkMusicTgl');if(mt)mt.addEventListener('click',()=>{bk.music=!bk.music;bkAmbient(bk.music);bkRender()});
 $$('[data-bk-opt]').forEach(b=>b.addEventListener('click',()=>{
   const o=bk._opts[Number(b.dataset.bkOpt)];
   bkAnswer(o.ok?{ok:true,act:o.act}:{ok:false,trap:o.trap},b);
 }));
 const form=document.getElementById('bkWriteForm');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();
   const v=document.getElementById('bkWriteInput').value.trim();if(!v)return;
   bkAnswer(bkJudge(v));});
 const hint=document.getElementById('bkHintBtn');
 if(hint)hint.addEventListener('click',()=>bkShowPhone(BK_STEPS[bk.step].hint));
 const rec=document.getElementById('bkRecBtn');
 if(rec)rec.addEventListener('click',()=>{
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;
   const r=new SR();r.lang='en-US';r.interimResults=false;r.maxAlternatives=3;
   rec.classList.add('recording');document.getElementById('bkRecLabel').textContent='Listening... speak now';
   r.onresult=e=>{const txt=e.results[0][0].transcript;
     document.getElementById('bkHeard').textContent='You said: “'+txt+'”';
     bkAnswer(bkJudge(txt));};
   r.onerror=e=>{document.getElementById('bkHeard').textContent=e.error==='not-allowed'?'Microfone bloqueado — permita o acesso no navegador pra falar.':'Não ouvi direito, tenta de novo.'};
   r.onend=()=>{rec.classList.remove('recording');const l=document.getElementById('bkRecLabel');if(l)l.textContent='Tap and speak'};
   try{r.start()}catch(e){}
 });
 $$('[data-bk-money]').forEach(b=>b.addEventListener('click',()=>{
   bk.tray.push(Number(b.dataset.bkMoney));
   b.classList.remove('bk-fly');void b.offsetWidth;b.classList.add('bk-fly');
   setTimeout(()=>bkRender(),350);}));
 const clear=document.getElementById('bkClearTray');if(clear)clear.addEventListener('click',()=>{bk.tray=[];bkRender()});
 const pay=document.getElementById('bkPayBtn');if(pay)pay.addEventListener('click',bkPay);
 const again=document.getElementById('bkAgain');if(again)again.addEventListener('click',()=>bkStart(bk.mode));
}
function bakerySectionHtml(){
 return `<section class="panel bk-launch">
  <img src="${BAKERY_IMG.shop}" alt="Padaria" class="bk-launch-img">
  <div><h3>Na padaria — Bakery</h3>
  <p>Converse com a atendente em inglês de verdade: peça, adicione itens, pergunte preço, pague com notas e moedas. Três modos: balões, escrever e falar no microfone.</p>
  <div class="bk-launch-btns">
   <button class="btn btn-primary" data-bk-launch="easy">Fácil</button>
   <button class="btn" data-bk-launch="medium">Médio</button>
   <button class="btn btn-soft" data-bk-launch="hard">Difícil · voz</button>
  </div></div></section>
  <div id="bkStage"></div>`;
}
const _jogos32=jogosPage;
jogosPage=function(){_jogos32();bkStop();
 const sec=document.getElementById('simulacaoSecao');if(!sec)return;
 sec.querySelector('.chip').textContent='padaria jogável';
 const empty=document.querySelector('.sim-empty');
 if(empty)empty.outerHTML=bakerySectionHtml()+`<div class="sim-soon">${['No restaurante','No hotel','Pedindo informação','Entrevista de emprego'].map(s=>`<span class="sim-chip">${s} <small>em breve</small></span>`).join('')}</div>`;
 $$('[data-bk-launch]').forEach(b=>b.addEventListener('click',()=>{
   bkStart(b.dataset.bkLaunch);
   document.getElementById('bkStage').scrollIntoView({behavior:'smooth',block:'start'});}));
};
/* ===== Meta diária de verdade ===== */
function goalTodayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function goalSeconds(){return (state.studyLog&&state.studyLog[goalTodayKey()])||0}
function goalPaint(){
 const goal=(state.minutes||15)*60;const sec=goalSeconds();const pct=Math.min(100,Math.round(sec/goal*100));
 document.querySelectorAll('.goal-card').forEach(card=>{
  let bar=card.querySelector('.goal-progress');
  if(!bar){bar=document.createElement('div');bar.className='goal-progress';
    bar.innerHTML='<div class="goal-track"><i></i></div><small class="goal-label"></small>';card.appendChild(bar)}
  bar.querySelector('i').style.width=pct+'%';
  bar.querySelector('.goal-label').textContent=sec>=goal
    ?`Meta batida hoje: ${Math.floor(sec/60)} min estudados. A arara aprovou!`
    :`${Math.floor(sec/60)} de ${state.minutes} min hoje · faltam ${Math.max(1,Math.ceil((goal-sec)/60))} min`;
 });
 const stat=[...document.querySelectorAll('.stat-card')].find(c=>c.textContent.includes('Meta diária'));
 if(stat){const foot=stat.querySelector('.stat-foot');
   if(foot)foot.textContent=`${Math.floor(sec/60)} min estudados hoje (${pct}%)`}
}
let _goalLastSave=0;
setInterval(()=>{
 if(!state.setup||document.hidden)return;
 state.studyLog=state.studyLog||{};
 const k=goalTodayKey();const before=state.studyLog[k]||0;
 state.studyLog[k]=before+5;
 const goal=(state.minutes||15)*60;
 if(before<goal&&state.studyLog[k]>=goal&&state.goalToastDay!==k){
   state.goalToastDay=k;toast(`Meta de hoje batida: ${state.minutes} minutos de estudo!`);}
 if(Date.now()-_goalLastSave>30000){_goalLastSave=Date.now();save()}
 goalPaint();
},5000);
const _home32=home;
home=function(){_home32();goalPaint()};
const _settings32=settings;
settings=function(){_settings32();goalPaint()};
goalPaint();

