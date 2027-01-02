;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='compliance42';hub.hidden=true
const nav42=btn(menu,'Compliance & Audit',open);nav42.dataset.tab=hub.id
btn(home,'Open Compliance & Audit',()=>nav42.click())
mk(document.head,'style',`
#compliance42 .hero42{background:linear-gradient(118deg,#12424b,#087a6d);color:#fff;padding:24px;border-radius:16px;margin-bottom:16px}
#compliance42 .hero42 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#compliance42 .hero42 p{color:#d4eeeb;margin:0;max-width:720px}
#compliance42 .metrics42{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#compliance42 .metric42{border:1px solid #d7e4e8;border-top:4px solid #0d9488;border-radius:14px;background:white;padding:15px;min-width:0}
#compliance42 .metric42 b{display:block;font-size:27px;color:#12424a;font-variant-numeric:tabular-nums}
#compliance42 .row42{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}#compliance42 .row42 button[aria-pressed=true]{background:#076a63;color:white}
#compliance42 .row42 input,#compliance42 .row42 select{max-width:100%;min-width:0}
#compliance42 .form42{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px}
#compliance42 .form42 label{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:13px}
#compliance42 .form42 input,#compliance42 .form42 select,#compliance42 .form42 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}
#compliance42 textarea{min-height:75px;border:1px solid #dbe4e8;padding:9px;border-radius:8px}
#compliance42 .sheet42{overflow:auto;max-height:65vh;margin:12px 0;border:1px solid #dbe5e9;border-radius:10px}
#compliance42 td,#compliance42 th{padding:10px;text-align:left;vertical-align:top}
#compliance42 th{position:sticky;top:0;background:#12424b;color:white;white-space:nowrap}
#compliance42 td{min-width:90px;max-width:250px;overflow-wrap:anywhere;white-space:normal}
#compliance42 .pill42{display:inline-block;border-radius:20px;padding:5px 9px;color:#865812;background:#fff1d3;font-weight:600;font-size:12px}
#compliance42 .pill42.ok{background:#def5e9;color:#12664e}#compliance42 .pill42.off{background:#e9edf1;color:#536676}#compliance42 .pill42.gap{background:#ffe6dc;color:#99401c}
#compliance42 .notice42{padding:12px;border-radius:10px;background:#e4f5f1;color:#28564f}
@media(max-width:650px){#compliance42 .metrics42{grid-template-columns:1fr 1fr}#compliance42 .hero42{padding:18px}#compliance42 .metric42{padding:12px}}
@media print{body.auditPrint42 *{visibility:hidden!important}body.auditPrint42 #print42,body.auditPrint42 #print42 *{visibility:visible!important}body.auditPrint42 #print42{display:block!important;position:absolute;inset:0;background:white;color:black;font-size:11px;width:100%}body.auditPrint42 #print42 table{width:100%;border-collapse:collapse}body.auditPrint42 #print42 th,body.auditPrint42 #print42 td{border:1px solid #cbd5e1;padding:6px;text-align:left}}
`)
const esc=x=>String(x??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function file(rows,title,doc){
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',x='http://schemas.openxmlformats.org/spreadsheetml/2006/main',w='http://schemas.openxmlformats.org/wordprocessingml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pack='http://schemas.openxmlformats.org/package/2006/relationships'
 const fs={},types=[];const put=(path,v,type)=>{fs[path]=fflate.strToU8(xml+v);if(type)types.push('<Override PartName="/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.'+type+'+xml"/>')}
 const links=(target,kind)=>'<Relationships xmlns="'+pack+'"><Relationship Id="rId1" Type="'+rel+'/'+kind+'" Target="'+target+'"/></Relationships>'
 put('_rels/.rels',links(doc?'word/document.xml':'xl/workbook.xml','officeDocument'))
 if(doc){
 const para=v=>'<w:p><w:r><w:t xml:space="preserve">'+esc(v)+'</w:t></w:r></w:p>'
 put('word/document.xml','<w:document xmlns:w="'+w+'"><w:body>'+para('PEOPLEPRO · CONFIDENTIAL')+para(title)+para(today())+'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:insideH w:val="single" w:sz="4" w:color="D6E4E8"/><w:insideV w:val="single" w:sz="4" w:color="D6E4E8"/></w:tblBorders></w:tblPr>'+rows.map((r,i)=>'<w:tr>'+(i?'':'<w:trPr><w:tblHeader/></w:trPr>')+r.map(v=>'<w:tc>'+para(v)+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl><w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:left="700" w:right="700" w:top="700" w:bottom="700"/></w:sectPr></w:body></w:document>','wordprocessingml.document.main')
 }else{
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Compliance" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links('worksheets/sheet1.xml','worksheet'))
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" '+(typeof v==='number'&&Number.isFinite(v)?'><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types.join('')+'</Types>')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync(fs)],{type:'application/vnd.openxmlformats-officedocument.'+(doc?'wordprocessingml.document':'spreadsheetml.sheet')}));a.download='PeoplePro-'+title+(doc?'.docx':'.xlsx');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function printReport(rows,title){
 const p=mk(document.body,'div');p.id='print42';p.style.display='none';mk(p,'h1',title);mk(p,'p','PeoplePro HRMS · Confidential · '+today())
 const t=mk(p,'table');rows.forEach((r,i)=>{const tr=mk(t,'tr');r.forEach(x=>mk(tr,i===0?'th':'td',x))})
 document.body.classList.add('auditPrint42');const clean=()=>{p.remove();document.body.classList.remove('auditPrint42')};window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch{clean()}
}
const hero=mk(hub,'div','','hero42');mk(hero,'h1','Compliance & audit centre');mk(hero,'p','Maintain a verified obligations calendar, audit programme, observations and corrective action evidence. Dates and applicability are confirmed manually.')
const metrics=mk(hub,'div','','metrics42'),tabs=mk(hub,'div','','row42'),page=mk(hub,'div'),feedback=mk(hub,'p','','notice42')
const views=['Compliance calendar','Audit programme','Observations & CAPA','Activity log'],keys=['obligations','audits','actions','history']
const st={view:0,edit:null,q:'',status:''},str=(x,n=180)=>String(x??'').trim().slice(0,n),stamp=()=>new Date().toISOString(),uuid=()=>crypto.randomUUID()
const categories=['Labour / HR','Payroll / statutory','GMP / Quality','EHS','Training','Data privacy','Other'],obStatuses=['Verification needed','Verified / open','Submitted','Closed / verified','Not applicable'],auditStatuses=['Planned','In progress','Completed','Cancelled'],actStatuses=['Open','Action in progress','Awaiting verification','Closed / verified','Cancelled']
function model(){const r=data.compliance42;if(r===undefined)return Object.fromEntries(keys.map(k=>[k,[]]));if(!r||typeof r!=='object'||keys.some(k=>!Array.isArray(r[k])||r[k].some(x=>!x||typeof x!=='object')))return null;return r}
const done=(k,s)=>({obligations:['Closed / verified','Not applicable'],audits:['Completed','Cancelled'],actions:['Closed / verified','Cancelled']})[k]?.includes(s)
function open(){for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav42);for(const s of root.querySelectorAll('section'))s.hidden=s!==hub;st.edit=null;st.q='';st.status='';draw();window.scrollTo(0,0)}
function select(n,opts,v){for(const o of opts){const a=Array.isArray(o)?o:[o,o];n.add(new Option(a[1],a[0]))}n.value=v??''}
function field(p,label,name,type,value='',opts=[],required=false){const l=mk(p,'label',label),n=mk(l,type==='select'?'select':type==='textarea'?'textarea':'input');n.name=name;n.required=required;n.setAttribute('aria-label',label);if(type==='select')select(n,opts,value);else{if(type!=='textarea')n.type=type;n.value=value??'';if(['text','textarea','url'].includes(type))n.maxLength=type==='textarea'?1500:400}return n}
function form(title,handler){const panel=mk(page,'div','','panel');mk(panel,'h2',title);const f=mk(panel,'form'),fields=mk(f,'div','','form42'),bar=mk(f,'div','','row42'),s=mk(bar,'button','Save','primary');s.type='submit';btn(bar,'Cancel',()=>{st.edit=null;draw()});f.onsubmit=async e=>{e.preventDefault();s.disabled=true;try{await handler(Object.fromEntries(new FormData(f)))}catch{feedback.textContent='Save failed. Check the entries.'}finally{s.disabled=false}};return fields}
async function saveRow(k,e,v,activity){const r=model();if(!r)return alert('Invalid compliance data. No changes made.');const row={...v,id:e.id||uuid(),created:e.created||stamp(),updated:stamp()};data.compliance42={...r,[k]:[...r[k].filter(x=>x.id!==row.id),row],history:[...r.history,{at:stamp(),action:activity,ref:row.id}]};const old=rev;await save();if(rev!==old+1)return;st.edit=null;draw();feedback.textContent='Saved · '+activity}
function table(head,rows,title,k,index){const filtered=rows.filter(o=>JSON.stringify(o.values).toLowerCase().includes(st.q.toLowerCase())&&(!st.status||o.values.includes(st.status))),values=[head,...filtered.map(x=>x.values)],panel=mk(page,'div','','panel'),bar=mk(panel,'div','','row42');
 btn(bar,'Excel XLSX',()=>file(values,title,false));btn(bar,'Word',()=>file(values,title,true));btn(bar,'CSV',()=>csvOut('PeoplePro-'+title,values));btn(bar,'Print / PDF',()=>printReport(values,title))
 if(!filtered.length){mk(panel,'p','No matching records.');return}
 const t=mk(mk(panel,'div','','sheet42'),'table'),tr=mk(mk(t,'thead'),'tr');head.forEach(x=>mk(tr,'th',x));if(k!=='history')mk(tr,'th','Action');filtered.forEach(o=>{const rr=mk(t,'tr');o.values.forEach((v,i)=>{const td=mk(rr,'td');if(i===index||v==='Overdue'||v==='Unverified')mk(td,'span',v,'pill42 '+(done(k,v)?'ok':v==='Overdue'||v==='Unverified'?'gap':''));else td.textContent=v});if(k!=='history'){const td=mk(rr,'td');if(done(k,o.values[index]))mk(td,'span','Final record');else btn(td,'Open',()=>{st.edit=o.id;draw()})}})
}
function deadline(k,x){return done(k,x.status)?'—':k==='obligations'&&x.status==='Verification needed'?'Unverified':x.due&&x.due<today()?'Overdue':'—'}
function draw(){page.replaceChildren();metrics.replaceChildren();tabs.replaceChildren();feedback.textContent='';const r=model();if(!r){feedback.textContent='Invalid compliance records. No changes made.';return}
for(const [name,n] of [['Needs date verification',r.obligations.filter(x=>x.status==='Verification needed').length],['Verified overdue items',r.obligations.filter(x=>deadline('obligations',x)==='Overdue').length],['Open audits',r.audits.filter(x=>!done('audits',x.status)).length],['Overdue CAPA',r.actions.filter(x=>deadline('actions',x)==='Overdue').length]]){const c=mk(metrics,'div','','metric42');mk(c,'b',n);mk(c,'span',name)}
views.forEach((name,i)=>{const b=btn(tabs,name,()=>{st.view=i;st.edit=null;st.q='';st.status='';draw()});b.setAttribute('aria-pressed',String(st.view===i))})
const k=keys[st.view],e=st.edit==='new'?{}:st.edit?r[k].find(x=>x.id===st.edit):null
if(k!=='history'){const bar=mk(page,'div','','row42');btn(bar,'+ Add '+['obligation','audit','observation'][st.view],()=>{st.edit='new';draw()},'primary');const q=mk(bar,'input');q.type='search';q.placeholder='Search current records';q.setAttribute('aria-label','Search compliance records');q.value=st.q;q.onchange=()=>{st.q=q.value;draw()};const filt=mk(bar,'select');filt.setAttribute('aria-label','Compliance status filter');select(filt,[['','All statuses'],...[obStatuses,auditStatuses,actStatuses][st.view]],st.status);filt.onchange=()=>{st.status=filt.value;draw()}}
if(e&&!done(k,e.status)){
if(k==='obligations'){
const f=form('Compliance obligation',async v=>{
if(!str(v.title)||!categories.includes(v.category)||!str(v.unit)||!str(v.owner)||!obStatuses.includes(v.status)||v.due&&!validDate(v.due))return alert('Enter requirement, unit, owner and valid date if known.')
if(v.sourceUrl&&!/^https:\/\/[^\s]+$/i.test(v.sourceUrl))return alert('Use an HTTPS source URL only.')
if(v.status!=='Verification needed'&&(!str(v.source)||!str(v.verifier)||!validDate(v.verified)||v.verified>today()||v.status!=='Not applicable'&&!validDate(v.due)))return alert('Confirm authoritative source reference, verifier, verification date and due date where applicable.')
if(['Submitted','Closed / verified','Not applicable'].includes(v.status)&&!str(v.evidence))return alert('Enter submission, closure or applicability decision evidence.')
await saveRow(k,e,{title:str(v.title),category:v.category,unit:str(v.unit),period:str(v.period),due:v.due,owner:str(v.owner),source:str(v.source,400),sourceUrl:str(v.sourceUrl,400),verifier:str(v.verifier),verified:v.verified,status:v.status,evidence:str(v.evidence,400),notes:str(v.notes,1500)},'Obligation '+v.status.toLowerCase())
})
field(f,'Requirement / obligation','title','text',e.title,[],true);field(f,'Category','category','select',e.category||'Labour / HR',categories,true);field(f,'Company / unit / location','unit','text',e.unit,[],true);field(f,'Period / frequency','period','text',e.period);field(f,'Due date','due','date',e.due);field(f,'Responsible person','owner','text',e.owner,[],true);field(f,'Official or controlled source reference','source','text',e.source);field(f,'Source URL (optional HTTPS)','sourceUrl','url',e.sourceUrl);field(f,'Verified by','verifier','text',e.verifier);field(f,'Verified date','verified','date',e.verified);field(f,'Obligation status','status','select',e.status||'Verification needed',obStatuses,true);field(f,'Submission / closure evidence','evidence','text',e.evidence);field(f,'Applicability / notes','notes','textarea',e.notes)
}else if(k==='audits'){
const f=form('Audit programme',async v=>{
if(!str(v.title)||!str(v.unit)||!str(v.lead)||!validDate(v.start)||!validDate(v.due)||v.due<v.start||!auditStatuses.includes(v.status))return alert('Enter audit, unit, lead and valid start/end dates.')
if(v.status==='Completed'&&(!str(v.reference)||!str(v.reviewer)||!validDate(v.completed)||v.completed<v.start||v.completed>today()))return alert('Completed audit requires report reference, reviewer and completion date.')
await saveRow(k,e,{title:str(v.title),type:v.type,unit:str(v.unit),lead:str(v.lead),start:v.start,due:v.due,scope:str(v.scope,1500),status:v.status,reference:str(v.reference,400),reviewer:str(v.reviewer),completed:v.completed},'Audit '+v.status.toLowerCase())
})
field(f,'Audit title','title','text',e.title,[],true);field(f,'Audit type','type','select',e.type||'Internal',['Internal','Customer','Regulatory','Supplier','Other'],true);field(f,'Company / unit','unit','text',e.unit,[],true);field(f,'Audit lead','lead','text',e.lead,[],true);field(f,'Start date','start','date',e.start||today(),[],true);field(f,'Planned end date','due','date',e.due,[],true);field(f,'Audit scope / controlled reference','scope','textarea',e.scope);field(f,'Audit status','status','select',e.status||'Planned',auditStatuses,true);field(f,'Audit report reference','reference','text',e.reference);field(f,'Report reviewed by','reviewer','text',e.reviewer);field(f,'Completion date','completed','date',e.completed)
}else if(k==='actions'){
const f=form('Observation and CAPA',async v=>{
const a=r.audits.find(x=>x.id===v.audit)
if(!a||a.status==='Cancelled'&&!e.id||!str(v.observation)||!str(v.owner)||!validDate(v.due)||!actStatuses.includes(v.status))return alert('Enter linked audit, observation, responsible person and due date.')
if(['Awaiting verification','Closed / verified'].includes(v.status)&&(!str(v.cause)||!str(v.corrective)||!str(v.evidence)))return alert('Enter root cause, corrective action and implementation evidence before verification.')
if(v.status==='Closed / verified'&&(e.status!=='Awaiting verification'||!str(v.verifier)||!validDate(v.verified)||v.verified>today()||!str(v.effectiveness)||str(v.verifier).toLowerCase()===str(v.owner).toLowerCase()))return alert('Save awaiting verification first. Enter effectiveness evidence, date and a verifier distinct from the action owner.')
await saveRow(k,e,{audit:v.audit,observation:str(v.observation,1500),severity:v.severity,owner:str(v.owner),due:v.due,cause:str(v.cause,1500),corrective:str(v.corrective,1500),preventive:str(v.preventive,1500),evidence:str(v.evidence,400),verifier:str(v.verifier),verified:v.verified,effectiveness:str(v.effectiveness,1500),status:v.status},'CAPA '+v.status.toLowerCase())
})
field(f,'Linked audit','audit','select',e.audit||'',[['','Select audit'],...r.audits.filter(x=>x.status!=='Cancelled'||x.id===e.audit).map(x=>[x.id,x.title])],true);field(f,'Observation / finding','observation','textarea',e.observation,[],true);field(f,'Severity (recorded by reviewer)','severity','select',e.severity||'Not assessed',['Not assessed','Critical','Major','Minor','Opportunity'],true);field(f,'Responsible person','owner','text',e.owner,[],true);field(f,'Action due date','due','date',e.due,[],true);field(f,'Root cause','cause','textarea',e.cause);field(f,'Corrective action','corrective','textarea',e.corrective);field(f,'Preventive action','preventive','textarea',e.preventive);field(f,'Implementation evidence reference','evidence','text',e.evidence);field(f,'CAPA status','status','select',e.status||'Open',actStatuses,true);field(f,'Effectiveness verifier','verifier','text',e.verifier);field(f,'Verification date','verified','date',e.verified);field(f,'Effectiveness evidence','effectiveness','textarea',e.effectiveness)
}}
if(k==='obligations')table(['Requirement','Category','Company / unit','Period','Due','Owner','Source ref','Source URL','Verifier','Verified date','Status','Evidence','Deadline'],r[k].map(x=>({id:x.id,values:[x.title,x.category,x.unit,x.period,x.due,x.owner,x.source,x.sourceUrl,x.verifier,x.verified,x.status,x.evidence,deadline(k,x)]})),'Compliance-calendar',k,10)
if(k==='audits')table(['Audit','Type','Unit','Lead','Start','End','Status','Report ref','Reviewer','Completed','Open CAPA'],r[k].map(x=>({id:x.id,values:[x.title,x.type,x.unit,x.lead,x.start,x.due,x.status,x.reference,x.reviewer,x.completed,r.actions.filter(a=>a.audit===x.id&&!done('actions',a.status)).length]})),'Audit-programme',k,6)
if(k==='actions')table(['Audit','Observation','Severity','Owner','Due','Status','Root cause','Corrective','Preventive','Evidence','Verifier','Verified date','Effectiveness evidence','Deadline'],r[k].map(x=>({id:x.id,values:[r.audits.find(a=>a.id===x.audit)?.title||'Missing audit',x.observation,x.severity,x.owner,x.due,x.status,x.cause,x.corrective,x.preventive,x.evidence,x.verifier,x.verified,x.effectiveness,deadline(k,x)]})),'Audit-CAPA',k,5)
if(k==='history')table(['Time UTC','Activity','Record ID'],r[k].slice().reverse().map(x=>({id:x.ref,values:[x.at,x.action,x.ref]})),'Compliance-activity',k,-1)
if(!st.edit)feedback.textContent='Owner pilot. No statutory dates are preloaded or asserted as law. Reference evidence only, not controlled-document storage or a validated quality management system. Verify applicability and closure independently.'
}
})()
