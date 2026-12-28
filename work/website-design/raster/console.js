'use strict';
const q=id=>document.getElementById(id),screenCanvas=q('exhibit'),ctx=screenCanvas.getContext('2d',{willReadFrequently:true});
const hist=q('hist').getContext('2d'),keys=[...document.querySelectorAll('.key')],wheel=document.querySelector('.turner'),slider=q('dial'),pointer=document.querySelector('.pointer');
const buffer=document.createElement('canvas'),pen=buffer.getContext('2d',{willReadFrequently:true});
let source=null,target=null,selected=0,values=[0,0,0,0],comparing=false,queued=false,timer,drag,loading=0;
const clamp=n=>Math.max(-100,Math.min(100,Math.round(n)));
function format(i,n){ return (n>0?'+':'')+(i===0?(n/50).toFixed(2):n.toString()) }
const looks=[[0,0,0,0],[6,18,52,14],[-6,24,-48,-17],[2,37,0,-100]];
const frames=[...document.querySelectorAll('.look')],past=[];
const equal=(a,b)=>a.every((v,i)=>v===b[i]);
function remember(previous){
 if(equal(previous,values))return;
 past.push(previous);if(past.length>50)past.shift()
}
function film(){
 const blank=document.createElement('canvas');blank.width=256;blank.height=108;
 const c=blank.getContext('2d'),scale=Math.max(blank.width/buffer.width,blank.height/buffer.height);
 const w=buffer.width*scale,h=buffer.height*scale;
 c.drawImage(buffer,(blank.width-w)/2,(blank.height-h)*.53,w,h);
 const small=c.getImageData(0,0,256,108),t=c.createImageData(256,108);
 frames.forEach((frame,i)=>{grade(small,t,false,looks[i]);frame.querySelector('canvas').getContext('2d').putImageData(t,0,0)})
}
let saved=[0,0,0,0],pendingFile;
function display(){
 q('status').textContent='';
 q('undo').disabled=!past.length;
 q('compare').disabled=equal(values,looks[0]);q('save').disabled=!source;
 frames.forEach((frame,i)=>frame.setAttribute('aria-pressed',String(equal(values,looks[i]))));
 keys.forEach((k,i)=>{
  k.dataset.value=format(i,values[i]);k.toggleAttribute('data-edited',!!values[i]);
  k.setAttribute('aria-label',k.textContent+' '+k.dataset.value);
  k.setAttribute('aria-pressed',String(i===selected));
 });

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
function grade(input,output,drawHistogram,settings=values){
 const [light,contrast,warm,saturation]=settings, gain=2**(light/50),hue=warm*.44, slope=2**(contrast/85);
 // Exposure multiplies linear light, before tonal contrast in sRGB.
 const curve=new Float32Array(256);
 for(let n=0;n<256;n++){
  const v=n/255, l=gain*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  curve[n]=light===0?n:255*(l<=.0031308?12.92*l:1.055*l**(1/2.4)-.055)
 }
 const bins=new Uint32Array(96),a=input.data,b=output.data,offset=128*(1-slope),k=saturation*.01;
 for(let i=0;i<a.length;i+=4){
  const red=curve[a[i]],green=curve[a[i+1]],blue=curve[a[i+2]];
  const l=red*.2126+green*.7152+blue*.0722;
  b[i]=(red+(red-l)*k)*slope+offset+hue;
  b[i+1]=(green+(green-l)*k)*slope+offset;
  b[i+2]=(blue+(blue-l)*k)*slope+offset-hue;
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
 const last=values.slice();
 values[selected]=clamp(val);
 if(!drag)remember(last);comparing=false;display();
 const lamp=document.querySelector('.lamp');lamp.classList.add('active');clearTimeout(timer);timer=setTimeout(()=>lamp.classList.remove('active'),140)
}
keys.forEach((k,i)=>k.onclick=()=>{selected=i;comparing=false;display()});
frames.forEach((k,i)=>k.onclick=()=>{
 const last=values;values=looks[i].slice();remember(last);
 comparing=false;display()
});
q('undo').onclick=()=>{if(past.length){values=past.pop();comparing=false;display()}};

q('up').onclick=()=>change(values[selected]+5);
q('down').onclick=()=>change(values[selected]-5);
slider.oninput=()=>change(Number(slider.value));
slider.onkeydown=e=>{if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();change(values[selected]+(e.key==='PageUp'?10:-10))}};
wheel.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 if(e.pointerType==='mouse')e.preventDefault();
 slider.focus({preventScroll:true});wheel.setPointerCapture(e.pointerId);
 const r=wheel.querySelector('.dial').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 const dx=e.clientX-x,dy=e.clientY-y;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:x,cy:y,angle:Math.atan2(dy,dx),edge:Math.hypot(dx,dy)>r.width*.32,last:values.slice(),n:values[selected]};
 wheel.style.cursor='grabbing'
};
wheel.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const d=drag,x=e.clientX-d.x,y=d.y-e.clientY;
 if(!d.kind&&Math.hypot(x,y)<3)return;
 if(!d.kind){
  const tangent=Math.abs((d.y-d.cy)*x+(d.x-d.cx)*y);
  const radial=Math.abs((d.x-d.cx)*x-(d.y-d.cy)*y);
  d.kind=d.edge&&tangent>radial?'arc':Math.abs(x)>Math.abs(y)?'x':'y'
 }
 if(d.kind==='arc'){
  const angle=Math.atan2(e.clientY-d.cy,e.clientX-d.cx),delta=angle-d.angle;
  d.angle=angle;d.n=Math.max(-100,Math.min(100,d.n+Math.atan2(Math.sin(delta),Math.cos(delta))*180/Math.PI/1.35));
  change(d.n)
 }else change(d.n+(d.kind==='x'?x:y)*.82)
};
wheel.onlostpointercapture=()=>{
 if(drag){remember(drag.last);drag=null;display()}
 wheel.style.cursor='grab'
};
q('compare').onclick=()=>{comparing=!comparing;display()};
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
 
  screenCanvas.setAttribute('aria-label',local?'Preview of your photo':'A red coupe on an alpine road');
  q('status').textContent='';past.length=0;saved=looks[0].slice();values=looks[0].slice();selected=0;comparing=false;
  film();display()
 }catch{if(id===loading)q('status').textContent='Couldn’t open that photo. Choose a JPEG, PNG or WebP.'}
 finally{if(local)URL.revokeObjectURL(url)}
}
q('open').onclick=()=>q('file').click();
function dismiss(){
 pendingFile=null;q('replace').hidden=true;q('open').focus()
}
q('keep').onclick=dismiss;
q('accept').onclick=()=>{
 const file=pendingFile;dismiss();if(file)photo(URL.createObjectURL(file),true)
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pendingFile)dismiss()});
function loadFile(file){
 if(!file)return;
 pendingFile=null;q('replace').hidden=true;q('status').textContent='';
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)){q('status').textContent='Choose a JPEG, PNG or WebP.';return}
 if(!equal(values,saved)&&!equal(values,looks[0])){
  pendingFile=file;q('replace').hidden=false;q('keep').focus();return
 }
 photo(URL.createObjectURL(file),true)
};
q('file').onchange=()=>{loadFile(q('file').files[0]);q('file').value=''};
document.addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();document.body.classList.add('drop')}});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('drop')});
document.addEventListener('drop',e=>{e.preventDefault();document.body.classList.remove('drop');loadFile(e.dataTransfer.files[0])});
q('save').onclick=()=>{
 if(!source)return;
 const current=values.slice(),version=loading;
 const x=buffer.width,y=buffer.height,out=document.createElement('canvas');out.width=x;out.height=y;
 const c=out.getContext('2d'),pixels=c.createImageData(x,y);grade(pen.getImageData(0,0,x,y),pixels,false);
 c.putImageData(pixels,0,0);comparing=false;display();
 out.toBlob(blob=>{
  if(!blob){q('status').textContent='Couldn’t create the photo. Please retry.';return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Raster-R1.jpg';a.click();if(version===loading)saved=current;setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 },'image/jpeg',.95)
};
photo('pass.webp',false);
