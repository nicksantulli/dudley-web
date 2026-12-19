if('IntersectionObserver' in window){
 const seen=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){e.target.classList.add('is-on');seen.unobserve(e.target)}
 },{threshold:.22})
 document.querySelectorAll('.demo-picture').forEach(el=>seen.observe(el))
}
