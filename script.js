const pages = ["home","learn","missions","vocabulary","profile","settings"];
const titles = {home:"VISÃO GERAL",learn:"APRENDIZADO",missions:"MISSÕES",vocabulary:"MEU VOCABULÁRIO",profile:"MEU PROGRESSO",settings:"PREFERÊNCIAS"};
const crumb = document.getElementById("crumb");
const toast = document.getElementById("toast");
let toastTimer;
let chosenLevel = "";
let chosenTime = "";
let setupComplete = false;
const levelNames = {A1:"Iniciante",A2:"Elementar",B1:"Intermediário",B2:"Independente",C1:"Avançado",C2:"Proficiente"};
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
function levelName(level){return levelNames[level]||"A definir"}
function navigate(page){
  if(!pages.includes(page)) return;
  document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id===`page-${page}`));
  document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  crumb.textContent=titles[page];
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",()=>navigate(el.dataset.page)));
document.querySelectorAll("[data-toast]").forEach(el=>el.addEventListener("click",()=>showToast(el.dataset.toast)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("todayDate").textContent=new Intl.DateTimeFormat("pt-BR",{day:"2-digit",month:"short",year:"numeric"}).format(new Date()).toUpperCase();

const modal=document.getElementById("levelModal");
function openSetup(){modal.classList.add("open");}
function closeSetup(){modal.classList.remove("open");}
document.getElementById("openSetup")?.addEventListener("click",openSetup);
document.getElementById("openSetupTime")?.addEventListener("click",openSetup);
document.getElementById("changeLevel")?.addEventListener("click",openSetup);
document.getElementById("exploreLevels")?.addEventListener("click",openSetup);
document.getElementById("closeModal").addEventListener("click",closeSetup);
modal.addEventListener("click",e=>{if(e.target===modal && setupComplete)closeSetup()});
function selectLevel(level){
  chosenLevel=level;
  document.querySelectorAll("[data-pick-level]").forEach(b=>b.classList.toggle("selected",b.dataset.pickLevel===level));
}
function selectTime(time){
  chosenTime=time;
  document.querySelectorAll("[data-setup-time]").forEach(b=>b.classList.toggle("selected",b.dataset.setupTime===time));
}
document.querySelectorAll("[data-pick-level]").forEach(btn=>btn.addEventListener("click",()=>selectLevel(btn.dataset.pickLevel)));
document.querySelectorAll("[data-setup-time]").forEach(btn=>btn.addEventListener("click",()=>selectTime(btn.dataset.setupTime)));
document.getElementById("confirmLevel").addEventListener("click",()=>{
  if(!chosenLevel || !chosenTime){showToast("Escolha seu nível e seu tempo diário para continuar.");return;}
  setupComplete=true;
  document.getElementById("closeModal").style.display="grid";
  const settings={level:chosenLevel,time:chosenTime};
  try{localStorage.setItem("trilhaSetup",JSON.stringify(settings));}catch(e){}
  applySettings(settings);
  closeSetup();
  showToast("Sua trilha está configurada. O progresso começa quando você praticar!");
});
function applySettings(settings){
  chosenLevel=settings.level;chosenTime=settings.time;
  document.querySelectorAll(".current-level").forEach(el=>el.innerHTML=`${settings.level} <small>· ${levelName(settings.level).toUpperCase()}</small>`);
  const stamp=document.querySelector(".level-stamp");
  if(stamp){stamp.querySelector("strong").textContent=settings.level;stamp.querySelector("small").textContent=levelName(settings.level).toUpperCase();}
  const goal=document.getElementById("dailyGoal");if(goal)goal.innerHTML=`${settings.time}<span> / min</span>`;
  const mini=document.querySelector(".user-mini small");if(mini)mini.textContent=`Explorador · ${settings.level}`;
  const profileTag=document.querySelector(".profile-id .tag");if(profileTag)profileTag.textContent=`NÍVEL ${settings.level} · ${levelName(settings.level).toUpperCase()}`;
  document.querySelectorAll("#levelChoices button").forEach(b=>b.classList.toggle("selected",b.dataset.level===settings.level));
  document.querySelectorAll("#timeChoices button").forEach(b=>b.classList.toggle("selected",b.dataset.time===settings.time));
  selectLevel(settings.level);selectTime(settings.time);
  document.querySelector(".profile-id p").textContent=`Meta diária de ${settings.time} minutos · jornada recém-configurada`;
}
try{
  const saved=JSON.parse(localStorage.getItem("trilhaSetup")||"null");
  if(saved?.level && saved?.time){setupComplete=true;applySettings(saved);}else{document.getElementById("closeModal").style.display="none";openSetup();}
}catch(e){openSetup();}

document.querySelectorAll("#timeChoices button").forEach(btn=>btn.addEventListener("click",()=>{
  const time=btn.dataset.time;chosenTime=time;
  document.querySelectorAll("#timeChoices button").forEach(b=>b.classList.toggle("selected",b===btn));
  const goal=document.getElementById("dailyGoal");if(goal)goal.innerHTML=`${time}<span> / min</span>`;
  try{const saved=JSON.parse(localStorage.getItem("trilhaSetup")||"{}");if(saved.level){saved.time=time;localStorage.setItem("trilhaSetup",JSON.stringify(saved));}}catch(e){}
  showToast(`Meta diária ajustada para ${time} minutos.`);
}));
document.querySelectorAll("#levelChoices button").forEach(btn=>btn.addEventListener("click",()=>{
  const level=btn.dataset.level;selectLevel(level);
  document.querySelectorAll("#levelChoices button").forEach(b=>b.classList.toggle("selected",b===btn));
  document.querySelectorAll(".current-level").forEach(el=>el.innerHTML=`${level} <small>· ${levelName(level).toUpperCase()}</small>`);
  const stamp=document.querySelector(".level-stamp");if(stamp){stamp.querySelector("strong").textContent=level;stamp.querySelector("small").textContent=levelName(level).toUpperCase();}
  try{const saved=JSON.parse(localStorage.getItem("trilhaSetup")||"{}");if(saved.time){saved.level=level;localStorage.setItem("trilhaSetup",JSON.stringify(saved));}}catch(e){}
  showToast(`Nível ${level} selecionado.`);
}));

// Personal vocabulary starts empty and updates only from words the learner adds.
const form=document.getElementById("wordForm");
const grid=document.getElementById("wordGrid");
const search=document.getElementById("wordSearch");
function updateWordCount(){
  const total=grid.querySelectorAll(".word-card").length;
  const visible=grid.querySelectorAll(".word-card:not([hidden])").length;
  document.getElementById("wordCount").textContent=`${visible.toString().padStart(2,"0")} PALAVRAS`;
  document.getElementById("profileWordCount").textContent=total;
  document.getElementById("homeWordCount").textContent=total.toString().padStart(2,"0");
  const empty=document.getElementById("vocabEmpty");if(empty)empty.hidden=total>0;
}
function bindDelete(button){button.addEventListener("click",()=>{button.closest(".word-card").remove();updateWordCount();showToast("Palavra removida da sua coleção.")})}
form.addEventListener("submit",e=>{
  e.preventDefault();
  const word=document.getElementById("wordInput").value.trim();
  const meaning=document.getElementById("meaningInput").value.trim();
  if(!word||!meaning)return;
  const card=document.createElement("article");card.className="word-card reveal-in";
  const letter=document.createElement("span");letter.className="word-letter";letter.textContent=word.charAt(0).toUpperCase();
  const top=document.createElement("div");top.className="word-card-top";top.append(letter);
  const del=document.createElement("button");del.className="word-delete";del.type="button";del.setAttribute("aria-label","Remover palavra");del.textContent="×";top.append(del);
  const title=document.createElement("h3");title.textContent=word;
  const desc=document.createElement("p");desc.textContent=meaning;
  const kind=document.createElement("small");kind.textContent="ADICIONADA POR VOCÊ";
  card.append(top,title,desc,kind);grid.prepend(card);bindDelete(del);form.reset();updateWordCount();showToast(`“${word}” adicionada ao vocabulário.`);
});
search.addEventListener("input",()=>{const q=search.value.toLowerCase();grid.querySelectorAll(".word-card").forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(q));updateWordCount();});
updateWordCount();

// Interactive sample error chart: each point explains a fictional example, never learner data.
const tooltip=document.getElementById("mistakeTooltip");
function showMistake(point){
  if(!tooltip)return;
  tooltip.innerHTML=`<strong>${point.dataset.error} <small>${point.dataset.count}</small></strong><span>${point.dataset.fix}</span>`;
  document.querySelectorAll(".mistake-points circle").forEach(p=>p.classList.toggle("active",p===point));
}
document.querySelectorAll(".mistake-points circle").forEach(point=>{
  point.addEventListener("mouseenter",()=>showMistake(point));
  point.addEventListener("focus",()=>showMistake(point));
  point.addEventListener("click",()=>showMistake(point));
  point.addEventListener("touchstart",()=>showMistake(point),{passive:true});
});

// Progress lines explain exactly what their percentage represents.
document.querySelectorAll(".progress-track,.thin-progress,.mission-progress-line,.summary-track").forEach((track)=>{
  const label=track.closest("article")?.querySelector("h3")?.textContent || track.closest("article")?.querySelector(".stat-head span")?.textContent || "Progresso da seção";
  const amount=track.querySelector("i")?.style.width || "0%";
  track.title=`${label}: ${amount}. Este indicador será atualizado conforme você concluir atividades.`;
  track.setAttribute("aria-label",track.title);
  track.tabIndex=0;
});

// Give every control a tactile press state, including prototype-only buttons.
document.querySelectorAll("button").forEach(button=>{
  button.addEventListener("pointerdown",()=>button.classList.add("is-pressed"));
  ["pointerup","pointerleave","pointercancel"].forEach(event=>button.addEventListener(event,()=>button.classList.remove("is-pressed")));
});
