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
`)
function line(p){const n=add30(p,'div');n.className='line';return n}
function btn(p,x,f){const b=add30(p,'button',x);b.type='button';b.onclick=f;return b}
function field(p,type,label,value){const n=add30(p,'input');n.type=type;n.setAttribute('aria-label',label);n.value=value;return n}
const bar=line(box),month=field(bar,'month','Closing month',today().slice(0,7)),view=add30(bar,'select'),body=add30(box,'div')
view.setAttribute('aria-label','Review step')
for(const s of ['1   Attendance','2   Leave','3   Payroll','4   Compliance'])add30(view,'option',s)
btn(bar,'Refresh',draw)
box.ontoggle=()=>{if(box.open)draw()}
month.onchange=view.onchange=draw
const round=x=>Math.round(x*100)/100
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
 if(finish!==null&&finish>=1440===(to>=1440)){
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
 note.textContent='Latest register · '+run.ref+' · Enter additional gross amounts in ₹. Download before changing view. Figures exclude revised deductions and are for review only.'
 const rows=run.rows.map(r=>[r[0],r[3],r[7],0,0,0,0,r[3]])
 const table=grid(['ID','Gross','Archived net','Arrears','Bonus','OT','Encashment','Draft gross'],rows,'Adjustment-draft')
 const total=add30(body,'p')
 function update(){total.textContent='Draft gross ₹'+round(rows.reduce((n,r)=>n+r[7],0)).toLocaleString('en-IN')}
 rows.forEach((r,i)=>{
 const cells=table.rows[i+1].cells
 for(let j=3;j<=6;j++){
 cells[j].replaceChildren()
 const n=field(cells[j],'number',r[0]+' '+table.rows[0].cells[j].textContent,0)
 n.min=0;n.max=99999999;n.step='0.01'
 n.oninput=()=>{
 if(!n.validity.valid){n.value='';alert('Use a positive amount with up to two decimals.')}
 r[j]=Number(n.value);r[7]=round(r[1]+r[3]+r[4]+r[5]+r[6]);cells[7].textContent=r[7];update()}
 }})
 update()
 grid(['ID','Name','Archived net ₹','Register'],run.rows.map(r=>[r[0],r[1],r[7],run.ref]),'Payment-review')
 }else{
 note.textContent='Record verified deadlines and references only. Copy the tracker to CSV before leaving. No statutory filing or payment is sent.'
 const rows=['PF ECR','ESIC','Salary register','Attendance register'].map(x=>[x,'','','Pending',''])
 const t=grid(['Task','Due date','Responsible','Status','Reference'],rows,'Compliance')
 rows.forEach((r,i)=>{for(let j=1;j<5;j++){
 const cell=t.rows[i+1].cells[j];cell.replaceChildren()
 const n=j===3?add30(cell,'select'):field(cell,j===1?'date':'text',r[0]+' '+t.rows[0].cells[j].textContent,'')
 if(j===3){n.setAttribute('aria-label',r[0]+' status');for(const v of ['Pending','In review','Complete'])add30(n,'option',v)}
 n.oninput=()=>{r[j]=n.value;cell.parentNode.style.background=r[3]==='Complete'?'#dff6ec':r[1]&&r[1]<today()?'#ffe6df':'#fff8df'}
 }})
 if(run){
 add30(body,'h3','Employee deductions · '+run.ref)
 const deductions=run.rows.map(r=>[r[0],r[3],r[4],r[5],r[7],round(r[3]-r[4]-r[5]-r[6]-r[7])])
 grid(['ID','Gross','PF','ESIC','Net','Unreconciled ₹'],deductions,'Deductions-review')
 }else add30(body,'p','No archived payroll for this period.')
 }
}
})()
