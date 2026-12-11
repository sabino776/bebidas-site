(()=>{const c=document.getElementById("bg"),x=c.getContext("2d"),H=document.documentElement,m=matchMedia("(prefers-reduced-motion:reduce)");let w,h,B=[],raf=0;
const mk=r=>({x:Math.random()*w,y:r?Math.random()*h:h+10,r:1+Math.random()*3,v:.15+Math.random()*.5,a:.12+Math.random()*.33,p:Math.random()*6.28});
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;B=Array.from({length:Math.min(70,Math.round(w*h/26000))},()=>mk(true))};
const on=()=>!m.matches&&!H.classList.contains("a-calm")&&!document.hidden;
const draw=()=>{x.clearRect(0,0,w,h);for(const b of B){b.y-=b.v;b.p+=.01;b.x+=Math.sin(b.p)*.3;if(b.y<-10)Object.assign(b,mk(false));x.beginPath();x.arc(b.x,b.y,b.r,0,6.283);x.fillStyle="rgba(183,148,246,"+b.a+")";x.fill()}raf=on()?requestAnimationFrame(draw):0};
const go=()=>{cancelAnimationFrame(raf);if(on())draw();else x.clearRect(0,0,w,h)};
size();go();addEventListener("resize",()=>{size();go()});document.addEventListener("visibilitychange",go);m.addEventListener("change",go);new MutationObserver(go).observe(H,{attributes:true,attributeFilter:["class"]})})();
