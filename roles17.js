;(()=>{
'use strict'
const get=id=>document.getElementById(id),owner=!!get('accounts')
const rights={'HR Head':['Attendance','Mark','Leave','Services','Profile','Edit','Export'],'HR Executive':['Attendance','Mark','Leave','Services','Profile','Edit','Export'],'Payroll Executive':['Attendance','Salary','Payslip','Export'],HOD:['Attendance','Leave','Services'],Manager:['Attendance','Leave','Services'],Management:['Attendance','Profile','Export']}
const labels={Attendance:'View attendance',Mark:'Add / edit attendance',Leave:'Leave decisions',Services:'Service decisions',Profile:'View work profile',Edit:'Edit shift, manager & grade',Salary:'View salary structure',Payslip:'Publish payslip PDF',Export:'Export attendance CSV'}
function node(p,tag,text='',cls=''){let n=document.createElement(tag);n.textContent=text;n.className=cls;p.append(n);return n}
function btn(p,text,fn,cls='secondary'){let b=node(p,'button',text,cls);b.type='button';b.onclick=fn;return b}
function field(p,label,type,values=[]){
 let a=node(p,'label',label),i=node(a,type==='select'?'select':'input')
 if(type==='select')for(let v of values)i.add(new Option(...(Array.isArray(v)?v:[v,v])))
 else i.type=type
 return i}
function item(p,title,subtitle){let c=node(p,'div','','r17card');node(c,'strong',title);if(subtitle)node(c,'p',subtitle);return c}
node(document.head,'style',`
.r17{overflow-wrap:anywhere;margin:12px 0;color:inherit}.r17 .r17card{border:1px solid #859faa66;border-radius:14px;padding:15px;margin:12px 0;background:var(--paper,#fff)}
.r17 h2,.r17 h3,.r17 p{margin:6px 0 12px}.r17 p{font-size:14px;white-space:pre-line}.r17 label{display:block;font-size:14px;margin:8px 0}
.r17 button{width:auto;margin:5px 6px 5px 0;min-height:42px;border-radius:10px;padding:9px 14px}.r17 button.primary{background:#096e67;color:white}.r17 button.secondary{background:#e4eff3;color:#153a50}.r17 .danger{background:#ffe6df;color:#862e19}
.r17 input,.r17 select{width:100%;min-width:0;padding:10px;border-radius:8px;border:1px solid #879faa99;background:var(--paper,white);color:inherit}
.r17 input[type=checkbox]{width:18px;height:18px;min-height:0;vertical-align:middle;accent-color:#096e67;margin:0 8px 0 0}
.r17 .r17grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:0 14px}
.r17 summary{font-weight:650;cursor:pointer;padding:10px 0}.r17 .r17msg{background:#e4f6ee;color:#104e45;padding:10px;border-radius:10px}.r17 .r17msg:empty{display:none}
`)
const box=node(get(owner?'work':'profile'),owner?'section':'div','','r17')
box.id='roles17';box.hidden=true
const head=node(box,'div','','hero')
if(!owner)head.style.cssText='background:#103348;color:white;padding:16px;border-radius:16px'
node(head,'h2',owner?'Role & Permission Master':'Team workspace')
node(head,'p',owner?'Assign a role to a team member. Only selected employees are included. Personal ESS stays separate.':'Your assigned employees only. Personal requests stay in My ESS.')
const msg=node(box,'p','','r17msg');msg.setAttribute('role','status')
const body=node(box,'div')
let busy=false,seq=0,period=new Date(Date.now()+19800000).toISOString().slice(0,7),target='',view='Requests'
const api=(op,args={})=>request('/rest/v1/rpc/pp_work17',{op,args})
function notice(text){msg.textContent=text;msg.scrollIntoView({block:'nearest'})}
async function run(fn){
 if(busy)return
 busy=true;body.inert=true;msg.textContent=''
 try{await fn()}catch{notice('Not confirmed. Refresh to check access, latest records, conflicts and period locks.')}finally{body.inert=false;busy=false}}
const check=(p,text,value=false)=>{let l=node(p,'label',text),c=document.createElement('input');c.type='checkbox';c.checked=value;l.prepend(c);return c}
if(owner){
 let tab=btn(menu,'Role & Permissions',()=>{for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==box
 window.scrollTo(0,0);run(admin)})
 tab.dataset.tab='roles17';nav('accounts').after(tab)
 get('accounts').prepend(btn(document.createElement('div'),'Role & Permissions →',()=>tab.click(),'primary'))
 btn(head,'Refresh',()=>run(admin))
}else{
 const jump=btn(get('profile'),'Team workspace →',()=>{box.hidden=false;box.scrollIntoView({block:'start'});run(load)},'primary')
 jump.hidden=true;get('notice').after(jump);jump.after(box)
 btn(head,'My ESS',()=>{box.hidden=true;body.replaceChildren();openTab('home')})
 btn(head,'Refresh',()=>run(load))
 const detect=async()=>{if(get('profile').hidden)return
 try{let info=await api('mine');jump.hidden=!info.length
 if(!info.length){box.hidden=true;body.replaceChildren();msg.replaceChildren()}else jump.textContent='Team workspace · '+[...new Set(info)].join(' / ')+' →'
 }catch{jump.hidden=true;box.hidden=true;body.replaceChildren()}}
 new MutationObserver(detect).observe(get('profile'),{attributes:true,attributeFilter:['hidden']});detect()
 setInterval(detect,60000)
}
async function admin(){
 body.replaceChildren()
 let {people,grants,history}=await api('admin')
 const panel=item(body,'Assign access','Select an active ESS user and the employees they can manage. Save each role separately. For leave and services, assign one Manager, one HOD and a separate HR reviewer as needed. Unassigned steps are skipped.')
 let grid=node(panel,'div','','r17grid')
 const names=new Map(people.map(e=>[e.uid,e.emp+' · '+e.name]))
 let actor=field(grid,'Give rights to','select',[['Choose account',''],...people.filter(e=>e.enabled).map(e=>[names.get(e.uid),e.uid])])
 let role=field(grid,'Role','select',Object.keys(rights)),perms=node(panel,'div','','r17grid')
 node(panel,'h3','Employee scope')
 let filters=node(panel,'div','','r17grid'),unit=field(filters,'Company / unit','select',[['All units',''],...[...new Set(people.map(x=>x.unit).filter(Boolean))].map(u=>[unitName(units().find(a=>a.code===u)||{company:'',unit:'',code:u}),u])]),dept=field(filters,'Department','select',[['All departments',''],...[...new Set(people.map(x=>x.dept).filter(Boolean))]]),q=field(filters,'Find employee','search')
 let list=node(panel,'div','','r17grid');list.style.maxHeight='270px';list.style.overflow='auto'
 let checks=[],staff=[]
 const count=node(panel,'p');function tally(){count.textContent=staff.filter(([,c])=>c.checked).length+' selected across all filters'}
 list.onchange=tally
 function filter(){for(let [u,c] of staff){let e=people.find(y=>y.uid===u);c.parentNode.style.display=(!unit.value||unit.value===e.unit)&&(!dept.value||dept.value===e.dept)&&names.get(u).toLowerCase().includes(q.value.toLowerCase())?'':'none'}}
 unit.onchange=dept.onchange=q.oninput=filter
 function reset(){
 perms.replaceChildren();list.replaceChildren();unit.value=dept.value=q.value=''
 checks=rights[role.value].map(k=>[k,check(perms,labels[k])])
 staff=people.filter(x=>x.enabled&&actor.value&&x.uid!==actor.value).map(x=>[x.uid,check(list,names.get(x.uid)+' · '+x.dept)]);tally()
 }
 actor.onchange=role.onchange=reset;reset()
 btn(panel,'Select visible',()=>{for(let [,c] of staff)if(c.parentNode.style.display!=='none')c.checked=true;tally()})
 btn(panel,'Clear selection',()=>{staff.forEach(([,c])=>c.checked=false);tally()})
 btn(panel,'Save selected rights',()=>run(async()=>{
 let scopes=staff.filter(([,c])=>c.checked).map(([u])=>u),flags=checks.filter(([,c])=>c.checked).map(([k])=>k)
 if(!actor.value||!scopes.length||!flags.length)return notice('Choose the user, permissions and at least one employee.')
 if(flags.some(k=>['Mark','Export'].includes(k))&&!flags.includes('Attendance')||flags.includes('Edit')&&!flags.includes('Profile')||flags.includes('Payslip')&&!flags.includes('Salary'))return notice('Select the corresponding view permission too.')
 if(!confirm('Replace '+role.value+' rights for '+names.get(actor.value)+' on these employees only?\n'+flags.map(k=>labels[k]).join(', ')+'\n'+scopes.map(u=>names.get(u)).join('\n')))return
 await api('grant',{actor:actor.value,role:role.value,scopes,flags});await admin();notice('Access saved. Reopen Team workspace to see changes.')
 }),'primary')
 let links=item(body,'Assigned rights · '+grants.length,'Remove access here. Existing ESS permissions and older individually routed requests are managed separately under User Management.')
 for(let g of grants){
 let c=item(links,(names.get(g.actor)||'Inactive')+' · '+g.role,'For '+names.get(g.target)+'\n'+g.flags.map(k=>labels[k]).join(', '))
 btn(c,'Edit',()=>{actor.value=g.actor;role.value=g.role;reset();for(let [k,i] of checks)i.checked=g.flags.includes(k);for(let [u,i] of staff)i.checked=g.target===u;tally();panel.scrollIntoView()})
 btn(c,'Revoke',()=>run(async()=>{if(!confirm('Remove '+g.role+' rights for '+names.get(g.actor)+' over '+names.get(g.target)+'?'))return
 await api('revoke',{actor:g.actor,role:g.role,target:g.target});await admin();notice('Access revoked.')}),'danger')}
 let log=item(body,'Role activity · latest 50')
 for(let a of history)node(log,'p',new Date(a.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' · '+(names.get(a.actor)||'Owner')+' · '+a.event+' · '+(names.get(a.target)||''))
}
async function load(){
 let id=++seq;body.replaceChildren()
 let {people,requests}=await api('team',{period})
 if(id!==seq)return
 if(!people.length)return notice('No assigned employees.')
 let tools=node(body,'div')
 for(let name of ['Requests','Employees'])btn(tools,name+(name==='Requests'?' ('+requests.length+')':''),()=>{view=name;draw()},view===name?'primary':'secondary')
 let content=node(body,'div')
 function draw(){
 content.replaceChildren()
 Array.from(tools.children).forEach((b,i)=>b.className=(view==='Requests')===(i===0)?'primary':'secondary')
 if(view==='Requests'){
 node(content,'p','Manager and HOD approvals forward to the next assigned level. HR makes the final decision. Check leave balances and local policy before approval.')
 const choices=new Map()
 const summary=node(content,'div')
 const submit=btn(summary,'Review selected (0)',()=>run(async()=>{
 const entries=[...choices.values()]
 if(!entries.length||box.hidden)return
 const step=entries[0].r.step
 const text=entries.map(x=>x.title).join('\n')
 if(!confirm(text+'\n\n'+(step==='HR'?'Confirm you checked balances, timing and policy. Approve':'Forward')+' '+entries.length+' as '+step+'? Decisions save separately.'))return
 let done=0,stopped=false
 try{
 const current=await api('team',{period})
 for(const {r} of entries){
 if(box.hidden||get('profile').hidden||id!==seq||!current.requests.some(x=>['id','target','day','end','kind','step','note'].every(k=>x[k]===r[k])))throw Error()
 await api('decide',{target:r.target,id:r.id,leave:!!r.end,step:r.step,accept:true})
 done++
 }
 }catch{stopped=true}
 body.replaceChildren()
 if(!box.hidden){
 notice(done+' of '+entries.length+' confirmed. '+(stopped?'Stopped. Check latest status before retrying.':'Check updated records.'))
 await load()
 }
 }),'primary')
 submit.disabled=true
 const reset=btn(summary,'Clear selection',draw)
 summary.hidden=true
 function offer(c,r,title){
 if(!r.id||!['Manager','HOD','HR'].includes(r.step)||!(r.end||r.kind==='Punch correction'))return
 summary.hidden=false
 const tick=check(c,'Include in batch')
 tick.onchange=()=>{
 const first=choices.values().next().value?.r
 if(tick.checked&&(choices.size>=10||first&&(first.step!==r.step||first.kind!==r.kind))){
 tick.checked=false;notice('Select up to 10 of the same type and review stage.');return}
 if(tick.checked)choices.set(r.id,{r,title});else choices.delete(r.id)
 submit.disabled=!choices.size
 submit.textContent='Review selected ('+choices.size+')'
 }
 }
 if(!requests.length)node(content,'p','No requests waiting for you.')
 for(let r of requests){
 let e=people.find(x=>x.uid===r.target);if(!e)continue
 let title=e.emp+' · '+e.name+' · '+r.kind+' · '+r.day+(r.end?' to '+r.end:'')
 let c=item(content,title,r.step+' review\n'+(r.note||''));pp28.chip(c,r.step)
 offer(c,r,title)
 if(r.step==='HR'&&!r.end)node(c,'p','Check attendance after approval. Miss Punch posting requires active rules and attendance rights.')
 for(let accept of [true,false])btn(c,accept?'Approve':'Decline',()=>run(async()=>{
 if(!confirm(title+'\n'+(accept?'Approve':'Decline')+' as '+r.step+'?'))return
 let result=await api('decide',{target:e.uid,id:r.id,leave:!!r.end,step:r.step,accept});await load();notice(title+' · '+result)
 }),accept?'primary':'danger')
 }return}
 let grid=node(content,'div','','r17grid'),sel=field(grid,'Employee','select',people.map(e=>[e.emp+' · '+e.name,e.uid])),m=field(grid,'Month','month')
 m.value=period;m.onchange=()=>{if(m.value){period=m.value;run(load)}}
 if(people.some(e=>e.uid===target))sel.value=target
 let detail=node(content,'div')
 function show(){
 target=sel.value;detail.replaceChildren()
 let e=people.find(p=>p.uid===target),has=k=>e.flags.includes(k),name=e.emp+' · '+e.name
 node(detail,'h3',name);node(detail,'p',e.roles.join(' / ')+' · '+e.dept)
 const send=(op,args)=>run(async()=>{if(!confirm(name+' · '+op+' · '+(args.day||period)+'?'))return
 await api(op,{...args,target:e.uid,period,revision:e.revision});await load();notice('Saved · '+name)})
 if(has('Profile')){
 let c=item(detail,'Work profile',e.designation),fields={}
 for(let k of ['manager','grade','shift']){fields[k]=field(c,k,'text');fields[k].value=e[k]||'';fields[k].disabled=!has('Edit');fields[k].maxLength=60}
 if(has('Edit'))btn(c,'Save profile',()=>send('profile',Object.fromEntries(Object.entries(fields).map(([k,i])=>[k,i.value]))),'primary')}
 if(has('Attendance')){
 let c=item(detail,'Attendance · '+period,'Changes update the HR register. Published ESS statements are separate.'),form
 for(let a of e.att){let row=node(c,'p',[a.date,a.status,a.clockIn,a.clockOut].filter(Boolean).join(' · '));if(has('Mark')&&!a.leaveId)btn(row,'Edit',()=>form(a))}
 if(has('Mark')){
 let g=node(c,'div','','r17grid'),d=field(g,'Work date','date'),s=field(g,'Status','select',['Present','Absent','Weekly Off','Holiday']),a=field(g,'In · IST','time'),b=field(g,'Out · IST','time'),n=check(c,'Out on next day')
 form=x=>{d.value=x.date;s.value=x.status;a.value=x.clockIn||'';b.value=(x.clockOut||'').slice(0,5);n.checked=!!x.clockOut?.endsWith('+1');d.focus()}
 d.onchange=()=>{let x=e.att.find(z=>z.date===d.value);form(x||{date:d.value,status:'Present'})}
 btn(c,'Save attendance',()=>{if(!d.value||!d.value.startsWith(period)||!s.value)return notice('Check date and status.')
 if(e.att.some(x=>x.date===d.value)&&!confirm('Replace the existing entry for '+name+' on '+d.value+'?'))return
 send('attendance',{day:d.value,status:s.value,cin:s.value==='Present'?a.value:'',cout:s.value==='Present'&&b.value?b.value+(n.checked?'+1':''):''})},'primary')}
 if(has('Export'))btn(c,'Export CSV',()=>run(async()=>{let rows=await api('export',{target:e.uid,period});let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Date,Status,In,Out\n'+rows.map(x=>[x.date,x.status,x.clockIn,x.clockOut].map(v=>'"'+String(v||'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\n')],{type:'text/csv'}));a.download='attendance-'+period+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}))}
 if(has('Salary')){
 let c=item(detail,'Salary master · INR','Base fields only. Check increments and final payroll separately.')
 for(let [k,v] of Object.entries(e.salary))node(c,'p',k+' · '+(v||'0'))
 if(has('Payslip')){let f=field(c,'New payslip only · final PDF up to 1 MB','file');f.accept='application/pdf'
 btn(c,'Publish payslip',async()=>{let file=f.files[0];if(!file||file.size>1000000||await file.slice(0,5).text()!=='%PDF-')return notice('Choose a valid PDF up to 1 MB.')
 if(target!==e.uid||!confirm('Verify name and month inside '+file.name+'. Publish to '+name+' for '+period+'?'))return
 let reader=new FileReader();reader.onload=()=>{if(c.isConnected&&target===e.uid)send('payslip',{pdf:reader.result.split(',')[1]})};reader.readAsDataURL(file)},'primary')}}
 }
 sel.onchange=show;show()}
 draw()
}
})()
