;(()=>{
'use strict'
const put=(p,t,v='',cls='')=>{let x=document.createElement(t);x.textContent=v;x.className=cls;p.append(x);return x}
const button=(p,v,fn)=>{let b=put(p,'button',v,'secondary');b.type='button';b.onclick=fn;return b}
const root=put($('work'),'section'),tab=button(menu,'TDS worksheet',open)
root.id=tab.dataset.tab='tax24';root.hidden=true;nav('salary').after(tab)
put(document.head,'style',`
#tax24{min-width:0}#tax24 .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(218px,100%),1fr));gap:14px;margin:14px 0}
#tax24 label{display:block;min-width:0}#tax24 input,#tax24 select{display:block;width:100%;max-width:100%;margin-top:5px}
#tax24 .panel{overflow-wrap:anywhere}#tax24 article{background:#edf7f5;padding:16px;border-radius:14px;border-top:4px solid #109282}
#tax24 article strong{font-size:23px;display:block}#tax24 button{margin:6px 6px 6px 0}
#tax24 table{width:100%;min-width:0;font-size:14px}#tax24 td,#tax24 th{white-space:normal;padding:8px;text-align:right}
#tax24 td:first-child,#tax24 th:first-child{text-align:left}
#tax24 .proof{border-top:1px solid #dbe8ec;margin-top:14px;padding-top:12px}
#tax24 input[type=checkbox]{width:auto;display:inline-block}
`)
const panel=(title,note)=>{let p=put(root,'div','','panel');put(p,'h2',title);put(p,'p',note,'muted');return p}
const top=panel('Salary TDS · FY 2026–27','Owner estimate · April 2026 to March 2027. Uses ordinary slab income only. No payroll posting, tax filing or automatic proof approval.')
const notice=put(top,'p','','notice'),emp=field(top,'Employee','select'),body=put(root,'div')
function field(p,title,t='number',v=0){let l=put(p,'label',title),x=put(l,t==='select'?'select':'input');x.setAttribute('aria-label',title)
if(t!=='select')x.type=t
if(t==='number'){x.min=0;x.max=99999999;x.step='.01';x.required=true;x.value=v}
return x}
const money=v=>'₹'+v.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})
const options=(n,a)=>a.forEach(([k,v])=>n.add(new Option(v,k)))
let version=0,all=[],dirty=false,chosen='',urls=[]
function wipe(){body.oninput=null;urls.forEach(URL.revokeObjectURL);urls=[];body.replaceChildren();dirty=false}
async function open(){
 if(dirty&&!confirm('Discard the current unsaved proof review and reload?'))return
 let seq=++version;wipe();chosen='';all=[];emp.replaceChildren()
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==root
 window.scrollTo(0,0);notice.textContent='Checking private declarations…'
 try{let rows=await request('/rest/v1/rpc/pp_private23',{op:'owner',args:{}})
 if(seq!==version)return
 all=rows.filter(x=>x.kind==='Tax declaration'&&x.period==='2026')
 notice.textContent='Latest FY declaration shown per code. Verify employee identity and proof originals. Export before switching employees. No proof or worksheet is saved online.'}
 catch{if(seq!==version)return;notice.textContent='Private declarations unavailable. Manual estimates only.'}
 options(emp,[['','Choose employee'],...data.employees.map(e=>[e.id,e.id+' · '+e.name])])
}
emp.onchange=()=>{if(dirty&&!confirm('Discard unsaved worksheet changes?')){emp.value=chosen;return}
 chosen=emp.value;wipe();let e=data.employees.find(e=>e.id===chosen);if(e)build(e)}
function calc(salary,other,deduct,modern,age,paid,months){
 let std=Math.min(salary,modern?75000:50000),income=10*Math.round(Math.max(0,salary-std+other-deduct)/10)
 if(income>5000000)return null
 let slabs=modern?[[400000,0],[800000,5],[1200000,10],[1600000,15],[2000000,20],[2400000,25],[Infinity,30]]:[[age==='80'?500000:age==='60'?300000:250000,0],[500000,5],[1000000,20],[Infinity,30]]
 let tax=0,last=0
 for(let [to,rate] of slabs){tax+=Math.max(0,Math.min(income,to)-last)*rate/100;last=to}
 let relief=modern?(income<=1200000?Math.min(60000,tax):Math.max(0,tax-(income-1200000))):income<=500000?Math.min(12500,tax):0
 let base=tax-relief,cess=base*.04,annual=Math.round((base+cess)/10)*10,balance=Math.max(0,annual-paid)
 return [std,deduct,income,tax,relief,cess,annual,paid,balance,Math.max(0,paid-annual),Math.floor(balance/months),balance-Math.floor(balance/months)*(months-1)]
}
function build(e){
 const section=(h,n)=>{let p=panel(h,n);body.append(p);return p},cols=p=>put(p,'div','','cols')
 let dec=all.find(r=>r.emp===e.id),d=dec?.details||{}
 let income=section(e.id+' · '+e.name,dec?'Declaration · '+dec.state+' · '+dec.created.slice(0,10)+' · Preference '+d.regime+'. Confirm amounts against records.':'No declaration loaded. Enter verified annual inputs.')
 let records=new Map()
 for(let r of data.runLog||[])if(r.month>='2026-04'&&r.month<='2027-03')records.set(r.month,r.rows)
 let archived=[...records].flatMap(([m,rows])=>rows.filter(x=>x[0]===e.id).map(x=>[m,x[3]]))
 let sum=archived.reduce((s,x)=>s+Number(x[1]),0)
 put(income,'p','Latest archived gross · '+money(sum)+' · '+(archived.map(x=>x[0]).join(', ')||'No runs')+'. Enter the full FY projection including these months. Do not add them twice.')
 let grid=cols(income),age=field(grid,'Age at FY end','select')
 options(age,[['0','Under 60'],['60','60–79'],['80','80 or above']])
 let salary=field(grid,'Current employer full FY salary ₹','number',''),past=field(grid,'Earlier employer salary ₹','number',d.salary||0),other=field(grid,'Other ordinary taxable income ₹','number',d.other||0),pt=field(grid,'Prior employer TDS ₹','number',d.tds||0),tds=field(grid,'Current employer TDS to date ₹'),months=field(grid,'Unpaid salary months including current','number',Math.max(1,12-archived.length))
 months.min=1;months.max=12;months.step=1
 let label=put(income,'label'),ok=put(label,'input');ok.type='checkbox';label.append(' Resident individual with valid PAN, salary and ordinary income only. No special rates, loss offsets, tax relief claims or surcharge cases. Annual inputs checked.')
 let proofs=section('Investment proof review','Check originals manually. Select a PDF, PNG or JPEG to open locally. Only verified eligible amounts count. Enter HRA exemption, not rent. Use the additional row for other eligible amounts after checking limits. Reviews are session-only.')
 let checks=[]
 for(let [key,title] of [['rent','Rent / eligible HRA'],['invest','Investments'],['medical','Medical insurance'],['interest','Housing interest'],['extra','Other eligible deductions']]){
 let row=put(proofs,'div','','proof');put(row,'b',title+' · Declared '+money(d[key]||0))
 let c=cols(row),file=field(c,'Local proof · '+title,'file');file.accept='.pdf,.jpg,.jpeg,.png'
 let link=put(row,'a','Open local proof ↗');link.target='_blank';link.rel='noopener noreferrer';link.hidden=true
 let state=field(c,'Review · '+title,'select');options(state,['Pending','Verified','Rejected','Not claimed'].map(x=>[x,x]))
 let old=field(c,'Old eligible ₹ · '+title),modern=key==='extra'?field(c,'New eligible ₹ · '+title):null
 file.onchange=()=>{state.value='Pending';link.hidden=true;link.removeAttribute('href');let f=file.files[0]
 if(f&&['application/pdf','image/png','image/jpeg'].includes(f.type)){let u=URL.createObjectURL(f);urls.push(u);link.href=u;link.hidden=false}
 else if(f){file.value='';alert('Choose PDF, PNG or JPEG.')}draw()}
 checks.push({key,title,state,old,modern})
 }
 let result=section('Annual estimate & monthly TDS','Only reviewed eligible amounts are included. Annual tax rounded to ₹10. Final month absorbs the balance. Excess TDS is shown separately.')
 let out=put(result,'div')
 function draw(){
 out.replaceChildren()
 if(!ok.checked||[...income.querySelectorAll('input[type=number]'),...proofs.querySelectorAll('input[type=number]')].some(x=>!x.checkValidity()))return put(out,'p','Complete the salary, month count and eligibility confirmation.','notice')
 let s=+salary.value + +past.value,paid=+tds.value + +pt.value
 let totals=[0,0],review=[]
 for(let {key,title,state,old,modern} of checks){
 let a=+old.value,b=+(modern?.value||0)
 if((a||b)&&state.value!=='Verified'||key!=='extra'&&dec&&a>d[key])return put(out,'p','Review eligible amount and proof status for '+title,'notice')
 totals[0]+=a;totals[1]+=b;review.push([title,d[key]??'',state.value,a,b])}
 if(totals.some(x=>x>s+Number(other.value)))return put(out,'p','Deductions exceed income. Review manually.')
 let values=totals.map((x,i)=>calc(s,+other.value,x,!!i,age.value,paid,+months.value))
 if(values.some(x=>!x))return put(out,'p','Taxable income above ₹50 lakh. Specialist review required.','notice')
 let pending=checks.filter(x=>x.state.value==='Pending').length
 put(out,'p',pending+' proof categories pending · Provisional only','notice')
 let cards=cols(out)
 values.forEach((x,i)=>put(put(cards,'article',(i?'New':'Old')+' · next salary TDS'),'strong',money(x[10])))
 let rows=[['Annual calculation','Old','New'],...['Standard deduction','Verified reliefs / deductions','Taxable income','Slab tax','Rebate / marginal relief','Cess','Annual tax','TDS paid','Remaining tax','Excess TDS','Next month TDS','Final month TDS'].map((k,i)=>[k,values[0][i],values[1][i]])]
 let table=put(out,'table');rows.forEach((r,i)=>{let tr=put(table,'tr');r.forEach(v=>put(tr,i?'td':'th',typeof v==='number'?money(v):v))})
 button(out,'Download worksheet CSV',()=>csvOut('TDS-2026-27',[[e.id,e.name,'Provisional · FY 2026-27'],['Declaration',dec?.created||'Manual',dec?.state||'',d.regime||''],['Age band',age.selectedOptions[0].text],...([salary,past,other,pt,tds,months].map(n=>[n.getAttribute('aria-label'),+n.value])),...rows,['Proof','Declared','Review','Old eligible','New eligible'],...review]))
 }
 body.oninput=()=>{dirty=true;draw()};draw()
}
})()
