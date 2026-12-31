const loans23=(()=>{
'use strict'
const items=()=>data.loans23||[],runs=()=>data.runLog||[]
function valid(x){
 let list=x.loans23??[]
 return Array.isArray(list)&&new Set(list.map(l=>l?.key)).size===list.length&&list.every(l=>l&&typeof l.key==='string'&&typeof l.emp==='string'&&typeof l.name==='string'&&typeof l.ref==='string'&&typeof l.start==='string'&&validDate(l.start+'-01')&&typeof l.hold==='boolean'&&Number.isSafeInteger(l.amount)&&Number.isSafeInteger(l.emi)&&l.amount>=l.emi&&l.emi>0)&&
 (!x.runLog||Array.isArray(x.runLog)&&x.runLog.every(r=>r&&(!r.recoveries23||Array.isArray(r.recoveries23)&&r.recoveries23.every(x=>x&&typeof x.key==='string'&&Number.isSafeInteger(x.amount)&&x.amount>0))))
}
function entries(l){return runs().flatMap(r=>(r.recoveries23||[]).filter(z=>z.key===l.key).map(x=>({...x,month:r.month,ref:r.ref})))}
const balance=l=>l.amount-entries(l).reduce((t,x)=>t+x.amount,0)
function plan(e,m){
 let lines=[],blocked=false
 for(let l of items().filter(l=>l.emp===e.id&&l.start<=m)){
 let past=entries(l),old=past.find(x=>x.month===m)
 if(old){lines.push({key:l.key,amount:old.amount,posted:true});continue}
 if(l.hold||balance(l)<=0||past.some(x=>x.month>m))continue
 if(e.name!==l.name||runs().some(r=>r.month===m&&r.rows.some(x=>x[0]===e.id)))continue
 lines.push({key:l.key,amount:Math.min(l.emi,balance(l))})
 }
 return {lines,total:lines.reduce((t,x)=>t+x.amount,0)}
}
const put=(p,k,v='',cls='')=>{let x=document.createElement(k);x.textContent=v;x.className=cls;p.append(x);return x}
function btn(p,v,fn){let b=put(p,'button',v,'secondary');b.type='button';b.onclick=fn;return b}
let area=put($('work'),'section');area.id='loans23';area.hidden=true
let tab=btn(menu,'Loans & advances',open);tab.dataset.tab=area.id;nav('salary').after(tab)
put(document.head,'style','#loans23 .gr23{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:12px}#loans23 input,#loans23 select{width:100%;min-width:0}#loans23 button{margin:5px}#loans23 article{padding:14px;border-left:4px solid #119481;background:#f1f7f9;margin:10px 0;overflow-wrap:anywhere}')
let panel=put(area,'div','','panel')
put(panel,'h1','Loans & advances')
put(panel,'p','Owner payroll only · Register approved, already disbursed amounts. No interest calculation or funds transfer. EMI appears in the draft. Only saving a reviewed register records recovery, once per month. A pause affects future unarchived runs.','muted')
let form=put(panel,'form','','gr23')
function field(k,t){let a=put(put(form,'label',k),t==='select'?'select':'input');if(t!=='select')a.type=t;a.required=true;if(t==='number'){a.step='.01';a.min='.01';a.max='99999999'}return a}
let emp=field('Employee','select'),kind=field('Type','select'),amount=field('Outstanding amount INR','number'),emi=field('Monthly recovery INR','number'),start=field('First salary month','month'),ref=field('Unique approval reference','text')
ref.maxLength=80;for(let k of ['Loan','Salary advance'])kind.add(new Option(k))
put(form,'button','Register approved recovery','primary')
let note=put(panel,'p','','notice'),ledger=put(area,'div','','panel')
function open(){
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==area
 emp.replaceChildren(new Option('Choose employee',''),...data.employees.filter(active).map(e=>new Option(e.id+' · '+e.name,e.id)))
 start.value=today().slice(0,7);note.textContent='Exclude this EMI from other deductions. Verify authorisation and applicable deduction limits before saving payroll.';draw();window.scrollTo(0,0)}
form.onsubmit=async ev=>{
 ev.preventDefault()
 let e=data.employees.find(e=>e.id===emp.value&&active(e)),a=Math.round(+amount.value*100),b=Math.round(+emi.value*100),id=ref.value.trim()
 if(!e||!id||b>a||items().some(x=>x.ref.toLowerCase()===id.toLowerCase())||runs().some(x=>x.month>=start.value&&x.rows.some(row=>row[0]===e.id))||start.value<e.doj.slice(0,7))return note.textContent='Check reference, monthly amount and start after the last archived salary month.'
 if(!confirm(e.id+' · '+e.name+' · '+rupee(a)+' outstanding. Include '+rupee(b)+' per month from '+start.value+' in owner payroll drafts? Confirm this is authorised and not in other deductions.'))return
 ;(data.loans23??=[]).push({key:crypto.randomUUID(),emp:e.id,name:e.name,kind:kind.value,amount:a,emi:b,start:start.value,ref:id,hold:false,stamp:new Date().toISOString()})
 await save();form.reset();open();note.textContent='Recovery schedule registered.'}
function draw(){
 ledger.replaceChildren();put(ledger,'h2','Recovery ledger')
 if(!items().length)put(ledger,'p','No schedules registered.')
 else btn(ledger,'Export ledger CSV',()=>csvOut('Recovery-ledger',[['Code','Name','Reference','Start','Opening INR','EMI','Recovered','Balance','Status'],...items().map(l=>[l.emp,l.name,l.ref,l.start,l.amount/100,l.emi/100,(l.amount-balance(l))/100,balance(l)/100,!balance(l)?'Closed':l.hold?'Paused':'Active'])]))
 for(let l of [...items()].reverse()){
 let card=put(ledger,'article'),left=balance(l)
 put(card,'b',l.emp+' · '+l.name+' · '+l.kind+' · '+l.ref)
 put(card,'p','From '+l.start+' · Opening '+rupee(l.amount)+' · EMI '+rupee(l.emi)+' · Balance '+rupee(left)+' · '+(!left?'Closed':l.hold?'Paused':'Active'))
 if(!data.employees.some(e=>e.id===l.emp&&e.name===l.name&&active(e)))put(card,'p','Employee mismatch or inactive. Review before continuing.')
 for(let x of entries(l))put(card,'p',x.month+' · '+rupee(x.amount)+' · '+x.ref)
 if(left>0)btn(card,l.hold?'Resume':'Pause',async()=>{if(!confirm('Change future recovery for '+l.ref+'?'))return;l.hold=!l.hold;await save();draw()})
 }}
return {plan,valid}
})()
