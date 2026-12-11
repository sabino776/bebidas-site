(()=>{const K="ra-a11y",S={fs:0,contrast:0,negative:0,gray:0,links:0,dys:0,lines:0,read:0,focus:0,calm:0};let s={...S};
try{Object.assign(s,JSON.parse(localStorage.getItem(K)||"{}"))}catch(e){}
const H=document.documentElement,T=document.getElementById("toast");
const say=t=>{T.textContent=t;T.classList.add("on");clearTimeout(say.t);say.t=setTimeout(()=>T.classList.remove("on"),2500)};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}};
const apply=()=>{H.style.setProperty("--fs",(100+s.fs*10)+"%");for(const k of["contrast","negative","gray","links","dys","lines","focus","calm"])H.classList.toggle("a-"+(k==="dys"?"dys":k),!!s[k]);
 document.querySelectorAll("#a11y [data-k]").forEach(b=>b.setAttribute("aria-pressed",String(!!s[b.dataset.k])))};
const items=[["inc","Aumentar fonte"],["dec","Diminuir fonte"],["contrast","Alto contraste"],["negative","Contraste negativo"],["gray","Escala de cinza"],["links","Destacar links"],["dys","Fonte mais legível"],["lines","Mais espaço entre linhas"],["read","Leitura de texto selecionado"],["focus","Destacar foco do teclado"],["calm","Reduzir animações"],["reset","Restaurar configurações originais"]];
const b=document.createElement("button");b.id="a11y-btn";b.setAttribute("aria-label","Abrir painel de acessibilidade");b.setAttribute("aria-expanded","false");b.setAttribute("aria-controls","a11y");b.textContent="♿";
const p=document.createElement("div");p.id="a11y";p.setAttribute("role","dialog");p.setAttribute("aria-label","Painel de acessibilidade");
p.innerHTML='<h2>Acessibilidade</h2>'+items.map(([k,t])=>`<button type="button" ${["inc","dec","reset"].includes(k)?`data-a="${k}"`:`data-k="${k}" aria-pressed="false"`}>${t}</button>`).join("")+'<button type="button" data-a="speak">Ler seleção agora</button><button type="button" data-a="close">Fechar painel</button>';
document.body.append(b,p);
const speak=()=>{const t=String(getSelection()).trim();if(!t){say("Selecione um texto primeiro.");return}if(!("speechSynthesis"in window)){say("Seu navegador não tem leitura de voz.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="pt-BR";speechSynthesis.speak(u)};
const open=o=>{p.classList.toggle("on",o);b.setAttribute("aria-expanded",String(o));if(o)p.querySelector("button").focus();else b.focus()};
b.onclick=()=>open(!p.classList.contains("on"));
p.onclick=e=>{const t=e.target.closest("button");if(!t)return;const a=t.dataset.a,k=t.dataset.k;
 if(a==="inc"){s.fs=Math.min(s.fs+1,5);say("Fonte maior")}else if(a==="dec"){s.fs=Math.max(s.fs-1,-2);say("Fonte menor")}
 else if(a==="reset"){s={...S};speechSynthesis&&speechSynthesis.cancel();say("Configurações originais restauradas")}
 else if(a==="speak")return speak();else if(a==="close")return open(false);
 else if(k){s[k]=s[k]?0:1;if(k==="contrast"&&s[k])s.negative=0;if(k==="negative"&&s[k])s.contrast=0;say(t.textContent+(s[k]?": ligado":": desligado"))}
 save();apply()};
p.onkeydown=e=>{if(e.key==="Escape")open(false);if(e.key==="Tab"){const f=[...p.querySelectorAll("button")].concat(b),i=f.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===b){}}};
document.addEventListener("mouseup",()=>{if(s.read)setTimeout(speak,50)});
apply()})();