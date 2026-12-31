;(()=>{
'use strict'
const owner=!!document.getElementById('loans23')
function item(parent,k,text='',cls=''){const el=document.createElement(k);el.className=cls;el.textContent=text;parent.append(el);return el}
const wrap=item(document.getElementById(owner?'loans23':'me'),owner?'div':'section','','panel')
item(wrap,'h2',owner?'Private requests':'Tax declaration & loan request')
item(wrap,'p',owner?'Only reviewed here. Register a recovery separately after authorisation and disbursement. No automatic TDS, payment or salary change.':'Only you and the verified owner can view your submission in this portal. Do not enter PAN, bank details or document numbers. This is an internal declaration, not a tax return.','muted')
const rpc=(op,args={})=>request('/rest/v1/rpc/pp_private23',{op,args})
function btn(p,t,fn){let b=item(p,'button',t,'secondary');b.type='button';b.onclick=fn;b.style.margin='5px 4px';return b}
function field(p,label,type='number'){
 let el=item(item(p,'label',label),type==='select'?'select':'input');el.required=true;el.style.cssText='display:block;width:100%;margin:6px 0 12px'
 if(type!=='select')el.type=type
 if(type==='number'){el.min=0;el.max=99999999;el.step='.01';el.value=0}
 return el}
let msg=item(wrap,'p');msg.setAttribute('role','status')
let list=item(wrap,'div')
const names={regime:'Regime preference',salary:'Previous employer salary',tds:'Previous TDS',rent:'Annual rent',invest:'Investments',medical:'Medical insurance',interest:'Housing loan interest',other:'Other income',amount:'Requested amount',emi:'Monthly recovery proposed'}
function form23(p){
 if(!p.apply_ok){item(wrap,'p','New requests are disabled.');return}
 let f=item(wrap,'form');f.autocomplete='off'
 let type=field(f,'Request type','select'),fields=item(f,'div')
 for(let s of ['Tax declaration','Loan','Salary advance'])type.add(new Option(s))
 let period,controls
 function build(){
 fields.replaceChildren();controls={}
 let d=new Date(Date.now()+19800000),year=d.getUTCFullYear()-(d.getUTCMonth()<3?1:0)
 if(!type.selectedIndex){
 period=field(fields,'Financial year','select')
 for(let y of [year,year+1,year-1])period.add(new Option(y+'-'+String(y+1).slice(2),y))
 controls.regime=field(fields,names.regime,'select')
 for(let v of ['New','Old','Undecided'])controls.regime.add(new Option(v))
 item(fields,'p','Annual amounts in INR. Enter zero where not applicable. A revised submission keeps earlier versions for review.')
 for(let k of ['salary','tds','rent','invest','medical','interest','other'])controls[k]=field(fields,names[k]+' ₹')
 }else{
 period=field(fields,'Requested month','month');period.value=d.toISOString().slice(0,7)
 for(let k of ['amount','emi']){let n=controls[k]=field(fields,names[k]+' ₹');n.value='';n.min='.01'}
 }}
 type.onchange=build;build()
 let send=item(f,'button','Submit privately','primary')
 f.onsubmit=async ev=>{
 ev.preventDefault()
 let values=Object.fromEntries(Object.entries(controls).map(([k,n])=>[k,k==='regime'?n.value:Number(n.value)]))
 if(values.emi>values.amount)return msg.textContent='Recovery cannot exceed the request.'
 if(!confirm('Submit '+type.value+' for '+period.value+' to the owner for review?'))return
 f.inert=true
 try{await rpc('submit',{kind:type.value,period:period.value,details:values});build();await load();msg.textContent='Submitted for review.'}
 catch{msg.textContent='Submission not confirmed. Refresh your history before retrying. Check for duplicate pending requests.'}
 finally{f.inert=false}}
 wrap.insertBefore(f,msg)}
async function load(){
 list.replaceChildren();msg.textContent='Loading…'
 try{
 let entries=await rpc(owner?'owner':'mine')
 msg.textContent=entries.length+' submissions · newest first'
 for(let r of entries){
 let card=item(list,'details');card.style.cssText='padding:12px;margin:8px 0;background:#edf6f6;color:#163346;border-radius:10px;overflow-wrap:anywhere'
 item(card,'summary',(owner?r.emp+' · ':'')+r.kind+' · '+r.period+' · '+r.state)
 item(card,'p',new Date(r.created).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})+' IST')
 for(let [k,v] of Object.entries(r.details))item(card,'p',names[k]+' · '+(k==='regime'?v:'₹'+v.toLocaleString('en-IN')))
 if(owner&&r.state==='Submitted')for(let decision of ['Reviewed','Needs revision'])btn(card,decision,async()=>{
 if(!confirm('Mark '+r.emp+' · '+r.kind+' · '+r.period+' as '+decision+'? This does not authorise payment.'))return
 card.inert=true
 try{await rpc('review',{id:r.id,state:decision});await load()}catch{msg.textContent='Refresh to verify the decision.'}finally{card.inert=false}})
 }
 }catch{msg.textContent='Private requests unavailable. Check your access and refresh.'}}
btn(wrap,'Refresh private requests',load)
if(owner)nav('loans23').addEventListener('click',load)
else{wrap.hidden=true;document.addEventListener('staff23',ev=>{wrap.hidden=false;form23(ev.detail)},{once:true});document.querySelector('[data-open="me"]').addEventListener('click',load)}
})()
