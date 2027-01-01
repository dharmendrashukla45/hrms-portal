;(()=>{
'use strict'
const get=id=>document.getElementById(id)
const put=(p,t,v='',cls='')=>{let x=document.createElement(t);x.textContent=v;x.className=cls;p.append(x);return x}
const button=(p,text,fn,cls='secondary')=>{let b=put(p,'button',text,cls);b.type='button';b.onclick=fn;return b}
function input(p,title,type='number',max=720){let l=put(p,'label',title),x=put(l,type==='select'?'select':'input');if(type!=='select')x.type=type;x.setAttribute('aria-label',title);if(type==='number'){x.min=0;x.max=max;x.step=1}return x}
function choices(n,items){let v=n.value;n.replaceChildren(...items.map(([a,b])=>new Option(b,a)));if(items.some(x=>x[0]===v))n.value=v}
const area=put(get('work'),'section');area.id='config20';area.hidden=true
put(document.head,'style',`
#config20{min-width:0}#config20 .grid20{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(202px,100%),1fr));gap:12px;margin:12px 0}
#config20 button{margin:5px 6px 5px 0;min-height:40px}
#config20 .hero button{font-size:14px}
#config20 label{display:block;font-size:14px}
#config20 input,#config20 select{width:100%;min-width:0;max-width:100%}
#config20 .panel{padding:18px;overflow-wrap:anywhere}
#config20 .stats20{display:flex;flex-wrap:wrap;gap:8px;margin:15px 0}
#config20 .stats20 div{background:#e8f5f1;padding:10px 14px;border-radius:12px;flex:1;min-width:115px;color:#12504c;font-size:13px}
#config20 .stats20 b{display:block;font-size:22px}
#config20 .scroll20{overflow:auto;max-height:460px;border:1px solid #dee8eb;border-radius:12px}
#config20 table{border-collapse:separate;border-spacing:0;font-size:13px;width:100%}
#config20 th{background:#14354a;color:white;position:sticky;top:0;z-index:2}
#config20 td,#config20 th{white-space:nowrap;padding:9px;text-align:center}
#config20 td:first-child,#config20 th:first-child{position:sticky;left:0;text-align:left}
#config20 td:first-child{background:#f6f9fb;z-index:1;max-width:165px;overflow:hidden;text-overflow:ellipsis}
#config20 th:first-child{z-index:3}
#config20 td[data-state=P]{background:#dcf6ec;color:#075744}
#config20 td[data-state=A]{background:#ffe6e0;color:#953323}
#config20 td[data-state=L]{background:#e6eefb;color:#214a8b}
#config20 td[data-state=MP],#config20 td[data-state=U]{background:#fff2d7;color:#875714}
#config20 td[data-state]{cursor:pointer}
#config20 .msg20{padding:12px;background:#eaf2f7;border-radius:9px;white-space:pre-line;margin:10px 0}
#config20 .msg20:empty{display:none}
#config20 summary{font-weight:700;cursor:pointer}
#config20 p{font-size:14px;line-height:1.55}
`)
const tab=button(menu,'Configuration Master',show);nav('policies').before(tab)
const head=put(area,'div','','hero');put(head,'small','OWNER  /  HR OPERATIONS');put(head,'h1','Configuration Master')
const subtitle=put(head,'p')
function go(tab,id){nav(tab).click();let x=get(id);if(x.closest('details'))x.closest('details').open=true;x.scrollIntoView({block:'center'})}
button(head,'Attendance & leave rules',()=>go('policies','pLimits'))
button(head,'Shift library',()=>go('policies','pShifts'))
button(head,'Grade & shift assignment',()=>go('policies','pStaff'))
button(head,'Approval roles',()=>nav('roles17').click())
button(head,'Service routing',()=>go('operations','fetch14'))
button(head,'Pending approvals',()=>nav('approvals').click())
const pane=(title,text)=>{let p=put(area,'div','','panel');put(p,'h2',title);put(p,'p',text,'muted');return p}
const cfg=pane('Attendance automation','Check the impact on the selected month before saving. Shift suggestions, extra time and sandwich leave flags are for HR review only. No salary deduction or leave debit is made.')
const form=put(cfg,'div','','grid20')
const effective=input(form,'Effective from','date'),window20=input(form,'Shift matching window · minutes','number',240),ot=input(form,'Extra time threshold · minutes'),sandwich=input(form,'Off days between leave days','select')
choices(sandwich,[['off','Ignore'],['flag','Flag for HR review']])
const enabled=input(form,'Final Miss Punch approval','select')
choices(enabled,[['off','Manual posting'],['on','Fill missing punches only']])
put(cfg,'p','Default OFF. When enabled, final approval fills missing times on an existing Present record for a completed same-day shift. Overnight, incomplete, conflicting or locked entries require manual review. HR needs Services, Attendance and Mark rights.','muted')
const note=put(cfg,'p','','msg20');note.setAttribute('role','status')
const defaults={window:0,ot:0,sandwich:'off',enabled:'off'}
const configAt=d=>(data.rules20||[]).reduce((best,v)=>v.from<=d&&(!best||best.from<=v.from)?v:best,null)||defaults
function loadForm(){
 let v=configAt(effective.value);window20.value=v.window;ot.value=v.ot;sandwich.value=v.sandwich;enabled.value=v.enabled;note.textContent='Zero disables matching or extra time review. Effective date uses the shift start date in IST.'}
effective.onchange=loadForm
function draft20(){
 if(!validDate(effective.value)||[window20,ot].some(x=>!x.value||!x.checkValidity())){note.textContent='Check the effective date and whole-minute limits.';return}
 return {from:effective.value,window:+window20.value,ot:+ot.value,sandwich:sandwich.value,enabled:enabled.value,stamp:new Date().toISOString()}}
button(cfg,'Preview month',()=>{let v=draft20();if(!v)return;draw(v);note.textContent='Preview only · '+period.value+'. No changes saved.';muster.scrollIntoView({block:'start'})})
button(cfg,'Save settings',async()=>{
 let v=draft20();if(!v)return
 if(v.from<today())return note.textContent='Choose today or a future effective date.'
 if(!confirm('Apply from '+v.from+'? Miss Punch posting: '+v.enabled+'. Later entries on the same date take priority. No past approvals are reprocessed.'))return
 let before=rev;(data.rules20??=[]).push(v);await save()
 if(rev!==before+1)return
 summary();draw();note.textContent='Settings saved · '+v.from
},'primary')
const log=put(cfg,'details');put(log,'summary','Configuration history');const versions=put(log,'div')
function summary(){
 let v=policy13.at(today()),c=configAt(today())
 subtitle.textContent=(v?v.shifts.length+' shifts · '+v.grades.length+' grades':'No active shift policy')+' · Miss Punch posting '+(c.enabled==='on'?'ON':'OFF')
 versions.replaceChildren();for(let x of [...(data.rules20||[])].reverse())put(versions,'p',x.from+' · Matching '+x.window+' min · Extra '+x.ot+' min · Sandwich '+x.sandwich+' · Posting '+x.enabled+' · Saved '+new Date(x.stamp).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}))
 if(!versions.children.length)put(versions,'p','No settings saved. Manual posting is the default.')}
const muster=pane('Monthly muster','Select a day to inspect its punches. The grid uses shift start dates. Weekly offs and holidays come from the attendance register.')
const pick=put(muster,'div','','grid20'),period=input(pick,'Muster month','month'),dept=input(pick,'Department filter','select'),query=input(pick,'Employee name or code','search')
let gridRows=[],flagsRows=[]
button(muster,'Refresh saved rules',()=>draw())
button(muster,'Muster CSV',()=>{if(gridRows.length>1)csvOut('Muster-'+period.value,gridRows)})
button(muster,'Exceptions CSV',()=>{if(flagsRows.length>1)csvOut('Exceptions-'+period.value,flagsRows)})
let totals=put(muster,'div','','stats20'),state=put(muster,'p'),key=put(muster,'p','P Present · A Absent · L Leave · W Weekly off · H Holiday · MP Incomplete punch · U Unmarked · — Outside period')
let sc=put(muster,'div','','scroll20'),detail=put(muster,'div','','msg20'),controls=put(muster,'div')
let reviews=pane('Daily exceptions','Suggested shifts are based on the nearest scheduled start within your window. Assigned shifts take priority. Extra minutes are time beyond the scheduled duration, without break or pay adjustments.')
let logBox=put(reviews,'div','','scroll20')
function draw(test){
 let m=period.value
 gridRows=[];flagsRows=[];for(let c of [sc,totals,detail,controls,logBox])c.replaceChildren()
 if(!validDate(m+'-01'))return state.textContent='Select a month.'
 let n=new Date(Date.parse(m+'-01')+32*86400000);n.setUTCDate(0)
 let count=n.getUTCDate(),dates=Array.from({length:count},(_,i)=>m+'-'+String(i+1).padStart(2,'0')),d0=dates[0],last=dates[count-1],now=today()
 let people=data.employees.filter(e=>e.doj<=last&&(!e.exit||e.exit>=d0)&&(active(e)||e.exit)&&(!dept.value||dept.value===e.dept)&&(e.id+' '+e.name).toLowerCase().includes(query.value.trim().toLowerCase()))
 const att=new Map(data.attendance.map(r=>[r.employeeId+'|'+r.date,r]))
 const flags=[['Code','Employee','Date','Assigned','Suggested','In','Out','Review']],rows=[['Employee',...dates.map(d=>d.slice(-2)),'P*','A','L','MP','U']]
 let missing=0,unmarked=0,extra=0
 let record=(id,d)=>att.get(id+'|'+d)
 function between(id,d,dir){for(let j=1;j<=31;j++){let r=record(id,new Date(Date.parse(d)+dir*j*86400000).toISOString().slice(0,10));if(!r)return false;if(!['Weekly Off','Holiday'].includes(r.status))return r.status==='Leave'}return false}
 const table=put(sc,'table'),tr=put(put(table,'thead'),'tr');rows[0].forEach(h=>put(tr,'th',h));let body=put(table,'tbody')
 for(let e of people){
 let row=[e.id+' · '+e.name],tr=put(body,'tr'),counts={P:0,A:0,L:0,MP:0,U:0}
 put(tr,'td',row[0]).title=row[0]
 for(let d of dates){
 let r=record(e.id,d),s=d<e.doj||e.exit&&d>e.exit?'—':r?({Present:'P',Absent:'A',Leave:'L','Weekly Off':'W',Holiday:'H'}[r.status]||'?'):d>now?'—':'U'
 let c=test&&test.from<=d?test:configAt(d),p=policy13.at(d),assigned=policy13.roster(e.id,d)?.shift||e.shift||'',suggest='',list=[]
 if(s==='P'){
 list=policy13.flags(r)[1];if((!r.clockIn||!r.clockOut)&&!list.length)list.push(!r.clockIn&&!r.clockOut?'Status only':!r.clockIn?'Missing IN':'Missing OUT')
 if(!r.clockIn||!r.clockOut){s='MP';missing++}
 let shift=p?.shifts.find(x=>x[0]===assigned)
 if(!assigned&&c.window&&r.clockIn&&p){
 let candidates=p.shifts.map(x=>[x,Math.abs(minute7(x[1])-minute7(r.clockIn))]).filter(x=>x[1]<=c.window).sort((a,b)=>a[1]-b[1])
 if(candidates.length&&candidates[0][1]!==candidates[1]?.[1]){suggest=candidates[0][0][0];list.push('Review shift '+suggest)}
 else list.push(candidates.length?'Shift tie':'No shift match')}
 if(shift&&c.ot&&r.clockIn&&r.clockOut){let [a,b]=span7(r),length=(minute7(shift[2])-minute7(shift[1])+1440)%1440,mins=b-a-length
 if(length&&b>a&&b-a<1440&&mins>=c.ot){extra+=mins;list.push('Extra '+mins+' min')}}}
 if(s==='U'){unmarked++;list.push('Unmarked')}
 if(c.sandwich==='flag'&&['W','H'].includes(s)&&between(e.id,d,-1)&&between(e.id,d,1))list.push('Leave on both sides')
 if(list.length)flags.push([e.id,e.name,d,assigned,suggest,r?.clockIn||'',r?.clockOut||'',list.join(' · ')])
 if(Object.hasOwn(counts,s))counts[s]++
 row.push(s);let cell=put(tr,'td',s);if(s==='—')continue
 pp28.paint(cell,r?pp28.attendance(r.status,r.clockIn,r.clockOut,list.some(x=>x.startsWith('Late '))):'Unmarked');cell.dataset.state=s;cell.tabIndex=0;cell.title=e.id+' '+d+' '+list.join(', ')
 cell.onclick=()=>{detail.textContent=[e.name,d,r?.status||'Unmarked',assigned&&'Shift '+assigned,'IN '+(r?.clockIn||'—'),'OUT '+(r?.clockOut||'—'),...list].filter(Boolean).join(' · ');controls.replaceChildren()
 if(active(e))button(controls,'Review in Attendance',()=>{nav('attendance').click();empPick.value=e.id;attDay.value=d;load7();daily.scrollIntoView({block:'start'})})}
 cell.onkeydown=ev=>{if(ev.key==='Enter')cell.click()}
 }
 for(let value of [counts.P+counts.MP,counts.A,counts.L,counts.MP,counts.U]){row.push(value);put(tr,'td',value)}rows.push(row)}
 for(let [k,v] of [['People',people.length],['Incomplete',missing],['Unmarked',unmarked],['Extra minutes',extra]])put(put(totals,'div',k),'b',v)
 state.textContent=(test?'UNSAVED PREVIEW · ':'Saved rules · ')+m+' · '+(code15.locked(d0)?'Locked':'Open')+' · P* includes MP. '+(flags.length-1)+' exceptions.'
 const tt=put(logBox,'table'),h=put(put(tt,'thead'),'tr');flags[0].forEach(x=>put(h,'th',x))
 const bb=put(tt,'tbody')
 for(let f of flags.slice(1,201)){let row=put(bb,'tr');f.forEach(x=>put(row,'td',x||'—'))}
 if(flags.length>201)put(logBox,'p','First 200 shown. Download Exceptions CSV for all rows.')
 if(flags.length===1)put(logBox,'p','No exceptions in this selection.')
 gridRows=rows;flagsRows=flags
}
period.onchange=dept.onchange=query.oninput=()=>draw()
function show(){
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==area
 effective.value=today();period.value=today().slice(0,7);query.value=''
 choices(dept,[['','All departments'],...[...new Set(data.employees.map(x=>x.dept).filter(Boolean))].sort().map(x=>[x,x])])
 summary();loadForm();draw();window.scrollTo(0,0)}
tab.dataset.tab=area.id
button(get('dashboard').querySelector('.hero>div:last-child'),'Muster & rules',show)
})()
