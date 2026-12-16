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
  for(let i=0;i<7;i++){
    for (const outbound of [true,false]){
      const phase = outbound ? .263+clock+i/7 : .975-clock-i/7;
      const point = car(modulo(phase,1),outbound);
      lamps(point,outbound);
      choices.push({...point,outbound,index:modulo(i+(outbound?0:1),tags.length)});
    }
  }
  // Labels sit outside their respective lanes. Freeze the car under the pointer.
  const used = new Set();
  for (const outbound of [true,false]){
    const target=outbound ? (tall.matches ? .39 : .56) : (tall.matches ? .78 : .79);
    const candidates = choices.filter(({x,y,fade,index,outbound:dir})=>{
      const half = sizes[index]/2;
      const high = y-(dir ? -13:74);
      return outbound===dir && !used.has(index) && fade>.75 && x>half+18 && x<width-half-18 &&
        (x-half>safe.right || high>safe.bottom+16) && high>100 && high+44<height-76;
    });
    const best=candidates.sort((a,b)=>Math.abs(a.x-target*width)-Math.abs(b.x-target*width))[0];
    if(!best) continue;
    const tag=tags[best.index];
    tag.style.transform='translate3d('+best.x+'px,'+best.y+'px,0) translate(-50%,'+(outbound?'14px':'-70px')+')';
    tag.classList.toggle('incoming',!outbound);
    used.add(best.index);
  }
  tags.forEach((tag,i)=>tag.hidden=!used.has(i));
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
  const box=vista.querySelector('.opening p').getBoundingClientRect();
  safe={right:box.right+20,bottom:box.bottom-vista.getBoundingClientRect().top};
  sizes=tags.map(tag=>{tag.hidden=false;return tag.offsetWidth});
  draw();
}
function tick(now){
  frame=0;
  if(now-last>=1000/30){
    if(last && !locked) elapsed+=Math.min(.08,(now-last)/1000);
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
