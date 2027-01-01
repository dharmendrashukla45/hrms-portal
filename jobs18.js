;(()=>{
'use strict'
const get=id=>document.getElementById(id),owner=!!get('accounts'),api=(op,args={})=>request('/rest/v1/rpc/pp_work18',{op,args})
const money=v=>Number(v).toLocaleString('en-IN',{style:'currency',currency:'INR'})
const date=new Date(Date.now()+19800000).toISOString().slice(0,10),jobs=['Create employee','Payroll prepare','Payroll review','F&F prepare','F&F review']
function tag(p,t,label='',cls=''){let n=document.createElement(t);n.className=cls;n.textContent=label;p.append(n);return n}
function field(p,title,type='text',items=[]){
 let l=tag(p,'label',title),i=tag(l,type==='select'?'select':'input')
 if(type==='select')for(let a of items)i.add(new Option(a[0],a[1]))
 else i.type=type
 return i}
function button(p,title,fn,cls='secondary'){let b=tag(p,'button',title,cls);b.type='button';b.onclick=fn;return b}
function card(p,title,text){let c=tag(p,'div','','r17card');tag(c,'h3',title);if(text)tag(c,'p',text);return c}
const panel=tag(get(owner?'work':'profile'),owner?'section':'div','','r17');panel.id='jobs18';panel.hidden=true
const header=tag(panel,'div','','hero');header.style.cssText='background:#103348;color:white;padding:18px;border-radius:16px'
tag(header,'h2',owner?'Hiring & pay rights':'Hiring & pay')
tag(header,'p',owner?'Delegate employee creation, payroll and final settlement separately.':'Only assigned actions are available.')
const note=tag(panel,'p','','r17msg');note.setAttribute('role','status')
const body=tag(panel,'div')
let busy=false,period=date.slice(0,7),mode=owner?'Rights':'Work',scopes=[],version=0
function say(v){note.textContent=v;note.scrollIntoView({block:'nearest'})}
async function run(fn){if(busy)return;busy=true;body.inert=true;note.textContent=''
 try{await fn()}catch{say('Not confirmed. Refresh and check permissions, duplicate records, attendance lock and payroll history before retrying.')}
 finally{body.inert=false;busy=false}}
function show(){panel.hidden=false;panel.scrollIntoView({block:'start'});run(draw)}
if(owner){
 let tab=button(menu,'Hiring & Pay',()=>{for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==panel
 show()});tab.dataset.tab='jobs18';nav('roles17').after(tab)
 button(get('roles17').querySelector('.hero'),'Hiring & Pay →',()=>tab.click())
 const archive=get('run14').onclick
 get('run14').onclick=async ev=>{
 let month=get('payMonth').value
 if(!month||get('run14').disabled)return
 get('run14').disabled=true
 try{
 let rows=await api('history',{period:month})
 if(month!==get('payMonth').value)return
 if(rows.some(r=>r.state!=='Returned'&&draft.some(d=>d.e.id===r.emp)))return alert('This month includes a submitted or approved delegated record. Check Hiring & Pay → Review & register before archiving.')
 await archive(ev)
 }catch{alert('Could not verify the delegated register. Refresh before archiving.')}
 finally{get('run14').disabled=false}}
 get('salary').prepend(button(document.createElement('div'),'Check delegated register before archiving →',()=>{mode='Register';period=get('payMonth').value||period;tab.click()}))
}else{
 let jump=button(get('profile'),'Hiring & pay →',()=>{get('roles17').hidden=true;show()},'primary')
 jump.hidden=true;get('roles17').before(jump);jump.after(panel)
 function close(){version++;panel.hidden=true;scopes=[];body.replaceChildren();note.textContent=''}
 button(header,'My ESS',()=>{close();openTab('home')})
 document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',close))
 get('notice').nextElementSibling?.addEventListener('click',close)
 async function check(){if(get('profile').hidden)return
 try{jump.hidden=!(await api('mine'));if(jump.hidden)close()}catch{jump.hidden=true;close()}}
 new MutationObserver(check).observe(get('profile'),{attributes:true,attributeFilter:['hidden']});check();setInterval(check,60000)
}
for(let n of [owner?'Rights':'Work','Register'])button(header,n==='Register'?'Review & register':n,()=>run(async()=>{mode=n;await draw()}))
button(header,'Refresh',()=>run(draw))
async function draw(){
 const seq=++version;body.replaceChildren()
 if(mode==='Register'){
 let m=field(body,'Payroll / settlement month','month');m.value=period;m.onchange=()=>{if(m.value){period=m.value;run(draw)}}
 const rows=await api('history',{period});if(seq!==version)return
 tag(body,'p','Delegated register only. Approval records a decision. No transfer, payslip publication or employee exit is triggered.')
 if(!rows.length)tag(body,'p','No records for this month.')
 for(let r of rows){
 let d=r.details,b=d.basis,title=r.emp+' · '+r.person+' · '+r.kind+' · '+r.period,c=card(body,title,r.state+' · Prepared by '+r.author+' · '+new Date(r.created).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))
 pp28.chip(c,r.state)
 tag(c,'strong',(d.net<0?'Recovery ':'Net ')+money(Math.abs(d.net)))
 let detail=tag(c,'details');tag(detail,'summary','Calculation & review')
 tag(detail,'p','Through '+d.through+' · '+d.paid+' paid days / '+b.days+' calendar days\nAttendance suggests '+b.suggested+' · Monthly '+money(b.monthly)+'\nEarned '+money(d.earned)+' · Gross '+money(d.gross)+' · Deductions '+money(d.deductions))
 for(let [k,v] of Object.entries(d.values))tag(detail,'div',k+' · '+money(v))
 tag(detail,'p','Preparation note · '+d.note)
 if(r.reply)tag(detail,'p',r.state+' · '+new Date(r.decided).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' · '+r.reply)
 if(r.canReview){
 detail.open=true;let reply=field(detail,'Review comment (required)');reply.maxLength=300
 for(let op of ['approve','return'])button(detail,op==='approve'?'Approve':'Return for revision',()=>run(async()=>{
 if(!reply.value.trim())return say('Add a review comment.')
 if(!confirm(op.toUpperCase()+' · '+title+' · '+money(d.net)+'?'))return
 await api(op,{id:r.id,reply:reply.value.trim()});await draw();say('Review saved.')
 }),op==='approve'?'primary':'danger')
 }else if(r.mine&&r.state==='Submitted')tag(c,'p','Waiting for a separate reviewer.')}
 return}
 if(owner){
 const info=await api('admin');if(seq!==version)return
 let c=card(body,'Assign an action','Hiring allows an employee record only. Pay rights reveal salary details for selected people. Assign review to another user. Existing team permissions stay separate.')
 let actor=field(c,'ESS account','select',[['Choose account',''],...info.people.map(x=>[x.code+' · '+x.name,x.uid])])
 let task=field(c,'Action','select',jobs.map(k=>[k,k])),zone=tag(c,'div')
 function select(){
 zone.replaceChildren();let hire=task.value===jobs[0],a=info.people.find(x=>x.uid===actor.value)
 if(!a)return
 let unit=field(zone,'Company / unit','select',[[hire?'No unit assigned':'All units',''],...units().map(x=>[unitName(x),x.code])])
 let dept=field(zone,hire?'Department (required)':'Filter department or employee')
 dept.maxLength=80
 let boxes=[]
 if(!hire){
 let list=tag(zone,'div','','r17grid');list.style.cssText='max-height:250px;overflow:auto'
 for(let e of data.employees.filter(x=>x.id.toLowerCase()!==a.code.toLowerCase())){
 let l=tag(list,'label',e.id+' · '+e.name+' · '+e.dept),i=document.createElement('input');i.type='checkbox';l.prepend(i);boxes.push({l,i,e})}
 function filter(){for(let {l,i,e} of boxes){let yes=(!unit.value||e.unitCode===unit.value)&&l.textContent.toLowerCase().includes(dept.value.toLowerCase().trim());l.style.display=yes?'':'none';if(!yes)i.checked=false}}
 unit.onchange=dept.oninput=filter
 button(zone,'Select visible',()=>boxes.forEach(x=>x.i.checked=x.l.style.display!=='none'))
 button(zone,'Clear',()=>boxes.forEach(x=>x.i.checked=false))}
 button(zone,'Assign rights',()=>run(async()=>{
 let chosen=boxes.filter(x=>x.i.checked).map(x=>x.e)
 if(hire?!dept.value.trim():!chosen.length)return say('Choose the scope first.')
 if(!confirm(a.code+' · '+a.name+' · '+task.value+'\n'+(hire?unit.selectedOptions[0].text+' / '+dept.value:chosen.map(x=>x.id+' · '+x.name).join('\n'))+'\nGrant this access?'))return
 await api('grant',{actor:actor.value,task:task.value,unit:unit.value,dept:dept.value.trim(),codes:chosen.map(x=>x.id)});await draw();say('Assigned. Refresh the employee portal.')
 }),'primary')}
 actor.onchange=task.onchange=select
 let list=card(body,'Active grants · '+info.grants.length,'Revoke old rights before changing employee identity or department. Suspended accounts cannot use their grants.')
 for(let g of info.grants){let line=g.bycode+' · '+g.task+' · '+[g.emp,g.person,g.unit,g.dept].filter(Boolean).join(' / '),row=tag(list,'p',line+' ')
 button(row,'Revoke',()=>run(async()=>{if(!confirm('Revoke '+line+'?'))return;await api('revoke',{id:g.id});await draw();say('Revoked.')}),'danger')}
 return}
 scopes=await api('list');if(seq!==version)return
 const hires=scopes.filter(x=>x.task===jobs[0]),prep=scopes.filter(x=>x.task.endsWith('prepare'))
 if(hires.length){
 let c=card(body,'New employee','Creates an Employee Master record only. Account creation and salary setup stay with the owner.')
 let scope=field(c,'Unit / department','select',hires.map(g=>[(g.unit||'No unit')+' / '+g.dept,g.id])),grid=tag(c,'div','','r17grid')
 let code=field(grid,'Employee code'),name=field(grid,'Full name'),title=field(grid,'Designation'),joined=field(grid,'Joining date','date')
 code.maxLength=30;name.maxLength=100;title.maxLength=80
 button(c,'Create employee',()=>run(async()=>{
 let v={scope:scope.value,code:code.value.trim().toUpperCase(),name:name.value.trim(),title:title.value.trim(),joined:joined.value}
 if(!/^[A-Z0-9][A-Z0-9_-]{0,29}$/.test(v.code)||!v.name||!v.title||!v.joined)return say('Fill all fields. Use letters, numbers, hyphens or underscores for the code.')
 if(!confirm('Create '+v.code+' · '+v.name+' · '+v.joined+' · '+scope.selectedOptions[0].text+'?'))return
 await api('hire',v);await draw();say('Employee Master updated · '+v.code)
 }),'primary')}
 if(scopes.some(x=>x.task.endsWith('review')))tag(body,'p','Select Review & register and choose a month to review submissions.')
 if(!prep.length)return
 let c=card(body,'Prepare payroll or F&F','Use one submission per employee per month. F&F includes the final month salary. Avoid a second run in the owner payroll register.')
 let scope=field(c,'Employee and action','select',prep.map(g=>[g.emp+' · '+g.person+' · '+g.task,g.id])),month=field(c,'Period','month'),through=field(c,'Last working date for F&F','date')
 month.value=period;let area=tag(c,'div')
 function reset(){area.replaceChildren();through.parentNode.style.display=scope.selectedOptions[0].text.endsWith('F&F prepare')?'':'none'}
 scope.onchange=month.onchange=through.onchange=reset;reset()
 button(c,'Load salary & attendance',()=>run(async()=>{
 reset();let g=prep.find(x=>x.id===scope.value),ff=g.task==='F&F prepare'
 if(!month.value||ff&&(!through.value||!through.value.startsWith(month.value)))return say('Check the period and last working date.')
 period=month.value;let params={scope:g.id,period,through:ff?through.value:null}
 let b=await api('basis',params);if(seq!==version)return
 let inner=card(area,g.emp+' · '+g.person+' · '+period,'Monthly '+money(b.monthly)+' · '+b.days+' calendar days · '+b.eligible+' eligible · '+b.suggested+' suggested paid days\nMaster deductions '+money(b.masterDeduction)+' for reference only. Enter verified amounts below once, including zero where applicable.')
 let grid=tag(inner,'div','','r17grid'),paid=field(grid,'Paid days','number');paid.min=0;paid.step='0.5';paid.max=b.eligible;paid.value=b.suggested
 let fields={},income=['OT','Arrears','Incentives',...(ff?['Leave encashment','Gratuity']:[]),'Bonus'],cuts=['PF','ESIC','TDS','Other deductions',...(ff?['Notice recovery','Advance recovery']:[])]
 for(let k of [...income,...cuts]){let i=fields[k]=field(grid,k+' ₹','number');i.min=0;i.step='0.01';i.max=999999999;i.value=['PF','ESIC','TDS','Other deductions','Gratuity'].includes(k)?'':'0';i.required=true}
 let totals=tag(inner,'p'),ref=field(inner,'Verification / adjustment note');ref.maxLength=300
 let verified=field(inner,'I checked attendance, deductions and any earlier payroll or settlement','checkbox')
 function calc(){let sum=ks=>ks.reduce((s,k)=>s+Math.round(Number(fields[k].value)*100),0),earned=Math.round(b.monthly*100*Number(paid.value)/b.days),net=earned+sum(income)-sum(cuts)
 totals.textContent='Preview · Earned '+money(earned/100)+' · Deductions '+money(sum(cuts)/100)+' · '+(net<0?'Recovery ':'Net ')+money(Math.abs(net/100));return net}
 grid.oninput=calc;calc()
 if(!b.locked||b.through>date||b.monthly<=0)return void tag(inner,'p','Preview only. Check salary, period end and attendance lock in HR Operations.')
 button(inner,'Submit for review',()=>run(async()=>{
 let net=calc()
 if(!paid.value||!paid.validity.valid||!ref.value.trim()||!verified.checked||Object.values(fields).some(i=>!i.validity.valid)||(!ff&&net<0))return say('Verify mandatory amounts, paid days, note and confirmation.')
 if(!confirm(g.emp+' · '+g.person+' · '+period+' · '+money(net/100)+'\nSubmit to a different reviewer?'))return
 await api('submit',{...params,basis:b,paid:String(+paid.value),note:ref.value.trim(),values:Object.fromEntries(Object.entries(fields).map(([k,i])=>[k,Number(i.value).toFixed(2)]))})
 mode='Register';await draw();say('Submitted for independent review.')
 }),'primary')
 }), 'primary')
 c.append(area)
}
})()
