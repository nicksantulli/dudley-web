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
let elapsed = 0, paused = reduced.matches, locked = false;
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
function lamps({x,y,size,fade},outbound){
  if(x<-20||x>width+20||y>height+20) return;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(size,size);
  ctx.globalAlpha = fade;
  const color = outbound?'255,61,20':'255,203,131';
  const glow = ctx.createRadialGradient(0,0,1,0,0,16);
  glow.addColorStop(0,'rgba('+color+',.72)');
  glow.addColorStop(.3,'rgba('+color+',.25)');
  glow.addColorStop(1,'rgba('+color+',0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-16,-16,32,32);
  ctx.fillStyle = outbound?'#ff9f76':'#fffce3';
  ctx.shadowColor = 'rgb('+color+')';
  ctx.shadowBlur = 4;
  for(const offset of [-1,1]){
    ctx.beginPath();
    ctx.ellipse(offset*1.75,offset*.35,1.1,.84,0,0,Math.PI*2);
    ctx.fill();
  }
  ctx.restore();
}
let safe, sizes;
function draw(){
  ctx.clearRect(0,0,width,height);
  const clock = elapsed/65;
  const choices = [];
  for(let i=0;i<9;i++){
    for (const outbound of [true,false]){
      const phase = outbound ? .263+clock+i/9 : .975-clock-i/9;
      const point = car(modulo(phase,1),outbound);
      lamps(point,outbound);
      choices.push({...point,outbound,index:modulo(i+(outbound?0:4),tags.length)});
    }
  }
  // Keep tags anchored to moving headlights. Reserve space on both
  // sides of the lane so two labels never meet or cover a control.
  const used=new Set(), boxes=[]
  const portrait=tall.matches
  const targets=portrait?[.70,.26,.50,.87]:[.79,.50,.32,.67]
  const max=width<650?3:4
  const margin=width<600?8:16
  for(const target of targets){
    if(used.size>=max)break
    const candidates=[]
    for(const c of choices){
      const {x,y,index,fade,outbound}=c
      if(used.has(index)||fade<.84)continue
      const half=sizes[index]*.5
      const top=y+(outbound?14:-70),bottom=top+46
      const center=Math.max(half+margin,Math.min(width-half-margin,x))
      const left=center-half,right=center+half
      if(Math.abs(x-center)>half-16 || top<100 || bottom>height-80)continue
      if(top<safe.bottom+10&&left<(top>safe.top-6?safe.action:safe.right))continue
      if(boxes.some(b=>left<b.right+10&&right>b.left-10&&top<b.bottom+5&&bottom>b.top-5))continue
      const score=Math.abs(target*width-x)+(boxes.length===1&&boxes[0].outbound===outbound?width*.25:0)
      candidates.push({left,right,top,bottom,index,center,x,score,outbound})
    }
    const best=candidates.sort((a,b)=>a.score-b.score)[0]
    if(!best)continue
    const tag=tags[best.index]
    tag.style.transform='translate3d('+best.left+'px,'+best.top+'px,0)'
    tag.style.setProperty('--stem',(best.x-best.left)+'px')
    tag.classList.toggle('incoming',!best.outbound)
    boxes.push(best)
    used.add(best.index)
  }
  tags.forEach((tag,i)=>tag.hidden=!used.has(i))
}

function resize(){
  width=canvas.clientWidth; height=canvas.clientHeight;
  const density=Math.min(devicePixelRatio||1,2);
  canvas.width=width*density; canvas.height=height*density;
  ctx.setTransform(density,0,0,density,0,0);
  const portrait=tall.matches;
  const [w,h] = portrait?[863,1823]:[1774,887];
  road=portrait?pass:basin;
  scale=Math.max(width/w,height/h);
  dx=(width-scale*w)*(portrait ? .60 : .74);
  dy=(height-scale*h)*(portrait ? .76 : .51);
  const box=vista.querySelector('.opening').getBoundingClientRect();
  const action=vista.querySelector(".main-action").getBoundingClientRect();
  safe={right:box.right+14,action:action.right+10,top:action.top-vista.getBoundingClientRect().top,bottom:Math.max(box.bottom,action.bottom)-vista.getBoundingClientRect().top};
  sizes=tags.map(tag=>{tag.hidden=false;return tag.offsetWidth});
  draw();
}
function tick(now){
  frame=0;
  if(now-last>=1000/30){
    if(last && !locked && !document.querySelector("dialog[open]")) elapsed+=Math.min(.08,(now-last)/1000);
    last=now;
    if(!locked) draw();
  }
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
  for(const event of ['pointerenter','focus','pointerdown']) tag.addEventListener(event,()=>{locked=true});
  for(const event of ['pointerleave','blur','pointercancel','click']) tag.addEventListener(event,()=>{locked=false});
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
