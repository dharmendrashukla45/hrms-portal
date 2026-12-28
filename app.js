'use strict';
let data={employees:[],tasks:[],attendance:[]},token='',factor='',rev=0,timer,expiry
const endpoint='https://dlfeyfmfjrvbggagmylz.supabase.co',key='sb_publishable_unB4Fs4CEcc1V20AdAWBOQ_auO3eH5q'
async function request(path,body,method=body?'POST':'GET'){
const headers={apikey:key,'Content-Type':'application/json',Prefer:'return=representation'}
if(token)headers.Authorization='Bearer '+token
let res=await fetch(endpoint+path,{method,body:body?JSON.stringify(body):undefined,headers,cache:'no-store',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(18000)})
if(!res.ok)throw Error('Request failed')
return res.status===204?null:res.json()}
const table='/rest/v1/hrms_owner_v1'
async function save(){
$('work').inert=true;$('sync').textContent='Saving…'
try{let rows=await request(table+'?revision=eq.'+rev,{payload:data,revision:rev+1},'PATCH')
if(rows.length!==1||rows[0].revision!==rev+1)throw Error()
rev++;$('sync').textContent='Saved · '+new Date().toLocaleTimeString()}
catch{alert('Save not confirmed. Sign in again and check the latest records before retrying.');location.reload()}
finally{$('work').inert=false}}
function valid(x){return x&&Array.isArray(x.employees)&&Array.isArray(x.attendance)&&Array.isArray(x.tasks)&&x.employees.length<10000&&x.attendance.length<100000&&x.tasks.length<10000}const $=id=>document.getElementById(id);const td=(tr,value)=>{let c=tr.insertCell();c.textContent=String(value??'');return c};const btn=(tr,label,fn)=>{let c=tr.insertCell(),b=document.createElement('button');b.className='secondary';b.textContent=label;b.onclick=fn;c.append(b)};const today=()=>{let d=new Date(Date.now()+19800000);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`};$('attDate').value=today();document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==b.dataset.tab);render()});const add=(el,html)=>el.insertAdjacentHTML('beforeend',html)
add(document.head,`<style>
body{background:#f4f7fa;color:#132f42}header{padding:16px max(5%,calc(50% - 576px));border:0}header strong{letter-spacing:-1px}header strong:before{content:'DS';display:inline-grid;place-items:center;background:#94e7ce;color:#123849;border-radius:10px;font-size:16px;width:38px;height:38px;margin-right:12px}header small{display:none}
body:has(#work:not([hidden])) header+.wrap{display:none}
#sync{font-size:12px;color:#446276}.tabs{display:grid;grid-template-columns:repeat(4,1fr);padding:5px;background:#e6edf2;border-radius:14px}.tabs button{font-weight:600;background:transparent;padding:13px 4px}.tabs button.active,.primary{background:#096e67}.primary:hover{background:#095551}
.hero{background:radial-gradient(circle at 83% 140%,transparent 120px,#ffffff15 121px,transparent 123px,transparent 165px,#ffffff18 166px,transparent 168px),linear-gradient(115deg,#112f47,#116c6b);padding:26px;border-radius:19px;color:white;margin-bottom:16px}.hero h1{font-size:clamp(23px,3vw,34px);margin:7px 0;letter-spacing:-1px}.hero small,.eyebrow{font-size:11px;letter-spacing:1.4px;font-weight:700;text-transform:uppercase;color:#9be8d2}.hero button{background:#b5f3dd;color:#103c40;font-weight:bold}.hero button:hover{background:white}
.cards{grid-template-columns:repeat(4,1fr)}.card{color:#51687b;font-size:14px;font-weight:600;position:relative}.card b{font-size:32px;color:#16344b}.card:before{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;background:#588ee8;margin-right:7px}.card:nth-child(2):before{background:#14a686}.card:nth-child(3):before{background:#ed806d}.card:last-child:before{background:#d49e36}
.split{display:grid;grid-template-columns:1fr 1fr;gap:16px}.panel,.card{box-shadow:0 3px 9px #10304105}.panel h2{font-size:18px}.line{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:14px 0 6px;font-size:14px;overflow-wrap:anywhere}.line span{flex:1}.line small{color:#597185}.line .late{color:#ae4132}progress{appearance:none;display:block;width:100%;height:8px;border:0;border-radius:9px;overflow:hidden;background:#edf2f6}progress::-webkit-progress-bar{background:#edf2f6}progress::-webkit-progress-value{background:#169b88;border-radius:9px}progress::-moz-progress-bar{background:#169b88}
#deptBars,#soon{max-height:245px;overflow:auto}.trend{height:155px;display:flex;gap:5%;align-items:end}.trend div{flex:1;text-align:center;font-size:12px;color:#516579}.trend i{display:block;background:#309f94;border-radius:6px 6px 0 0;margin:6px auto;max-width:40px}
#empForm{display:block}fieldset{border:0;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:12px;min-width:0}legend{padding:12px 0;border-top:1px solid #dde6ed;width:100%;font-weight:bold;color:#106b65}input,select,button{font:inherit;font-size:14px;min-width:0}input,select{margin-top:5px;color:#142c42;min-height:42px}input[readonly]{background:#edf2f6}input[type=checkbox]{width:auto;min-height:auto;accent-color:#096e67}.filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:15px}.filters>*{flex:1;min-width:135px}.secondary{color:#16485a}.secondary:hover{background:#dbe8ef}td{overflow-wrap:anywhere;max-width:240px}#directory td:first-child{font-weight:650}#directory td small{display:block;color:#62778a;font-weight:400;margin-top:3px}.pill{color:#11705f;background:#e4f7f0;font-size:12px}.muted{font-size:14px}.eyebrow{color:#126f69}#directory h2{margin:0}#employeeCount{margin:10px 0}
@media(max-width:760px){.cards{grid-template-columns:1fr 1fr;gap:10px}.card{padding:14px;font-size:13px}.split{display:block}.tabs{grid-template-columns:1fr 1fr;gap:2px}.hero{padding:19px}.panel{margin-top:12px}#directory table,#directory tbody,#directory tr{display:block;min-width:0}#directory thead{display:none}#directory tr{border-top:1px solid #dce6ed;padding:10px 0}#directory td{display:block;border:0;padding:5px;max-width:none}#directory td:last-child{display:inline-block}input,select{font-size:16px}}
</style>`)
document.title='DS PeoplePro | HRMS'
document.querySelector('header strong').textContent='PeoplePro HRMS'
document.querySelector('#login small').textContent='DS PEOPLEPRO  /  OWNER ACCESS'
const nav=id=>document.querySelector('[data-tab="'+id+'"]')
nav('employees').textContent='Employee Master'
$('dashboard').insertAdjacentHTML('afterbegin',`<div class="hero toolbar"><div><small id="day"></small><h1>Workforce overview</h1>Dharmendra Shukla · Owner workspace</div><button class="primary" id="quick">+ Add employee</button></div>`)
document.querySelector('.card').firstChild.textContent='Active employees'
document.querySelector('.cards').insertAdjacentHTML('afterend',`<div class="split"><div class="panel"><h2>Attendance today</h2><div id="breakdown"></div><button id="mark" class="secondary">Mark attendance →</button></div><div class="panel"><h2>Present · Last 7 days</h2><div class="trend" id="trend"></div></div><div class="panel"><h2>Active employees by department</h2><div id="deptBars"></div></div><div class="panel"><h2>Upcoming & overdue tasks</h2><div id="soon"></div><button class="secondary" id="manage">Manage tasks →</button></div></div>`)
$('mark').onclick=()=>nav('attendance').click()
$('manage').onclick=()=>nav('tasks').click()
const groups=[
['Employment',['id','Employee ID*'],['name','Full name*'],['dept','Department*'],['designation','Designation*'],['doj','Joining date*','date'],['site','Workplace',['Plant','Corporate','Other']],['location','Location'],['manager','Reporting manager'],['grade','Grade'],['contract','Employment type',['Permanent','Probation','Fixed term','Contract','Trainee']],['shift','Shift'],['state','Status',['Active','Inactive','Exited']],['exit','Last working day','date']],
['Contact & personal details',['email','Work email','email'],['mobile','Mobile','tel'],['dob','Date of birth','date'],['address','Address'],['education','Qualification'],['emergency','Emergency contact'],['phone','Emergency phone','tel']],
['Monthly salary · INR',['basic','Basic','number'],['hra','HRA','number'],['da','DA','number'],['other','Other allowances','number'],['deductions','Total deductions','number'],['employer','Employer contributions','number']],
['Document checklist · mark received only',['offer','Offer letter','checkbox'],['appointment','Appointment letter','checkbox'],['identity','Identity proof','checkbox'],['qual','Qualifications','checkbox'],['exp','Experience letters','checkbox'],['joining','Joining forms','checkbox']]]
$('employees').innerHTML=`<div class="toolbar"><div><small class="eyebrow">Employee master</small><h2 style="margin:4px 0">People directory</h2></div><button id="newEmp" class="primary">+ Add employee</button></div><p class="muted">Owner-only pilot · Use fictional details only. Do not enter identity numbers or upload documents.</p>
<div class="panel" id="editor" hidden><h2 id="editTitle"></h2><form id="empForm" autocomplete="off"><small>* Required fields</small><div id="groups"></div><button class="primary">Save employee</button> <button type="button" class="secondary" id="cancel">Cancel</button></form></div>
<div class="panel" id="directory"><div class="filters"><input aria-label="Search employees" id="empSearch" placeholder="Search name, ID or role"><select id="dep" aria-label="Department"></select><select id="siteFilter" aria-label="Workplace"><option value="">All workplaces</option><option>Plant</option><option>Corporate</option><option>Other</option></select><select id="stateFilter" aria-label="Status"><option value="">All statuses</option><option>Active</option><option>Inactive</option><option>Exited</option></select></div><div class="muted" id="employeeCount"></div><table><thead><tr><th>Employee</th><th>Department / Role</th><th>Workplace</th><th>Joined</th><th>Status</th><th>Profile</th></tr></thead><tbody id="empRows"></tbody></table></div>`
let editing=null
const form=$('empForm'),field=k=>form.elements.namedItem(k),active=e=>(e.state||'Active')==='Active'
for(const [title,...items] of groups){
add($('groups'),'<fieldset><legend>'+title+'</legend>'+items.map(([k,label,type='text'])=>{
let ctl=Array.isArray(type)?'<select name="'+k+'">'+(k==='state'?'':'<option value="">Select</option>')+type.map(v=>'<option>'+v+'</option>').join('')+'</select>':'<input name="'+k+'" type="'+type+'" '+(label.endsWith('*')?'required ':'')+(type==='number'?'min="0" max="99999999" step="0.01"':k==='id'?'maxlength="30"':'maxlength="180"')+'>'
return '<label>'+(type==='checkbox'?ctl+' '+label:label+ctl)+'</label>'}).join('')+'</fieldset>')
if(title.startsWith('Monthly'))add($('groups'),'<output class="eyebrow" id="pay"></output>')}
function pay(){
const amount=k=>Math.round(Number(field(k).value)*100)
let gross=['basic','hra','da','other'].reduce((a,k)=>a+amount(k),0),net=gross-amount('deductions')
const fmt=v=>'₹'+(v/100).toLocaleString('en-IN')
$('pay').textContent='Gross '+fmt(gross)+' · Net '+fmt(net)+' · Monthly cost '+fmt(gross+amount('employer'))
return net}
form.oninput=pay
function edit(emp){
editing=emp;form.reset()
for(let el of form.elements)if(el.name&&emp&&Object.hasOwn(emp,el.name)){if(el.type==='checkbox')el.checked=!!emp[el.name];else el.value=emp[el.name]??''}
field('id').readOnly=!!emp
$('editor').hidden=false;$('directory').hidden=true;$('newEmp').hidden=true
$('editTitle').textContent=emp?'Edit profile · '+emp.name:'New employee'
pay();$('editor').scrollIntoView();field(emp?'name':'id').focus({preventScroll:true})}
function closeEdit(){editing=null;form.reset();$('editor').hidden=true;$('directory').hidden=false;$('newEmp').hidden=false}
$('cancel').onclick=closeEdit
$('quick').onclick=()=>{nav('employees').click();if($('editor').hidden)edit(null)}
$('newEmp').onclick=()=>edit(null)
form.onsubmit=ev=>{
ev.preventDefault()
let v=fields(form)
for(let k in v)v[k]=v[k].trim()
for(let el of form.elements)if(el.type==='checkbox')v[el.name]=el.checked
if(!v.id||!v.name||!v.dept||!v.designation)return alert('Complete the required fields.')
if(data.employees.some(e=>e!==editing&&e.id.toLowerCase()===v.id.toLowerCase()))return alert('Employee ID already exists')
if(v.dob&&v.dob>=v.doj||v.exit&&v.exit<v.doj||v.state==='Exited'&&!v.exit||v.exit&&v.state==='Active')return alert('Check birth, joining and exit dates and employment status.')
if(pay()<0)return alert('Deductions cannot exceed gross pay.')
if(editing)Object.assign(editing,v);else data.employees.push(v)
closeEdit();for(let k of ['empSearch','dep','siteFilter','stateFilter'])$(k).value=''
save();render()}
function directory(){
let q=$('empSearch').value.toLowerCase().trim(),rows=$('empRows');rows.replaceChildren()
for(let e of data.employees){
let state=e.state||'Active'
if(['dept','site','state'].some((k,i)=>{let s=$(['dep','siteFilter','stateFilter'][i]).value;return s&&s!==(k==='state'?state:e[k])})||![e.id,e.name,e.dept,e.designation,e.location].some(x=>String(x||'').toLowerCase().includes(q)))continue
let tr=rows.insertRow()
for(let [a,b] of [[e.name,e.id],[e.dept,e.designation],[e.site||'Unassigned',e.location]]){let c=td(tr,a),s=document.createElement('small');s.textContent=b||'';c.append(s)}
td(tr,e.doj);td(tr,state);btn(tr,'View / edit',()=>edit(e))}
$('employeeCount').textContent=rows.rows.length+' of '+data.employees.length+' employees'+(!rows.rows.length?' · No matching records':'')}
for(let k of ['empSearch','dep','siteFilter','stateFilter'])$(k).oninput=directory
function line(id,label,val,late=false){
let row=document.createElement('div');row.className='line'
let a=document.createElement('span'),b=document.createElement('small');a.textContent=label;b.textContent=val;if(late)b.className='late';row.append(a,b);$(id).append(row)}
function bar(id,label,n,total){line(id,label,n);let p=document.createElement('progress');p.max=total||1;p.value=n;p.setAttribute('aria-label',label);$(id).append(p)}
function render(){
let date=today(),staff=data.employees.filter(active),ids=new Set(staff.map(e=>e.id)),att=data.attendance.filter(a=>ids.has(a.employeeId)&&a.date===date),pending=data.tasks.filter(t=>t.status!=='Completed').sort((a,b)=>a.due.localeCompare(b.due))
$('day').textContent=new Date(date).toLocaleDateString('en-IN',{weekday:'long',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})+' · IST'
$('totalEmp').textContent=staff.length;$('openTasks').textContent=pending.length
for(let k of ['breakdown','deptBars','trend','soon'])$(k).replaceChildren()
for(let s of ['Present','Absent','Leave','Weekly Off','Holiday','Unmarked']){
let n=s==='Unmarked'?Math.max(0,staff.length-att.length):att.filter(a=>a.status===s).length
if(s==='Present'||s==='Absent')$(s.toLowerCase()+'Today').textContent=n
if(n||['Present','Absent','Unmarked'].includes(s))bar('breakdown',s,n,staff.length)}
let ds=new Map()
for(let e of staff)ds.set(e.dept,(ds.get(e.dept)||0)+1)
for(let [k,n] of [...ds].sort((a,b)=>b[1]-a[1]))bar('deptBars',k,n,staff.length)
if(!staff.length)line('deptBars','Add an active employee to see the breakdown.','')
for(let t of pending.slice(0,6))line('soon',t.title,(t.due<date?'Overdue · ':'')+t.due,t.due<date)
if(!pending.length)line('soon','No open tasks','')
let week=Array.from({length:7},(_,i)=>new Date(Date.parse(date)-(6-i)*86400000).toISOString().slice(0,10)),counts=week.map(d=>data.attendance.filter(a=>a.date===d&&a.status==='Present').length)
week.forEach((d,i)=>add($('trend'),'<div title="'+d+'">'+counts[i]+'<i style="height:'+Math.max(2,100*counts[i]/Math.max(1,...counts))+'px"></i>'+new Date(d).toLocaleDateString('en-IN',{weekday:'short',timeZone:'UTC'})+'</div>'))
let old=$('dep').value;$('dep').replaceChildren(new Option('All departments',''));for(let d of [...new Set(data.employees.map(e=>e.dept))].sort())$('dep').add(new Option(d,d))
$('dep').value=old;directory()
$('attEmployee').replaceChildren();staff.forEach(e=>{let o=new Option(`${e.name} (${e.id})`,e.id);$('attEmployee').add(o)});$('attRows').replaceChildren();[...data.attendance].sort((a,b)=>b.date.localeCompare(a.date)).forEach(a=>{let tr=$('attRows').insertRow();[a.date,data.employees.find(e=>e.id===a.employeeId)?.name||a.employeeId,a.status].forEach(x=>td(tr,x));btn(tr,'Delete',()=>{if(!confirm('Delete this attendance entry?'))return;data.attendance=data.attendance.filter(x=>x!==a);save();render()})});$('taskRows').replaceChildren();[...data.tasks].sort((a,b)=>a.due.localeCompare(b.due)).forEach(t=>{let tr=$('taskRows').insertRow();[t.title,t.owner,t.due,t.priority].forEach(x=>td(tr,x));let c=tr.insertCell(),sel=document.createElement('select');['Open','In Progress','Completed'].forEach(s=>sel.add(new Option(s,s)));sel.value=t.status;sel.onchange=()=>{t.status=sel.value;save();render()};c.append(sel);btn(tr,'Delete',()=>{if(!confirm("Delete this task?"))return;data.tasks=data.tasks.filter(x=>x!==t);save();render()})})}function fields(form){return Object.fromEntries(new FormData(form).entries())}$('attForm').onsubmit=e=>{e.preventDefault();let v=fields(e.target);if(!data.employees.some(x=>active(x)&&x.id===v.employeeId))return alert('Add an employee first');data.attendance=data.attendance.filter(a=>!(a.date===v.date&&a.employeeId===v.employeeId));data.attendance.push(v);save();render()};$('taskForm').onsubmit=e=>{e.preventDefault();data.tasks.push({...fields(e.target),id:crypto.randomUUID(),status:'Open'});save();e.target.reset();render()};$('export').onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='hrms-pro-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('importBtn').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{let file=e.target.files[0];if(!file)return;try{let obj=JSON.parse(await file.text());if(!valid(obj)||!obj.employees.every(e=>typeof e?.id==='string'&&typeof e.name==='string')||!obj.tasks.every(t=>typeof t?.due==='string')||!obj.attendance.every(a=>typeof a?.date==='string'))throw Error('Invalid backup structure');if(!confirm('Replace all current data with this backup?'))return;closeEdit();data=obj;save();render()}catch(err){alert('Could not import: '+err.message)}e.target.value=''};render();

function quit(){document.body.replaceChildren();if(token)fetch(endpoint+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+token},keepalive:true}).catch(()=>{});token='';location.replace('/')}
$('out').onclick=quit
function touch(){clearTimeout(timer);timer=setTimeout(quit,1200000)}
for(const type of ['pointerdown','keydown'])document.addEventListener(type,touch)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
function handler(id,fn){$(id).onsubmit=async ev=>{ev.preventDefault();let b=$(id).querySelector('button');b.disabled=true;$('note').textContent='Checking…';try{await fn();$('note').textContent=''}catch{$('note').textContent=id==='auth'?'Check your email, password and authenticator setup.':'Check the latest code and owner access. Refresh to start over.'}finally{b.disabled=false}}}
handler('auth',async()=>{
token='';const result=await request('/auth/v1/token?grant_type=password',{email:$('email').value.trim(),password:$('pass').value});$('pass').value=''
factor=result.user.factors?.find(f=>f.factor_type==='totp'&&f.status==='verified')?.id
if(!factor)throw Error()
token=result.access_token;$('auth').hidden=true;$('verify').hidden=false;$('out').hidden=false;$('otp').focus();touch()})
handler('verify',async()=>{
const route='/auth/v1/factors/'+factor,challenge=await request(route+'/challenge',{})
let code=$('otp').value;$('otp').value=''
let session=await request(route+'/verify',{challenge_id:challenge.id,code})
token=session.access_token
clearTimeout(expiry);expiry=setTimeout(quit,Math.max(1000,session.expires_in*1000-30000))
let rows=await request(table+'?select=payload,revision')
if(rows.length!==1||!valid(rows[0].payload))throw Error()
rev=rows[0].revision;data=rows[0].payload;render();$('login').hidden=true;$('work').hidden=false;$('sync').textContent='Connected · Sign-out after 20 minutes of inactivity';touch()})

