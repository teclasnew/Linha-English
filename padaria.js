/* ===== v34 · Simulador de padaria reformado =====
   Tela única no celular (overlay sem rolagem), tolerância por camadas
   no escrever/falar, carteira desenhada, celular de dica no cantinho,
   análise animada. Meta diária no fim do arquivo.
   v39: enquadramento aberto (cena com altura contida, sem zoom animado,
   imagens 1200px em padaria-img1/2/3.js), dica acima do palco
   (z-index) em todos os modos, painel de expressões úteis reutilizável,
   cardápio tocável no escrever/falar, conversa natural sem pontuar. */
const BK_ITEMS=[
 {id:'special',name:'special bread',label:'Special bread',price:4.50,img:'special',
  aliases:['special bread','special','house bread','artisan bread','sourdough','bread','loaf','loaves','some bread','a bread']},
 {id:'french',name:'baguette',label:'French bread (baguette)',price:3.25,img:'french',
  aliases:['french bread','baguette','baguettes','french loaf','long bread']},
 {id:'cheese',name:'cheese bread',label:'Cheese bread',price:2.75,img:'cheese',
  aliases:['cheese bread','cheese breads','cheese roll','cheese rolls','pao de queijo','cheesy bread']},
 {id:'croissant',name:'croissant',label:'Croissant',price:3.95,img:'croissant',
  aliases:['croissant','croissants']},
 {id:'cake',name:'slice of cake',label:'Slice of cake',price:5.50,img:'cake',
  aliases:['slice of cake','cake slice','piece of cake','cake','strawberry cake']},
 {id:'cookieA',name:'chocolate chip cookie',label:'Chocolate chip cookie',price:2.50,img:'cookieA',
  aliases:['chocolate chip cookie','chocolate chip cookies','chocolate cookie','cookie','cookies','biscuit']},
 {id:'cookieB',name:'sugar cookie',label:'Sugar cookie',price:2.25,img:'cookieB',
  aliases:['sugar cookie','sugar cookies','plain cookie']}];
let bk=null;
function bkMoney(v){return '$'+v.toFixed(2)}
function bkTotal(){return bk.cart.reduce((s,c)=>s+c.price*c.qty,0)}
function bkQty(){return bk.cart.reduce((s,c)=>s+c.qty,0)}
/* v39: imagens em 1200px divididas em padaria-img1/2/3.js.
   Fallback pra 'shop' se algum arquivo ainda não tiver sido incluído. */
function bkImgSrc(key){return (typeof BAKERY_IMG!=='undefined'&&(BAKERY_IMG[key]||BAKERY_IMG.shop))||''}

/* ---------- voz dela ---------- */
function bkPickVoice(){
 if(!('speechSynthesis'in window))return null;
 const vs=speechSynthesis.getVoices().filter(v=>/^en[-_]US/i.test(v.lang));
 const score=v=>{const n=v.name.toLowerCase();let s=0;
  if(/aria|jenny|ava|emma|samantha|zira|joanna|salli|kendra|kimberly|amy|nicole/.test(n))s+=50;
  if(/natural|neural|premium|enhanced/.test(n))s+=30;
  if(/google/.test(n))s+=20;
  if(/female|woman/.test(n))s+=10;
  if(/david|guy|christopher|eric|brian|matthew|justin|joey|male/.test(n))s-=60;
  if(v.localService)s+=5;
  return s};
 return vs.sort((a,b)=>score(b)-score(a))[0]||null;
}
function bkSay(text,opts){
 /* opts: true = força mesmo com voz dela desligada (botão ouvir);
    {force,rate} pra repetir devagar */
 const o=opts===true?{force:true}:(opts||{});
 if(!bk||(!bk.voice&&!o.force)||!('speechSynthesis'in window))return;
 speechSynthesis.cancel();
 const voice=bkPickVoice();
 const parts=String(text).match(/[^.!?]+[.!?]?/g)||[text];
 parts.forEach((p,i)=>{
  const u=new SpeechSynthesisUtterance(p.trim());
  u.lang='en-US';
  u.rate=o.rate||(bk.formal?0.93:1.0);
  u.pitch=bk.formal?1.0:1.08;
  if(voice){u.voice=voice;u.lang=voice.lang}
  speechSynthesis.speak(u);
 });
}
if('speechSynthesis'in window)speechSynthesis.onvoiceschanged=()=>{};

/* ---------- ambiente + sons ---------- */
let bkAudio=null,bkMusicTimer=null;
function bkCtx(){
 if(!bkAudio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  bkAudio=new AC();const m=bkAudio.createGain();m.gain.value=0.05;m.connect(bkAudio.destination);bkAudio._master=m}
 if(bkAudio.state==='suspended')bkAudio.resume();
 return bkAudio;
}
function bkAmbient(on){
 if(on){
  const ctx=bkCtx();if(!ctx||bkMusicTimer)return;
  const master=ctx._master;
  const chords=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,349.2],[196,246.9,293.7,392]];
  let ci=0;
  const playChord=()=>{if(!bkAudio)return;const t=ctx.currentTime;
    chords[ci++%chords.length].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();
      o.type=i?'sine':'triangle';o.frequency.value=f;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(i?0.16:0.3,t+0.4);
      g.gain.exponentialRampToValueAtTime(0.001,t+3.8);
      o.connect(g);g.connect(master);o.start(t+i*0.12);o.stop(t+4);});
    const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*0.25;
    const src=ctx.createBufferSource();src.buffer=buf;
    const flt=ctx.createBiquadFilter();flt.type='bandpass';flt.frequency.value=500+Math.random()*500;flt.Q.value=0.6;
    const ng=ctx.createGain();ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(0.05,t+0.6);
    ng.gain.linearRampToValueAtTime(0,t+2);
    src.connect(flt);flt.connect(ng);ng.connect(master);src.start(t);src.stop(t+2.1);};
  playChord();bkMusicTimer=setInterval(playChord,4000);
  [1568,2093].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*0.18;
    o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.22,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.9);
    o.connect(g);g.connect(master);o.start(t);o.stop(t+1);});
 }else if(bkMusicTimer){clearInterval(bkMusicTimer);bkMusicTimer=null}
}
function bkSfx(kind){
 const ctx=bkCtx();if(!ctx)return;const t=ctx.currentTime;
 const out=ctx.createGain();out.gain.value=0.5;out.connect(ctx.destination);
 const tone=(f,at,dur,type,vol)=>{const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type||'sine';o.frequency.value=f;
  g.gain.setValueAtTime(vol||0.2,t+at);g.gain.exponentialRampToValueAtTime(0.001,t+at+dur);
  o.connect(g);g.connect(out);o.start(t+at);o.stop(t+at+dur+0.05)};
 const noise=(at,dur,freq,vol)=>{const len=ctx.sampleRate*dur,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
  const src=ctx.createBufferSource();src.buffer=buf;
  const flt=ctx.createBiquadFilter();flt.type='bandpass';flt.frequency.value=freq;flt.Q.value=0.8;
  const g=ctx.createGain();g.gain.value=vol||0.25;
  src.connect(flt);flt.connect(g);g.connect(out);src.start(t+at)};
 if(kind==='coin'){tone(2093,0,0.35,'sine',0.18);tone(2637,0.05,0.4,'sine',0.14)}
 else if(kind==='bill'){noise(0,0.22,1800,0.3);noise(0.08,0.18,2400,0.2)}
 else if(kind==='register'){tone(1568,0,0.5,'sine',0.22);tone(2093,0.09,0.6,'sine',0.2);
  noise(0.15,0.35,700,0.3);tone(880,0.32,0.25,'triangle',0.12)}
 else if(kind==='pop'){tone(660,0,0.12,'triangle',0.15);tone(880,0.07,0.14,'triangle',0.12)}
 else if(kind==='buzz'){tone(220,0,0.25,'sawtooth',0.05)}
}

/* ---------- estado ---------- */
function bkStart(mode){
 bk={mode:mode||'easy',formal:false,voice:true,music:true,cart:[],step:'greet',
     points:0,maxPoints:0,right:0,wrong:0,skills:{},log:[],tray:[],change:0,changeItems:[],
     hintTimer:null,phoneTimer:null,toastTimer:null,recording:false,busy:false,flash:null,_opts:[]};
 bkRender();bkAmbient(true);
}
function bkStop(){
 bkAmbient(false);
 if('speechSynthesis'in window)speechSynthesis.cancel();
 if(bk){clearTimeout(bk.hintTimer);clearTimeout(bk.phoneTimer);clearTimeout(bk.toastTimer)}
 const p=document.getElementById('bkPhone');if(p)p.remove();
 const xp=document.getElementById('bkExpr');if(xp)xp.remove();
 document.body.classList.remove('bk-locked');document.documentElement.classList.remove('bk-locked');
}
function bkClose(){
 bkStop();bk=null;
 const el=document.getElementById('bkStage');if(el)el.remove();
}
function bkStageEl(){
 /* v35: palco SEMPRE direto no body. Dentro de #pageContent (animação
    fade-in com transform) o position:fixed vira relativo à página
    rolada e o simulador nasce fora da tela — bug do print do Ryu. */
 let el=document.getElementById('bkStage');
 if(!el){el=document.createElement('div');el.id='bkStage'}
 if(el.parentElement!==document.body)document.body.appendChild(el);
 return el;
}
function bkScore(skill,pts,entry){
 pts=Math.max(0,Math.min(1,Number(pts)||0));
 bk.skills[skill]=bk.skills[skill]||{pts:0,max:0,r:0,w:0};
 const s=bk.skills[skill];s.pts+=pts;s.max+=1;
 bk.points+=pts;bk.maxPoints+=1;
 if(pts>=0.5){s.r++;bk.right++}else{s.w++;bk.wrong++}
 if(entry)bk.log.push({skill,...entry});
 try{if(window.rewardSound)window.rewardSound(pts>=0.5)}catch(e){}
}

/* ---------- roteiro ---------- */
const BK_STEPS={
 greet:{img:'shop',skill:'Cumprimentar e pedir',
  casual:"Hey there! Welcome in. What can I get for you today?",
  formal:"Good morning, and welcome. How may I help you today?",
  hint:"Try: “Can I get a croissant, please?”",
  model:"Can I get a croissant, please?",
  explain:"Pra pedir, o natural é “Can I get...?” ou “I'd like...”, com “please” no fim. Mas só falar o item já funciona — ela entende!",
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
  model:"Sure, I'll take one.",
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
  model:"That's it, thanks.",
  explain:"“Anything else?” = mais alguma coisa? Responda “That's it” pra fechar, ou peça outro item.",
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
  model:"Yes, please! One slice.",
  explain:"Preço falado: $5.50 vira “five fifty”. Simples assim, sem falar “dollars” toda hora.",
  options:()=>[
   {t:"Yes, please! One slice.",ok:1,act:()=>bkAdd('cake',1)},
   {t:"No, thanks. That's it.",ok:1,act:()=>bkGoto('togo')},
   {t:"How many is the cake?",trap:"Preço é “How much...?”, não “How many”. “Many” é pra contar coisas."}]},
 togo:{img:'happy',skill:'Pra viagem ou comer aqui',
  casual:"Perfect. Is that for here or to go?",
  formal:"Very well. Will you be eating here, or is it to go?",
  hint:"Try: “To go, please.”",
  model:"To go, please.",
  explain:"“For here or to go?” você vai ouvir em toda padaria dos EUA. Responda curto: “To go.” ou “For here.”",
  options:()=>[
   {t:"To go, please.",ok:1,act:()=>bkGoto('pay')},
   {t:"For here, thanks.",ok:1,act:()=>bkGoto('pay')},
   {t:"I go to home with bread.",trap:"Entendi a ideia, mas o natural é só “To go, please.”"}]},
 pay:{img:'register',skill:'Pagar e entender o total',
  casual:()=>"Alright, your total is "+bkMoney(bkTotal())+". Cash or card?",
  formal:()=>"Your total comes to "+bkMoney(bkTotal())+". Will that be cash or card?",
  hint:"Try: “Cash, please.”",
  model:"Cash, please.",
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
function bkGoto(step){bk.step=step;bk.busy=false;bkRender()}

/* ---------- motor de tolerância ----------
   Camadas: perfect (1) · good (0.7, aceita com dica) ·
   known (0, erro conhecido com correção) · miss (0, não entendeu).
   Regra do Ryu: palavra-chave certa conta, resto extra não importa;
   grafia errada da palavra-chave não conta. */
function bkNorm(text,voice){
 let t=' '+String(text||'').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[.,!?;:()"“”]/g,' ')
  .replace(/\s+/g,' ')+' ';
 const swaps=[["i'd",'i would'],["i'll",'i will'],["don't",'do not'],["dont",'do not'],
  ["that's",'that is'],["thats",'that is'],["can't",'can not'],["won't",'will not'],
  ["i'm",'i am'],['gonna','going to'],['wanna','want to'],['gimme','give me'],
  ['yeah','yes'],['yep','yes'],['yup','yes'],['okay','ok'],['pls','please'],['plz','please'],
  ['thx','thanks'],['thank u','thank you']];
 swaps.forEach(([a,b])=>{t=t.split(' '+a+' ').join(' '+b+' ')});
 if(voice){ /* homófonos comuns do reconhecimento */
  const hom=[['togo','to go'],['two go','to go'],['for hear','for here'],['cashier','cash'],
   ['catch','cash'],['croissant','croissant'],['crossant','croissant'],['baguett','baguette'],
   ['cheese breads','cheese bread'],['sugar cookies','sugar cookie']];
  hom.forEach(([a,b])=>{t=t.split(' '+a+' ').join(' '+b+' ')});
 }
 return t;
}
function bkHas(t,...ws){return ws.some(w=>t.includes(' '+w+' ')||t.includes(' '+w+'s '))}
function bkFindItem(t){
 /* alias mais longo primeiro: "sugar cookie" antes de "cookie" */
 const all=[];
 BK_ITEMS.forEach(i=>i.aliases.forEach(a=>all.push([a,i])));
 all.sort((a,b)=>b[0].length-a[0].length);
 for(const [a,i] of all)if(t.includes(' '+a+' ')||t.includes(' '+a+'s '))return i;
 return null;
}
function bkQtyOf(t){
 const nums={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,'1':1,'2':2,'3':3,'4':4,'5':5,'6':6};
 for(const [w,n] of Object.entries(nums))if(t.includes(' '+w+' '))return n;
 if(bkHas(t,'couple','pair'))return 2;
 return 1;
}
const BK_KNOWN=[
 {re:/\bi want buy\b/,msg:"Quase! Falta o “to”: “I want to buy...” — ou mais natural: “Can I get...?”"},
 {re:/\bi am want\b|\bme want\b/,msg:"O certo é “I want...” ou “Can I get...?”"},
 {re:/\bhow many is\b|\bhow many cost\b/,msg:"Preço é “How much...?”, não “How many”. “Many” conta coisas."},
 {re:/\bdo not want nothing\b|\bdont want nothing\b|\bno want nothing\b/,msg:"Dupla negação! “I don't want anything else.” ou “That's it, thanks.”"},
 {re:/\bbread special\b|\bbread french\b|\bbread cheese\b/,msg:"Em inglês o adjetivo vem antes: “special bread”, “french bread”, “cheese bread”."},
 {re:/\bmoney paper\b|\bpaper money\b/,msg:"Dinheiro vivo é “cash”. “Cash, please.”"},
 {re:/\bi have hunger\b|\bi am with hunger\b/,msg:"Fome é “I'm hungry”. Pra pedir: “Can I get...?”"},
 {re:/\bgive me\b.*\bnow\b/,msg:"Soou como ordem. O natural: “Can I get..., please?”"},
 {re:/\bbred\b|\bbreeds\b/,msg:"Grafia: é “bread”. Escreve de novo que ela entende!"},
 {re:/\bcroisant\b|\bcroissaint\b|\bcroasan\b/,msg:"Grafia: é “croissant”. Tenta de novo!"},
 {re:/\bcoockie\b|\bcokie\b|\bcooky\b/,msg:"Grafia: é “cookie”. Tenta de novo!"},
 {re:/\bbagete\b|\bbaguete\b|\bbaget\b/,msg:"Grafia: é “baguette”. Tenta de novo!"},
 {re:/\bcheze\b|\bcheeze\b|\bchese\b/,msg:"Grafia: é “cheese”. Tenta de novo!"},
 {re:/\bkeik\b|\bcaik\b/,msg:"Grafia: é “cake”. Tenta de novo!"},
 {re:/\bples\b|\bpleas\b|\bplise\b/,msg:"Quase: “please”. A palavra-chave precisa estar certinha."},
 {re:/\bgoy\b|\bgoi\b/,msg:"Quase: é “go”. “To go, please.”"},
 {re:/\bcaxi\b|\bcashy\b|\bkech\b/,msg:"Quase: é “cash”. “Cash, please.”"},
 {re:/\bpao\b|\bbolacha\b|\bbiscoito\b/,msg:"Em inglês: pão = “bread”, biscoito = “cookie”. Tenta em inglês!"},
 {re:/\bobrigado\b|\bobrigada\b/,msg:"Obrigado em inglês é “thank you” — mas pede o item também!"},
];
function bkJudge(raw,voice){
 const step=bk.step,s=BK_STEPS[step];
 const t=bkNorm(raw,voice);
 const item=bkFindItem(t),qty=bkQtyOf(t);
 const polite=bkHas(t,'please','thank you','thanks');
 const verb=bkHas(t,'can i get','can i have','i would like','i will take','i will have',
   'could i get','may i have','i want','give me','get me','i need');
 const greet=bkHas(t,'hi','hello','hey','good morning','good afternoon');
 const perfect=(act,note)=>({tier:'perfect',pts:1,act,note});
 const good=(act,note)=>({tier:'good',pts:0.7,act,note:note||('Funcionou! O jeito mais natural: “'+s.model+'”')});
 const known=msg=>({tier:'known',pts:0,note:msg});
 const miss=()=>({tier:'miss',pts:0,note:s.explain});
 for(const k of BK_KNOWN)if(k.re.test(t)){
   /* erro conhecido só barra se não houver resposta válida junto */
   const hasValid=item||bkHas(t,'to go','for here','cash','that is it','sure','yes','no');
   if(!hasValid||/want buy|how many|nothing|money paper|give me/.test(k.re.source))return known(k.msg);
 }
 /* v39 · conversa natural que não avança nem pontua (tier 'info'):
    ela responde e a conversa continua no mesmo passo. */
 const info=(note,say)=>({tier:'info',pts:0,note,say:say||note});
 if(bkHas(t,'how are you',"how's your day",'how is your day',"how's it going",'how is it going','hows your day'))
   return info("Pretty good, thanks for asking! What can I get for you?");
 if(bkHas(t,'say that again','say again','repeat that','did not catch','didnt catch',"didn't catch",'one more time','come again'))
   return info(bkPrompt(step),bkPrompt(step));
 if(bkHas(t,'more slowly','speak slowly','slow down','slower please'))
   return {...info(bkPrompt(step),bkPrompt(step)),slow:true};
 if(bkHas(t,'is it fresh','fresh today','baked today','is the bread fresh'))
   return info("Fresh out of the oven this morning!");
 if(bkHas(t,'how much')&&step!=='more'){
   if(item)return info('The '+item.name+' is '+bkMoney(item.price)+'.');
   return info('Pergunta de um item: “How much is the cake?”');
 }
 if(bkHas(t,'thank you so much','thanks so much','thank you very much')&&!item&&!bkHas(t,'that is it','that is all'))
   return info("You're welcome! Anything else?");
 if(bkHas(t,'have a great day','have a nice day','have a good day'))
   return info('You too! Come back soon!');
 switch(step){
  case 'greet':{
   if(bkHas(t,'recommend','suggest','recommendation','what is good','whats good','popular','best'))
     return perfect(()=>bkGoto('recommend'));
   if(item&&verb&&polite)return perfect(()=>bkAdd(item.id,qty));
   if(item&&verb)return good(()=>bkAdd(item.id,qty),'Funcionou! Só coloca “please” no fim pra soar gentil: “Can I get '+item.name+', please?”');
   if(item)return good(()=>bkAdd(item.id,qty),'Ela entendeu o item! O jeito completo: “Can I get '+item.name+', please?”');
   if(greet)return known('Oi! Agora pede alguma coisa: “Can I get a croissant, please?”');
   return miss();}
  case 'recommend':{
   const no=bkHas(t,'no','nope','not today','instead','rather');
   const yes=bkHas(t,'sure','yes','ok','sounds good','sounds great','i will take','i will try','try one','lets do it','perfect','great');
   if(no&&item)return perfect(()=>bkAdd(item.id,qty));
   if(yes&&qty>1)return perfect(()=>bkAdd('special',qty));
   if(yes)return perfect(()=>bkAdd('special',1));
   if(item)return good(()=>bkAdd(item.id,qty));
   if(no)return good(()=>bkGoto(bk.cart.length?'more':'greet'),'Sem problema! '+(bk.cart.length?'Ela pergunta se quer mais alguma coisa.':'Pede outra coisa do cardápio.'));
   return miss();}
  case 'more':{
   if(bkHas(t,'how much','price','cost','how much is it')){
     if(item&&item.id!=='cake')return good(()=>bkGoto('more'),'Ela respondeu: '+item.label+' custa '+bkMoney(item.price)+'. Quer levar? Pede o item ou fecha com “That\'s it.”');
     return perfect(()=>bkGoto('price'));}
   if(bkHas(t,'that is it','that is all','nothing else','nothing more','no thanks','no thank you','all set','i am done','done','finish','finished','that will be all','just that','only that'))
     return perfect(()=>bkGoto('togo'));
   if(bkHas(t,'no')&&!item)return good(()=>bkGoto('togo'),'Entendido! O fechamento natural: “That\'s it, thanks.”');
   if(item&&verb)return perfect(()=>bkAdd(item.id,qty));
   if(item)return good(()=>bkAdd(item.id,qty),'Adicionado! Completo seria: “Can I also get '+item.name+'?”');
   if(bkHas(t,'yes'))return known('Mais o quê? Fala o item: “Can I also get a cookie?”');
   return miss();}
  case 'price':{
   if(bkHas(t,'no','nope','not today'))return perfect(()=>bkGoto('togo'));
   if(bkHas(t,'yes','sure','ok','please','one slice','i will take','sounds good'))return perfect(()=>bkAdd('cake',1));
   if(item&&item.id==='cake')return good(()=>bkAdd('cake',1));
   return miss();}
  case 'togo':{
   if(bkHas(t,'to go','take away','takeaway','take out','for takeaway'))return perfect(()=>bkGoto('pay'));
   if(bkHas(t,'for here','eat here','stay here','here please','sit here','inside'))return perfect(()=>bkGoto('pay'));
   if(bkHas(t,'go','home','leaving','take it','bag'))return good(()=>bkGoto('pay'),'Ela entendeu que é pra levar! O jeito dela: “To go, please.”');
   if(bkHas(t,'here','stay','sit','table'))return good(()=>bkGoto('pay'),'Ela entendeu que é pra comer aqui! O jeito dela: “For here, thanks.”');
   return miss();}
  case 'pay':{
   if(bkHas(t,'cash'))return perfect(()=>bkGoto('wallet'));
   if(bkHas(t,'card','credit','debit','credit card','apple pay','phone'))
     return good(()=>bkGoto('wallet'),'Cartão também aceita — mas hoje o treino é com dinheiro vivo, pra praticar notas e moedas!');
   if(bkHas(t,'money','dollar','dollars','bill','bills','coins'))return good(()=>bkGoto('wallet'),'Entendido! A palavra dela pra dinheiro vivo é “cash”.');
   return miss();}
 }
 return miss();
}

/* ---------- desenhos: notas, moedas, ícones ---------- */
function bkBillSvg(v,cls){
 const names={1:'ONE',5:'FIVE',10:'TEN',20:'TWENTY'};
 const faces={1:'WASHINGTON',5:'LINCOLN',10:'HAMILTON',20:'JACKSON'};
 return `<svg class="bk2-bill-svg ${cls||''}" viewBox="0 0 220 94" aria-hidden="true">
  <defs><linearGradient id="bkg${v}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#eef3df"/><stop offset=".5" stop-color="#cfe0bd"/><stop offset="1" stop-color="#e6efD6"/></linearGradient>
   <pattern id="bkp${v}" width="7" height="7" patternUnits="userSpaceOnUse">
    <circle cx="3.5" cy="3.5" r="2.6" fill="none" stroke="#7d9b76" stroke-width=".5" opacity=".45"/></pattern></defs>
  <rect x="1.5" y="1.5" width="217" height="91" rx="6" fill="url(#bkg${v})" stroke="#4d6b45" stroke-width="2"/>
  <rect x="7" y="7" width="206" height="80" rx="4" fill="url(#bkp${v})" stroke="#4d6b45" stroke-width="1"/>
  <ellipse cx="110" cy="47" rx="27" ry="34" fill="#dfe9cf" stroke="#4d6b45" stroke-width="1.4"/>
  <ellipse cx="110" cy="40" rx="11" ry="13" fill="#9db98f"/>
  <path d="M92 78c3-13 9-19 18-19s15 6 18 19z" fill="#7d9b76"/>
  <circle cx="168" cy="47" r="13" fill="none" stroke="#3f7a4d" stroke-width="2"/>
  <circle cx="168" cy="47" r="8.5" fill="#bcd3ac" stroke="#3f7a4d"/>
  <text x="168" y="51" text-anchor="middle" font-size="9" font-weight="800" fill="#2f4a2a">$</text>
  <text x="110" y="16" text-anchor="middle" font-size="8.5" letter-spacing="1.6" fill="#33502e" font-family="Georgia,serif">THE UNITED STATES OF AMERICA</text>
  <text x="110" y="89" text-anchor="middle" font-size="8" letter-spacing="2.4" fill="#33502e" font-family="Georgia,serif">${names[v]} DOLLAR${v>1?'S':''}</text>
  <text x="110" y="84" text-anchor="middle" font-size="5.5" letter-spacing="1.5" fill="#5a7355">${faces[v]}</text>
  <text x="16" y="24" font-size="15" font-weight="800" fill="#2f4a2a" font-family="Georgia,serif">${v}</text>
  <text x="204" y="24" font-size="15" font-weight="800" fill="#2f4a2a" text-anchor="end" font-family="Georgia,serif">${v}</text>
  <text x="16" y="82" font-size="15" font-weight="800" fill="#2f4a2a" font-family="Georgia,serif">${v}</text>
  <text x="204" y="82" font-size="15" font-weight="800" fill="#2f4a2a" text-anchor="end" font-family="Georgia,serif">${v}</text>
  <text x="34" y="40" font-size="6.5" fill="#3f7a4d" font-family="monospace">B${v}48291037A</text>
 </svg>`;
}
function bkCoinSvg(c,cls){
 const cents=Math.round(c*100);
 const label={25:'QUARTER',10:'DIME',5:'NICKEL',1:'PENNY'}[cents];
 const copper=cents===1;
 const face=copper?['#f2c094','#c97e4a','#8a4f24']:['#fdfdfd','#cfd4d6','#8f979c'];
 const ink=copper?'#6e3a16':'#4c565c';
 return `<svg class="bk2-coin-svg ${cls||''}" viewBox="0 0 100 100" aria-hidden="true">
  <defs><radialGradient id="bkc${cents}" cx=".35" cy=".3" r=".9">
   <stop offset="0" stop-color="${face[0]}"/><stop offset=".6" stop-color="${face[1]}"/><stop offset="1" stop-color="${face[2]}"/>
  </radialGradient></defs>
  <circle cx="50" cy="50" r="47" fill="url(#bkc${cents})" stroke="${ink}" stroke-width="2"/>
  <circle cx="50" cy="50" r="43" fill="none" stroke="${ink}" stroke-width="3" stroke-dasharray="2.2 2.6" opacity=".55"/>
  <circle cx="50" cy="50" r="36" fill="none" stroke="${ink}" stroke-width="1" opacity=".6"/>
  <ellipse cx="50" cy="42" rx="10" ry="12" fill="${ink}" opacity=".5"/>
  <path d="M34 74c3-11 8-16 16-16s13 5 16 16z" fill="${ink}" opacity=".5"/>
  <text x="50" y="24" text-anchor="middle" font-size="8" letter-spacing="1.6" fill="${ink}" font-weight="700">LIBERTY</text>
  <text x="50" y="90" text-anchor="middle" font-size="10.5" font-weight="800" fill="${ink}">${cents}¢</text>
  <text x="50" y="80" text-anchor="middle" font-size="6" letter-spacing="1.2" fill="${ink}">${label}</text>
 </svg>`;
}
function bkMoneyArt(v,cls){return v>=1?bkBillSvg(v,cls):bkCoinSvg(v,cls)}
const BK_ICON={
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/></svg>',
 mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="m16 9 5 6M21 9l-5 6"/></svg>',
 music:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
 close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>',
 bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 wallet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 14.5h.01" stroke-linecap="round"/></svg>',
 repeat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/></svg>',
 croissant:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 15c-1.5-1-2-3-1-4.5C4 9 6 9 7 10c.5-2.5 2.5-4 5-4s4.5 1.5 5 4c1-1 3-1 4 .5 1 1.5.5 3.5-1 4.5-1.2.8-2.7.4-3.6-.6-.8 1.3-2.5 2.1-4.4 2.1s-3.6-.8-4.4-2.1C6.7 15.4 5.2 15.8 4 15z"/></svg>'
};

/* ---------- render: tela única ---------- */
function bkCartChipHtml(){
 if(!bk.cart.length)return '';
 return `<button class="bk2-cartchip" id="bkCartChip" aria-label="Ver pedido">
   <span class="bk2-ico">${BK_ICON.bag}</span><b>${bkQty()}</b><span>${bkMoney(bkTotal())}</span></button>
  <div class="bk2-cartpop" id="bkCartPop" hidden>
   ${bk.cart.map(c=>`<div class="bk2-cartrow"><img src="${bkImgSrc(c.img)}" alt=""><span>${c.qty} × ${c.label}</span><b>${bkMoney(c.price*c.qty)}</b></div>`).join('')}
   <div class="bk2-cartrow total"><span>Total</span><b>${bkMoney(bkTotal())}</b></div>
  </div>`;
}
function bkSceneHtml(img,speech){
 return `<div class="bk2-scene">
   <img class="bk2-img" id="bkImg" src="${bkImgSrc(img)}" alt="Atendente da padaria">
   <div class="bk2-shade"></div>
   ${bkCartChipHtml()}
   <div class="bk2-speech" id="bkSpeech"><span class="bk2-speech-name">Bakery</span>${esc(speech)}</div>
   <div class="bk2-toast" id="bkToast" aria-live="polite"></div>
  </div>`;
}
/* cardápio tocável (escrever: insere o nome · falar: ouve o nome) */
function bkMenuHtml(label){
 return `<div class="bk2-menu"><span class="bk2-menu-label">${esc(label)}</span>
  <div class="bk2-menu-chips">${BK_ITEMS.map(i=>
   `<button type="button" class="bk2-menu-chip" data-bk-menu="${i.id}">${esc(i.name)} <b>${bkMoney(i.price)}</b></button>`).join('')}</div></div>`;
}
/* linha Dica + Expressões — presente em TODOS os passos e modos (v39) */
function bkActionsHtml(cls){
 return `<div class="bk2-actions ${cls||''}">
   <button type="button" class="bk2-action" data-bk-hint><span class="bk2-ico sm">${BK_ICON.bulb}</span>Dica</button>
   <button type="button" class="bk2-action expr" data-bk-expr><span class="bk2-ico sm">${BK_ICON.chat}</span>Expressões úteis</button>
  </div>`;
}
function bkHintText(){
 if(bk.step==='wallet')return 'Entrega notas e moedas até cobrir '+bkMoney(bkTotal())+'. Pode passar do valor — ela devolve o troco!';
 if(bk.step==='done')return 'Compra feita! Toca em Expressões úteis pra revisar as frases da padaria.';
 return (BK_STEPS[bk.step]&&BK_STEPS[bk.step].hint)||'Try: “Can I get a croissant, please?”';
}
function bkAnswerHtml(step){
 const s=BK_STEPS[step];
 if(bk.mode==='easy'){
  const opts=[...s.options()].sort(()=>Math.random()-0.5);bk._opts=opts;
  return `<div class="bk2-options">${opts.map((o,i)=>
   `<button class="bk2-opt" data-bk-opt="${i}" style="animation-delay:${i*60}ms">${esc(o.t)}</button>`).join('')}</div>`;
 }
 if(bk.mode==='medium'){
  return bkMenuHtml('toca num item pra escrever o nome')+`<form id="bkWriteForm" class="bk2-write">
    <input id="bkWriteInput" autocomplete="off" autocapitalize="off" spellcheck="false"
      placeholder="Type in English... (só o item já vale!)">
    <button class="bk2-send" aria-label="Enviar">${BK_ICON.check}</button></form>`;
 }
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR)return `<div class="bk2-voice"><p class="bk2-note">Este navegador não tem reconhecimento de voz — no Chrome do Android funciona. Treine escrevendo:</p>
   <form id="bkWriteForm" class="bk2-write"><input id="bkWriteInput" autocomplete="off" placeholder="Type in English...">
   <button class="bk2-send" aria-label="Enviar">${BK_ICON.check}</button></form></div>`+bkMenuHtml('cardápio do dia');
 return `<div class="bk2-voice">
   <button id="bkRecBtn" class="bk2-rec"><span class="bk2-rec-light"></span>
     <span class="bk2-ico">${BK_ICON.mic}</span><span id="bkRecLabel">Tap and speak</span></button>
   <p class="bk2-heard" id="bkHeard">Fala do teu jeito — a palavra-chave já conta.</p>
  </div>`+bkMenuHtml('toca num item pra ouvir o nome');
}
function bkWalletHtml(){
 const total=bkTotal();const traySum=bk.tray.reduce((a,b)=>a+b,0);
 const bills=[20,10,5,1],coins=[0.25,0.10,0.05,0.01];
 return bkSceneHtml('register',(bk.formal?'That will be ':'Alright, that\'s ')+bkMoney(total)+'. Whenever you\'re ready.')
 +`<div class="bk2-wallet">
   <div class="bk2-tray" id="bkTray">
     <span class="bk2-tray-label">Bandeja</span>
     <div class="bk2-tray-items" id="bkTrayItems">
       ${bk.tray.length?bk.tray.map((v,i)=>`<span class="bk2-tray-item ${v>=1?'bill':'coin'}" style="--r:${(i%5-2)*4}deg">${bkMoneyArt(v)}</span>`).join('')
         :'<span class="bk2-tray-empty">toca nas notas e moedas pra entregar</span>'}
     </div>
     <b class="bk2-tray-sum" id="bkTraySum">${bkMoney(traySum)}</b>
   </div>
   <div class="bk2-leather">
     <div class="bk2-bills">${bills.map(b=>
       `<button class="bk2-billbtn" data-bk-money="${b}" aria-label="Nota de ${b} dólares">${bkBillSvg(b)}</button>`).join('')}</div>
     <div class="bk2-coins">${coins.map(c=>
       `<button class="bk2-coinbtn" data-bk-money="${c}" aria-label="Moeda de ${Math.round(c*100)} centavos">${bkCoinSvg(c)}</button>`).join('')}</div>
   </div>
   ${bkActionsHtml()}
   <div class="bk2-walletactions">
     <button class="bk2-ghost" id="bkClearTray" ${bk.tray.length?'':'disabled'}>Pegar de volta</button>
     <button class="bk2-paybtn" id="bkPayBtn" ${traySum?'':'disabled'}>
       <span class="bk2-ico sm">${BK_ICON.wallet}</span>Entregar ${traySum?bkMoney(traySum):'o dinheiro'}</button>
   </div>
  </div>`;
}
function bkDoneHtml(){
 const pct=bk.maxPoints?Math.max(0,Math.min(100,Math.round(bk.points/bk.maxPoints*100))):100;
 const skillInfo={
  'Cumprimentar e pedir':[BK_ICON.chat,'Pedir com “Can I get...?” + item + “please”.'],
  'Pedir recomendação':[BK_ICON.star,'Aceitar sugestão: “Sure, I\'ll take one.”'],
  'Adicionar itens':[BK_ICON.bag,'“Anything else?” → outro item ou “That\'s it.”'],
  'Perguntar preço':[BK_ICON.bulb,'“How much is...?” e preço falado: “five fifty”.'],
  'Pra viagem ou comer aqui':[BK_ICON.croissant,'“For here or to go?” → “To go, please.”'],
  'Pagar e entender o total':[BK_ICON.wallet,'Notas, moedas e troco em dólar.']};
 const rows=Object.entries(bk.skills).map(([k,v],i)=>{
  const p=v.max?Math.max(0,Math.min(100,Math.round(v.pts/v.max*100))):100;
  const [icon,desc]=skillInfo[k]||[BK_ICON.star,''];
  const verdict=p>=90?'Mandou bem':p>=60?'Quase lá':'Vale revisar';
  return `<div class="bk2-skill" style="animation-delay:${i*110}ms">
    <span class="bk2-skill-ico">${icon}</span>
    <div class="bk2-skill-main"><div class="bk2-skill-top"><b>${k}</b><span class="bk2-verdict ${p>=90?'great':p>=60?'mid':'low'}">${verdict}</span></div>
    <small>${desc}</small>
    <div class="bk2-bar"><i style="--w:${p}%"></i></div></div>
    <b class="bk2-skill-pct" data-count="${p}">0%</b></div>`}).join('');
 const errors=bk.log.filter(l=>l.pts<1);
 const errHtml=errors.length?`<h4 class="bk2-an-h">Onde tropeçou — e o jeito natural</h4>
   <div class="bk2-errors">${errors.map(l=>`<div class="bk2-error">
     <span class="bk2-error-skill">${l.skill}</span>
     ${l.said?`<p class="bk2-said">Você: “${esc(l.said)}”</p>`:''}
     <p class="bk2-model">Natural: <b>“${esc(l.model)}”</b></p>
     ${l.note?`<small>${esc(l.note)}</small>`:''}</div>`).join('')}</div>`
  :`<p class="bk2-perfect"><span class="bk2-ico">${BK_ICON.star}</span>Compra perfeita, sem tropeços. Sobe pro modo difícil e fala no microfone!</p>`;
 const C=2*Math.PI*34;
 return bkSceneHtml('bag','Thanks for stopping by! Come back soon!')
 +`<section class="bk2-analysis">
   <div class="bk2-an-head">
     <div class="bk2-ring"><svg viewBox="0 0 84 84">
       <circle cx="42" cy="42" r="34" class="bk2-ring-bg"/>
       <circle cx="42" cy="42" r="34" class="bk2-ring-fg" style="--dash:${C};--off:${C*(1-pct/100)}"/></svg>
       <b data-count="${pct}" data-suffix="%">0%</b></div>
     <div><h3>Como você foi</h3>
       <p>${bk.right} resposta(s) que funcionaram · ${bk.wrong} tropeço(s)<br>
       Pedido de ${bkMoney(bkTotal())}${bk.change>0.001?' · troco de '+bkMoney(bk.change):''}</p></div>
   </div>
   <div class="bk2-skills">${rows}</div>
   ${errHtml}
   <div class="bk2-an-actions">
     <button class="bk2-paybtn" id="bkAgain"><span class="bk2-ico sm">${BK_ICON.repeat}</span>Comprar de novo</button>
     <button class="bk2-ghost dark" id="bkDoneClose">Fechar</button>
   </div>
   ${bkActionsHtml('light')}
  </section>`;
}
function bkRender(){
 if(!bk)return;const el=bkStageEl();
 clearTimeout(bk.hintTimer);clearTimeout(bk.phoneTimer);clearTimeout(bk.toastTimer);
 bkHidePhone(true); /* dica do passo anterior não fica pendurada */
 const xp=document.getElementById('bkExpr');if(xp)xp.remove();
 document.body.classList.add('bk-locked');document.documentElement.classList.add('bk-locked');
 const step=bk.step;
 const modes=[['easy','Fácil'],['medium','Médio'],['hard','Difícil']];
 let body='';
 if(step==='wallet')body=bkWalletHtml();
 else if(step==='done')body=bkDoneHtml();
 else{
  const s=BK_STEPS[step];const img=bk.flash||s.img;bk.flash=null;
  body=bkSceneHtml(img,bkPrompt(step))+`<div class="bk2-answer">${bkAnswerHtml(step)}${bkActionsHtml()}</div>`;
 }
 el.innerHTML=`<div class="bk2-stage" role="dialog" aria-label="Simulador de padaria">
  <header class="bk2-head">
    <div class="bk2-modes">${modes.map(m=>
      `<button class="bk2-mode ${bk.mode===m[0]?'active':''}" data-bk-mode="${m[0]}">${m[1]}</button>`).join('')}</div>
    <div class="bk2-tools">
      <button class="bk2-tool ${bk.voice?'on':''}" id="bkVoiceTgl" title="Voz dela" aria-label="Voz dela">${bk.voice?BK_ICON.sound:BK_ICON.mute}</button>
      <button class="bk2-tool ${bk.music?'on':''}" id="bkMusicTgl" title="Som da padaria" aria-label="Som da padaria">${BK_ICON.music}</button>
      <button class="bk2-tool bk2-tone" id="bkToneTgl" title="Tom dela">${bk.formal?'Formal':'Casual'}</button>
      <button class="bk2-tool" id="bkCloseBtn" title="Fechar" aria-label="Fechar">${BK_ICON.close}</button>
    </div>
  </header>
  <div class="bk2-body bk2-step-${step} bk2-mode-${bk.mode}">${body}</div>
 </div>`;
 bkBind();
 if(step!=='wallet'&&step!=='done')bkSay(bkPrompt(step));
 if(step==='wallet')bkSay('Alright, that\'s '+bkMoney(bkTotal())+'. Whenever you\'re ready.');
 if(step==='done'){bkSay('Thanks for stopping by! Come back soon!');bkAnimateCounts()}
 if((bk.mode==='medium'||bk.mode==='hard')&&BK_STEPS[step])
  bk.hintTimer=setTimeout(()=>bkShowPhone(bkHintText()),25000);
 /* sem autofocus: o teclado não pode cobrir a dica nem a fala dela */
}
function bkAnimateCounts(){
 document.querySelectorAll('[data-count]').forEach(elm=>{
  const target=Math.max(0,Math.min(100,Number(elm.dataset.count)||0)),suffix=elm.dataset.suffix||'%';
  const t0=performance.now(),dur=900;
  const tick=now=>{const p=Math.min(1,(now-t0)/dur);
   elm.textContent=Math.max(0,Math.round(target*(1-Math.pow(1-p,3))))+suffix;
   if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
 });
}
/* ---------- celular da dica: cantinho, inclinado ----------
   v39 · CAUSA do botão "quebrado": o celular tinha z-index 400 e o
   palco .bk2-stage tem z-index 9999 — a dica nascia ATRÁS do overlay,
   invisível, nos modos escrever e falar (e na dica automática).
   Agora .bk2-phone fica acima do palco (styles.css) e bkRender
   remove a dica velha a cada passo. */
function bkShowPhone(text){
 let p=document.getElementById('bkPhone');
 if(p)p.remove();
 const now=new Date();
 const hh=String(now.getHours()).padStart(2,'0'),mm=String(now.getMinutes()).padStart(2,'0');
 p=document.createElement('div');p.id='bkPhone';p.className='bk2-phone';
 p.innerHTML=`<div class="bk2-phone-btn side1"></div><div class="bk2-phone-btn side2"></div>
  <div class="bk2-phone-screen">
   <div class="bk2-phone-island"></div>
   <div class="bk2-phone-status"><span>${hh}:${mm}</span>
     <span class="bk2-phone-sig"><i></i><i></i><i></i><i></i></span></div>
   <div class="bk2-phone-clock">${hh}:${mm}</div>
   <div class="bk2-notif">
     <span class="bk2-notif-ico">${BK_ICON.croissant}</span>
     <div><b>Trilha · Bakery tip <small>now</small></b><p>${esc(text)}</p></div>
   </div>
   <div class="bk2-phone-home"></div>
  </div>`;
 document.body.appendChild(p);
 requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('in')));
 if(navigator.vibrate)navigator.vibrate(50);
 bkSfx('pop');
 p.innerHTML+='<button type="button" class="bk2-phone-close" aria-label="Fechar dica">×</button>';p.querySelector('.bk2-phone-close').addEventListener('click',e=>{e.stopPropagation();bkHidePhone()});
 clearTimeout(bk&&bk.phoneTimer);
 if(bk)bk.phoneTimer=setTimeout(bkHidePhone,15000);
}
function bkHidePhone(now){
 const p=document.getElementById('bkPhone');if(!p)return;
 if(now){p.remove();return}
 p.classList.remove('in');p.classList.add('out');
 setTimeout(()=>p.remove(),500);
}
/* ---------- feedback + respostas ---------- */
function bkToast(kind,html,hideMs){
 const t=document.getElementById('bkToast');if(!t)return;
 clearTimeout(bk&&bk.toastTimer);
 t.className='bk2-toast show '+kind;t.innerHTML=html;
 if(hideMs&&bk)bk.toastTimer=setTimeout(()=>{t.classList.remove('show')},hideMs);
}
function bkSetImg(key){const im=document.getElementById('bkImg');if(im)im.src=bkImgSrc(key)}
function bkAnswer(result,said,chosenBtn){
 if(bk.busy)return;bk.busy=true;
 const s=BK_STEPS[bk.step];
 if(result.tier==='info'){ /* conversa natural: responde, não pontua, não avança */
  bkToast('ok','<b>Bakery:</b> '+esc(result.note),5200);
  bkSay(result.say||result.note,result.slow?{rate:0.7}:undefined);
  setTimeout(()=>{bk.busy=false},700);
  return;
 }
 bkScore(s.skill,result.pts,{said:said||'',model:s.model,note:result.tier==='perfect'?'':result.note,pts:result.pts});
 if(result.tier==='perfect'||result.tier==='good'){
  bkSetImg('happy');bkSfx('pop');
  bkToast('ok',result.tier==='perfect'
    ?`<b>${bk.formal?'Very good.':'You got it!'}</b>`
    :`<b>Funcionou!</b> ${esc(result.note||'')}`);
  if(result.tier==='perfect')bkSay(bk.formal?'Very good.':'You got it!');
  setTimeout(()=>{bk.busy=false;result.act&&result.act()},result.tier==='perfect'?950:2100);
 }else{
  if(chosenBtn)chosenBtn.classList.add('wrong');
  bkSetImg('laugh');bkSfx('buzz');
  bkToast('err','<b>Ha! Close one...</b>');
  bkSay('Ha! Close one...');
  setTimeout(()=>{bkSetImg('explain');bkToast('explain',esc(result.note||s.explain))},1500);
  setTimeout(()=>{bk.busy=false;bkRender()},4200);
 }
}
function bkPay(keepChange){
 keepChange=keepChange===true; /* clique passa o evento — não é keepChange */
 const total=bkTotal();const given=bk.tray.reduce((a,b)=>a+b,0);
 if(given<total-0.001){
  bkScore('Pagar e entender o total',0,{said:bkMoney(given),model:bkMoney(total),
    note:'Faltou '+bkMoney(total-given)+'. Confere o total antes de entregar!',pts:0});
  bkSetImg('no');bkSfx('buzz');
  bkToast('err',`<b>Hmm...</b> That's ${bkMoney(given)} — you're ${bkMoney(total-given)} short.`);
  bkSay('Hmm, you are a little short.');
  return;
 }
 bkScore('Pagar e entender o total',1,{said:bkMoney(given),model:bkMoney(total),note:'',pts:1});
 bk.change=keepChange?0:Math.round((given-total)*100)/100;
 bk.changeItems=[];
 let rest=bk.change;
 [20,10,5,1,0.25,0.10,0.05,0.01].forEach(v=>{while(rest>=v-0.001){bk.changeItems.push(v);rest=Math.round((rest-v)*100)/100}});
 bkSetImg('bag');bkSfx('register');
 bkToast('ok',keepChange&&given>total+0.001
   ?'<b>Oh, thank you!</b> That is so kind of you.'
   :bk.change>0.001
   ?`<b>Perfect!</b> Here's your change: ${bkMoney(bk.change)}`
   :'<b>Exact change — love it!</b>');
 bkSay(keepChange&&given>total+0.001?'Oh, thank you! That is so kind of you. Enjoy!'
   :bk.change>0.001?'Perfect! Here is your change. Enjoy!':'Exact change, love it! Enjoy!');
 const tray=document.getElementById('bkTrayItems');
 if(tray&&bk.changeItems.length){
  const lbl=document.querySelector('.bk2-tray-label');if(lbl)lbl.textContent='Troco';tray.innerHTML=bk.changeItems.map((v,i)=>
   `<span class="bk2-tray-item change ${v>=1?'bill':'coin'}" style="--r:${(i%5-2)*4}deg;animation-delay:${i*160}ms">${bkMoneyArt(v)}</span>`).join('');
  const sum=document.getElementById('bkTraySum');if(sum)sum.textContent=bkMoney(bk.change);
 }
 setTimeout(()=>bkGoto('done'),bk.changeItems.length?3400:2400);
}
/* ---------- expressões úteis (v39) ----------
   Estrutura reutilizável: um "set" por cenário (padaria hoje,
   mercado depois é só adicionar outro set e chamar bkOpenExpr('mercado')).
   item: {en, pt, use:[passos onde dá pra usar como resposta],
          kind:'answer' (padrão, vai pro bkJudge) | 'info' (ela responde,
          não avança) | 'repeat' | 'repeatSlow' | 'explain' | 'enough' |
          'keepChange' | 'changeCheck', reply:texto ou função} */
const BK_EXPR_SETS={
 bakery:{title:'Expressões da padaria',sub:'Ouve, lê a tradução e usa na conversa quando o botão “Usar” aparecer.',
  groups:[
  {title:'Conversar e pedir',items:[
   {en:"Hi! How's your day going?",pt:'Oi! Como tá seu dia?',use:['greet']},
   {en:'What do you recommend?',pt:'O que você recomenda?',use:['greet','more']},
   {en:'Can I get a croissant, please?',pt:'Me vê um croissant, por favor?',use:['greet','more']},
   {en:"I'd like two cheese breads, please.",pt:'Queria dois pães de queijo, por favor.',use:['greet','more']},
   {en:'Can I also get a cookie?',pt:'Posso pegar um biscoito também?',use:['more']},
   {en:'Is the bread fresh today?',pt:'O pão tá fresquinho hoje?',use:['greet','more','recommend']},
   {en:"That's it, thanks.",pt:'É só isso, obrigado.',use:['more','price']},
   {en:'To go, please.',pt:'Pra viagem, por favor.',use:['togo']},
   {en:'For here, please.',pt:'Pra comer aqui, por favor.',use:['togo']},
   {en:'No, thank you.',pt:'Não, obrigado.',use:['recommend','price','more']}]},
  {title:'Quando não entender',items:[
   {en:'Sorry, could you say that again?',pt:'Desculpa, pode repetir?',use:['greet','recommend','more','price','togo','pay'],kind:'repeat'},
   {en:'Could you speak more slowly, please?',pt:'Pode falar mais devagar, por favor?',use:['greet','recommend','more','price','togo','pay'],kind:'repeatSlow'},
   {en:"Sorry, I didn't catch that.",pt:'Desculpa, não peguei o que você falou.',use:['greet','recommend','more','price','togo','pay'],kind:'repeat'},
   {en:'What does that mean?',pt:'O que isso quer dizer?',use:['greet','recommend','more','price','togo','pay'],kind:'explain'}]},
  {title:'Preço e pagamento',items:[
   {en:'How much is the cake?',pt:'Quanto custa o bolo?',use:['greet','more','recommend']},
   {en:'Cash, please.',pt:'Dinheiro vivo, por favor.',use:['pay']},
   {en:'Do you take card?',pt:'Vocês aceitam cartão?',use:['pay','wallet'],
    reply:'We take cash, card and phone pay. Today, let\'s practice with cash!'},
   {en:'Can I pay with my phone?',pt:'Posso pagar com o celular?',use:['pay','wallet'],
    reply:'You sure can! But today, let\'s practice with cash.'},
   {en:'Sorry, I only have a big bill.',pt:'Desculpa, só tenho nota grande.',use:['wallet'],
    reply:'No problem at all — I have plenty of change!'},
   {en:'Can you break a twenty?',pt:'Você troca uma nota de vinte?',use:['wallet'],
    reply:'Sure thing! Hand it over and I\'ll count it out.'},
   {en:'Is this enough?',pt:'Isso é o bastante?',use:['wallet'],kind:'enough'},
   {en:'Keep the change.',pt:'Fica com o troco.',use:['wallet'],kind:'keepChange'},
   {en:'Sorry, is this the right change?',pt:'Desculpa, o troco tá certo?',use:['wallet','done'],kind:'changeCheck'},
   {en:'Can I get a receipt, please?',pt:'Posso pegar a notinha, por favor?',use:['wallet','done'],
    reply:'Of course! Here you go.'}]},
  {title:'Gentilezas',items:[
   {en:'Thank you so much!',pt:'Muito obrigado!',use:['more','togo','pay','wallet','done'],
    reply:"You're so welcome!"},
   {en:'Have a great day!',pt:'Tenha um ótimo dia!',use:['wallet','done'],reply:'You too! Come back soon!'},
   {en:'See you next time!',pt:'Até a próxima!',use:['done'],reply:'See you soon!'}]}]}
};
function bkExprFlat(setKey){
 const out=[];BK_EXPR_SETS[setKey].groups.forEach(g=>g.items.forEach(it=>out.push(it)));return out;
}
function bkExprItemHtml(it,idx,step){
 const usable=it.use&&it.use.includes(step);
 return `<div class="bk2-expr-item ${usable?'usable':''}">
   <div class="bk2-expr-main"><b>${esc(it.en)}</b><small>${esc(it.pt)}</small></div>
   <button type="button" class="bk2-expr-hear" data-bk-expr-hear="${idx}" aria-label="Ouvir: ${esc(it.en)}">${BK_ICON.sound}</button>
   ${usable?`<button type="button" class="bk2-expr-use" data-bk-expr-use="${idx}">Usar</button>`:''}
  </div>`;
}
function bkOpenExpr(setKey){
 setKey=setKey||'bakery';
 const set=BK_EXPR_SETS[setKey];if(!set||!bk)return;
 bkCloseExpr();
 const flat=bkExprFlat(setKey);const step=bk.step;
 const now=flat.map((it,i)=>[it,i]).filter(([it])=>it.use&&it.use.includes(step));
 const panel=document.createElement('div');
 panel.id='bkExpr';panel.className='bk2-expr';
 panel.innerHTML=`<div class="bk2-expr-backdrop" data-bk-expr-close></div>
  <section class="bk2-expr-sheet" role="dialog" aria-label="${esc(set.title)}">
   <div class="bk2-expr-grab"></div>
   <header class="bk2-expr-head"><div><h3>${esc(set.title)}</h3><p>${esc(set.sub)}</p></div>
    <button type="button" class="bk2-expr-x" data-bk-expr-close aria-label="Fechar expressões">${BK_ICON.close}</button></header>
   <div class="bk2-expr-scroll">
    ${now.length?`<h4 class="bk2-expr-h now">Pra usar agora</h4>
      ${now.map(([it,i])=>bkExprItemHtml(it,i,step)).join('')}`:''}
    ${set.groups.map(g=>`<h4 class="bk2-expr-h">${esc(g.title)}</h4>
      ${g.items.map(it=>bkExprItemHtml(it,flat.indexOf(it),step)).join('')}`).join('')}
   </div>
  </section>`;
 const stage=document.querySelector('.bk2-stage');
 (stage||document.body).appendChild(panel);
 requestAnimationFrame(()=>requestAnimationFrame(()=>panel.classList.add('in')));
 panel.querySelectorAll('[data-bk-expr-close]').forEach(b=>b.addEventListener('click',bkCloseExpr));
 panel.querySelectorAll('[data-bk-expr-hear]').forEach(b=>b.addEventListener('click',()=>{
   bkSay(flat[Number(b.dataset.bkExprHear)].en,true);}));
 panel.querySelectorAll('[data-bk-expr-use]').forEach(b=>b.addEventListener('click',()=>{
   bkUseExpr(flat[Number(b.dataset.bkExprUse)]);}));
}
function bkCloseExpr(){
 const p=document.getElementById('bkExpr');if(!p)return;
 p.classList.remove('in');
 setTimeout(()=>p.remove(),280);
}
function bkUseExpr(it){
 if(!bk||bk.busy)return;
 bkCloseExpr();bkHidePhone(true);
 const info=(note,say,slow)=>bkAnswer({tier:'info',pts:0,note,say:say||note,slow:!!slow},it.en);
 switch(it.kind){
  case 'repeat':return info(bkPrompt(bk.step));
  case 'repeatSlow':return info(bkPrompt(bk.step),bkPrompt(bk.step),true);
  case 'explain':return info(BK_STEPS[bk.step].explain,BK_STEPS[bk.step].model);
  case 'enough':{
   const given=bk.tray.reduce((a,b)=>a+b,0),total=bkTotal();
   return info(given>=total-0.001
     ?'Yes, that covers it — '+bkMoney(given)+' for a '+bkMoney(total)+' total.'
     :'Almost! That\'s '+bkMoney(given)+' — you need '+bkMoney(total-given)+' more.');}
  case 'keepChange':{
   const given=bk.tray.reduce((a,b)=>a+b,0);
   if(given>=bkTotal()-0.001){bkPay(true);return}
   return info('That\'s sweet, but first let\'s cover the '+bkMoney(bkTotal())+' total!');}
  case 'changeCheck':{
   if(bk.step==='done')return info('Let\'s count together: total '+bkMoney(bkTotal())+
     (bk.change>0.001?', and your change was '+bkMoney(bk.change)+'.':', exact change.'));
   return info('Your total is '+bkMoney(bkTotal())+' — I\'ll count your change out loud with you.');}
  default:
   if(it.reply)return info(typeof it.reply==='function'?it.reply():it.reply);
   if(BK_STEPS[bk.step])return bkAnswer(bkJudge(it.en,false),it.en);
   return info('You\'re welcome!');
 }
}
/* ---------- ligações ---------- */
function bkFlyToTray(btn,value){
 const tray=document.getElementById('bkTrayItems');if(!tray||!btn)return;
 const a=btn.getBoundingClientRect(),b=tray.getBoundingClientRect();
 const clone=document.createElement('div');clone.className='bk2-fly';
 clone.innerHTML=bkMoneyArt(value);
 clone.style.left=a.left+'px';clone.style.top=a.top+'px';
 clone.style.width=a.width+'px';clone.style.height=a.height+'px';
 document.body.appendChild(clone);
 const dx=(b.left+b.width/2)-(a.left+a.width/2);
 const dy=(b.top+b.height/2)-(a.top+a.height/2);
 const anim=clone.animate([
  {transform:'translate(0,0) rotate(0deg) scale(1)',opacity:1},
  {transform:`translate(${dx*0.55}px,${dy-46}px) rotate(-7deg) scale(.72)`,opacity:1,offset:.55},
  {transform:`translate(${dx}px,${dy}px) rotate(3deg) scale(.42)`,opacity:.95}
 ],{duration:560,easing:'cubic-bezier(.3,.7,.3,1)'});
 anim.onfinish=()=>clone.remove();
}
function bkBind(){
 $$('[data-bk-mode]').forEach(b=>b.addEventListener('click',()=>{
   const keep={formal:bk.formal,voice:bk.voice,music:bk.music};
   bkStart(b.dataset.bkMode);Object.assign(bk,keep);bkRender()}));
 const on=(id,fn)=>{const e=document.getElementById(id);if(e)e.addEventListener('click',fn)};
 on('bkCloseBtn',bkClose);
 on('bkVoiceTgl',()=>{bk.voice=!bk.voice;if(!bk.voice&&'speechSynthesis'in window)speechSynthesis.cancel();bkRender()});
 on('bkToneTgl',()=>{bk.formal=!bk.formal;bkRender()});
 on('bkMusicTgl',()=>{bk.music=!bk.music;bkAmbient(bk.music);bkRender()});
 on('bkCartChip',()=>{const p=document.getElementById('bkCartPop');if(p)p.hidden=!p.hidden});
 $$('[data-bk-opt]').forEach(b=>b.addEventListener('click',()=>{
   const o=bk._opts[Number(b.dataset.bkOpt)];
   bkAnswer(o.ok?{tier:'perfect',pts:1,act:o.act}:{tier:'known',pts:0,note:o.trap},o.t,b);
 }));
 const form=document.getElementById('bkWriteForm');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();
   const v=document.getElementById('bkWriteInput').value.trim();if(!v)return;
   bkAnswer(bkJudge(v,false),v);});
 /* v39: dica + expressões em todos os modos/passos, sempre ao apertar */
 $$('[data-bk-hint]').forEach(b=>b.addEventListener('click',()=>bkShowPhone(bkHintText())));
 $$('[data-bk-expr]').forEach(b=>b.addEventListener('click',()=>bkOpenExpr('bakery')));
 $$('[data-bk-menu]').forEach(b=>b.addEventListener('click',()=>{
   const item=BK_ITEMS.find(i=>i.id===b.dataset.bkMenu);if(!item)return;
   const inp=document.getElementById('bkWriteInput');
   if(inp){const cur=inp.value.trim();
     inp.value=cur?(cur+' '+item.name):('Can I get a '+item.name+', please?');
     inp.focus({preventScroll:true});}
   else bkSay(item.name,true);
 }));
 const rec=document.getElementById('bkRecBtn');
 if(rec)rec.addEventListener('click',()=>{
   const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return;
   if(bk.recording)return;
   const r=new SR();r.lang='en-US';r.interimResults=true;r.maxAlternatives=4;
   bk.recording=true;rec.classList.add('recording');
   document.getElementById('bkRecLabel').textContent='Listening... speak now';
   const heard=document.getElementById('bkHeard');
   let finalTxt='';
   r.onresult=e=>{
     let interim='';
     for(const res of e.results){if(res.isFinal)finalTxt=res[0].transcript;else interim+=res[0].transcript}
     if(heard)heard.textContent='“'+(finalTxt||interim)+'”';
     if(finalTxt){
       const alts=[...e.results[e.results.length-1]].map(a=>a.transcript);
       let best=null,bestTxt=finalTxt;
       alts.forEach(a=>{const j=bkJudge(a,true);
         if(!best||j.pts>best.pts){best=j;bestTxt=a}});
       bkAnswer(best,bestTxt);
     }};
   r.onerror=e=>{if(heard)heard.textContent=e.error==='not-allowed'
     ?'Microfone bloqueado — permita o acesso no navegador pra falar.'
     :'Não ouvi direito — toca e tenta de novo, sem pressa.'};
   r.onend=()=>{bk.recording=false;rec.classList.remove('recording');
     const l=document.getElementById('bkRecLabel');if(l)l.textContent='Tap and speak'};
   try{r.start()}catch(e){}
 });
 $$('[data-bk-money]').forEach(b=>b.addEventListener('click',()=>{
   const v=Number(b.dataset.bkMoney);
   bk.tray.push(v);bkSfx(v>=1?'bill':'coin');
   bkFlyToTray(b,v);
   setTimeout(()=>{if(bk&&bk.step==='wallet')bkRender()},580);
 }));
 on('bkClearTray',()=>{bk.tray=[];bkRender()});
 on('bkPayBtn',()=>bkPay());
 on('bkAgain',()=>{const keep={formal:bk.formal,voice:bk.voice,music:bk.music,mode:bk.mode};
   bkStart(keep.mode);Object.assign(bk,keep);bkRender()});
 on('bkDoneClose',bkClose);
}
function bakerySectionHtml(){
 return `<section class="panel bk-launch">
  <img src="${bkImgSrc('shop')}" alt="Padaria" class="bk-launch-img">
  <div><h3>Na padaria — Bakery</h3>
  <p>Converse com a atendente em inglês de verdade: peça, adicione itens, pergunte preço, pague com notas e moedas. Três modos: balões, escrever e falar no microfone.</p>
  <div class="bk-launch-btns">
   <button class="btn btn-primary" data-bk-launch="easy">Fácil</button>
   <button class="btn" data-bk-launch="medium">Médio</button>
   <button class="btn btn-soft" data-bk-launch="hard">Difícil · voz</button>
  </div></div></section>
`;
}
const _jogos32=jogosPage;
jogosPage=function(){_jogos32();bkStop();
 const sec=document.getElementById('simulacaoSecao');if(!sec)return;
 sec.querySelector('.chip').textContent='padaria jogável';
 const empty=document.querySelector('.sim-empty');
 if(empty)empty.outerHTML=bakerySectionHtml()+`<div class="sim-soon">${['No restaurante','No hotel','Pedindo informação','Entrevista de emprego'].map(s=>`<span class="sim-chip">${s} <small>em breve</small></span>`).join('')}</div>`;
 $$('[data-bk-launch]').forEach(b=>b.addEventListener('click',()=>bkStart(b.dataset.bkLaunch)));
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
