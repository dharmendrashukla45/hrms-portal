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
 const code=el('mail').value.trim().toUpperCase()
 if(!code||code.includes('@'))throw Error()
 const s=await request('/functions/v1/peoplepro-login',{code,password:el('pw').value})
 if(!s.access_token||!s.user?.id)throw Error()
 token=s.access_token
 const rows=await request('/rest/v1/pp_staff_v1?select=uid,emp,email,full_name,department,designation,pay_ok,apply_ok,review_ok&uid=eq.'+encodeURIComponent(s.user.id))
 const p=rows[0]
 if(rows.length!==1||p.emp.trim().toUpperCase()!==code||p.uid!==s.user.id||p.email!==s.user.email.toLowerCase())throw Error()
 for(const [label,value] of Object.entries({'Name':p.full_name,'Employee ID':p.emp,...(p.email.endsWith('@peoplepro.invalid')?{}:{'Work email':p.email}),Department:p.department,Designation:p.designation})){
 const dt=document.createElement('dt'),dd=document.createElement('dd')
 dt.textContent=label;dd.textContent=value||'Not assigned';el('details').append(dt,dd)}
 el('signin').hidden=true;el('profile').hidden=false;msg.textContent='Automatic sign-out after 20 minutes of inactivity.'
 if(!p.apply_ok){
 for(let item of document.querySelectorAll('[data-kind],#ticket,#apply'))item.hidden=true
 for(let id of ['ticket','apply'])el(id).before('Requests are disabled by HR.')
 }
 if(!p.pay_ok)el('slips').hidden=true
 startEss(p.uid);advanced(p);document.dispatchEvent(new CustomEvent('staff23',{detail:{apply_ok:p.apply_ok}}))
 setInterval(async()=>{try{
 let [v]=await request('/rest/v1/pp_staff_v1?select=pay_ok,apply_ok,review_ok&uid=eq.'+encodeURIComponent(p.uid))
 if(!v||['pay_ok','apply_ok','review_ok'].some(k=>p[k]!==v[k]))end()
 }catch{end()}},60000)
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
 drawDays(m,rows.length?JSON.parse(rows[0].content):[])
 if(!rows.length)return line(days,'No attendance published for this month.')
 }catch{days.textContent='Attendance unavailable. Refresh to retry.'}}
 month.onchange=attendance
 async function refresh(){
 history.replaceChildren();slips.replaceChildren()
 await attendance()
 try{
 let rows=await request(api+'?staff=eq.'+uid+'&kind=neq.Attendance&select=id,kind,since,until_day,decision&order=since.desc')
 history.replaceChildren();slips.replaceChildren()
 leaveCount=rows.filter(r=>r.until_day&&r.decision==="Pending").length;el("pending").textContent=leaveCount+openCount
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
 }else{line(history,[sessions29.label(r.kind),r.since+' to '+r.until_day].join(' · '));pp28.chip(history.lastElementChild,r.decision)}}
 if(slips.hidden)slips.previousElementSibling.hidden=true
 if(!slips.childNodes.length)line(slips,'No payslips published.')
 if(!history.childNodes.length)line(history,'No requests yet.')
 }catch{slips.textContent=history.textContent='Records unavailable. Refresh to retry.'}}
 el('reloadEss').onclick=refresh
 const selection=sessions29.setup(el('apply'),el('kind'),el('since'),el('until'))
 el('apply').onsubmit=async ev=>{
 ev.preventDefault()
 let kind=selection(),since=el('since').value,until_day=el('until').value,b=ev.target.querySelector('button')
 if(!sessions29.valid(kind,since,until_day)||since>until_day||Date.parse(until_day)-Date.parse(since)>=90*86400000){msg.textContent='Choose 1 to 90 days.';return}
 b.disabled=true
 try{
 let pending=await request(api+'?staff=eq.'+uid+'&decision=in.(Pending,Approved)&until_day=gte.'+since+'&since=lte.'+until_day+'&select=id')
 if(pending.length){msg.textContent='Dates overlap an existing request.';return}
 await request(api,{staff:uid,since,until_day,kind})
 msg.textContent='Submitted for HR review.';ev.target.reset();await refresh()
 }catch{msg.textContent='Submission not confirmed. Refresh and check for an existing request.'}finally{b.disabled=false}}
 refresh()
}
const translations={'Home':'होम','Time':'हाज़िरी','Leave':'छुट्टी','Requests':'अनुरोध','Me':'प्रोफ़ाइल','Welcome back':'स्वागत है','Present this month':'इस माह उपस्थिति','Working hours':'काम के घंटे','Leave balance':'शेष छुट्टी','Open requests':'लंबित अनुरोध','Updates':'सूचनाएँ','My attendance':'मेरी हाज़िरी','My profile':'मेरी प्रोफ़ाइल','Refresh records':'रिफ्रेश करें','Salary slips':'वेतन पर्ची','Leave & comp off':'छुट्टी और कम्प ऑफ','New request':'नया अनुरोध','Submit to HR':'HR को भेजें','Submit request':'आवेदन भेजें','Sign out':'लॉग आउट','Employee sign in':'कर्मचारी लॉगिन','Employee code':'कर्मचारी कोड','Work email':'ईमेल','Password':'पासवर्ड','Sign in':'लॉग इन','Month':'महीना','Leave type':'छुट्टी का प्रकार','From':'आरंभ','Through':'अंत','Details':'विवरण','Relevant date':'तारीख','Service':'सेवा','Change password':'पासवर्ड बदलें','Requests & approvals':'अनुरोध और स्वीकृति','Shifts & holidays':'शिफ्ट और अवकाश','Pay & documents':'वेतन और दस्तावेज़','🌿 Apply leave':'🌿 छुट्टी लें','🕒 Fix punch':'🕒 पंच सुधार','📍 Outdoor duty':'📍 बाहरी ड्यूटी','📆 Comp off':'📆 कम्प ऑफ','🔁 Shift change':'🔁 शिफ्ट बदलें','💬 HR helpdesk':'💬 HR सहायता'}
let labels=[]
for(let node of document.querySelectorAll('button,h1,h2,label,summary,.tile,#greet'))for(let x of node.childNodes)if(x.nodeType===3&&Object.hasOwn(translations,x.textContent.trim()))labels.push([x,x.textContent.trim()])
el('lang').onclick=()=>{let hi=document.documentElement.lang!=='hi';document.documentElement.lang=hi?'hi':'en';for(let [x,k] of labels)x.textContent=hi?translations[k]:k;el('lang').textContent=hi?'English':'हिन्दी'}
el('theme').onclick=()=>document.body.classList.toggle('night')
function openTab(id){
 for(let n of document.querySelectorAll('.pane'))n.hidden=n.id!==id
 for(let n of document.querySelectorAll('nav button'))n.classList.toggle('on',n.dataset.open===id)
 el('notice').textContent='';window.scrollTo(0,0)}
document.querySelectorAll('[data-open]').forEach(n=>n.onclick=()=>openTab(n.dataset.open))
document.querySelectorAll('[data-kind]').forEach(n=>n.onclick=()=>{openTab('desk');el('service').value=n.dataset.kind;swap13()})
el('service').add(new Option('Gate pass','Gate pass'))
el('service').add(new Option('Extra work · payment review','Extra work'))
el('when').parentElement.insertAdjacentHTML('afterend',`<div id="punch13">
<label>Punch mode<select id="mode13"><option>IN</option><option>OUT</option><option>Both</option></select></label>
<label>IN time<input type="time" id="in13"></label><label>OUT time<input type="time" id="out13"></label>
<label>OUT day<select id="day13"><option>Same day</option><option>Next day</option></select></label></div>
<div id="gate13"><label>Pass type<select id="pass13"><option>Late coming</option><option>Early going</option><option>Returnable break</option></select></label><label>From<input type="time" id="from13"></label><label>Until<input type="time" id="to13"></label><p id="minutes13"></p><small>Sent through Outdoor duty. Follow your signed pass procedure.</small></div><p id="hint13"></p>`)
function swap13(){
 let k=el('service').value,m=el('mode13').value
 el('gate13').hidden=k!=='Gate pass';el('punch13').hidden=k!=='Punch correction'
 for(let id of ['in13','out13','day13'])el(id).parentElement.hidden=id==='in13'?m==='OUT':m==='IN'
 el('minutes13').textContent=passMinutes()>0?passMinutes()+' minutes':'Select a same-day interval.'
 el('hint13').textContent=k==='Extra work'?'Payment review via HR helpdesk. Do not also claim comp off.':k==='Comp off'?'Leave credit request only. Do not submit a duplicate payment claim.':''}
const passMinutes=()=> (el('to13').valueAsNumber-el('from13').valueAsNumber)/60000
for(let id of ['mode13','service','from13','to13'])el(id).onchange=swap13
swap13()

const deskApi='/rest/v1/pp_desk',ist=()=>new Date(Date.now()+19800000).toISOString().slice(0,10)
let pubs=[],openCount=0,leaveCount=0
for(const k of ['Present','Absent','Leave','Weekly Off','Holiday','Miss Punch','Status only','Late','Unmarked'])pp28.chip(el('legend28'),k)
function drawDays(m,rows){
 const cal=el('cal');cal.replaceChildren()
 for(let d of 'Su Mo Tu We Th Fr Sa'.split(' ')){let x=document.createElement('span');x.textContent=d;cal.append(x)}
 let total=0,present=0,complete=0
 for(let i=1;i<=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate();i++){
 let date=m+'-'+String(i).padStart(2,'0'),r=rows.find(x=>x[0]===date),cell=document.createElement('i')
 cell.textContent=i;if(i===1)cell.style.gridColumnStart=new Date(date).getUTCDay()+1
 cal.append(cell);if(!r){if(rows.length&&date<=ist().slice(0,10)){pp28.paint(cell,'Unmarked');cell.setAttribute('aria-label',date+' Unmarked')}continue}
 let [d,status,a,b,detail]=r;cell.className=status;cell.title=status
 let txt=d.slice(-2)+' · '+(detail||status),minutes=v=>Number(v.slice(0,2))*60+Number(v.slice(3,5))
 if(status==='Present')present++
 if(a&&!b)txt+=' · In '+a+' · Out pending'
 if(!a&&b)txt+=' · Out '+b+' · In pending'
 if(a&&b){let span=minutes(b)-minutes(a)+(b.endsWith('+1')?1440:0);txt+=' · '+a+' to '+b
 if(span>0){total+=span;complete++;txt+=' · '+Math.floor(span/60)+'h '+span%60+'m'}
 let shift=pubs.find(x=>x.kind==='Shift'&&x.day===date),start=shift?.note.match(/^([01]\d|2[0-3]):[0-5]\d/)
 if(start&&minutes(a)>minutes(start[0]))txt+=' · Late '+(minutes(a)-minutes(start[0]))+'m'}
 let k=pp28.attendance(status,a,b,txt.includes(' · Late '))
 pp28.paint(cell,k);cell.setAttribute('aria-label',date+' '+status+' '+k)
 let p=document.createElement('p');p.textContent=txt;pp28.chip(p,k);el('days').append(p)}
 if(m===ist().slice(0,7)){el('countP').textContent=rows.length?present:'–';el('hours').textContent=complete?Math.floor(total/60)+'h '+total%60+'m':'–'}}
function advanced(p){
 let uid=p.uid,notice=el('notice')
 el('initial').textContent=p.full_name.slice(0,1);el('person').textContent=p.full_name;el('job').textContent=p.emp+' · '+p.department
 el('when').value=ist();openTab('home')
 async function act(btn,fn){
 btn.disabled=true;notice.textContent='Please wait…'
 try{notice.textContent=await fn()||''}catch{notice.textContent='Could not confirm. Check your details and refresh.'}finally{btn.disabled=false}}
 function action(parent,name,fn){let b=document.createElement('button');b.textContent=name;b.onclick=()=>act(b,fn);parent.append(b)}
if(p.apply_ok){
 let panel=document.createElement('section')
 panel.innerHTML=`<h2>Mobile punch · IST</h2><p>Optional one-time location. On send, your time, approximate coordinates (3 decimals) and accuracy are stored in an HR helpdesk request for review. No background tracking. Use Fix punch if unavailable.</p><label>Punch<select id="gpsMode"><option>IN</option><option>OUT</option><option>OUT · previous night shift</option></select></label><button id="gpsFind">Preview current location</button><p role="status" id="gpsInfo"></p><button hidden id="gpsSend">Send to HR</button>`
 el('time').prepend(panel)
 let candidate=null,seq=0
 function clearGPS(){candidate=null;seq++;el('gpsSend').hidden=true;el('gpsInfo').textContent=''}
 el('gpsMode').onchange=clearGPS
 el('gpsFind').onclick=()=>{
 clearGPS();let n=seq,info=el('gpsInfo')
 if(!navigator.geolocation){info.textContent='Location unavailable. Use Fix punch.';return}
 info.textContent='Locating…'
 navigator.geolocation.getCurrentPosition(pos=>{
 if(n!==seq)return
 let {latitude,longitude,accuracy}=pos.coords,mode=el('gpsMode').selectedIndex
 let time=new Date(Date.now()+19800000).toISOString(),day=mode===2?new Date(Date.parse(time)-86400000).toISOString().slice(0,10):time.slice(0,10)
 let note='[GPS '+(mode?'OUT':'IN')+' '+time.slice(11,16)+(mode===2?'+1':'')+'] '+latitude.toFixed(3)+', '+longitude.toFixed(3)+' · device accuracy '+Math.ceil(accuracy)+' m'
 candidate={day,note,ts:Date.now()};info.textContent='Shift date '+day+' · '+note;el('gpsSend').hidden=false
 },()=>{if(n===seq)info.textContent='Could not get location. Check permission or use Fix punch.'},{enableHighAccuracy:true,maximumAge:0,timeout:15000})}
 el('gpsSend').onclick=()=>act(el('gpsSend'),async()=>{
 let c=candidate
 if(!c||Date.now()-c.ts>60000){clearGPS();return 'Preview expired. Capture again.'}
 if(!confirm('Share with HR? '+c.day+' '+c.note))return 'Cancelled'
 clearGPS()
 await request(deskApi,{staff:uid,kind:'HR helpdesk',day:c.day,note:c.note})
 el('gpsInfo').textContent='Sent for HR review. Check Requests for status.'
 await records();return 'GPS punch submitted'})}

 async function file(r){
 let [row]=await request(deskApi+'?select=filedata&id=eq.'+r.id+'&staff=eq.'+uid)
 return row.filedata}
 const card=document.createElement('div')
 el('balances').before(card)
 const label=document.createElement('h3')
 label.textContent='Previously published by HR'
 card.after(label)
 let count27=0
 async function sync27(){
 const my=++count27
 card.textContent='Checking annual leave…'
 el('bal').textContent='…'
 try{
 const info=await request('/rest/v1/rpc/pp_balance27',{})
 if(my!==count27)return
 if(!info||!Array.isArray(info.rows)||info.rows.length!==4)throw Error()
 const heading=document.createElement('h3')
 heading.textContent=info.year+' · Leave balance in days'
 card.replaceChildren(heading)
 const summary=[]
 for(const {kind,opening,posted,used} of info.rows.filter(x=>x.kind!=="EL")){
 const days=opening===null?'Not set':Math.round((opening+posted-used)*100)/100
 if(opening!==null)summary.push(kind+' '+days)
 const entry=document.createElement('div');entry.className='entry'
 const title=document.createElement('strong')
 title.textContent=kind+' · '+(opening===null?'Verify opening with HR':days+' remaining')
 entry.append(title,document.createElement('br'),'Opening '+(opening??'–')+'  +  Credits '+posted+'  −  Approved '+used)
 card.append(entry)
 }
 el('bal').textContent=summary.join(' · ')||'Check with HR'
 const foot=document.createElement('p')
 foot.textContent='Includes approved future leave. Unpaid leave is excluded.'
 card.append(foot)
 }catch{if(my===count27){el('bal').textContent='Unavailable';card.textContent='Balance unavailable. Refresh or contact HR.'}}
 }
 for(const b of document.querySelectorAll('[data-open="leave"],[data-open="home"]'))b.addEventListener('click',sync27)
 const reload=document.createElement('button')
 reload.type='button';reload.textContent='Refresh balance';reload.onclick=sync27;card.after(reload)
 sync27()
 async function records(){
 let all=await request(deskApi+'?select=id,staff,kind,day,note,stage,manager,hod,reply,trail,created&order=created.desc')
 pubs=all.filter(x=>x.stage==='Published'&&x.staff===uid)
 let ids=['tickets','roster','news','bio','docs','balances']
 for(let id of ids)el(id).replaceChildren()
 el('avatar').hidden=true;el('initial').hidden=false
 label.hidden=!pubs.some(x=>['Leave balance','Comp off balance','Comp off used'].includes(x.kind))
 openCount=0
 for(let r of all){
 let mine=r.staff===uid,pub=r.stage==='Published',dest=!pub?'tickets':['Shift','Holiday','Weekly off'].includes(r.kind)?'roster':['Leave balance','Comp off balance','Comp off used'].includes(r.kind)?'balances':['Photo','Qualification','Experience','Personal details'].includes(r.kind)?'bio':['Appointment letter','Confirmation letter','Form 16','CTC','Increment'].includes(r.kind)?'docs':'news'
 let row=document.createElement('div');row.className='entry';el(dest).append(row)
 row.textContent=r.kind+' · '+r.day+'\n'+r.note
 if(pub){
 if(r.kind==='Photo'){let img=await file(r);if(/^data:image\/(jpeg|png);base64,/.test(img)){el('avatar').src=img;el('avatar').hidden=false;el('initial').hidden=true}}
 if(['Appointment letter','Confirmation letter','Form 16'].includes(r.kind))action(row,'Download PDF',async()=>{
 let raw=await file(r),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([Uint8Array.from(atob(raw),x=>x.charCodeAt(0))],{type:'application/pdf'}));a.download=r.kind+'-'+r.day+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)})
 continue}
 row.textContent+='\n#'+r.id.slice(0,8)+' · '+(r.reply||'');pp28.chip(row,r.stage);pp28.timeline(row,r)
 if(mine&&['Submitted','Manager','HOD','HR','Final review'].includes(r.stage))openCount++
 let options=mine&&r.stage==='Submitted'?['Withdrawn']:r.stage==='Manager'&&r.manager===uid?['HOD','Declined']:r.stage==='HOD'&&r.hod===uid?['HR','Declined']:[]
 for(let stage of options)action(row,stage==='Withdrawn'?'Withdraw':stage==='Declined'?'Decline':'Forward to '+stage,async()=>{
 if(!confirm('Change request to '+stage+'?'))return
 let result=await request(deskApi+'?id=eq.'+r.id+'&stage=eq.'+r.stage,{stage},'PATCH')
 if(!result.length)throw Error();await records();return 'Updated'})}
 for(let id of ids)if(!el(id).childNodes.length)el(id).textContent=id==='tickets'?'No requests yet.':'Nothing published yet.'
 el('pending').textContent=openCount+leaveCount
 el('month').onchange()}
 el('ticket').onsubmit=e=>{
 e.preventDefault();let kind=el('service').value,note=el('why').value.trim(),day=el('when').value
 if(!note)return alert('Enter a reason.')
 let service=kind
 if(kind==='Gate pass'){
 let min=passMinutes();if(!(min>0))return alert('Enter valid start and finish times.')
 note='[Gate pass | '+el('pass13').value+' | '+el('from13').value+' - '+el('to13').value+' | '+min+' min] '+note;kind='Outdoor duty'
 }else if(kind==='Punch correction'){
 let m=el('mode13').value,a=m==='OUT'?'':el('in13').value,b=m==='IN'?'':el('out13').value,next=b&&el('day13').selectedIndex===1
 if(day>ist()||m!=='OUT'&&!a||m!=='IN'&&!b||a&&b&&(a===b||(b<a)!==!!next))return alert('Check date, punch times and overnight option.')
 note='['+m+' '+[a,b+(next?' +1':'')].filter(Boolean).join(' to ')+'] '+note
 }else if(kind==='Extra work'){kind='HR helpdesk';note='[Extra work payment review] '+note}
 if(note.length>900)return alert('Please shorten your reason.')
 if(!confirm('Send '+service+' dated '+day+' to HR?'))return
 act(e.target.querySelector('button'),async()=>{await request(deskApi,{staff:uid,day,note,kind});el('why').value='';for(let k of ['in13','out13','from13','to13'])el(k).value='';swap13();await records();return 'Request submitted'})}
 el('password').onsubmit=e=>{
 e.preventDefault();act(e.target.querySelector('button'),async()=>{
 try{
 let s=await request('/auth/v1/token?grant_type=password',{email:p.email,password:el('current').value})
 if(s.user.id!==uid)throw Error()
 token=s.access_token;await request('/auth/v1/user',{password:el('fresh').value},'PUT')
 alert('Password changed. Sign in again.');end()
 }finally{e.target.reset()}})}
 let base=el('reloadEss').onclick
 el('reloadEss').onclick=()=>act(el('reloadEss'),async()=>{await base();await Promise.all([records(),sync27()])})
 records().catch(()=>notice.textContent='Updates unavailable. Refresh records.')
}

el('service').addEventListener('change',()=>{
 if(el('service').value==='Outdoor duty'){
 const day=el('when').value
 el('kind').value='OD';el('kind').dispatchEvent(new Event('change'))
 el('since').value=day;el('until').value=day
 openTab('leave');el('kind').focus()
 el('service').selectedIndex=0;swap13()
 }
})
