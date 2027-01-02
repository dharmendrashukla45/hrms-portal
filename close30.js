;(()=>{
'use strict'
function add30(p,t,x=''){const n=document.createElement(t);n.textContent=x;p.append(n);return n}
const box=add30(document.getElementById('dashboard'),'details')
box.id='close30';box.className='panel'
add30(box,'summary','Month close   ·   Attendance, leave, payroll & compliance')
add30(document.head,'style',`
#close30{margin:16px 0;min-width:0;max-width:100%;box-sizing:border-box}
#close30 summary{cursor:pointer;color:#076960;font-weight:700;padding:8px 0}
#close30 .line{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0}
#close30 input,#close30 select{max-width:100%;width:auto}
#close30 td{white-space:nowrap}#close30 td input{width:105px}
#close30 .scroll{overflow:auto;max-height:420px}
#close30 th{position:sticky;top:0;background:#eef6f8}
#close30 .note{background:#e5f6f1;padding:12px;border-radius:10px;margin:12px 0}
#close30 .step34{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:12px 0}#close30 .step34>div{padding:12px;border:1px solid #cbd5e1;border-left:4px solid #64748b;border-radius:10px}#close30 .step34 .ok{border-left-color:#0d9488}#close30 .step34 .warn{border-left-color:#ea580c}#close30 .step34 strong{display:block;margin-bottom:6px}#close30 .saved34{font-size:.85rem;color:#475569}#close30 .scroll input[type=text]{min-width:125px}
`)
function line(p){const n=add30(p,'div');n.className='line';return n}
function btn(p,x,f){const b=add30(p,'button',x);b.type='button';b.onclick=f;return b}
function field(p,type,label,value){const n=add30(p,'input');n.type=type;n.setAttribute('aria-label',label);n.value=value;return n}
const bar=line(box),month=field(bar,'month','Closing month',today().slice(0,7)),view=add30(bar,'select'),body=add30(box,'div')
view.setAttribute('aria-label','Review step')
for(const s of ['1   Attendance','2   Leave','3   Payroll','4   Compliance','5   Closing review'])add30(view,'option',s)
btn(bar,'Refresh',draw)
box.ontoggle=()=>{if(box.open)draw()}
month.onchange=view.onchange=draw
const round=x=>Math.round(x*100)/100
const stages34=['Attendance exceptions reviewed','Leave balances reviewed','Payroll adjustments reviewed','Compliance tracker reviewed']
const tasks34=['PF ECR','ESIC','Salary register','Attendance register']
const text34=(x,limit=250)=>typeof x==='string'?x.trim().slice(0,limit):''
const money34=x=>Number.isFinite(x)&&x>=0&&x<=99999999?round(x):0
const entry34=m=>Array.isArray(data.monthClose34)?data.monthClose34.find(x=>x?.month===m)||{}:{}
const sameRun34=(a,r)=>!!a&&!!r&&typeof r.stamp==='string'&&a.stamp===r.stamp&&a.ref===r.ref
const due34=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&validDate(x)?x:''
function compliance34(entry){
 return tasks34.map(task=>{
 const row=Array.isArray(entry.compliance)?entry.compliance.find(x=>Array.isArray(x)&&x[0]===task):null
 return [task,due34(row?.[1]),text34(row?.[2],100),['Pending','In review','Complete'].includes(row?.[3])?row[3]:'Pending',text34(row?.[4])]
 })
}
async function persist34(m,key,value,label,feedback){
 if(data.monthClose34!==undefined&&!Array.isArray(data.monthClose34)){feedback.textContent='Invalid saved review data. Review the backup before editing.';return}
 const old=entry34(m),at=new Date().toISOString()
 const log=Array.isArray(old.audit)?old.audit:[]
 const updated={...old,month:m,[key]:value,updated:at,audit:[...log,{at,label}]}
 if(key!=='closing'&&old.closing)updated.closing={...old.closing,stale:true}
 data.monthClose34=[...(data.monthClose34||[]).filter(x=>x?.month!==m),updated]
 const before=rev
 await save()
 if(rev>before)feedback.textContent='Saved · '+new Date(at).toLocaleString('en-IN')
}

function draw(){
 body.replaceChildren()
 const m=month.value
 if(!/^\d{4}-(0[1-9]|1[012])$/.test(m))return add30(body,'p','Choose a month.')
 const year=m.slice(0,4),end=m+'-'+new Date(Date.UTC(+year,+m.slice(5),0)).getUTCDate()
 const note=add30(body,'div');note.className='note'
 const buttons=line(body)
 function link(title,k){btn(buttons,title,()=>document.querySelector('[data-tab="'+k+'"]')?.click())}
 function grid(head,rows,title){
 const wrap=add30(body,'div');wrap.className='scroll'
 const table=add30(wrap,'table'),tr=add30(table,'tr')
 head.forEach(h=>add30(tr,'th',h))
 for(const r of rows){const row=add30(table,'tr');for(const x of r)add30(row,'td',x)}
 if(!rows.length)add30(body,'p','No records for this period.')
 else btn(buttons,'Download '+title+' CSV',()=>csvOut(title+'-'+m,[head,...rows]))
 return table
 }
 const runs=(data.runLog||[]).filter(r=>r.month===m)
 const run=runs.at(-1)
 const entry=entry34(m)
 const feedback=add30(body,'p',entry.updated?'Last saved · '+text34(entry.updated):'No saved closing review for this month.')
 feedback.className='saved34'
 if(view.selectedIndex===0){
 link('Import punches','punch');link('Edit punches','attendance');link('Shift policy','policies')
 const rows=[]
 for(const a of data.attendance.filter(x=>x.date.startsWith(m+'-')&&x.status==='Present')){
 const shifts=policy13.at(a.date)?.shifts||[],[code,flags]=policy13.flags(a)
 const start=a.clockIn?minute7(a.clockIn):null,finish=a.clockOut?minute7(a.clockOut)+(a.clockOut.endsWith('+1')?1440:0):null
 const options=start===null?[]:shifts.map(s=>[s[0],Math.abs(start-minute7(s[1]))]).sort((a,b)=>a[1]-b[1])
 const suggestion=options.length&&options[0][1]!==options[1]?.[1]?options[0][0]:''
 const shift=shifts.find(s=>s[0]===code)
 let late='',early='',extra=''
 if(!shift)flags.push('Confirm roster')
 else{
 const from=minute7(shift[1]),to=minute7(shift[2])+(shift[2]<shift[1]?1440:0)
 if(start!==null)late=Math.max(0,start-from)
 if(finish!==null&&(finish>=1440)===(to>=1440)){
 early=Math.max(0,to-finish)
 if(start!==null&&finish>start)extra=Math.max(0,finish-start-(to-from))
 }}
 rows.push([a.date,a.employeeId,code||'',suggestion,a.clockIn||'',a.clockOut||'',late,early,extra,flags.join(', ')])
 }
 note.textContent=rows.length+' present records · '+rows.filter(r=>r[9]).length+' flagged. Nearest start is a suggestion. Extra minutes compare elapsed and roster duration before breaks. No OT posted.'
 grid(['Date','ID','Roster','Nearest start','IN','OUT','Late min','Early min','Extra min','Review'],rows,'Timing-review')
 }else if(view.selectedIndex===1){
 link('Opening balances','leaves');link('Credits & locks','operations')
 const rows=[]
 for(const e of data.employees)for(const [i,k] of ['SL','CL','PL','CO'].entries()){
 const opening=(data.opening26||[]).findLast(x=>x.id===e.id&&x.year===year&&sessions29.base(x.kind)===k)?.days
 const credits=i===3?0:(data.creditLog||[]).filter(x=>x.id===e.id&&x.month.startsWith(year)&&x.month<=m).reduce((a,x)=>a+x.rates[i],0)
 const from=year+'-01-01'
 const used=leaveList().filter(x=>x.employeeId===e.id&&x.status==='Approved'&&sessions29.base(x.kind)===k&&x.start<=end&&x.end>=from).reduce((n,x)=>n+sessions29.units(x.kind)*duration({start:x.start<from?from:x.start,end:x.end>end?end:x.end}),0)
 const cap=policy13.at(end)?.grades.find(g=>g[0]===policy13.roster(e.id,end)?.grade)?.[i+1]
 const balance=opening==null?null:round(opening+credits-used)
 rows.push([e.id,k,opening??'Verify',round(credits),used,balance??'',cap??'',balance!=null&&balance>=0&&cap!=null?Math.min(balance,cap):'Review'])
 }
 note.textContent='January through '+end+' · Capped balances are planning estimates. Verify carry eligibility and CO credits separately. No balances changed.'
 grid(['ID','Type','Opening','Credits','Used','Balance','Grade cap','Capped estimate'],rows,'Leave-review')
 }else if(view.selectedIndex===2){
 link('Payroll','salary');link('Increments & registers','operations')
 if(!run){note.textContent='Archive a reviewed payroll register for '+m+' first.';return}
 note.textContent='Latest register · '+run.ref+' · Enter additional gross amounts in ₹. Save the draft before changing view. Figures exclude revised deductions and are for review only.'
 const stored=sameRun34(entry.payroll,run)&&Array.isArray(entry.payroll.rows)?entry.payroll.rows:[]
 if(entry.payroll&&!sameRun34(entry.payroll,run))feedback.textContent='A newer register exists, or the register reference is missing. Prior adjustments have not been copied to this draft.'
 const rows=run.rows.map(r=>{
 const saved=stored.find(x=>Array.isArray(x)&&x[0]===r[0])
 const amounts=[1,2,3,4].map(i=>money34(saved?.[i]))
 return [r[0],r[3],r[7],...amounts,round(r[3]+amounts.reduce((a,b)=>a+b,0))]
 })
 const table=grid(['ID','Gross','Archived net','Arrears','Bonus','OT','Encashment','Draft gross'],rows,'Adjustment-draft')
 const total=add30(body,'p')
 function update(){total.textContent='Draft gross ₹'+round(rows.reduce((n,r)=>n+r[7],0)).toLocaleString('en-IN')}
 rows.forEach((r,i)=>{
 const cells=table.rows[i+1].cells
 for(let j=3;j<=6;j++){
 cells[j].replaceChildren()
 const n=field(cells[j],'number',r[0]+' '+table.rows[0].cells[j].textContent,r[j])
 n.min=0;n.max=99999999;n.step='0.01'
 n.oninput=()=>{
 if(!n.validity.valid){n.value='';alert('Use a positive amount with up to two decimals.')}
 r[j]=Number(n.value);r[7]=round(r[1]+r[3]+r[4]+r[5]+r[6]);cells[7].textContent=r[7];update()}
 }})
 update()
 btn(buttons,'Save adjustment draft',async()=>{
 if(!run.stamp||!sameRun34(run,(data.runLog||[]).filter(r=>r.month===m).at(-1)))return alert('Refresh the latest reviewed register before saving a draft.')
 if(rows.some(r=>!r.slice(3,7).every(x=>Number.isFinite(x)&&x>=0&&x<=99999999)))return alert('Check adjustment amounts.')
 if(!confirm('Save these proposed adjustments for review? The archived payroll, payslips and payments will remain unchanged.'))return
 await persist34(m,'payroll',{stamp:run.stamp,ref:run.ref,rows:rows.map(r=>[r[0],...r.slice(3,7)])},'Payroll adjustment draft saved',feedback)
 })
 grid(['ID','Name','Archived net ₹','Register'],run.rows.map(r=>[r[0],r[1],r[7],run.ref]),'Payment-review')
 }else if(view.selectedIndex===3){
 note.textContent='Enter verified deadlines, responsible person and evidence references. Save tracker to retain your work. No statutory filing or payment is sent.'
 const rows=compliance34(entry)
 const t=grid(['Task','Due date','Responsible','Status','Reference'],rows,'Compliance')
 rows.forEach((r,i)=>{for(let j=1;j<5;j++){
 const cell=t.rows[i+1].cells[j];cell.replaceChildren()
 const n=j===3?add30(cell,'select'):field(cell,j===1?'date':'text',r[0]+' '+t.rows[0].cells[j].textContent,r[j])
 if(j===3){n.setAttribute('aria-label',r[0]+' status');for(const v of ['Pending','In review','Complete'])add30(n,'option',v);n.value=r[j]}
 if(j===2||j===4)n.maxLength=j===2?100:250
 function tint(){cell.parentNode.style.background=r[3]==='Complete'?'#dff6ec':r[1]&&r[1]<today()?'#ffe6df':'#fff8df'}
 n.oninput=()=>{r[j]=n.value;tint()};tint()
 }})
 btn(buttons,'Save compliance tracker',async()=>{
 const clean=rows.map(r=>[r[0],due34(r[1]),text34(r[2],100),r[3],text34(r[4])])
 if(clean.some(r=>r[3]==='Complete'&&(!r[1]||!r[2]||!r[4])))return alert('Complete tasks require a due date, responsible person and evidence reference.')
 await persist34(m,'compliance',clean,'Compliance tracker saved',feedback)
 })
 if(run){
 add30(body,'h3','Employee deductions · '+run.ref)
 const deductions=run.rows.map(r=>[r[0],r[3],r[4],r[5],r[7],round(r[3]-r[4]-r[5]-r[6]-r[7])])
 grid(['ID','Gross','PF','ESIC','Net','Unreconciled ₹'],deductions,'Deductions-review')
 }else add30(body,'p','No archived payroll for this period.')
 }else{
 note.textContent='Closing review records your internal checklist. It does not approve payroll, change leave, submit returns or lock the month.'
 const cards=add30(body,'div');cards.className='step34'
 function metric(label,value,ok){const c=add30(cards,'div');c.className=ok?'ok':'warn';add30(c,'strong',label);add30(c,'span',value)}
 const locked=code15.locked(m)
 const complete=compliance34(entry).filter(x=>x[3]==='Complete'&&x[1]&&x[2]&&x[4]).length
 metric('Attendance',locked?'Locked':'Open',locked)
 metric('Payroll register',run?'Archived':'Not archived',!!run)
 metric('Compliance evidence',complete+' / '+tasks34.length+' complete',complete===tasks34.length)
 metric('Previous review',entry.closing?.at?'Recorded':'Pending',!!entry.closing?.at)
 link('Attendance lock / Register','operations')
 const saved=entry.closing
 const current=!!run&&sameRun34(saved,run)&&locked&&!saved?.stale&&Array.isArray(saved?.checklist)&&saved.checklist.length===stages34.length&&saved.checklist.every(x=>x===true)&&saved?.reference
 if(saved?.at)add30(body,'p','Last review · '+text34(saved.at)+' · '+text34(saved.reference)+(current?'':' · Recheck current register and attendance lock.'))
 const checks=stages34.map((name,i)=>{
 const l=add30(body,'label');l.style.display='flex';l.style.alignItems='center';l.style.gap='8px';l.style.margin='8px 0'
 const c=field(l,'checkbox',name,'');c.checked=!!(current&&saved.checklist[i]);add30(l,'span',name);return c
 })
 const details=line(body)
 const reference=field(details,'text','Closing review reference',current?text34(saved.reference):'');reference.placeholder='Review reference / note';reference.maxLength=150
 btn(details,'Record closing review',async()=>{
 if(!code15.locked(m)||!run?.stamp||!sameRun34(run,(data.runLog||[]).filter(r=>r.month===m).at(-1)))return alert('Lock attendance and refresh the latest reviewed payroll register first.')
 if(!checks.every(c=>c.checked)||!reference.value.trim())return alert('Complete all four review checks and enter a reference.')
 if(!confirm('Record this internal month-end review? This does not issue salary payments or statutory filings.'))return
 await persist34(m,'closing',{stamp:run.stamp,ref:run.ref,checklist:checks.map(c=>c.checked),reference:text34(reference.value,150),at:new Date().toISOString()},'Closing review recorded',feedback)
 draw()
 })
 add30(body,'h3','Closing audit history')
 const log=Array.isArray(entry.audit)?entry.audit.filter(x=>x&&typeof x.at==='string'&&typeof x.label==='string'):[]
 grid(['Date / time (UTC)','Action'],log.slice().reverse().map(x=>[x.at,x.label]),'Closing-audit')
 }
}
})()
