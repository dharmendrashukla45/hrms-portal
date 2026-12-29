const el=id=>document.getElementById(id);let token='',idle
const endpoint='https://dlfeyfmfjrvbggagmylz.supabase.co',key='sb_publishable_unB4Fs4CEcc1V20AdAWBOQ_auO3eH5q'
async function request(path,body,method=body?'POST':'GET'){
const headers={apikey:key,'Content-Type':'application/json',Prefer:'return=representation'}
if(token)headers.Authorization='Bearer '+token
let res=await fetch(endpoint+path,{method,body:body?JSON.stringify(body):undefined,headers,cache:'no-store',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(18000)})
if(!res.ok)throw Error('Request failed')
return res.status===204?null:res.json()}
function end(){
 document.body.replaceChildren()
 if(token)fetch(endpoint+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+token},keepalive:true}).catch(()=>{})
 token='';location.replace('/employee.html')
}
function touch(){clearTimeout(idle);idle=setTimeout(end,1200000)}
el('exit').onclick=end
window.onpageshow=e=>{if(e.persisted)end()}
el('signin').onsubmit=async e=>{
 e.preventDefault()
 const button=e.target.querySelector('button'),msg=el('msg')
 button.disabled=true;msg.textContent='Signing in…'
 try{
 const s=await request('/auth/v1/token?grant_type=password',{email:el('mail').value.trim(),password:el('pw').value})
 token=s.access_token
 const rows=await request('/rest/v1/pp_staff_v1?select=uid,emp,email,full_name,department,designation&uid=eq.'+encodeURIComponent(s.user.id))
 const p=rows[0]
 if(rows.length!==1||p.uid!==s.user.id||p.email!==s.user.email.toLowerCase())throw Error()
 for(const [label,value] of Object.entries({'Name':p.full_name,'Employee ID':p.emp,'Work email':p.email,Department:p.department,Designation:p.designation})){
 const dt=document.createElement('dt'),dd=document.createElement('dd')
 dt.textContent=label;dd.textContent=value||'Not assigned';el('details').append(dt,dd)}
 el('signin').hidden=true;el('profile').hidden=false;msg.textContent='Automatic sign-out after 20 minutes of inactivity.'
 startEss(p.uid)
 for(const type of ['pointerdown','keydown'])document.addEventListener(type,touch)
 touch();setTimeout(end,Math.max(1000,s.expires_in*1000-30000))
 }catch{
 if(token)request('/auth/v1/logout?scope=local',{},'POST').catch(()=>{})
 token='';msg.textContent='Unable to open your profile. Check your credentials or ask HR to verify your account link.'
 }finally{button.disabled=false;el('pw').value=''}
}
function startEss(uid){
 const api='/rest/v1/pp_ess',msg=el('feedback'),month=el('month'),days=el('days'),slips=el('slips'),history=el('history')
 month.value=new Date(Date.now()+19800000).toISOString().slice(0,7)
 function line(parent,text){let p=document.createElement('p');p.textContent=text;parent.append(p)}
 async function attendance(){
 let m=month.value;days.replaceChildren()
 if(!m)return
 try{
 let rows=await request(api+'?staff=eq.'+uid+'&kind=eq.Attendance&since=eq.'+m+'-01&select=content')
 if(m!==month.value)return
 days.replaceChildren()
 if(!rows.length)return line(days,'No attendance published for this month.')
 for(let [d,status,a,b] of JSON.parse(rows[0].content))line(days,d.slice(-2)+' · '+status+(a?' · '+a+' to '+b:''))
 }catch{days.textContent='Attendance unavailable. Refresh to retry.'}}
 month.onchange=attendance
 async function refresh(){
 history.replaceChildren();slips.replaceChildren()
 await attendance()
 try{
 let rows=await request(api+'?staff=eq.'+uid+'&kind=neq.Attendance&select=id,kind,since,until_day,decision&order=since.desc')
 history.replaceChildren();slips.replaceChildren()
 for(let r of rows){
 if(r.kind==='Payslip'){
 let b=document.createElement('button');b.textContent='Download PDF · '+r.since.slice(0,7)
 b.onclick=async()=>{
 b.disabled=true
 try{
 let [doc]=await request(api+'?staff=eq.'+uid+'&id=eq.'+r.id+'&select=content')
 let bytes=Uint8Array.from(atob(doc.content),c=>c.charCodeAt(0)),link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));link.download='Payslip-'+r.since.slice(0,7)+'.pdf';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }catch{msg.textContent='PDF unavailable. Refresh records.'}finally{b.disabled=false}}
 slips.append(b)
 }else line(history,[r.kind,r.since+' to '+r.until_day,r.decision].join(' · '))}
 if(!slips.childNodes.length)line(slips,'No payslips published.')
 if(!history.childNodes.length)line(history,'No requests yet.')
 }catch{slips.textContent=history.textContent='Records unavailable. Refresh to retry.'}}
 el('reloadEss').onclick=refresh
 el('apply').onsubmit=async ev=>{
 ev.preventDefault()
 let since=el('since').value,until_day=el('until').value,kind=el('kind').value,b=ev.target.querySelector('button')
 if(since>until_day||Date.parse(until_day)-Date.parse(since)>=90*86400000){msg.textContent='Choose 1 to 90 days.';return}
 b.disabled=true
 try{
 let pending=await request(api+'?staff=eq.'+uid+'&decision=in.(Pending,Approved)&until_day=gte.'+since+'&since=lte.'+until_day+'&select=id')
 if(pending.length){msg.textContent='Dates overlap an existing request.';return}
 await request(api,{staff:uid,since,until_day,kind})
 msg.textContent='Submitted for HR review.';ev.target.reset();await refresh()
 }catch{msg.textContent='Submission not confirmed. Refresh and check for an existing request.'}finally{b.disabled=false}}
 refresh()
}
