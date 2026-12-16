const root=document.querySelector('.showcase');
const reel=root.querySelector('.reel');
const items=[...reel.children];
const links=[...root.querySelectorAll('.switches nav a')];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let current=0;
function reflect(index){
  current=index;
  links.forEach((link,i)=>{
    link.setAttribute('aria-current',String(index===i));
  });
}
function jump(index,animate=true) {
  const i=Math.max(0,Math.min(items.length-1,index));
  reel.scrollTo({left:reel.clientWidth*i,behavior:animate&&!reduced.matches?'smooth':'instant'});
  if(!animate||reduced.matches) reflect(i);
}
reel.addEventListener('scroll',()=>{
  const i=Math.round(reel.scrollLeft/reel.clientWidth);
  if(items[i]&&current!==i) reflect(i);
},{passive:true});
// Keep both visible panels usable after a partial swipe. Align a panel on tab focus.
reel.addEventListener('focusin',e=>{
  if(!e.target.matches(':focus-visible'))return;
  const index=items.indexOf(e.target.closest('.panel'));
  if(index>=0)jump(index,false);
});
root.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  e.preventDefault();
  const i=(current+(e.key==='ArrowRight'?1:-1)+items.length)%items.length;
  links[i].focus({preventScroll:true});
  jump(i);
});
// Leave momentum and vertical panning to the browser on touch screens.
let drag;
reel.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,a'))return;
  drag={x:e.clientX,start:current};
});
reel.addEventListener('pointermove',e=>{
  if(!drag||!e.buttons) return;
  if(!reel.hasPointerCapture(e.pointerId)){
    if(Math.abs(e.clientX-drag.x)<6)return;
    reel.setPointerCapture(e.pointerId);
    reel.classList.add('dragging');
  }
  reel.scrollLeft=drag.start*reel.clientWidth+drag.x-e.clientX;
});
function release(e){
  if(!drag)return;
  const delta=drag.x-e.clientX;
  reel.classList.remove('dragging');
  jump(drag.start+(Math.abs(delta)>40?Math.sign(delta):0));
  drag=null;
}
reel.addEventListener('pointerup',release);
reel.addEventListener('pointercancel',release);
function follow(hash,fromHero=false){
  const i=items.findIndex(item=>'#'+item.id===hash);
  if(i<0)return;
  jump(i,!fromHero);
  if(fromHero)root.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
}
for(const a of [...links,...document.querySelectorAll('.waypoint,.watch,.try a[href^="#"]')]){
  a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const hero=a.matches('.waypoint,.watch')||!!a.closest('.try');
    follow(a.hash,hero);
    if(hero)links[items.findIndex(item=>'#'+item.id===a.hash)].focus({preventScroll:true});
    history.replaceState(null,'',a.hash);
  });
}
reflect(0);
follow(location.hash,true);
window.addEventListener('hashchange',()=>follow(location.hash,true));
