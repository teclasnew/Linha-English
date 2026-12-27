const pages = ["home","learn","missions","vocabulary","profile","settings"];
const titles = {home:"VISÃO GERAL",learn:"APRENDIZADO",missions:"MISSÕES",vocabulary:"MEU VOCABULÁRIO",profile:"MEU PROGRESSO",settings:"PREFERÊNCIAS"};
const crumb = document.getElementById("crumb");
const toast = document.getElementById("toast");
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2500)}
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
let chosenLevel="A1";
function openLevelModal(){modal.classList.add("open")}
function closeLevelModal(){modal.classList.remove("open")}
document.getElementById("changeLevel").addEventListener("click",openLevelModal);
document.getElementById("exploreLevels").addEventListener("click",openLevelModal);
document.getElementById("closeModal").addEventListener("click",closeLevelModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeLevelModal()});
document.querySelectorAll("[data-pick-level]").forEach(btn=>btn.addEventListener("click",()=>{
  chosenLevel=btn.dataset.pickLevel;
  document.querySelectorAll("[data-pick-level]").forEach(b=>b.classList.toggle("selected",b===btn));
}));
document.getElementById("confirmLevel").addEventListener("click",()=>{
  document.querySelectorAll(".current-level").forEach(el=>el.innerHTML=`${chosenLevel} <small>· ${levelName(chosenLevel).toUpperCase()}</small>`);
  document.querySelector(".level-stamp strong").textContent=chosenLevel;
  document.querySelector(".level-stamp small").textContent=levelName(chosenLevel).toUpperCase();
  document.querySelector(".profile-id .tag").textContent=`NÍVEL ${chosenLevel} · ${levelName(chosenLevel).toUpperCase()}`;
  document.querySelectorAll("#levelChoices button").forEach(b=>b.classList.toggle("selected",b.dataset.level===chosenLevel));
  closeLevelModal();showToast(`Nível ${chosenLevel} selecionado.`);
});
function levelName(level){return ({A1:"Iniciante",A2:"Elementar",B1:"Intermediário",B2:"Independente",C1:"Avançado",C2:"Proficiente"})[level]||"Iniciante"}

document.querySelectorAll("#timeChoices button").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll("#timeChoices button").forEach(b=>b.classList.toggle("selected",b===btn));
  showToast(`Meta diária ajustada para ${btn.dataset.time} minutos.`);
}));
document.querySelectorAll("#levelChoices button").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll("#levelChoices button").forEach(b=>b.classList.toggle("selected",b===btn));
  chosenLevel=btn.dataset.level;
  document.querySelectorAll(".current-level").forEach(el=>el.innerHTML=`${chosenLevel} <small>· ${levelName(chosenLevel).toUpperCase()}</small>`);
  document.querySelector(".level-stamp strong").textContent=chosenLevel;
  showToast(`Nível ${chosenLevel} selecionado.`);
}));

const form=document.getElementById("wordForm");
const grid=document.getElementById("wordGrid");
const search=document.getElementById("wordSearch");
function updateWordCount(){const count=grid.querySelectorAll(".word-card:not([hidden])").length;document.getElementById("wordCount").textContent=`${count.toString().padStart(2,"0")} PALAVRAS`;document.getElementById("profileWordCount").textContent=128+grid.querySelectorAll(".word-card").length-4}
function bindDelete(button){button.addEventListener("click",()=>{button.closest(".word-card").remove();updateWordCount();showToast("Palavra removida da coleção.")})}
document.querySelectorAll(".word-delete").forEach(bindDelete);
form.addEventListener("submit",e=>{
  e.preventDefault();
  const word=document.getElementById("wordInput").value.trim();
  const meaning=document.getElementById("meaningInput").value.trim();
  if(!word||!meaning)return;
  const card=document.createElement("article");card.className="word-card";
  const letter=document.createElement("span");letter.className="word-letter";letter.textContent=word.charAt(0).toUpperCase();
  const top=document.createElement("div");top.className="word-card-top";top.append(letter);
  const del=document.createElement("button");del.className="word-delete";del.type="button";del.setAttribute("aria-label","Remover palavra");del.textContent="×";top.append(del);
  const title=document.createElement("h3");title.textContent=word;
  const desc=document.createElement("p");desc.textContent=meaning;
  const kind=document.createElement("small");kind.textContent="ADDED BY YOU";
  card.append(top,title,desc,kind);grid.prepend(card);bindDelete(del);form.reset();updateWordCount();showToast(`“${word}” adicionada ao vocabulário.`);
});
search.addEventListener("input",()=>{
  const q=search.value.toLowerCase();
  grid.querySelectorAll(".word-card").forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(q));
  updateWordCount();
});
updateWordCount();
