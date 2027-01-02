(()=>{
'use strict'
const id=k=>document.getElementById(k)
function el(tag,parent,text,cls){
 const n=document.createElement(tag)
 if(text)n.textContent=text
 if(cls)n.className=cls
 parent.append(n);return n
}
function action(p,label,fn){
 const b=el('button',p,label);b.type='button';b.onclick=fn;return b
}
el('style',document.head,`
.pp25{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:8px 0}
.pp25 button,#work .pp25 button{background:#fff;color:#124553;border:1px solid #cddfe6;border-radius:10px;padding:10px 13px;font:600 13px system-ui;min-height:41px;cursor:pointer}
.pp25 button:hover,#work .pp25 button:hover,#work .pp25 button[aria-pressed=true]{background:#d7f6ec;color:#074b46}
#work #bar25{grid-column:2;grid-row:1;min-width:0}
#bar25 input{flex:1 1 200px;min-width:0;margin:0;padding:11px;border-radius:10px;background:white;color:#123}
#work nav.tabs.ppnav{display:block;background:#102e42;color:white;max-height:94vh;overflow:auto;padding:12px;min-height:0;scrollbar-width:thin}
#work .ppnav:before,#work .ppnav:after{display:none}
#work .ppnav button{display:flex;width:100%;align-items:center;flex-direction:row;text-align:left;gap:8px;color:#e1eff6;background:transparent;padding:10px;font:500 13px system-ui}
#work .ppnav button.active{background:#aff2dd;color:#0d3940;font-weight:700}
#work .ppnav button:hover:not(.active){background:#224b60}
#work .ppnav details{background:transparent;border:0;border-top:1px solid #28495b;border-radius:0;padding:0;margin:5px 0}
#work .ppnav summary{color:#b8d6e4;cursor:pointer;font:600 13px system-ui;padding:12px 6px}
#work .ppnav details[open]>summary{color:#91ebd1}
#work .ppnav small{display:block;color:#a4c3d2;padding:10px 6px;font:600 10px system-ui;letter-spacing:1.4px}
#switch25{display:none}
#steps25{padding:12px 16px;background:#e4f4f1;border-radius:13px;margin:12px 0}
#steps25 summary{cursor:pointer;color:#165653;font-weight:700}
#steps25 strong{display:block;margin-top:15px;font-size:13px}
@media(max-width:970px){
#work nav.tabs.ppnav{display:none;margin:6px 0;max-height:65vh}
#work nav.tabs.ppnav.shown{display:block}
#work #switch25{display:block;background:#102e42;color:white}
#bar25 input{flex-basis:100%}
#work .pp25 button,.pp25 button{flex:1 1 auto;padding:9px 8px}
}
`)
if(id('home')&&id('tickets')){
 const shortcuts=el('div',id('home'),null,'pp25')
 id('hero')?.after(shortcuts)
 for(const [label,tab,target] of [['Requests & approvals','desk','tickets'],['Attendance','time','month'],['Salary slips','me','slips']]){
 const dest=id(target)
 if(!dest)continue
 const b=action(shortcuts,label,()=>{
 document.querySelector('nav [data-open="'+tab+'"]')?.click()
 requestAnimationFrame(()=>{if(dest.getClientRects().length)dest.closest('section')?.scrollIntoView({block:'start'})})
 })
 if(target==='slips'){
 const sync=()=>b.hidden=!!dest.closest('[hidden]:not(#me):not(#profile)')
 sync();new MutationObserver(sync).observe(dest.closest('section'),{attributes:true,subtree:true,attributeFilter:['hidden']})
 }
 }
 return
}
const menu=document.querySelector('#work .tabs')
if(!menu||!id('sync'))return
const tabs=new Map([...menu.querySelectorAll('[data-tab]')].map(b=>[b.dataset.tab,b]))
if(!tabs.has('dashboard')||!tabs.has('employees'))return
const groups=[
 ['People & organisation','companies','org44','employees','bulk','recruit35','pms36','training37','lifecycle38','talent41'],
 ['Attendance & leave','attendance','punch','leaves','operations'],
 ['Payroll & benefits','salary','pay21','loans23','tax24','gratuity'],
 ['Access & approvals','accounts','roles17','jobs18'],
 ['Policies & settings','policies','config20','compliance42']
]
const bar=el('div',id('work'));bar.id='bar25';id('sync').before(bar);bar.append(id('sync'))
const tools=el('div',bar,null,'pp25')
const toggle=action(tools,'☰  Modules',()=>{const on=menu.classList.toggle('shown');toggle.setAttribute('aria-expanded',String(on));if(on)menu.scrollIntoView({block:'nearest'})})
toggle.id='switch25';toggle.setAttribute('aria-expanded','false')
function go(k){tabs.get(k)?.click()}
const search=el('input',tools);search.type='search';search.placeholder='Employee code or name';search.setAttribute('aria-label','Employee code or name');search.autocomplete='off'
function find(){
 const q=search.value.trim()
 go('employees')
 for(const k of ['dep','siteFilter','unitFilter','stateFilter'])if(id(k))id(k).value=''
 const target=id('empSearch')
 if(target){target.value=q;target.dispatchEvent(new Event('input'));target.focus();target.scrollIntoView({block:'center'})}
 search.value=''
}
search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find()}}
action(tools,'Find',find)
function punch(){go('approvals');if(id('type16')){id('type16').value='Miss Punch';id('type16').dispatchEvent(new Event('change'))}}
action(tools,'Miss Punch',punch)
for(const [k,l] of [['approvals','Inbox'],['attendance','Attendance'],['reports19','Reports']])if(tabs.has(k))action(tools,l,()=>go(k))
menu.classList.add('ppnav')
const moved=new Set()
function put(parent,k){if(tabs.has(k)){parent.append(tabs.get(k));moved.add(k)}}
el('small',menu,'DAILY WORK')
for(const k of ['dashboard','approvals','tasks','reports19','assistant43'])put(menu,k)
const recent=el('div',menu)
for(const [label,...keys] of groups){
 const group=el('details',menu);el('summary',group,label)
 for(const k of keys)put(group,k)
 group.ontoggle=()=>{if(group.open)for(const d of menu.querySelectorAll('details'))if(d!==group)d.open=false}
}
for(const k of tabs.keys())if(!moved.has(k))put(menu,k)
el('small',menu,'OWNER  /  PILOT')
let last=[]
function reset(){last=[];recent.replaceChildren();search.value='';menu.classList.remove('shown');toggle.setAttribute('aria-expanded','false')}
new MutationObserver(()=>{if(id('work').hidden)reset()}).observe(id('work'),{attributes:true,attributeFilter:['hidden']})
menu.addEventListener('click',e=>{
 const k=e.target.closest('[data-tab]')?.dataset.tab
 if(!k)return
 const section=tabs.get(k).closest('details')
 if(section)section.open=true
 menu.classList.remove('shown');toggle.setAttribute('aria-expanded','false')
 last=[k,...last.filter(x=>x!==k)].slice(0,4)
 recent.replaceChildren()
 const other=last.slice(1).filter(x=>tabs.get(x).closest('details'))
 if(other.length)el('small',recent,'RECENT')
 for(const key of other)action(recent,tabs.get(key).textContent.trim(),()=>go(key))
})
const steps=el('details',id('dashboard'));steps.id='steps25'
id('dashboard').prepend(steps)
el('summary',steps,'Step-by-step shortcuts')
function path(title,list){
 el('strong',steps,title)
 const row=el('div',steps,null,'pp25')
 list.forEach(([label,k,part],i)=>action(row,(i+1)+'. '+label,()=>{
 go(k)
 if(part==='add'){if(id('newEmp')?.getClientRects().length)id('newEmp').click();return}
 if(part){const s=[...id(k).querySelectorAll('summary')].find(s=>s.textContent.includes(part));if(s){s.parentElement.open=true;s.scrollIntoView({block:'center'})}}
 }))
}
path('New joiner',[['Unit','companies'],['Add employee','employees','add'],['Create login','accounts'],['Assign rights','roles17'],['Set route','operations','approval hierarchy']])
path('Daily review',[['Pending approvals','approvals'],['Attendance','attendance'],['Leave','leaves'],['Muster','operations','Monthly muster']])
path('Month end',[['Exceptions','policies'],['Attendance lock','operations','Attendance lock'],['Payroll','salary'],['Review','pay21'],['Publish records','accounts']])
path('Separation',[['Employee record','employees'],['F&F rights','jobs18'],['Gratuity','gratuity'],['Manage access','accounts']])
el('p',steps,'Shortcuts open existing screens. Review and save each step there. Delegated staff use Hiring & Pay in ESS for settlement drafts.')
})()
