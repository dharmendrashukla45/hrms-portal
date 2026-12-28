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
function valid(x){return x&&Array.isArray(x.employees)&&Array.isArray(x.attendance)&&Array.isArray(x.tasks)&&x.employees.length<10000&&x.attendance.length<100000&&x.tasks.length<10000}const $=id=>document.getElementById(id);const td=(tr,value)=>{let c=tr.insertCell();c.textContent=String(value??'');return c};const btn=(tr,label,fn)=>{let c=tr.insertCell(),b=document.createElement('button');b.className='secondary';b.textContent=label;b.onclick=fn;c.append(b)};const today=()=>{let d=new Date(Date.now()+19800000);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')}`};$('attDate').value=today();document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==b.dataset.tab);render()});function render(){let date=today();$('totalEmp').textContent=data.employees.length;$('presentToday').textContent=data.attendance.filter(a=>a.date===date&&a.status==='Present').length;$('absentToday').textContent=data.attendance.filter(a=>a.date===date&&a.status==='Absent').length;$('openTasks').textContent=data.tasks.filter(t=>t.status!=='Completed').length;let search=$('empSearch').value.toLowerCase();$('empRows').replaceChildren();data.employees.filter(e=>[e.id,e.name,e.dept,e.designation].some(x=>String(x).toLowerCase().includes(search))).forEach(e=>{let tr=$('empRows').insertRow();[e.id,e.name,e.dept,e.designation,e.doj].forEach(x=>td(tr,x));btn(tr,'Delete',()=>{if(confirm('Delete this employee and their attendance?')){data.employees=data.employees.filter(x=>x.id!==e.id);data.attendance=data.attendance.filter(x=>x.employeeId!==e.id);save();render()}})});$('attEmployee').replaceChildren();data.employees.forEach(e=>{let o=new Option(`${e.name} (${e.id})`,e.id);$('attEmployee').add(o)});$('attRows').replaceChildren();[...data.attendance].sort((a,b)=>b.date.localeCompare(a.date)).forEach(a=>{let tr=$('attRows').insertRow();[a.date,data.employees.find(e=>e.id===a.employeeId)?.name||a.employeeId,a.status].forEach(x=>td(tr,x));btn(tr,'Delete',()=>{if(!confirm('Delete this attendance entry?'))return;data.attendance=data.attendance.filter(x=>x!==a);save();render()})});$('taskRows').replaceChildren();[...data.tasks].sort((a,b)=>a.due.localeCompare(b.due)).forEach(t=>{let tr=$('taskRows').insertRow();[t.title,t.owner,t.due,t.priority].forEach(x=>td(tr,x));let c=tr.insertCell(),sel=document.createElement('select');['Open','In Progress','Completed'].forEach(s=>sel.add(new Option(s,s)));sel.value=t.status;sel.onchange=()=>{t.status=sel.value;save();render()};c.append(sel);btn(tr,'Delete',()=>{if(!confirm("Delete this task?"))return;data.tasks=data.tasks.filter(x=>x!==t);save();render()})})}function fields(form){return Object.fromEntries(new FormData(form).entries())}$('empForm').onsubmit=e=>{e.preventDefault();let v=fields(e.target);v.id=v.id.trim();if(!v.id)return alert("Enter an employee ID");if(data.employees.some(x=>x.id.toLowerCase()===v.id.toLowerCase()))return alert('Employee ID already exists');data.employees.push(v);save();e.target.reset();render()};$('attForm').onsubmit=e=>{e.preventDefault();let v=fields(e.target);if(!data.employees.some(x=>x.id===v.employeeId))return alert('Add an employee first');data.attendance=data.attendance.filter(a=>!(a.date===v.date&&a.employeeId===v.employeeId));data.attendance.push(v);save();render()};$('taskForm').onsubmit=e=>{e.preventDefault();data.tasks.push({...fields(e.target),id:crypto.randomUUID(),status:'Open'});save();e.target.reset();render()};$('empSearch').oninput=render;$('export').onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='hrms-pro-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('importBtn').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{let file=e.target.files[0];if(!file)return;try{let obj=JSON.parse(await file.text());if(!valid(obj)||!obj.employees.every(e=>typeof e?.id==='string'&&typeof e.name==='string')||!obj.tasks.every(t=>typeof t?.due==='string')||!obj.attendance.every(a=>typeof a?.date==='string'))throw Error('Invalid backup structure');if(!confirm('Replace all current data with this backup?'))return;data=obj;save();render()}catch(err){alert('Could not import: '+err.message)}e.target.value=''};render();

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
