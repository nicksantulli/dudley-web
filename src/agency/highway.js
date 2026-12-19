const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const tall = matchMedia('(max-aspect-ratio:11/10)');
const vista = document.querySelector('.vista');
const tags = [...vista.querySelectorAll('.waypoint')];
const motion = document.querySelector('#motion');
const canvas = vista.querySelector('canvas');
const ctx = canvas.getContext('2d');
const clamp = x => Math.max(0,Math.min(x,1));

// Coordinates measured against the two uncropped landscape plates.
// The last column is the screen-space offset from the divider to a lane.
const pass = [[-175,1643,76],[0,1545,49],[149,1464,37],[287,1389,23],[393,1339,16],[501,1299,11],[625,1257,6],[720,1227,3],[766,1211,1.6]];
const basin = [[-100,988,51],[210,876,43],[475,786,32],[705,702,23],[914,634,15],[1035,596,11],[1168,555,7],[1320,512,4],[1432,479,2.7],[1488,460,2],[1506,449,1.1]];
let width, height, scale, dx, dy, road;
let elapsed = 0, paused = reduced.matches, hovered = false, focused = false;
let frame = 0, last = 0, visible = true;
const modulo = (x,n) => (x%n+n)%n;
function car(phase,outbound) {
  // Perspective slows the vehicles as the road recedes.
  const start = road[0][0], end = road.at(-1)[0];
  const x = start+(end-start)*(1-Math.pow(1-phase,1.85));
  const j = road.findIndex(point=>point[0]>=x)||1;
  const a = road[j-1], b = road[j];
  const mix = k => a[k]+(b[k]-a[k])*(x-a[0])/(b[0]-a[0]);
  const lane = mix(2);
  const y = mix(1)+(outbound?lane:-lane);
  const size = Math.min(1.8,Math.max(.32,Math.sqrt(lane*scale)*.36));
  return {x:x*scale+dx,y:y*scale+dy,size,fade:clamp((1-phase)*9)*clamp(phase*28)};
}
// Paint the headlights once. Reusing them keeps the animation light on phones.
function headlights(outbound){
  const light = document.createElement('canvas');
  light.width=light.height=128;
  const ctx=light.getContext('2d');
  ctx.setTransform(4,0,0,4,64,64);
  const color = outbound?'255,61,20':'255,203,131';
  const glow = ctx.createRadialGradient(0,0,1,0,0,16);
  glow.addColorStop(0,'rgba('+color+',.72)');
  glow.addColorStop(.3,'rgba('+color+',.25)');
  glow.addColorStop(1,'rgba('+color+',0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-16,-16,32,32);
  ctx.fillStyle = outbound?'#ff9f76':'#fffce3';
  ctx.shadowColor = 'rgb('+color+')';
  ctx.shadowBlur = 10;
  for(const offset of [-1,1]){
    ctx.beginPath();
    ctx.ellipse(offset*1.75,offset*.35,1.1,.84,0,0,Math.PI*2);
    ctx.fill();
  }
  return light;
}
const lights = [headlights(false), headlights(true)];
const vehicles = Array.from({length:9},(_,i)=>[true,false].map(outbound=>({
  outbound,
  start:outbound ? .215+i/9 : .942-i/9,
  index:modulo(i+(outbound?0:2),tags.length)
}))).flat();
function position(vehicle,time){
  return car(modulo(vehicle.start+(vehicle.outbound?time:-time)/65,1),vehicle.outbound);
}

let sizes, obstacles, slots=[], checkAt=0;
const lastSeen=tags.map(()=>-Infinity);
const fadeTime=.65;
function label(vehicle,time){
  const {x,y,fade}=position(vehicle,time);
  const {width:w,height:h}=sizes[vehicle.index];
  const margin=width<600 ? 8 : 16;
  const left=Math.max(margin,Math.min(width-w-margin,x-w/2));
  const top=y+(vehicle.outbound ? 14 : -h-24);
  return {x,top,left,right:left+w,bottom:top+h,fade};
}
function overlaps(a,b){
  return a.left<b.right+12 && a.right>b.left-12 && a.top<b.bottom+12 && a.bottom>b.top-12;
}

// Reserve the road ahead once, when a tag appears. A label follows the same
// vehicle until it fades. Never transfer it to a better-scoring car mid-trip.
function room(vehicle,duration){
  for(let t=0;t<=duration;t+=.2){
    const at=elapsed+t;
    const box=label(vehicle,at);
    if(box.fade<.86 || box.x<box.left+16 || box.x>box.right-16 ||
       box.top<100 || box.bottom>height-12 || obstacles.some(b=>overlaps(box,b)) ||
       slots.some(s=>s.end>=at && overlaps(box,label(s.vehicle,at))))return Math.max(0,t-.2);
  }
  return duration;
}
function choose(initial){
  const targets=tall.matches ? [.70,.26,.50,.87] : [.79,.50,.32,.67];
  const limit=width<650 ? 3 : 4;
  // Bring the next label in while the last one fades away, if there is room.
  const active=slots.filter(s=>s.end>elapsed+fadeTime);
  for(const target of targets){
    if(active.length>=limit)break;
    if(active.some(s=>s.target===target))continue;
    let next, min=Infinity;
    for(const vehicle of vehicles){
      if(slots.some(s=>s.vehicle.index===vehicle.index)) continue;
      const age=elapsed-lastSeen[vehicle.index];
      if(age<3)continue;
      let duration=room(vehicle,initial?11+4*active.length:16);
      while(duration>6.5 && active.some(s=>Math.abs(elapsed+duration-s.end)<1.4))duration-=1.5;
      if(duration<5) continue;
      const side=slots.length>0 && slots.every(s=>s.vehicle.outbound===vehicle.outbound);
      const score=Math.abs(target-position(vehicle,elapsed).x/width)
        + (side ? .35 : 0) + (duration<9 ? .55 : 0) + (age<30 ? .4 : 0);
      if(score<min){
        next={vehicle,target,start:initial?elapsed-fadeTime:elapsed,end:elapsed+duration};
        min=score;
      }
    }
    if(next){
      slots.push(next);
      active.push(next);
    }
  }
  checkAt=Math.min(
    ...slots.map(s=>s.end),
    ...active.map(s=>s.end-fadeTime),
    active.length<limit?elapsed+.35:Infinity
  );
}
function draw(){
  ctx.clearRect(0,0,width,height);
  for(const vehicle of vehicles){
    const {x,y,size,fade}=position(vehicle,elapsed);
    const r=size*16;
    if(x < -r || x > width+r || y>height+r)continue;
    ctx.globalAlpha=fade;
    ctx.drawImage(lights[Number(vehicle.outbound)],x-r,y-r,2*r,2*r);
  }
  if(elapsed>=checkAt){
    slots=slots.filter(s=>{
      if(s.end>elapsed)return true;
      tags[s.vehicle.index].hidden=true;
      lastSeen[s.vehicle.index]=elapsed;
      return false;
    });
    choose(false);
  }
  for(const {vehicle,start,end} of slots){
    const tag=tags[vehicle.index];
    const {left,top,x}=label(vehicle,elapsed);
    const opacity=clamp(Math.min(elapsed-start,end-elapsed)/fadeTime);
    if(tag.hidden)tag.hidden=false;
    tag.style.transform='translate3d('+left+'px,'+top+'px,0)';
    const stem=(x-left).toFixed(2)+'px';
    if(tag.style.getPropertyValue('--stem')!==stem)tag.style.setProperty('--stem',stem);
    tag.style.opacity=String(opacity);
    tag.classList.toggle('incoming',!vehicle.outbound);
    if(tag.inert!==(opacity<.5))tag.inert=opacity<.5;
  }
}

function resize(){
  const portrait=tall.matches;
  const rect=vista.getBoundingClientRect();
  width=canvas.clientWidth; height=canvas.clientHeight;
  const density=Math.min(devicePixelRatio||1,2);
  canvas.width=width*density; canvas.height=height*density;
  ctx.setTransform(density,0,0,density,0,0);
  const [w,h] = portrait?[863,1823]:[1774,887];
  road=portrait?pass:basin;
  scale=Math.max(width/w,height/h);
  dx=(width-scale*w)*(portrait ? .60 : .74);
  dy=(height-scale*h)*(portrait ? .76 : .51);
  obstacles=[...vista.querySelectorAll('.opening h1,.opening p,.main-action,.instruments')].map(el=>{
    const r=el.getBoundingClientRect();
    return {left:r.left-rect.left,right:r.right-rect.left,top:r.top-rect.top,bottom:r.bottom-rect.top};
  });
  tags.forEach(tag=>tag.hidden=false);
  sizes=tags.map(tag=>({width:tag.offsetWidth,height:tag.offsetHeight}));
  const previous=slots;
  slots=[];
  // Preserve assignments through a font swap or changes to the browser chrome.
  for(const slot of previous){
    const remaining=room(slot.vehicle,slot.end-elapsed);
    if(remaining>0)slots.push({...slot,end:elapsed+remaining});
  }
  choose(true);
  tags.forEach((tag,index)=>tag.hidden=!slots.some(s=>s.vehicle.index===index));
  draw();
}
function tick(now){
  frame=0;
  if(!hovered && !focused && !document.querySelector('dialog[open]')){
    if(last)elapsed+=Math.min(.05,(now-last)/1000);
    draw();
  }
  last=now;
  if(!paused && !document.hidden && visible) frame=requestAnimationFrame(tick);
}
function animate(){
  if(frame) cancelAnimationFrame(frame);
  last=0;
  motion.hidden=false;
  motion.setAttribute('aria-label',paused?'Start traffic':'Pause traffic');
  motion.querySelector('path').setAttribute('d',paused?'M7 4 20 12 7 20Z':'M8 5v14m8-14v14');
  if(!paused && !document.hidden && visible) frame=requestAnimationFrame(tick);
}
motion.addEventListener('click',()=>{paused=!paused;animate()});
for(const tag of tags){
  tag.addEventListener('pointerenter',()=>{hovered=true});
  tag.addEventListener('pointerleave',()=>{hovered=false});
  tag.addEventListener('pointercancel',()=>{hovered=false});
  tag.addEventListener('focus',()=>{focused=true});
  tag.addEventListener('blur',()=>{focused=false});
}
resize();
document.fonts.ready.then(resize);
new ResizeObserver(resize).observe(vista);
tall.addEventListener('change',resize);
reduced.addEventListener('change',()=>{paused=reduced.matches;animate()});
document.addEventListener('visibilitychange',animate);
new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>0.01;animate()},{threshold:.01}).observe(vista);
animate();

// A small original score. All sound is made here, only after a user gesture.
(() => {
  const button=document.getElementById('audio');
  const Engine=window.AudioContext||window.webkitAudioContext;
  if (!Engine) {button.hidden=true; return}
  button.hidden=false;
  let ac, bus, timer, nextBar=0, on=false;
  function init() {
    ac=new Engine();
    const master=ac.createGain();
    master.gain.value=.28;
    master.connect(ac.destination);
    bus=ac.createGain();
    bus.connect(master);
    // A long, soft return for a plucked string.
    const delay=ac.createDelay(), trail=ac.createGain(), tone=ac.createBiquadFilter();
    delay.delayTime.value=.615; trail.gain.value=.43; tone.frequency.value=1200;
    bus.connect(delay).connect(tone).connect(trail);
    trail.connect(master);trail.connect(delay);
    const air=ac.createBuffer(1,ac.sampleRate*7,ac.sampleRate);
    const samples=air.getChannelData(0);
    for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
    const wind=ac.createBufferSource(), hills=ac.createBiquadFilter();
    wind.loop=true;wind.buffer=air;
    hills.type='bandpass';hills.frequency.value=210;hills.Q.value=.67;
    const breeze=ac.createOscillator(), drift=ac.createGain();
    breeze.frequency.value=.073;drift.gain.value=100;
    breeze.connect(drift).connect(hills.frequency);breeze.start();
    wind.connect(hills).connect(master);wind.start();
    score();
  }
  function pluck(pitch,when,slide) {
    // Gently stagger the harmonics so the high notes lose their edge first.
    [1,2.002,3.004,4.013].forEach((partial,j)=>{
      const osc=ac.createOscillator(), vol=ac.createGain();
      const f=440*Math.pow(2,(pitch-69)/12)*partial;
      osc.frequency.setValueAtTime(slide ? .892*f:f,when);
      osc.frequency.exponentialRampToValueAtTime(f,when+(slide ? .58:.03));
      vol.gain.setValueAtTime(.00001,when);
      vol.gain.exponentialRampToValueAtTime([.16,.053,.026,.009][j],when+(slide ? .43:.022));
      vol.gain.exponentialRampToValueAtTime(.00001,when+8/(1+j*.53));
      osc.connect(vol).connect(bus);osc.start(when);osc.stop(when+8.1);
    });
  }
  function score(){
    const bar=ac.currentTime+.08;
    [[38,0],[57,.2],[64,1,1],[62,3.9],[43,7],[50,7.18],[59,8.2,1],
     [57,10.6],[38,14.2],[54,14.48],[62,15.8],[69,16.5,1],[64,19.8],
     [45,22],[52,22.3],[61,23.1,1],[57,26.2]].forEach(([p,t,bend])=>pluck(p,bar+t,bend));
    nextBar=ac.currentTime+32;
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if(ac.state==='running') timer=setTimeout(score,Math.max(0,(nextBar-ac.currentTime)*1000));
  }
  async function update(){
    if(!ac) return;
    if(on&&!document.hidden) await ac.resume();
    else await ac.suspend();
    schedule();
    button.setAttribute('aria-pressed',String(on));
    button.querySelector('span').textContent=on?'Sound on':'Sound off';
  }
  button.addEventListener('click',async()=>{
    try{
      if(!ac)init();
      on=!on;await update();
    }catch{
      if(ac) ac.close().catch(()=>{});
      clearTimeout(timer); button.hidden=true;ac=null;
    }
  });
  new IntersectionObserver(([entry])=>{
    if(entry.intersectionRatio<.08 && on){
      on=false;
      update();
    }
  },{threshold:.08}).observe(document.querySelector('.horizon'));
  document.addEventListener('visibilitychange',update);
})();
