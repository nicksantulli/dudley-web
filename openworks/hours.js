const times=document.querySelector('#times'), schedule=document.querySelector('#time');
const bar=document.querySelector('#job'), title=document.querySelector('#decision h3'), why=document.querySelector('#decision p');
function updateVisit(){
 const [start,end]=schedule.value.split('-').map(Number);
 const query=schedule.value==='8-12'?'':'?inspection='+schedule.value;
 for(const a of document.querySelectorAll('.take nav a')) a.search=query;
 const conflict=start<10 && end>9;
 bar.style.gridColumn=(start-6)+' / '+(end-6);
 const hours=schedule.selectedOptions[0].textContent;
 title.textContent=conflict?'Find someone to cover the visit.':'Check travel time before confirming.';
 why.textContent='Morgan, the only assigned estimator, has an inspection from '+hours+'. '+(conflict?'The owner needs a qualified substitute before the team starts pricing.':end===9?'The inspection ends as the walkthrough starts. Confirm Morgan can reach the south gate by 9 am or arrange coverage.':'The visit ends at 10 am. Confirm Morgan can reach the inspection by 11 am before assigning both.');
}
function restore(){
 const saved=new URLSearchParams(location.search).get('inspection');
 schedule.value=[...schedule.options].some(option=>option.value===saved)?saved:'8-12';
 updateVisit();
}
times.hidden=false;
times.addEventListener('submit',event=>event.preventDefault());
schedule.addEventListener('change',()=>{
 const query=schedule.value==='8-12'?'':'?inspection='+schedule.value;
 history.replaceState(null,'',location.pathname+query+'#bid');
 updateVisit();
});
window.addEventListener('pageshow',restore);
window.addEventListener('popstate',restore);
restore();
