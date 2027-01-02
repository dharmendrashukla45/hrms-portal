;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='lifecycle38';hub.hidden=true
const nav38=btn(menu,'Employee Lifecycle',open);nav38.dataset.tab=hub.id
btn(home,'Open Employee Lifecycle',()=>nav38.click())
mk(document.head,'style',`
#lifecycle38 .hero38{background:linear-gradient(118deg,#12384b,#087a6d);color:#fff;padding:24px;border-radius:16px;margin-bottom:16px}
#lifecycle38 .hero38 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#lifecycle38 .hero38 p{color:#d4eeeb;margin:0;max-width:720px}
#lifecycle38 .metrics38{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#lifecycle38 .metric38{border:1px solid #d7e4e8;border-top:4px solid #0d9488;border-radius:14px;background:white;padding:15px;min-width:0}
#lifecycle38 .metric38 b{display:block;font-size:27px;color:#12384a;font-variant-numeric:tabular-nums}
#lifecycle38 .row38{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}#lifecycle38 .row38 button[aria-pressed=true]{background:#076a63;color:white}
#lifecycle38 .row38 input,#lifecycle38 .row38 select{max-width:100%;min-width:0}
#lifecycle38 .form38{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px}
#lifecycle38 .form38 label{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:13px}
#lifecycle38 .form38 input,#lifecycle38 .form38 select,#lifecycle38 .form38 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}
#lifecycle38 textarea{min-height:75px;border:1px solid #dbe4e8;padding:9px;border-radius:8px}
#lifecycle38 .sheet38{overflow:auto;max-height:65vh;margin:12px 0;border:1px solid #dbe5e9;border-radius:10px}
#lifecycle38 td,#lifecycle38 th{padding:10px;text-align:left;vertical-align:top}
#lifecycle38 th{position:sticky;top:0;background:#12384b;color:white;white-space:nowrap}
#lifecycle38 td{min-width:90px;max-width:250px;overflow-wrap:anywhere;white-space:normal}
#lifecycle38 .pill38{display:inline-block;border-radius:20px;padding:5px 9px;color:#865812;background:#fff1d3;font-weight:600;font-size:12px}
#lifecycle38 .pill38.ok{background:#def5e9;color:#12664e}#lifecycle38 .pill38.off{background:#e9edf1;color:#536676}#lifecycle38 .pill38.gap{background:#ffe6dc;color:#99401c}
#lifecycle38 .notice38{padding:12px;border-radius:10px;background:#e4f5f1;color:#28564f}
@media(max-width:650px){#lifecycle38 .metrics38{grid-template-columns:1fr 1fr}#lifecycle38 .hero38{padding:18px}#lifecycle38 .metric38{padding:12px}}
@media print{body.lifePrint38 *{visibility:hidden!important}body.lifePrint38 #print38,body.lifePrint38 #print38 *{visibility:visible!important}body.lifePrint38 #print38{display:block!important;position:absolute;inset:0;background:white;color:black;font-size:11px;width:100%}body.lifePrint38 #print38 table{width:100%;border-collapse:collapse}body.lifePrint38 #print38 th,body.lifePrint38 #print38 td{border:1px solid #cbd5e1;padding:6px;text-align:left}}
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
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Lifecycle" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links('worksheets/sheet1.xml','worksheet'))
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" '+(typeof v==='number'&&Number.isFinite(v)?'><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types.join('')+'</Types>')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync(fs)],{type:'application/vnd.openxmlformats-officedocument.'+(doc?'wordprocessingml.document':'spreadsheetml.sheet')}));a.download='PeoplePro-'+title+(doc?'.docx':'.xlsx');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function printReport(rows,title){
 const p=mk(document.body,'div');p.id='print38';p.style.display='none';mk(p,'h1',title);mk(p,'p','PeoplePro HRMS · Confidential · '+today())
 const t=mk(p,'table');rows.forEach((r,i)=>{const tr=mk(t,'tr');r.forEach(x=>mk(tr,i===0?'th':'td',x))})
 document.body.classList.add('lifePrint38');const clean=()=>{p.remove();document.body.classList.remove('lifePrint38')};window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch{clean()}
}
const hero=mk(hub,'div','','hero38');mk(hero,'h1','Employee lifecycle');mk(hero,'p','Track employment changes, assets and department-wise exit clearance without automatically changing the employee master, payroll or login.')
const metrics=mk(hub,'div','','metrics38'),tabs=mk(hub,'div','','row38'),page=mk(hub,'div'),feedback=mk(hub,'p','','notice38')
const views=['Probation & confirmation','Promotion & transfer','Employee assets','Exit & no dues','Activity log']
const keys=['probations','moves','assets','exits','audit'],st={view:0,edit:null,q:'',status:''}
const str=(v,n=180)=>String(v??'').trim().slice(0,n),stamp=()=>new Date().toISOString(),uuid=()=>crypto.randomUUID()
const departments=['HR','Reporting department','IT','Admin / Security','Finance','Stores / Assets','Quality / Documentation']
const stateList=[['Pending review','Extended','Confirmed','Closed without confirmation'],['Draft','Approved','Implemented','Cancelled'],['Issued','Returned','Lost / damaged','Closed by review'],['Open','Clearance in progress','Cleared','Cancelled']]
const employee=id=>data.employees.find(x=>x.id===id)
function emp(id){const e=employee(id);return e?e.id+' · '+e.name:id+' · Not in master'}
function model(){const r=data.lifecycle38;if(r===undefined)return Object.fromEntries(keys.map(k=>[k,[]]));if(!r||typeof r!=='object'||keys.some(k=>!Array.isArray(r[k])||r[k].some(x=>!x||typeof x!=='object')))return null;return r}
function open(){for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav38);for(const s of root.querySelectorAll('section'))s.hidden=s!==hub;st.edit=null;st.q='';st.status='';draw();window.scrollTo(0,0)}
function select(n,opts,val){for(const o of opts){const a=Array.isArray(o)?o:[o,o];n.add(new Option(a[1],a[0]))}n.value=val??''}
function field(p,label,name,type,value='',opts=[],required=false){const l=mk(p,'label',label),n=mk(l,type==='select'?'select':type==='textarea'?'textarea':'input');n.name=name;n.required=required;n.setAttribute('aria-label',label);if(type==='select')select(n,opts,value);else{if(type!=='textarea')n.type=type;n.value=value??'';if(['text','textarea'].includes(type))n.maxLength=type==='textarea'?1000:180}return n}
function staff(f,e){return field(f,'Employee','emp','select',e.emp||'',[['','Select employee'],...data.employees.filter(x=>active(x)||x.id===e.emp).map(x=>[x.id,emp(x.id)])],true)}
function form(title,handler){const panel=mk(page,'div','','panel');mk(panel,'h2',title);const f=mk(panel,'form'),fields=mk(f,'div','','form38'),bar=mk(f,'div','','row38'),s=mk(bar,'button','Save','primary');s.type='submit';btn(bar,'Cancel',()=>{st.edit=null;draw()});f.onsubmit=async e=>{e.preventDefault();s.disabled=true;try{await handler(Object.fromEntries(new FormData(f)))}catch{feedback.textContent='Save failed. Check the fields and try again.'}finally{s.disabled=false}};return fields}
async function saveRow(k,e,v,activity){const r=model();if(!r)return alert('Invalid lifecycle data. No changes made.');const row={...v,id:e.id||uuid(),created:e.created||stamp(),updated:stamp()};data.lifecycle38={...r,[k]:[...r[k].filter(x=>x.id!==row.id),row],audit:[...r.audit,{at:stamp(),action:activity,ref:row.id,emp:row.emp}]};const old=rev;await save();if(rev!==old+1)return;st.edit=null;draw();feedback.textContent='Saved · '+activity}
const terminal=(k,status)=>({probations:['Confirmed','Closed without confirmation'],moves:['Implemented','Cancelled'],assets:['Returned','Closed by review'],exits:['Cleared','Cancelled']})[k]?.includes(status)
function table(head,rows,title,k,index){const filtered=rows.filter(o=>JSON.stringify(o.values).toLowerCase().includes(st.q.toLowerCase())&&(!st.status||o.values.includes(st.status))),values=[head,...filtered.map(x=>x.values)],panel=mk(page,'div','','panel'),bar=mk(panel,'div','','row38');
btn(bar,'Excel XLSX',()=>file(values,title,false));btn(bar,'Word',()=>file(values,title,true));btn(bar,'CSV',()=>csvOut('PeoplePro-'+title,values));btn(bar,'Print / PDF',()=>printReport(values,title))
if(!filtered.length){mk(panel,'p','No matching records.');return}
const t=mk(mk(panel,'div','','sheet38'),'table'),tr=mk(mk(t,'thead'),'tr');head.forEach(x=>mk(tr,'th',x));if(k!=='audit')mk(tr,'th','Action');filtered.forEach(o=>{const r=mk(t,'tr');o.values.forEach((v,i)=>{const cell=mk(r,'td');if(i===index){const ok=['Confirmed','Implemented','Returned','Closed by review','Cleared'].includes(v);mk(cell,'span',v,'pill38 '+(ok?'ok':v==='Cancelled'?'off':''))}else cell.textContent=v});if(k!=='audit'){const td=mk(r,'td');if(terminal(k,o.values[index]))mk(td,'span','Final record');else btn(td,'Open',()=>{st.edit=o.id;draw()})}})
}
const validStaff=(v,e)=>!!employee(v.emp)&&(!e.id||v.emp===e.emp)
function draw(){page.replaceChildren();metrics.replaceChildren();tabs.replaceChildren();feedback.textContent='';const r=model();if(!r){feedback.textContent='Invalid lifecycle records. No changes made.';return}
for(const [name,n] of [['Probation reviews due',r.probations.filter(x=>!terminal('probations',x.status)&&x.due<=today()).length],['Open changes',r.moves.filter(x=>!terminal('moves',x.status)).length],['Assets outstanding',r.assets.filter(x=>!terminal('assets',x.status)).length],['Exits awaiting clearance',r.exits.filter(x=>!terminal('exits',x.status)).length]]){const c=mk(metrics,'div','','metric38');mk(c,'b',n);mk(c,'span',name)}
views.forEach((name,i)=>{const b=btn(tabs,name,()=>{st.view=i;st.edit=null;st.q='';st.status='';draw()});b.setAttribute('aria-pressed',String(st.view===i))})
const k=keys[st.view],e=st.edit==='new'?{}:st.edit?r[k].find(x=>x.id===st.edit):null
if(k!=='audit'){const bar=mk(page,'div','','row38');btn(bar,'+ Add '+['probation review','employment change','asset','exit case'][st.view],()=>{st.edit='new';draw()},'primary');const q=mk(bar,'input');q.type='search';q.placeholder='Search current records';q.setAttribute('aria-label','Search lifecycle records');q.value=st.q;q.onchange=()=>{st.q=q.value;draw()};const filter=mk(bar,'select');filter.setAttribute('aria-label','Lifecycle status filter');select(filter,[['','All statuses'],...stateList[st.view]],st.status);filter.onchange=()=>{st.status=filter.value;draw()}}
if(e&&!terminal(k,e.status)){
if(k==='probations'){
 const f=form('Probation review',async v=>{
 if(!validStaff(v,e)||!validDate(v.start)||!validDate(v.due)||v.due<v.start||!stateList[0].includes(v.status))return alert('Select employee and valid probation dates.')
 if(r.probations.some(x=>x.id!==e.id&&x.emp===v.emp&&!terminal(k,x.status)))return alert('An open probation review already exists for this employee.')
 if(v.status==='Extended'&&(!validDate(v.extended)||v.extended<=v.due||!str(v.reference)||!str(v.reviewer)))return alert('Extension needs a later review date, reviewer and approval reference.')
 if(terminal(k,v.status)&&(!str(v.reference)||!str(v.reviewer)||!validDate(v.decision)||v.decision<v.start||v.decision>today()))return alert('A final decision needs a reviewer, approval reference and valid decision date.')
 await saveRow(k,e,{emp:v.emp,start:v.start,due:v.status==='Extended'?v.extended:v.due,originalDue:e.originalDue||v.due,status:v.status,reviewer:str(v.reviewer),reference:str(v.reference),decision:v.decision,notes:str(v.notes,1000)},'Probation '+v.status.toLowerCase())
 })
 staff(f,e);field(f,'Probation start','start','date',e.start||'',[],true);field(f,'Review due date','due','date',e.due||'',[],true);field(f,'Decision','status','select',e.status||'Pending review',stateList[0],true);field(f,'Extended review date','extended','date');field(f,'Reviewed by','reviewer','text',e.reviewer);field(f,'Approval reference','reference','text',e.reference);field(f,'Decision date','decision','date',e.decision);field(f,'Review notes','notes','textarea',e.notes)
}else if(k==='moves'){
 const f=form('Employment change',async v=>{
 if(!validStaff(v,e)||!['Promotion','Transfer','Designation change','Reporting change'].includes(v.type)||!validDate(v.effective)||!str(v.proposed)||!stateList[1].includes(v.status))return alert('Select employee, employment change, effective date and proposed details.')
 if(['Approved','Implemented'].includes(v.status)&&(!str(v.reference)||!str(v.reviewer)))return alert('Approved changes require authorisation reference and reviewer.')
 if(v.status==='Implemented'&&(e.status!=='Approved'||v.effective>today()||v.effective!==e.effective||v.proposed!==e.proposed||v.type!==e.type||!str(v.implementation)))return alert('Record approval first, retain the approved details, then enter a manual implementation reference after the effective date.')
 await saveRow(k,e,{emp:v.emp,type:v.type,effective:v.effective,prior:str(v.prior),proposed:str(v.proposed),status:v.status,reference:str(v.reference),reviewer:str(v.reviewer),implementation:str(v.implementation),notes:str(v.notes,1000)},'Employment change '+v.status.toLowerCase())
 })
 staff(f,e);field(f,'Change type','type','select',e.type||'Promotion',['Promotion','Transfer','Designation change','Reporting change'],true);field(f,'Effective date','effective','date',e.effective||today(),[],true);field(f,'Current designation / department / reporting','prior','text',e.prior);field(f,'Proposed designation / department / reporting','proposed','text',e.proposed,[],true);field(f,'Status','status','select',e.status||'Draft',stateList[1],true);field(f,'Authorised by','reviewer','text',e.reviewer);field(f,'Approval reference','reference','text',e.reference);field(f,'Manual master-update reference','implementation','text',e.implementation);field(f,'Notes','notes','textarea',e.notes)
}else if(k==='assets'){
 const f=form('Employee asset issue / return',async v=>{
 if(!validStaff(v,e)||!str(v.asset)||!str(v.tag)||!validDate(v.issued)||v.issued>today()||!stateList[2].includes(v.status))return alert('Select employee, asset tag and valid issue date.')
 if(r.assets.some(x=>x.id!==e.id&&x.tag.toLowerCase()===str(v.tag).toLowerCase()&&!terminal(k,x.status)))return alert('Asset tag is already outstanding.')
 if(e.id&&(v.tag!==e.tag||v.asset!==e.asset||v.issued!==e.issued))return alert('Keep original issue details. Record a separate asset issue if needed.')
 if(terminal(k,v.status)&&(!validDate(v.returned)||v.returned<v.issued||v.returned>today()||!str(v.reference)||!str(v.reviewer)))return alert('Asset closure requires closure date, verification reference and reviewer.')
 await saveRow(k,e,{emp:v.emp,asset:str(v.asset),tag:str(v.tag),issued:v.issued,returned:v.returned,status:v.status,reference:str(v.reference),reviewer:str(v.reviewer),notes:str(v.notes,1000)},'Asset '+v.status.toLowerCase())
 })
 staff(f,e);field(f,'Asset description','asset','text',e.asset,[],true);field(f,'Asset tag / serial','tag','text',e.tag,[],true);field(f,'Issue date','issued','date',e.issued||today(),[],true);field(f,'Asset status','status','select',e.status||'Issued',stateList[2],true);field(f,'Return / review closure date','returned','date',e.returned);field(f,'Verified by','reviewer','text',e.reviewer);field(f,'Return / closure reference','reference','text',e.reference);field(f,'Condition / notes','notes','textarea',e.notes)
}else if(k==='exits'){
 const f=form('Exit clearance',async v=>{
 if(!validStaff(v,e)||!validDate(v.lwd)||!str(v.reason)||!stateList[3].includes(v.status))return alert('Select employee, last working date and separation reason.')
 if(r.exits.some(x=>x.id!==e.id&&x.emp===v.emp&&!terminal(k,x.status)))return alert('An open exit case already exists for this employee.')
 const checks=departments.map((dept,i)=>({dept,status:v['d'+i],ref:str(v['r'+i])}))
 if(checks.some(x=>x.status!=='Pending'&&!x.ref))return alert('Each cleared or not-applicable department needs an authorisation reference.')
 if(v.status==='Cleared'&&(checks.some(x=>x.status==='Pending')||r.assets.some(a=>a.emp===v.emp&&!terminal('assets',a.status))||!str(v.reviewer)||!str(v.reference)||v.lwd>today()))return alert('Clearance requires all department decisions, no outstanding assets, final verifier, reference and last working date reached.')
 await saveRow(k,e,{emp:v.emp,lwd:v.lwd,reason:str(v.reason),checks,status:v.status,reviewer:str(v.reviewer),reference:str(v.reference),notes:str(v.notes,1000)},'Exit '+v.status.toLowerCase())
 })
 staff(f,e);field(f,'Last working date','lwd','date',e.lwd||'',[],true);field(f,'Separation reason','reason','select',e.reason||'Resignation',['Resignation','Retirement','End of contract','Other'],true)
 departments.forEach((d,i)=>{const prev=e.checks?.find(x=>x.dept===d)||{};field(f,d+' clearance','d'+i,'select',prev.status||'Pending',['Pending','Cleared','Not applicable'],true);field(f,d+' reference','r'+i,'text',prev.ref)})
 field(f,'Exit status','status','select',e.status||'Open',stateList[3],true);field(f,'Final verified by','reviewer','text',e.reviewer);field(f,'Final no-dues reference','reference','text',e.reference);field(f,'Notes','notes','textarea',e.notes)
}}
if(k==='probations')table(['Employee','Start','Review due','Decision','Reviewer','Approval reference','Decision date','Deadline'],r[k].map(x=>({id:x.id,values:[emp(x.emp),x.start,x.due,x.status,x.reviewer,x.reference,x.decision,!terminal(k,x.status)&&x.due<today()?'Overdue':'—']})),'Probation-reviews',k,3)
if(k==='moves')table(['Employee','Change','Current','Proposed','Effective','Status','Reviewer','Approval','Implementation reference'],r[k].map(x=>({id:x.id,values:[emp(x.emp),x.type,x.prior,x.proposed,x.effective,x.status,x.reviewer,x.reference,x.implementation]})),'Employment-changes',k,5)
if(k==='assets')table(['Employee','Asset','Tag','Issued','Closed date','Status','Verifier','Reference'],r[k].map(x=>({id:x.id,values:[emp(x.emp),x.asset,x.tag,x.issued,x.returned,x.status,x.reviewer,x.reference]})),'Employee-assets',k,5)
if(k==='exits')table(['Employee','Last working','Reason',...departments,'Status','Final verifier','Final reference'],r[k].map(x=>({id:x.id,values:[emp(x.emp),x.lwd,x.reason,...departments.map(d=>{const c=x.checks?.find(y=>y.dept===d);return c?c.status+(c.ref?' · '+c.ref:''):'Pending'}),x.status,x.reviewer,x.reference]})),'Exit-no-dues',k,10)
if(k==='audit')table(['Time UTC','Employee','Activity','Record ID'],r[k].slice().reverse().map(x=>({id:x.ref,values:[x.at,emp(x.emp),x.action,x.ref]})),'Lifecycle-activity',k,-1)
if(!st.edit)feedback.textContent='Owner pilot · Record verified decisions only. Final records are read-only in this screen. Employee status, salary, access, legal notices and F&F must be managed independently.'
}
})()
