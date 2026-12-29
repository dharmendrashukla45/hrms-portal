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
 for(const type of ['pointerdown','keydown'])document.addEventListener(type,touch)
 touch();setTimeout(end,Math.max(1000,s.expires_in*1000-30000))
 }catch{
 if(token)request('/auth/v1/logout?scope=local',{},'POST').catch(()=>{})
 token='';msg.textContent='Unable to open your profile. Check your credentials or ask HR to verify your account link.'
 }finally{button.disabled=false;el('pw').value=''}
}
