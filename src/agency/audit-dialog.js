import {mountAudit} from './plan';
// One form for this page, shared with the inline audit if it's already here.
const shell = document.createElement('dialog')
shell.className = 'audit-window'
shell.setAttribute('aria-label','Free business audit')
shell.innerHTML = '<div class="audit-top"><img width="38" height="25" alt="" src="/assets/road/dudley.svg"><span>Free audit</span><button aria-label="Close audit" type="button"><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5" stroke="currentColor" stroke-width="1.7"/></svg></button></div><div class="audit-scroll"></div>'
const body = shell.querySelector('.audit-scroll')
const exit = shell.querySelector('button')
const inline = document.querySelector('#needs.checkup')
let opener, mountedForm, oldIntro
const prompts={
 'go-to-market':'Which buyers should we focus on and how can we reach them?',
 'crm-revenue-operations':'We need to catch deals that stall and assign every lead to the right person.',
 crm:'We want to set up our CRM and keep customer records up to date.',
 hubspot:'We need help with HubSpot setup and ongoing management.',
 'call-coaching':'We want to score sales calls and coach our reps.'
}
const placeholder=document.createElement('div')
const defaultTask=new WeakMap()
placeholder.setAttribute('aria-hidden','true')
if(inline)mountAudit()
function loadForm(){
 if(inline)return inline
 const template=document.getElementById('audit-template')
 const section=template.content.querySelector('.checkup')
 body.replaceChildren(section)
 mountAudit()
 return section
}
function show(link,url) {
 if(shell.open)return
 opener=link.closest('#pocket')?document.querySelector('.menu-toggle'):
        link.closest('details')?.querySelector('summary')||link
 if(!shell.isConnected)document.body.append(shell)
 if(inline){
  placeholder.style.height=inline.offsetHeight+'px'
  inline.replaceWith(placeholder)
  body.replaceChildren(inline)
 }
 const cost=link.matches('.estimate,[data-estimate]')||/setup cost|project estimate/i.test(link.textContent)
 shell.querySelector('.audit-top span').textContent=cost?'Setup estimate':'Free audit'
 shell.showModal()
 document.dispatchEvent(new Event("audit-visibility"))

 try {
  const form=(mountedForm??=loadForm())
  const title=form.querySelector('#need-title'), intro=form.querySelector('[data-intro]')
  oldIntro=intro.textContent
  const task=form.querySelector('#business')
  const company=form.querySelector('#company')
  form.toggleAttribute('data-estimate',cost)
  if(!defaultTask.has(task))defaultTask.set(task,task.placeholder)
  const service=location.pathname.match(/^\/services\/([^/]+)\//)?.[1]
  task.placeholder=prompts[service]||defaultTask.get(task)
  if(!form.querySelector('.notebook').hidden && form.querySelector('.answers').hidden) {
   if(cost){
    form.querySelector('.find-action').textContent='Find my setup cost'
    title.textContent='What would you like to automate?'
    intro.textContent='Describe the task and the tools you use. We’ll show a setup price if the work fits a listed project.'
   }
   const prompt=prompts[url.searchParams.get('service')]
   if(!task.value && !company.value && prompt){
    task.value=prompt
    task.dispatchEvent(new Event('input',{bubbles:true}))
   }
   body.scrollTop=0
   if(matchMedia('(pointer:fine)').matches)(cost||prompt?task:company).focus({preventScroll:true})
  }
 } catch {
  if(!inline)body.innerHTML='<p class="failed-form">The form couldn’t load. <a href="/#needs">Open the audit on the homepage</a></p>'
 }
}
function restore(){
 if(shell.open)return
 document.dispatchEvent(new Event("audit-visibility"))
 const section=body.querySelector('.checkup')
 if(section&&oldIntro!==undefined){
   section.removeAttribute('data-estimate')
   const button=section.querySelector('.find-action')
   if(button.textContent==='Find my setup cost')button.textContent='Get my free audit'
   if(section.querySelector('.answers').hidden)section.querySelector('#need-title').textContent='Tell us about your business.'
   section.querySelector('[data-intro]').textContent=oldIntro
 }
 if(inline&&placeholder.isConnected)placeholder.replaceWith(inline)
 opener?.focus({preventScroll:true})
}
exit.addEventListener('click',()=>shell.close())
shell.addEventListener('close',restore)
shell.addEventListener('click',e=>{if(e.target===shell)shell.close()})
window.addEventListener('pagehide',()=>{if(shell.open)shell.close()})
for(const link of document.querySelectorAll('a[href*="#needs"]')){
 const url=new URL(link.href)
 if(url.origin!==location.origin||url.hash!=='#needs'||!shell.showModal)continue
 link.setAttribute('aria-haspopup','dialog')
 link.addEventListener('click',e=>{
   if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
   e.preventDefault()
   show(link,url)
 })
}
