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
