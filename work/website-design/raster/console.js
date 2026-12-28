'use strict';
const q=id=>document.getElementById(id),screenCanvas=q('exhibit'),ctx=screenCanvas.getContext('2d',{willReadFrequently:true});
const hist=q('hist').getContext('2d'),keys=[...document.querySelectorAll('.key')],wheel=document.querySelector('.turner'),slider=q('dial'),pointer=document.querySelector('.pointer');
const buffer=document.createElement('canvas'),pen=buffer.getContext('2d',{willReadFrequently:true});
let source=null,target=null,selected=0,values=[0,0,0,0],comparing=false,queued=false,timer,drag,loading=0;
const clamp=n=>Math.max(-100,Math.min(100,Math.round(n)));
function format(i,n){ return (n>0?'+':'')+(i===0?(n/50).toFixed(2):n.toString()) }
function display(){
 const n=values[selected],name=keys[selected].textContent,text=format(selected,n);
 q('channel').textContent=name;
 q('level').textContent=text;
 slider.value=n;
 slider.setAttribute('aria-label',name);
 slider.setAttribute('aria-valuetext',text+(selected===0?' stops':''));
 pointer.style.setProperty('--position',n*1.35+'deg');
 q('compare').setAttribute('aria-pressed',String(comparing));
 q('compare').textContent=comparing?'Show edits':'Show original';
 q('original').hidden=!comparing;
 q('save').textContent=comparing?'Save edits':'Save JPEG';
 if(!queued){queued=true;requestAnimationFrame(render)}
}
function grade(input,output,drawHistogram){
 const [light,contrast,warm,saturation]=values, gain=2**(light/50),hue=warm*.44, slope=2**(contrast/85);
 const bins=new Uint32Array(96), a=input.data, b=output.data,offset=128*(1-slope),c=gain*slope;
 for(let i=0;i<a.length;i+=4){
  const l=a[i]*.2126+a[i+1]*.7152+a[i+2]*.0722,k=saturation*.01;
  b[i]=(a[i]+(a[i]-l)*k)*c+offset+hue;
  b[i+1]=(a[i+1]+(a[i+1]-l)*k)*c+offset;
  b[i+2]=(a[i+2]+(a[i+2]-l)*k)*c+offset-hue;
  b[i+3]=255;
  if(drawHistogram && i%16===0){const r=comparing?a:b;bins[Math.floor((r[i]*.2126+r[i+1]*.7152+r[i+2]*.0722)*.375)]++}
 }
 if(drawHistogram){
  hist.clearRect(0,0,240,74);
  const max=Math.max(...bins,1);
  for(let i=0;i<96;i++){
    const h=2+68*Math.sqrt(bins[i]/max);
    hist.fillStyle=i>89?'#ff8145':'#ecece7';hist.fillRect(i*2.5,74-h,2.6,h)
  }
 }
}
function render(){queued=false;if(!source)return;grade(source,target,true);ctx.putImageData(comparing?source:target,0,0)}
function change(val){
 values[selected]=clamp(val);comparing=false;display();
 const lamp=document.querySelector('.lamp');lamp.classList.add('active');clearTimeout(timer);timer=setTimeout(()=>lamp.classList.remove('active'),140)
}
keys.forEach((k,i)=>k.onclick=()=>{selected=i;comparing=false;keys.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));display()});
q('up').onclick=()=>change(values[selected]+5);
q('down').onclick=()=>change(values[selected]-5);
slider.oninput=()=>change(Number(slider.value));
slider.onkeydown=e=>{if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();change(values[selected]+(e.key==='PageUp'?10:-10))}};
wheel.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 slider.focus({preventScroll:true});wheel.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,n:values[selected]};wheel.style.cursor='grabbing';
};
wheel.onpointermove=e=>{if(drag&&e.pointerId===drag.id)change(drag.n+(drag.y-e.clientY+e.clientX-drag.x)*.65)};
wheel.onlostpointercapture=()=>{drag=null;wheel.style.cursor='grab'};
q('compare').onclick=()=>{comparing=!comparing;display()};
function reset(){values=[0,0,0,0];comparing=false;display()}
q('reset').onclick=()=>{q('status').textContent='';reset()};
async function photo(url,local){
 const id=++loading;
 const img=new Image();img.src=url;
 try{
  await img.decode();if(id!==loading)return;
  const factor=Math.min(1,2048/Math.max(img.naturalWidth,img.naturalHeight));
  buffer.width=Math.max(1,Math.round(factor*img.naturalWidth));buffer.height=Math.max(1,Math.round(factor*img.naturalHeight));
  pen.fillStyle='#fff';pen.fillRect(0,0,buffer.width,buffer.height);pen.drawImage(img,0,0,buffer.width,buffer.height);
  const scale=Math.min(1,1120/Math.max(buffer.width,buffer.height));
  screenCanvas.width=Math.max(1,Math.round(scale*buffer.width));screenCanvas.height=Math.max(1,Math.round(scale*buffer.height));
  ctx.drawImage(buffer,0,0,screenCanvas.width,screenCanvas.height);
  source=ctx.getImageData(0,0,screenCanvas.width,screenCanvas.height);target=ctx.createImageData(source.width,source.height);
  if(local)screenCanvas.setAttribute('aria-label','Preview of your photo');
  q('status').textContent='';reset()
 }catch{if(id===loading)q('status').textContent='Couldn’t open that photo. Choose a JPEG, PNG or WebP.'}
 finally{if(local)URL.revokeObjectURL(url)}
}
q('open').onclick=()=>q('file').click();
q('file').onchange=()=>{
 const file=q('file').files[0];q('file').value='';if(!file)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)){q('status').textContent='Choose a JPEG, PNG or WebP.';return}
 photo(URL.createObjectURL(file),true)
};
q('save').onclick=()=>{
 if(!source)return;
 const x=buffer.width,y=buffer.height,out=document.createElement('canvas');out.width=x;out.height=y;
 const c=out.getContext('2d'),pixels=c.createImageData(x,y);grade(pen.getImageData(0,0,x,y),pixels,false);
 c.putImageData(pixels,0,0);comparing=false;display();
 out.toBlob(blob=>{
  if(!blob){q('status').textContent='Couldn’t create the photo. Please retry.';return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Raster-R1.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 },'image/jpeg',.95)
};
photo('pass.webp',false);
