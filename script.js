const pages=['home','learn','missions','vocabulary','progress','settings'];
const pageTitles={home:'INÍCIO',learn:'APRENDER',missions:'MISSÕES',vocabulary:'VOCABULÁRIO',progress:'MEU PROGRESSO',settings:'CONFIGURAÇÕES'};
const names={A1:'Iniciante',A2:'Elementar',B1:'Intermediário',B2:'Independente',C1:'Avançado',C2:'Proficiente'};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let level='',time='',toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function navigate(page){if(!pages.includes(page))return;$$('.page').forEach(el=>el.classList.toggle('active',el.id===`page-${page}`));$$('.nav-link').forEach(el=>el.classList.toggle('active',el.dataset.page===page));$('#crumb').textContent=pageTitles[page];$('#sidebar').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});}
$$('[data-page]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.page)));
$$('[data-toast]').forEach(el=>el.addEventListener('click',()=>toast(el.dataset.toast)));
$('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#todayDate').textContent=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short'}).format(new Date()).toUpperCase();
const modal=$('#setupModal');
function openSetup(){modal.classList.add('open');}
function closeSetup(){modal.classList.remove('open');}
$('#openSetup').addEventListener('click',openSetup);$('#changeLevel').addEventListener('click',openSetup);
$('#closeSetup').addEventListener('click',()=>{if(!level||!time){toast('Configure seu nível e seu tempo para continuar.');return;}closeSetup();});
modal.addEventListener('click',e=>{if(e.target===modal&&level&&time)closeSetup();});
function selectLevel(value){level=value;$$('[data-pick-level]').forEach(b=>b.classList.toggle('selected',b.dataset.pickLevel===value));$$('#levelChoices button').forEach(b=>b.classList.toggle('selected',b.dataset.level===value));}
function selectTime(value){time=value;$$('[data-pick-time]').forEach(b=>b.classList.toggle('selected',b.dataset.pickTime===value));$$('#timeChoices button').forEach(b=>b.classList.toggle('selected',b.dataset.time===value));}
$$('[data-pick-level]').forEach(b=>b.addEventListener('click',()=>selectLevel(b.dataset.pickLevel)));
$$('[data-pick-time]').forEach(b=>b.addEventListener('click',()=>selectTime(b.dataset.pickTime)));
$$('#levelChoices button').forEach(b=>b.addEventListener('click',()=>selectLevel(b.dataset.level)));
$$('#timeChoices button').forEach(b=>b.addEventListener('click',()=>selectTime(b.dataset.time)));
function applySettings(){if(!level||!time)return;$('#sideLevel').textContent=`${level} · ${names[level]}`;$('#homeLevel').textContent=`${level} · ${names[level]}`;$('#homeTime').textContent=`Meta de ${time} minutos por dia`;$('#learnLevel').textContent=level;$('#settingsSummary').textContent=`${names[level]} · ${time} minutos por dia`;}
function save(){if(!level||!time){toast('Escolha seu nível e seu tempo diário.');return false;}try{localStorage.setItem('trilhaSetupV3',JSON.stringify({level,time}));}catch(e){}applySettings();return true;}
$('#confirmSetup').addEventListener('click',()=>{if(save()){closeSetup();toast('Sua trilha está configurada. Seu progresso continua zerado até você estudar.');}});
$('#saveSettings').addEventListener('click',()=>{if(save())toast('Preferências atualizadas.');});
try{const saved=JSON.parse(localStorage.getItem('trilhaSetupV3')||'null');if(saved?.level&&saved?.time){level=saved.level;time=saved.time;applySettings();selectLevel(level);selectTime(time);}else openSetup();}catch(e){openSetup();}
// Personal vocabulary: saved locally so the learner's own list survives a refresh.
let words=[];try{words=JSON.parse(localStorage.getItem('trilhaWords')||'[]');if(!Array.isArray(words))words=[];}catch(e){words=[];}
const wordGrid=$('#wordGrid');
function renderWords(){wordGrid.querySelectorAll('.word-card').forEach(el=>el.remove());const q=$('#wordSearch').value.trim().toLowerCase();const filtered=words.filter(w=>(w.word+' '+w.meaning).toLowerCase().includes(q));$('#wordCount').textContent=`${words.length} ${words.length===1?'PALAVRA':'PALAVRAS'}`;$('#progressWords').textContent=words.length;$('#vocabEmpty').hidden=words.length>0;if(words.length===0)return;if(filtered.length===0){const empty=document.createElement('p');empty.className='filter-empty';empty.textContent='Nenhuma palavra encontrada nessa busca.';wordGrid.append(empty);return;}filtered.forEach((w)=>{const card=document.createElement('article');card.className='word-card';const letter=document.createElement('span');letter.className='word-letter';letter.textContent=w.word.charAt(0).toUpperCase();const main=document.createElement('div');main.className='word-card-main';const title=document.createElement('h3');title.textContent=w.word;const desc=document.createElement('p');desc.textContent=w.meaning;main.append(title,desc);const del=document.createElement('button');del.className='word-delete';del.type='button';del.textContent='×';del.setAttribute('aria-label',`Remover ${w.word}`);del.addEventListener('click',()=>{words=words.filter(x=>x.id!==w.id);persistWords();renderWords();toast('Palavra removida do seu caderno.');});card.append(letter,main,del);wordGrid.append(card);});}
function persistWords(){try{localStorage.setItem('trilhaWords',JSON.stringify(words));}catch(e){}}
$('#wordForm').addEventListener('submit',e=>{e.preventDefault();const word=$('#wordInput').value.trim(),meaning=$('#meaningInput').value.trim();if(!word||!meaning)return;if(words.some(w=>w.word.toLowerCase()===word.toLowerCase())){toast('Essa palavra já está no seu caderno.');return;}words.unshift({id:Date.now(),word,meaning});persistWords();$('#wordForm').reset();$('#wordSearch').value='';renderWords();toast('Palavra adicionada ao seu dicionário.');});
$('#wordSearch').addEventListener('input',renderWords);renderWords();
// Tactile feedback for every button, including prototype-only controls.
$$('button').forEach(button=>{button.addEventListener('pointerdown',()=>button.classList.add('is-pressed'));['pointerup','pointerleave','pointercancel'].forEach(event=>button.addEventListener(event,()=>button.classList.remove('is-pressed')));});
