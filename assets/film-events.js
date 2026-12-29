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
  // Only catalog labels can enter a payload, including after a reload.
  const pages = new Map(Object.entries({
      "/": "Homepage",
      "/contact/#needs": "Free audit",
      "/pricing/": "Pricing",
      "/contact/": "Contact",
      "/about/": "About Dudley",
      "/approach/": "How we work",
      "/services/": "All services",
      "/industries/": "All industries",
      "/resources/": "All resources",
      "/services/go-to-market/": "Go-to-market",
      "/services/go-to-market/targeting/": "Buyer targeting",
      "/services/go-to-market/outreach/": "Messaging & outreach",
      "/services/go-to-market/pipeline/": "Sales pipeline",
      "/services/crm/": "CRM setup & cleanup",
      "/services/call-coaching/": "Call insights",
      "/services/go-to-market/forecasting/": "Sales forecasting",
      "/services/go-to-market/commissions/": "Commissions",
      "/services/go-to-market/renewals/": "Customer renewals",
      "/services/ai-agents/": "AI teammates",
      "/services/company-knowledge/": "Company knowledge",
      "/services/growth-analysis/": "Growth analysis",
      "/services/report-reconciliation/": "Data & reporting",
      "/services/systems-integration/": "Systems integration",
      "/services/custom-software/": "Custom software",
      "/services/managed-automation/": "Launch & support",
      "/services/websites-and-branding/": "Websites & branding",
      "/case-studies/": "Project examples",
      "/work/meeting-recovery/": "Missed meetings",
      "/work/order/": "What’s left of a sale?",
      "/work/reporting/": "Find the extra $6,000",
      "/work/project-handoffs/": "Catch the last truck",
      "/field-notes/": "All field notes",
      "/about/nick-santulli/": "Nick Santulli",
      "/case-studies/commission-statement/": "Why is my commission $300 short?",
      "/case-studies/customer-feedback/": "Customer feedback",
      "/case-studies/morning-desk/": "Catch a $180 price change",
      "/case-studies/owner-change/": "Who has the noon callback?",
      "/case-studies/project-approvals/": "Project approvals",
      "/case-studies/team-reporting/": "Team reporting",
      "/field-notes/choosing-a-first-project/": "Choosing a first AI project",
      "/field-notes/automation-cost/": "Would automation pay for itself?",
      "/field-notes/ad-cost-after-returns/": "Which ads still pay after returns?",
      "/field-notes/before-an-agent-replies/": "Can your agent promise Friday at nine?",
      "/field-notes/call-insights/": "Did the rep keep the promise?",
      "/field-notes/check-an-import/": "Did every order make it across?",
      "/field-notes/company-memory/": "Who can see your pricing notes?",
      "/field-notes/crm-cleanup/": "Cleaning up a CRM",
      "/field-notes/gtm-leak/": "Where do qualified leads stall?",
      "/field-notes/matching-payments/": "Which job did the customer pay for?",
      "/field-notes/search-to-customer/": "Which pages bring you paying customers?",
      "/field-notes/time-saved/": "How much time would AI give back?",
      "/field-notes/ai-pilot/": "Is the next team ready for AI?",
      "/industries/construction-and-trades/": "Construction & trades",
      "/industries/professional-services/": "Professional services",
      "/industries/retail-and-ecommerce/": "Retail & e-commerce",
      "/industries/manufacturing-and-distribution/": "Manufacturing & distribution",
      "/industries/software-and-technology/": "Software & technology",
      "/industries/nonprofits-and-foundations/": "Nonprofits & foundations"
  }));
  const labels = new Set(pages.values());
  const menus = new Set(['Services','Industries','Resources','Search','Mobile menu']);
  const groups = new Set(["AI & automation", "Sales & outreach", "Customer service", "Finance & reporting", "Websites & software", "Examples", "Field notes", "Getting started", "Construction & trades", "Professional services", "Retail & e-commerce", "Manufacturing & distribution", "Software & technology", "Nonprofits & foundations"]);
  const page = pages.get(location.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/'));
  if(!page)return;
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
    if(!menus.has(v.menu)||!labels.has(v.destination)){
      delete v.menu;delete v.destination;delete v.group;
    }
    if(!groups.has(v.group))delete v.group;
    if(!labels.has(v.origin))delete v.origin;
    if(!labels.has(v.entry))v.entry=page;
    if(page!=='Contact')v.origin=page;
    return v;
  }
  function keep(v) {
    v.time=Date.now();fallback=v;
    try { sessionStorage.setItem(storage,JSON.stringify(v)); } catch {}
  }
  function emit(v,event,film,props={}) {
    if (!enabled()) return;
    const payload = { api_key:key, distinct_id:v.id, event, properties:{
      $process_person_profile:false, $geoip_disable:true, film, page_name:page,
      entry_page:v.entry, source_page:v.origin||page, menu:v.menu||'No menu selection',
      menu_group:v.group||'Overview', destination:v.destination||'No selection',
      screen:matchMedia('(max-width:960px)').matches?'Compact':'Wide', ...props
    }};
    try { fetch(host+'/i/v0/e/', {
      method:'POST', body:JSON.stringify(payload), credentials:'omit',keepalive:true,
      referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'text/plain;charset=UTF-8'}
    }).catch(()=>{}); } catch {}
    keep(v);
  }
  function record(event,props={}) {
    const v=visit();
    emit(v,event,v.last,props);
  }
  function arrive(){
    const v=visit();
    const arrived=v.pending===page && v.destination===page && Date.now()-v.time<60000;
    delete v.pending;
    emit(v,'site_page_viewed',v.last,{arrived});
  }
  arrive();
  window.addEventListener('pageshow',e=>{if(e.persisted)arrive()});
  const guide=document.getElementById('guide-panel');
  document.addEventListener('dudley:menu-opened',e=>{
    if(menus.has(e.detail))record('menu_opened',{menu:e.detail,menu_group:'Overview',destination:'No selection'});
  });
  let lastForm,needsInfo=false;
  const contactVisits=new WeakMap();
  const surface=form=>form?.closest('#audit-contact[data-kind="project"]')?'Project form':form?.closest('#audit-contact')?'Audit contact':'Contact form';
  let submittedFrom;
  function begin(form){
    if(!form||lastForm===form)return;
    lastForm=form;needsInfo=false;
    record('audit_opened',{surface:form.closest('dialog')?'Popup':'Inline'});
  }
  function contact(form){
    const v=visit();
    if(contactVisits.get(form)===v.id)return;
    contactVisits.set(form,v.id);
    emit(v,'inquiry_started',v.last,{surface:surface(form)});
  }
  document.addEventListener('focusin',e=>{
    if(e.target.matches('.checkup input,.checkup textarea'))begin(e.target.closest('.checkup'));
    if(e.target.matches('.cf-form input,.cf-form textarea'))contact(e.target.closest('form'));
  });
  document.addEventListener('submit',e=>{
    if(e.target.matches('.cf-form')){
      contact(e.target);
      submittedFrom=surface(e.target);
    }
  },true);
  document.addEventListener('click',e=>{
    const a=e.target.closest('#guide-panel a[data-go], #guide-filmstep a[data-go]');
    if(a && !e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&!e.button) {
      const v=visit(),menu=guide?.dataset.section;
      const dest=a.dataset.go==='audit'?'Free audit':pages.get(a.pathname);
      if(menus.has(menu)&&labels.has(dest)){
        v.menu=menu;v.destination=dest;
        v.group=a.closest('#guide-choice,#guide-filmstep')&&groups.has(guide.dataset.group)?guide.dataset.group:undefined;
        if(dest!=='Free audit')v.pending=dest;
        emit(v,'menu_selected',v.last);
      }
    }
    if(e.target.closest('.checkup .find-action')){
      begin(e.target.closest('.checkup'));
      record('audit_requested');
    }
  },true);
  const waiting=document.getElementById('audit-contact');
  if(waiting){
    let interested=false;
    const interest=()=>{
      if(waiting.open && !interested && waiting.dataset.kind!=='project')record('audit_interest');
      interested=waiting.open;
    };
    new MutationObserver(interest).observe(waiting,{attributes:true,attributeFilter:['open']});
    interest();
  }
  document.addEventListener('audit-visibility',()=>{
    const shell=document.querySelector('dialog.audit-window[open]');
    if(shell)queueMicrotask(()=>{if(shell.open)begin(shell.querySelector('.checkup'))});
  });
  document.addEventListener('close',e=>{
    if(e.target.matches('.audit-window'))lastForm=null;
  },true);
  function formChange(el){
    if(el.hidden||!el.isConnected)return;
    if(el.matches('.checkup #audit-more')&&!needsInfo){
      needsInfo=true;record('audit_more_needed');
    }else if(el.matches('.checkup .answers')&&el.querySelector('[data-save]:not([hidden])')){
      record('task_plan_ready');
    }else if(el.matches('.cf-form .cf-error'))record('inquiry_error',{surface:surface(el)});
  }
  const films = new WeakSet(), reports = new Map();
  function bind(film) {
    if(films.has(film)) return;
    const card=film.closest('[data-scene]');
    const art=film.closest('.outcome-film.on-page');
    const preview=film.closest('#guide-film');
    const name=card?.dataset.scene || {
      '/assets/films/quote.mp4':'quote',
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
      placement:preview?'industry_menu':name==='field'?'during_audit':name==='overview'?(hero?'homepage':'about'):
        ['margin','rebook'].includes(name)?'resource':name==='method'?'approach':name==='studio'?'about':'service',
      format:card?.classList.contains('portrait')?'portrait':'landscape',
      watched_seconds:Math.floor(watched*10)/10, progress:Math.min(100,Math.floor(100*watched/film.duration)||0),
      ...(name==='field'&&current?{audit_id:current.id}:{})});
    const post=(type,extra={})=>emit(visit(),type,name,{...details(),...extra});
    function visible() {
      if(!preview&&document.documentElement.classList.contains('nav-open'))return false;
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
    const end=new AbortController(), opts={signal:end.signal};
    document.addEventListener('navigation-visibility',sync,{signal:end.signal});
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
    function finish(event,reason){
      if(!run.started||run.finished)return;
      run.finished=true;
      const state=visit();
      if(state.id!==v.id)return;
      if(event==='audit_completed')state.audit=run.id;
      emit(state,event,run.film,{audit_id:run.id,watched_during_audit:run.assisted,...(reason?{reason}:{})});
    }
    function check() {
      if(!d.open || !d.isConnected || run.finished)return;
      if(!run.started && root.querySelector('.page.inFlight')){
        run.started=true;
        delete v.audit;
        emit(v,'audit_started',run.film,{audit_id:run.id});
      }
      if(!run.started || root.querySelector('.inFlight'))return;
      // Reviewed previews can have a PDF too. Only the full story is a completion.
      if(root.querySelector('.page .save:not([hidden])')&&root.querySelector('.paper main .story')){
        finish('audit_completed');
      }else if(root.querySelector('.paper main .early'))finish('audit_incomplete','Partial result');
      else if(root.querySelector('.paper .waiting:not(.loading)'))finish('audit_incomplete','More information needed');
    }
    const observer=new MutationObserver(check);
    observer.observe(root,{attributes:true,attributeFilter:['class','hidden'],subtree:true,childList:true});
    check();
    const leave=e=>{if(!e.persisted)finish('audit_incomplete','Left page')};
    window.addEventListener('pagehide',leave);
    d.addEventListener('close',()=>{
      window.removeEventListener('pagehide',leave);
      observer.disconnect();reports.delete(d);
      finish('audit_incomplete','Closed');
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
      if(change.attributeName==='hidden')formChange(change.target);
      else if(change.type==='attributes')scan(change.target);
      else change.addedNodes.forEach(scan);
    }
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden']});
  scan(document.body);
  const seen=new Set();
  document.addEventListener('dudley:inquiry-accepted',async event=>{
    const id=event.detail;
    if(!valid(id) || seen.has(id) || !crypto.subtle)return;
    seen.add(id);
    const v=visit(),from=submittedFrom||'Contact form';
    try {
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('dudley-film-v1:'+id));
      const receipt=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
      emit(v,'inquiry_accepted',v.last,{receipt,surface:from,...(v.audit?{recent_report:v.audit}:{})});
    } catch {}
  });
})();
