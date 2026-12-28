// Only enabled for the business site. No form fields, URL, referrer or page contents.
(() => {
  'use strict';
  const key = document.currentScript?.dataset.project;
  const host = document.currentScript?.dataset.host;
  if (!host || !window.IntersectionObserver) return;
  let fallback;
  if (!key || location.origin !== 'https://dudleyapps.com' ||
      navigator.globalPrivacyControl || navigator.doNotTrack==='1' || !window.crypto?.randomUUID) return;
  const names = new Set(['overview','quote','dispatch','duplicate','knowledge','analysis','handoff','field','build','pine','recovery','rebook','margin','method','studio','targeting','outreach','pipeline','forecasting','commissions','renewals','calls','market']);
  const age = 30*60*1000, storage = 'dudley.films.v1';
  const uuid = () => crypto.randomUUID();
  const valid = id => typeof id==='string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(id);
  const enabled = () => {
    try { return localStorage.getItem('dudley.measure')!=='off' } catch { return false }
  };
  if (!enabled()) return;
  function visit() {
    let v=fallback;
    try { v=JSON.parse(sessionStorage.getItem(storage))||fallback } catch {}
    if (!valid(v?.id) || !Number.isFinite(v.time) || Date.now()-v.time>=age || v.time>Date.now()) {
      v={id:uuid(),time:Date.now(),last:'none'};
    }
    if (!names.has(v.last) || v.last==='field') v.last='none';
    if (!valid(v.audit)) delete v.audit;
    return v;
  }
  function keep(v) {
    v.time=Date.now();fallback=v;
    try { sessionStorage.setItem(storage,JSON.stringify(v)); } catch {}
  }
  function emit(v,event,film,props={}) {
    if (!enabled()) return;
    const payload = { api_key:key, distinct_id:v.id, event, properties:{
      $process_person_profile:false, $geoip_disable:true, film, ...props
    }};
    try { fetch(host+'/i/v0/e/', {
      method:'POST', body:JSON.stringify(payload), credentials:'omit',keepalive:true,
      referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'text/plain;charset=UTF-8'}
    }).catch(()=>{}); } catch {}
    keep(v);
  }
  const films = new WeakSet(), reports = new Map();
  function bind(film) {
    if(films.has(film)) return;
    const card=film.closest('[data-scene]');
    const art=film.closest('.outcome-film.on-page');
    const name=card?.dataset.scene || {
      '/assets/road/pine.mp4':'pine','/assets/road/build.mp4':'build',
      '/assets/road/trail-reroute.mp4':'pine','/assets/road/trail-blueprint.mp4':'build',
      '/assets/road/trail-recovery.mp4':'recovery','/assets/road/trail-rebook.mp4':'rebook',
      '/assets/road/trail-margin.mp4':'margin','/assets/road/trail-method.mp4':'method',
      '/assets/road/trail-studio.mp4':'studio',
      '/assets/road/ridge-targeting.mp4':'targeting',
      '/assets/road/ridge-outreach.mp4':'outreach',
      '/assets/road/ridge-pipeline.mp4':'pipeline',
      '/assets/road/ridge-forecasting.mp4':'forecasting',
      '/assets/road/ridge-commissions.mp4':'commissions',
      '/assets/road/ridge-renewals.mp4':'renewals',
      '/assets/road/ridge-calls.mp4':'calls',
      '/assets/road/ridge-market.mp4':'market',
      '/assets/road/ridge-method.mp4':'method'
    }[film.getAttribute('src')];
    const hero=name==='overview'?film.closest('.horizon'):null;
    if(!names.has(name)) return;
    films.add(film);
    const clip=uuid();
    let inView=false, intent=false, started=false, exposed=false, ended=false, current=null, lastAt, lastTime;
    let ranges=[], watched=0, checkpoint=0, lastSnapshot=0, active=false;
    const details=()=>({play_id:clip, initiation:intent?'requested':'auto', sound:!film.muted&&film.volume>0,
      placement:name==='field'?'during_audit':name==='overview'?(hero?'homepage':'about'):
        ['margin','rebook'].includes(name)?'resource':name==='method'?'approach':name==='studio'?'about':'service',
      format:card?.classList.contains('portrait')?'portrait':'landscape',
      watched_seconds:Math.floor(watched*10)/10, progress:Math.min(100,Math.floor(100*watched/film.duration)||0),
      ...(name==='field'&&current?{audit_id:current.id}:{})});
    const post=(type,extra={})=>emit(visit(),type,name,{...details(),...extra});
    function visible() {
      if(hero && (!hero.dataset.travel || hero.dataset.travel==='road'))return false;
      return film.isConnected && !document.hidden && (inView||film.webkitDisplayingFullscreen) &&
        (film.closest('dialog')||undefined)===[...document.querySelectorAll('dialog[open]')].at(-1);
    }
    function sample(final=false) {
      if(!active || film.seeking || !Number.isFinite(film.duration) || film.duration<=0)return;
      const t=film.currentTime, now=performance.now(), dt=t-lastTime;
      // Reject discontinuities. A replay covers the same seconds only once.
      if(dt>0 && dt<=Math.min(1.5,(now-lastAt)/1000*Math.max(1,film.playbackRate)+.12)){
        const all=[...ranges,[lastTime,t]].sort((a,b)=>a[0]-b[0]);
        ranges=[];
        for(const [a,b] of all) {
          const prev=ranges.at(-1);
          if(prev && a<=prev[1]+.001) prev[1]=Math.max(prev[1],b);
          else ranges.push([a,b]);
        }
        const prev=watched;
        watched=ranges.reduce((sum,[a,b])=>sum+b-a,0);
        if(prev<2 && watched>=2) {
          const v=visit();
          if(name!=='field') v.last=name;
          else if(current) current.assisted=true;
          emit(v,'film_watched',name,details());
        }
        for (const pct of [25,50,75,95]) {
          if(checkpoint<pct && watched*100>=film.duration*pct) {
            checkpoint=pct;
            post('film_progress',{milestone:pct});
          }
        }
      }
      lastTime=t;lastAt=now;
      if(final && watched-lastSnapshot>=.1){
        lastSnapshot=watched;post('film_stop');
      }
    }
    function off(){sample(true);active=false}
    function resume(){
      if(!visible()||film.paused||film.seeking||film.ended||film.readyState<2||active) return;
      if(!started) {
        current=reports.get(film.closest('dialog'));
        post('film_started');started=true;
      }
      active=true;lastAt=performance.now();lastTime=film.currentTime;
    }
    function sync(){
      if(!visible()){off();return}
      if(!exposed){current=reports.get(film.closest('dialog'));exposed=true;post('film_visible')}
      resume();
    }
    function deliberate(){
      if(started && !intent) post('film_engaged');
      intent=true;
    }
    (card||art)?.addEventListener('click',e=>{
      if(e.target.closest('video,button,input'))deliberate();
    },true);
    if(hero)new MutationObserver(sync).observe(hero,{attributes:true,attributeFilter:['data-travel']});
    film.addEventListener('timeupdate',()=>{if(!visible())off();else if(active)sample();else resume()});
    film.addEventListener('seeking',()=>{active=false});
    for(const event of ['playing','seeked'])film.addEventListener(event,resume);
    for(const event of ['pause','waiting','emptied'])film.addEventListener(event,off);
    film.addEventListener('ended',()=>{
      off();
      if (!ended && watched>=.95*film.duration){ended=true;post('film_finished')}
    });
    const io = new IntersectionObserver(([e])=>{inView=e.isIntersecting && e.intersectionRatio>=.5;sync()},{threshold:[0,.5,1]});
    io.observe(film);
    const end=new AbortController(), opts={signal:end.signal};
    document.addEventListener('visibilitychange',sync,opts);
    window.addEventListener('pagehide',off,opts);
    document.addEventListener('audit-visibility',sync,opts);
    film.closest('dialog')?.addEventListener('close',()=>{io.disconnect();off();end.abort()},{once:true});
  }
  function audit(d) {
    const root=d.firstElementChild?.shadowRoot;
    if(!root?.querySelector('.page .save') || reports.has(d)) return;
    const v=visit();
    const run={id:uuid(),film:v.last,assisted:false,finished:false,started:false};
    reports.set(d,run);
    function check() {
      if (!d.open || !d.isConnected) return;
      if(!run.started && root.querySelector('.page.inFlight')) {
        run.started=true;
        emit(v,'audit_started',run.film,{audit_id:run.id});
      }
      // Partial read and error screens never make a report available to download.
      if(run.started && !run.finished && !root.querySelector('.inFlight') && root.querySelector('.page .save:not([hidden])')){
        run.finished=true;
        const state=visit();
        state.audit=run.id;
        emit(state,'audit_completed',run.film,{audit_id:run.id,watched_during_audit:run.assisted});
      }
    }
    const observer=new MutationObserver(check);
    observer.observe(root,{attributes:true,attributeFilter:['class','hidden'],subtree:true,childList:true});
    check();
    d.addEventListener('close',()=>{
      observer.disconnect();reports.delete(d);
      if(run.started && !run.finished)emit(visit(),'audit_incomplete',run.film,{audit_id:run.id,watched_during_audit:run.assisted});
    },{once:true});
  }
  function scan(n) {
    if(!(n instanceof Element))return;
    if(n.matches('video'))bind(n);
    if(n.matches('dialog[open]'))audit(n);
    n.querySelectorAll('video').forEach(bind);
    n.querySelectorAll('dialog[open]').forEach(audit);
  }
  new MutationObserver(list=>{
    for (const change of list) {
      if(change.type==='attributes')scan(change.target);
      else change.addedNodes.forEach(scan);
    }
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
  scan(document.body);
  const seen=new Set();
  document.addEventListener('dudley:inquiry-accepted',async event=>{
    const id=event.detail;
    if(!valid(id) || seen.has(id) || !crypto.subtle)return;
    seen.add(id);
    const v=visit();
    try {
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('dudley-film-v1:'+id));
      const receipt=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
      emit(v,'inquiry_accepted',v.last,{receipt,...(v.audit?{recent_report:v.audit}:{})});
    } catch {}
  });
})();
