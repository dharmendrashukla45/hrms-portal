;(()=>{
'use strict'
const el=id=>document.getElementById(id)
function tag(p,t,v='',cls=''){let n=document.createElement(t);n.textContent=v;n.className=cls;p.append(n);return n}
function button(p,v,fn,cls='secondary'){let n=tag(p,'button',v,cls);n.type='button';n.onclick=fn;return n}
const home=el('dashboard'),hero=home.querySelector('.hero'),hub=tag(el('work'),'section'),tab=button(menu,'Reports',()=>open('All transactions'))
hub.hidden=true;hub.id='reports19';tab.dataset.tab=hub.id;nav('dashboard').after(tab)
tag(document.head,'style',`
@media(min-width:971px){.tabs button{flex-shrink:0}.tabs{flex-wrap:nowrap;overflow-x:hidden;max-height:calc(100vh - 32px);overflow:auto;scrollbar-width:thin;scrollbar-color:#477585 transparent}}
#dashboard .hero,#reports19 .hero{background:radial-gradient(ellipse at 90% 130%,#078f7d 0,transparent 58%),repeating-radial-gradient(circle at 98% 130%,transparent 0 29px,#a0f6eb15 30px 31px),#102e42}
#dashboard .hero button{margin:4px}#dashboard #open16{background:#ffdc9a;color:#2c3038;margin:4px}
#dashboard .cards{display:none}
#dashboard #breakdown,#dashboard #trend{display:none}
#dashboard .panel:has(>#trend),#dashboard .panel:has(>#breakdown){display:none}
#metrics19{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:14px 0}
#metrics19 button{border:1px solid #d8e5eb;border-top:4px solid var(--stripe);color:#14364a;background:white;padding:16px;text-align:left;box-shadow:0 5px 15px #0d34450a;border-radius:15px}
#metrics19 button:hover{background:#effaf8}#metrics19 b{display:block;font-size:32px;line-height:1.4;font-variant-numeric:tabular-nums}
#metrics19 small,.soft19{font-size:13px;color:#47677c}
#visual19{display:grid;grid-template-columns:1fr 1.4fr;gap:14px}
#visual19 .panel{margin:0 0 14px;min-width:0}
.ring19{display:grid;place-items:center;border-radius:50%;width:134px;height:134px;flex:none}
.ring19 b{display:grid;place-items:center;width:102px;height:102px;border-radius:50%;background:white;color:#15344b;font-size:26px}
.flex19{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}
.legend19{flex:1;min-width:125px}.legend19 div{display:flex;align-items:center;gap:6px;font-size:13px;margin:6px}.legend19 b{margin-left:auto}.legend19 i{width:9px;height:9px;border-radius:50%}
.chart19{display:flex;gap:5px;align-items:end;height:160px}
.chart19 button{flex:1;min-width:0;background:transparent;color:#25465d;padding:0;font-size:11px;text-align:center}
.chart19 i{display:block;margin:5px auto;background:#87d8c6;border-radius:6px 6px 2px 2px;max-width:38px}
.chart19 button:hover i,.chart19 button:last-child i{background:#05776c}
#reports19 .filters label{display:block;font-size:13px;min-width:0}
#reports19 .filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:12px}
#reports19 select,#reports19 input{width:100%;max-width:100%;min-width:0}
#reports19 button{min-height:40px}#reports19 button:disabled{opacity:.55}
#reports19 .panel{padding:18px}#reports19 .sheet19{overflow:auto;max-height:62vh;margin:15px 0;border-radius:10px;border:1px solid #dfebef}
#reports19 table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
#reports19 th{position:sticky;top:0;background:#11384a;color:white;white-space:nowrap;font-weight:600;cursor:pointer}
#reports19 th,#reports19 td{padding:11px;text-align:left;vertical-align:top}
#reports19 td{min-width:98px;max-width:340px;white-space:pre-line;overflow-wrap:anywhere}
#reports19 td:last-child{min-width:265px}
#reports19 tr:nth-child(even){background:#f2f8fa}#reports19 tr:hover td{background:#e3f6ee}
#reports19 .error19{background:#fff1d2;color:#70400c;padding:12px;border-radius:10px}
@media(max-width:850px){#metrics19{grid-template-columns:1fr 1fr;gap:8px}#metrics19 button{padding:12px}#visual19{grid-template-columns:1fr}.chart19{gap:2px}.chart19 button{font-size:10px}#reports19 .panel{padding:12px}}
`)
let tools=tag(hero,'div');tools.append(el('quick'),el('open16'));button(tools,'View reports →',()=>open('All transactions'))
let metrics=tag(home,'div'),visual=tag(home,'div');metrics.id='metrics19';visual.id='visual19';hero.after(metrics,visual)
let dayKey=d=>new Date(d).toISOString().slice(0,10),offset=(d,i)=>dayKey(Date.parse(d)+i*86400000),month=d=>d.slice(0,7)
const num=x=>Number(x).toLocaleString('en-IN',{maximumFractionDigits:2})
function dashboard(){
 if(!token||home.hidden)return
 let d=today(),people=data.employees.filter(e=>active(e)&&e.doj<=d),ids=new Set(people.map(e=>e.id)),all=data.attendance,att=all.filter(x=>x.date===d&&ids.has(x.employeeId))
 let counts={},series={},pending=data.tasks.filter(t=>t.status!=='Completed')
 for(let x of all)if(x.status==='Present')series[x.date]=(series[x.date]||0)+1
 for(let a of att)counts[a.status]=(counts[a.status]||0)+1
 counts.Unmarked=Math.max(0,people.length-att.length)
 let missing=att.filter(x=>x.status==='Present'&&(!x.clockIn||!x.clockOut)).length
 metrics.replaceChildren();visual.replaceChildren()
 function tile(title,value,desc,c,fn){let b=button(metrics,title,fn);pp28.paint(b,({'Active workforce':'Submitted','Present today':'Present','Incomplete punches':'Miss Punch','Open HR tasks':pending.some(x=>x.due<d)?'Overdue':'Open'})[title]);b.title=title;b.style.setProperty('--stripe',c);tag(b,'b',num(value));tag(b,'small',desc+' →')}
 tile('Active workforce',people.length,new Set(people.map(e=>e.dept)).size+' department(s)','#4877ce',()=>open('Employee directory'))
 tile('Present today',counts.Present||0,(counts.Absent||0)+' absent · '+(counts.Leave||0)+' on leave','#079985',()=>open('Attendance',d,d))
 tile('Incomplete punches',missing,counts.Unmarked+' unmarked today','#e79942',()=>open('Punch exceptions',d,d))
 tile('Open HR tasks',pending.length,pending.filter(x=>x.due<d).length+' overdue','#b76a81',()=>nav('tasks').click())
 let left=tag(visual,'div','','panel');tag(left,'h2','Attendance coverage')
 let row=tag(left,'div','','flex19'),ring=tag(row,'div','','ring19'),legend=tag(row,'div','','legend19'),at=0,stops=[]
 let palette=['#067b70','#df7467','#568bd4','#9876bf','#359cc2','#dae5ec']
 ;['Present','Absent','Leave','Weekly Off','Holiday','Unmarked'].forEach((k,i)=>{
 let n=counts[k]||0,end=at+100*n/(people.length||1);stops.push(palette[i]+' '+at+'% '+end+'%');at=end
 let l=tag(legend,'div');tag(l,'i').style.background=palette[i];tag(l,'span',k);tag(l,'b',n)})
 ring.style.background=people.length?'conic-gradient('+stops.join(',')+')':'#dae5ec';tag(ring,'b',people.length?Math.round(100*att.length/people.length)+'%':'—')
 tag(left,'p','Marked records as a share of active employees','soft19');button(left,'Mark attendance →',()=>nav('attendance').click())
 let right=tag(visual,'div','','panel');tag(right,'h2','Daily presence · 14 days')
 let chart=tag(right,'div','','chart19'),days=Array.from({length:14},(_,i)=>offset(d,i-13)),peak=Math.max(1,...days.map(x=>series[x]||0))
 for(let date of days){let n=series[date]||0,b=button(chart,n,()=>open('Attendance',date,date));b.title=date+' · '+n+' present';tag(b,'i').style.height=Math.max(3,110*n/peak)+'px';tag(b,'span',date.slice(-2))}
 tag(right,'p','Select a day to review punches · '+days[0]+' to '+d,'soft19')
 button(right,'Monthly attendance →',()=>open('Attendance'))
}
new MutationObserver(dashboard).observe(el('day'),{childList:true})
new MutationObserver(()=>{if(!home.hidden)dashboard()}).observe(home,{attributes:true,attributeFilter:['hidden']})
const titles=['Date','Transaction','Employee ID','Name','Department','Status','Amount INR','Details']
const types=['All transactions','Attendance','Punch exceptions','Leave','ESS requests','ESS publications','Employee directory','Joining','Exit','HR tasks','Payroll archive','Delegated payroll','F&F','Increment','Extra work','Leave credit','Leave rate','Grade & shift','Policy','Period control','Approval routing','User access','Role assignments','Role activity','Company units']
const head=tag(hub,'div','','hero');tag(head,'small','PEOPLEPRO  /  OWNER REPORTS');tag(head,'h1','Transaction reports');tag(head,'div','Review the register on screen or download the filtered records.')
const panel=tag(hub,'div','','panel'),filters=tag(panel,'div','','filters')
function field(label,type){let l=tag(filters,'label',label),i=tag(l,type==='select'?'select':'input');if(type!=='select')i.type=type;i.setAttribute('aria-label',label);return i}
const kind=field('Report','select'),from=field('From','date'),until=field('To','date'),dep=field('Department','select'),unit=field('Company / unit','select'),status=field('Status','select'),search=field('Employee code, name or keyword','search')
const hue=field('Colour','select')
hue.add(new Option('All colours',''))
pp28.colors.forEach(([name,icon,bg,fg,labels],i)=>{const o=new Option(icon+' '+name+' · '+labels.split('|')[0],i);o.style.background='#'+bg;o.style.color='#'+fg;hue.add(o)})
for(let k of types)kind.add(new Option(k,k))
let strip=tag(panel,'div','','flex19'),actions=tag(strip,'div','','flex19'),files=tag(strip,'div','','flex19')
button(actions,'Refresh',()=>load(),'primary');button(actions,'Today',()=>open(kind.value,today(),today()));button(actions,'This month',()=>open(kind.value))
let exports19=['Excel','PDF','Word'].map((x,i)=>button(files,x,()=>download(i),'primary'))
let hint=tag(panel,'p','','soft19'),warning=tag(panel,'div'),info=tag(panel,'p'),area=tag(panel,'div','','sheet19'),pager=tag(panel,'div','','flex19')
info.setAttribute('role','status');warning.setAttribute('role','alert')
let raw=[],shown=[],page=0,sort=0,asc=false,seq=0,loading=false,stamp='',scope='',exporting=false
function options(n,values,first){let prev=n.value;n.replaceChildren(new Option(first,''));for(let val of [...new Set(values.filter(Boolean))].sort())n.add(new Option(val,val));if([...n.options].some(o=>o.value===prev))n.value=prev}
function open(k,start,end){
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==hub
 let m=month(today());kind.value=k;from.value=start||m+'-01';until.value=end||dayKey(Date.UTC(+m.slice(0,4),+m.slice(-2),0))
 search.value=dep.value=unit.value=hue.value=status.value='';window.scrollTo(0,0);load()}
function total19(){
 let label=kind.value==='Payroll archive'?'Archived':(['Delegated payroll','F&F'].includes(kind.value)?'Approved':'')
 if(!label)return ''
 let items=shown.filter(x=>x[5]===label)
 return label+' net · INR '+num(items.reduce((sum,r)=>sum+Math.round(100*Number(r[6])),0)/100)
}
function render19(){
 area.replaceChildren();pager.replaceChildren()
 exports19.forEach(b=>b.disabled=loading||!shown.length||exporting||!!warning.textContent)
 if(loading)return
 info.textContent=shown.length.toLocaleString('en-IN')+' records · '+text19(kind.value,total19())
 if(!shown.length){tag(area,'p','No matching records. Check the dates or filters.');return}
 let t=tag(area,'table'),head=tag(tag(t,'thead'),'tr'),body=tag(t,'tbody')
 titles.forEach((k,i)=>{let h=tag(head,'th',k+(sort===i?(asc?' ↑':' ↓'):''));h.tabIndex=0;h.onclick=()=>{asc=sort===i?!asc:true;sort=i;filter()};h.onkeydown=e=>{if(e.key==='Enter')h.click()}})
 for(let r of shown.slice(page*50,page*50+50)){let tr=tag(body,'tr');for(let v of r)tag(tr,'td',typeof v==='number'?num(v):v||'—');const k=pp28.label(r),c=tr.cells[5];if(pp28.tone(k)>=0){if(k===r[5])c.textContent='';pp28.chip(c,k)}}
 area.scrollTop=0
 button(pager,'← Previous',()=>{page--;render19()}).disabled=page===0
 tag(pager,'span','Page '+(page+1)+' of '+Math.ceil(shown.length/50))
 button(pager,'Next →',()=>{page++;render19()}).disabled=(page+1)*50>=shown.length
}
function filter(){
 let q=search.value.trim().toLowerCase();page=0
 shown=raw.filter(r=>(!hue.value||pp28.tone(pp28.label(r))===Number(hue.value))&&(!dep.value||r[4]===dep.value)&&(!unit.value||r.unit===unit.value)&&(!status.value||r[5]===status.value)&&(!q||r.join(' ').toLowerCase().includes(q)))
 shown.sort((a,b)=>(asc?1:-1)*(sort===6?Number(a[6])-Number(b[6]):String(a[sort]).localeCompare(String(b[sort]),'en',{numeric:true})))
 render19()}
for(let n of [dep,unit,status,search,hue])n.oninput=filter
for(let n of [from,until,kind])n.onchange=()=>{hue.value=status.value='';if(n===kind){unit.value=dep.value=search.value=''}load()}
async function pages19(path){
 let list=[]
 for(let off=0;;off+=500){let a=await request('/rest/v1/'+path+'&limit=500&offset='+off);list.push(...a);if(a.length<500)return list}}
const istDate=v=>v?dayKey(Date.parse(v)+19800000):''
const text19=(...a)=>a.filter(x=>x!==null&&x!==undefined&&x!=='').join(' · ')
async function load(){
 let id=++seq,k=kind.value,a=from.value,b=until.value,list=[],errors=[],stampWarning=''
 loading=true;page=0;shown=raw=[];render19();warning.textContent=hint.textContent='';warning.className='';info.textContent='Reading records…'
 let snapshot=['Employee directory','User access','Company units','Role assignments'].includes(k)
 from.disabled=until.disabled=snapshot
 if(!snapshot&&(!validDate(a)||!validDate(b)||a>b)){info.textContent='Select a valid date range.';loading=false;return}
 let wanted=x=>k===x||k==='All transactions'&&!['Punch exceptions','Employee directory','User access','Role assignments','Company units'].includes(x)
 const months=[]
 if(!snapshot)for(let m=month(a);m<=month(b)&&months.length<=24;m=dayKey(Date.UTC(+m.slice(0,4),+m.slice(-2),1)).slice(0,7)){months.push(m);if(m===month(b))break}
 if(months.length>24&&(wanted('Delegated payroll')||wanted('F&F'))){info.textContent='Select up to 24 months per payroll or combined report.';loading=false;return}
 const staff=new Map(),directory=new Map(),unitMap=new Map()
 function record(d,type,code,state,detail,amount='',person='',end=''){
 if(!wanted(type))return
 if(!snapshot&&(!d||(d.length===7?d<month(a)||d>month(b):d>b||(end||d)<a)))return
 let e=directory.get(code),u=unitMap.get(e?.unitCode),r=[d,type,code||'',person||e?.name||'',e?.dept||'',state||'',amount??'',detail||'']
 r.unit=u||e?.unitCode||'';list.push(r)}
 async function attempt(name,fn){try{await fn()}catch{errors.push(name)}}
 try{
 let [source]=await request(table+'?select=payload,revision')
 if(id!==seq)return
 const p=source.payload
 for(let u of p.units||[]){unitMap.set(u.code,unitName(u));record('','Company units','','Current',unitName(u))}
 for(let e of p.employees){
 directory.set(e.id,e)
 let detail=text19(e.designation,unitMap.get(e.unitCode),e.site,e.grade,e.shift)
 record('','Employee directory',e.id,e.state||'Active',text19(detail,'Joined '+e.doj,e.exit&&'Exit '+e.exit))
 record(e.doj,'Joining',e.id,e.state||'Active',detail);if(e.exit)record(e.exit,'Exit',e.id,e.state,detail)}
 if(wanted('Attendance')||wanted('Punch exceptions'))for(let r of p.attendance){
 if(r.date<a||r.date>b)continue
 let f=r.status==='Present'?[!r.clockIn&&!r.clockOut?'Status only':!r.clockIn?'Missing IN':!r.clockOut?'Missing OUT':''].filter(Boolean):[],shift=''
 if(source.revision===rev)[shift,f]=policy13.flags(r)
 let detail=text19(r.leaveId?sessions29.label((p.leaves||[]).find(l=>l.id===r.leaveId)?.kind):'',r.otherPresent29?'Other half present':'',shift&&'Shift '+shift,'IN '+(r.clockIn||'—'),'OUT '+(r.clockOut||'—'),length7(r),f.join(', '))
 record(r.date,'Attendance',r.employeeId,r.status,detail)
 if(f.length)record(r.date,'Punch exceptions',r.employeeId,f.join(', '),detail)}
 if(source.revision!==rev&&k==='Punch exceptions')errors.push('Shift checks need a fresh admin login. Punch times are current')
 if(source.revision!==rev&&wanted('Attendance'))stampWarning=' · Reopen admin to include shift-policy flags.'
 let ids=new Set()
 for(let l of p.leaves||[]){ids.add(l.id);record(l.start,'Leave',l.employeeId,l.status,text19(sessions29.label(l.kind),'Through '+l.end,l.policyException),'','',l.end)}
 for(let t of p.tasks)record(t.due,'HR tasks','',t.status,text19(t.title,t.owner,t.priority))
 for(let r of p.runLog||[])for(let x of r.rows)record(r.month,'Payroll archive',x[0],'Archived',text19('Paid days '+x[2],'Earned '+x[3],'PF '+x[4],'ESIC '+x[5],'Other deductions '+x[6],x[8]),x[7],x[1])
 for(let r of p.increaseLog||[])record(r.month,'Increment',r.id,'Revised',text19('Revised basic',r.ref),r.basic)
 for(let r of p.extraReviews||[])record(r.day,'Extra work',r.id,r.choice,text19(r.minutes+' min',r.ref))
 for(let [key,type] of [['creditLog','Leave credit'],['rateLog','Leave rate']])for(let r of p[key]||[])record(r.month,type,key==='creditLog'?r.id:'','Posted',text19(r.grade||r.id,'SL / CL / PL '+r.rates.join(' / ')))
 for(let r of p.policyRoster||[])record(r.from,'Grade & shift',r.id,r.grade,r.shift)
 for(let r of p.policyHistory||[])record(r.from,'Policy','','Effective',text19(r.route,r.shifts.length+' shifts',r.grades.length+' grades'))
 for(let r of p.periodLog||[])record(r.month,'Period control','',r.lock?'Locked':'Unlocked',text19(r.reason,r.stamp))
 if(['ESS requests','ESS publications','Leave','Approval routing','User access','Role assignments','Role activity'].some(wanted)){
 await attempt('Employee account links',async()=>{for(let s of await pages19('pp_staff_v1?select=uid,emp,full_name,enabled,review_ok,apply_ok,pay_ok&order=uid')){
 staff.set(s.uid,s);record('','User access',s.emp,s.enabled?'Enabled':'Suspended',text19(s.review_ok&&'Reviewer'||'',s.apply_ok&&'Requests'||'',s.pay_ok&&'Pay access'||''),'',s.full_name)}})
 let code=u=>staff.get(u)?.emp||'',name=u=>staff.get(u)?.full_name||''
 for(let r of p.routeLog||[])record(r.month,'Approval routing',code(r.uid),r.manager?'Assigned':'Cleared',text19(code(r.manager),code(r.hod)))
 if(wanted('Leave')||wanted('ESS publications'))await attempt('ESS leave and publications',async()=>{
 for(let r of await pages19('pp_ess?select=id,staff,kind,since,until_day,decision&order=id')){
 if(r.until_day){if(!ids.has(r.id))record(r.since,'Leave',code(r.staff),r.decision,sessions29.label(r.kind)+' through '+r.until_day,'',name(r.staff),r.until_day)}
 else record(r.since.slice(0,7),'ESS publications',code(r.staff),'Published',r.kind,'',name(r.staff))}})
 if(wanted('ESS requests')||wanted('ESS publications'))await attempt('Employee services',async()=>{
 for(let r of await pages19('pp_desk?select=id,staff,kind,day,stage,manager,hod,note,reply,trail&order=id')){
 let pub=r.stage==='Published',label=r.note?.startsWith('[Gate pass |')?'Gate pass':r.kind
 record(r.day,pub?'ESS publications':'ESS requests',code(r.staff),r.stage,pub?label:text19(label,r.note?.startsWith('[GPS')?'Mobile punch':r.note,code(r.manager),code(r.hod),r.reply,r.trail),'',name(r.staff))}})
 if(wanted('Role assignments')||wanted('Role activity'))await attempt('Roles and latest activity',async()=>{
 let r=await request('/rest/v1/rpc/pp_work17',{op:'admin',args:{}})
 for(let g of r.grants)record('','Role assignments',code(g.actor),g.role,text19('For '+code(g.target),g.flags.join(', ')))
 for(let h of r.history)record(istDate(h.at),'Role activity',code(h.actor),code(h.actor)?'Team':'Owner',text19(h.event,code(h.target),h.at))
 if(k==='Role assignments'){let q=await request('/rest/v1/rpc/pp_work18',{op:'admin',args:{}})
 for(let g of q.grants)record('','Role assignments',g.bycode,g.task,text19(g.emp,g.unit,g.dept))}})}
 if(wanted('Delegated payroll')||wanted('F&F'))for(let period of months){
 if(id!==seq)return
 await attempt('Pay register '+period,async()=>{for(let r of await request('/rest/v1/rpc/pp_work18',{op:'history',args:{period}})){
 let d=r.details;record(period,r.kind==='Payroll'?'Delegated payroll':'F&F',r.emp,r.state,text19('Through '+d.through,'Days '+d.paid,'Gross '+d.gross,'Deductions '+d.deductions,...Object.entries(d.values).map(([x,y])=>x+' '+y),'Prepared by '+r.author,d.note,r.reply),d.net,r.person)}})}
 }catch{errors.push('Workspace data');list=[]}
 if(id!==seq)return
 raw=list;loading=false;stamp=new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST';scope=snapshot?'Current snapshot':a+' to '+b
 hint.textContent=scope+' · '+stamp+' · '+(snapshot?'Dates do not apply.':'Effective dates, task due dates, overlapping leave and pay months. ')+((k==='All transactions'||k==='Role activity')?'Role history includes only the latest 50 events. ':'')+'Private · Keep downloads secure.'+stampWarning
 if(errors.length){warning.className='error19';warning.textContent='Incomplete report · '+errors.join(' / ')+'. Refresh before downloading.'}
 options(dep,list.map(r=>r[4]),'All departments');options(unit,list.map(r=>r.unit),'All units');options(status,list.map(r=>r[5]),'All statuses');filter()}
function esc(v){return String(v??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function office(doc,rows,title,sub){
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pack='http://schemas.openxmlformats.org/package/2006/relationships',w='http://schemas.openxmlformats.org/wordprocessingml/2006/main',x='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
 let fs={},types='',put=(path,content,type)=>{fs[path]=fflate.strToU8(xml+content);if(type)types+='<Override PartName="/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.'+type+'+xml"/>'}
 const links=arr=>'<Relationships xmlns="'+pack+'">'+arr.map(([t,a],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rel+'/'+t+'" Target="'+a+'"/>').join('')+'</Relationships>'
 put('_rels/.rels',links([['officeDocument',doc?'word/document.xml':'xl/workbook.xml']]))
 if(doc){
 const widths=[1240,1650,1210,1600,1420,1410,1350,4900],p=(v,b=false,color='16354A',size=17)=>'<w:p><w:pPr><w:spacing w:before="38" w:after="44"/></w:pPr><w:r><w:rPr>'+(b?'<w:b/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+esc(v).replaceAll('\n','</w:t><w:br/><w:t xml:space="preserve">')+'</w:t></w:r></w:p>'
 let table='<w:tbl><w:tblPr><w:tblW w:w="14780" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="65" w:type="dxa"/><w:right w:w="65" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+widths.map(n=>'<w:gridCol w:w="'+n+'"/>').join('')+'</w:tblGrid>'
 let tr=(r,i)=>'<w:tr>'+(i?'':'<w:trPr><w:tblHeader/></w:trPr>')+r.map((v,j)=>'<w:tc><w:tcPr><w:tcW w:w="'+widths[j]+'" w:type="dxa"/><w:shd w:fill="'+(!i?'124356':i%2?'EAF4F3':'F8FAFB')+'"/></w:tcPr>'+p(v,!i,i?'16354A':'FFFFFF')+'</w:tc>').join('')+'</w:tr>'
 put('word/document.xml','<w:document xmlns:w="'+w+'"><w:body>'+p('PEOPLEPRO   /   CONFIDENTIAL',true,'08756B',18)+p(title,true,'12364B',34)+p(sub,false,'486279',18)+table+tr(titles,0)+rows.map((r,i)=>tr(r,i+1)).join('')+'</w:tbl><w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:left="800" w:right="800" w:top="680" w:bottom="680" w:header="300" w:footer="300" w:gutter="0"/></w:sectPr></w:body></w:document>','wordprocessingml.document.main')
 }else{
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Transactions" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]))
 put('xl/styles.xml','<styleSheet xmlns="'+x+'"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="12"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF11545D"/><bgColor indexed="64"/></patternFill></fill>'+pp28.colors.map(a=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+a[2]+'"/><bgColor indexed="64"/></patternFill></fill>').join('')+'</fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="12">'+[0,1,2].map(i=>'<xf xfId="0" fontId="'+(i===1?1:0)+'" fillId="'+(i===1?2:0)+'" borderId="0" numFmtId="'+(i===2?4:0)+'" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>').join('')+''+pp28.colors.map((a,i)=>'<xf xfId="0" numFmtId="0" fontId="0" borderId="0" fillId="'+(3+i)+'" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>').join('')+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>','spreadsheetml.styles')
 const row=(r,i)=>'<row r="'+i+'">'+r.map((v,j)=>{let addr='ABCDEFGH'[j]+i;return typeof v==='number'?'<c r="'+addr+'" s="2"><v>'+v+'</v></c>':'<c r="'+addr+'" s="'+(i===1||i===3?1:i>3&&j===5&&pp28.tone(pp28.label(r))>=0?3+pp28.tone(pp28.label(r)):0)+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>'}).join('')+'</row>'
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+[15,24,17,24,22,20,18,74].map((n,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+n+'" customWidth="1"/>').join('')+'</cols><sheetData>'+row(['PeoplePro · '+title+' · Confidential'],1)+row([sub],2)+row(titles,3)+rows.map((r,i)=>row(r,i+4)).join('')+'</sheetData><autoFilter ref="A3:H'+(rows.length+3)+'"/><mergeCells count="2"><mergeCell ref="A1:H1"/><mergeCell ref="A2:H2"/></mergeCells><pageSetup orientation="landscape"/></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types+'</Types>')
 return fflate.zipSync(fs,{level:3})}
async function pdf(rows,title,sub){
 const enc=new TextEncoder(),parts=[],offsets=[0],kids=[];let size=0
 function emit(x){let a=typeof x==='string'?enc.encode(x):x;parts.push(a);size+=a.length}
 function obj(id,s){offsets[id]=size;emit(id+' 0 obj\n'+s+'\nendobj\n')}
 emit('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 let c=document.createElement('canvas');c.width=2105;c.height=1488
 let ctx=c.getContext('2d');ctx.scale(2.5,2.5)
 const widths=[63,89,63,91,80,80,75,245]
 function rect(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 function print(v,x,y,font='9px sans-serif',col='#16354A'){ctx.font=font;ctx.fillStyle=col;ctx.fillText(v,x,y)}
 function wrap(v,w){
 ctx.font='9px sans-serif';let lines=[],s=''
 for(let ch of String(v??'')){if(ch==='\n'||ctx.measureText(s+ch).width>w-8){lines.push(s);s=''}if(ch!=='\n')s+=ch}
 lines.push(s);return lines}
 let y
 function start(){
 rect(0,0,842,596,'white');rect(0,0,842,6,'#09786b')
 print('PEOPLEPRO    /    CONFIDENTIAL',23,24,'bold 9px sans-serif','#09786b')
 print(title,23,46,'bold 18px sans-serif')
 y=62;for(let line of wrap(sub,796)){print(line,23,y);y+=12}
 rect(23,y,786,22,'#11394e');let x=23
 titles.forEach((s,i)=>{print(s,x+4,y+14,'bold 8px sans-serif','white');x+=widths[i]});y+=22}
 async function finish(){
 let i=3+kids.length*3;kids.push(i+' 0 R')
 print('PeoplePro HRMS   /   Private employee records',23,578,'9px sans-serif','#526474');print('Page '+kids.length,755,578)
 let jpg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.91));if(!jpg)throw Error()
 obj(i,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im '+(i+1)+' 0 R >> >> /Contents '+(i+2)+' 0 R >>')
 offsets[i+1]=size;emit((i+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 2105 /Height 1488 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');emit(new Uint8Array(await jpg.arrayBuffer()));emit('\nendstream\nendobj\n')
 let cmd='q 842 0 0 595 0 0 cm /Im Do Q\n';obj(i+2,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream')}
 start()
 for(let [index,r] of rows.entries()){
 let cells=r.map((v,j)=>wrap(v,widths[j])),lines=Math.max(...cells.map(x=>x.length)),pos=0
 if(y+lines*12+8>560&&y>125){await finish();start()}
 while(pos<lines){
 let take=Math.min(lines-pos,Math.floor((560-y-8)/12))
 if(take<1){await finish();start();continue}
 let h=take*12+8,x=23;rect(23,y,786,h,index%2?'#f5f9fb':'#e7f3f0')
 cells.forEach((cell,j)=>{cell.slice(pos,pos+take).forEach((s,i)=>print(s,x+4,y+13+i*12));x+=widths[j]})
 y+=h;pos+=take}}
 await finish();obj(2,'<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>')
 let ref=size;emit('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let n of offsets.slice(1))emit(String(n).padStart(10,'0')+' 00000 n \n')
 emit('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+ref+'\n%%EOF')
 return new Blob(parts,{type:'application/pdf'})}
async function download(i){
 if(!shown.length||loading||exporting||warning.textContent)return
 let rows=shown.slice(),title=kind.value,sub=text19(scope,dep.value,unit.value,status.value,hue.value&&pp28.colors[+hue.value][0],search.value.slice(0,90),rows.length+' records',total19(),stamp),ext=['xlsx','pdf','docx'][i]
 exporting=true;render19();info.textContent='Preparing '+ext.toUpperCase()+'…'
 try{
 let file=i===1?await pdf(rows,title,sub):new Blob([office(i===2,rows,title,sub)],{type:'application/vnd.openxmlformats-officedocument.'+(i===2?'wordprocessingml.document':'spreadsheetml.sheet')})
 if(!token||hub.hidden||!hub.isConnected)return
 let link=tag(panel,'a');link.href=URL.createObjectURL(file);link.download='PeoplePro-'+title.replace(/[^a-z0-9]+/gi,'-')+'-'+today()+'.'+ext;link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch{alert('Export failed. Try a smaller date range.')}finally{exporting=false;render19()}}
})()
