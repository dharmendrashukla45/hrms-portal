;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='training37';hub.hidden=true
const nav37=btn(menu,'Training & Skill Matrix',open);nav37.dataset.tab=hub.id
btn(home,'Open Training & Skill Matrix',()=>nav37.click())
mk(document.head,'style',`
#training37 .hero37{background:linear-gradient(118deg,#12384b,#087a6d);color:#fff;padding:24px;border-radius:16px;margin-bottom:16px}
#training37 .hero37 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#training37 .hero37 p{color:#d4eeeb;margin:0;max-width:720px}
#training37 .metrics37{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#training37 .metric37{border:1px solid #d7e4e8;border-top:4px solid #0d9488;border-radius:14px;background:white;padding:15px;min-width:0}
#training37 .metric37 b{display:block;font-size:27px;color:#12374a;font-variant-numeric:tabular-nums}
#training37 .row37{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}#training37 .row37 button[aria-pressed=true]{background:#076a63;color:white}
#training37 .row37 input,#training37 .row37 select{max-width:100%;min-width:0}
#training37 .form37{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px}
#training37 .form37 label{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:13px}
#training37 .form37 input,#training37 .form37 select,#training37 .form37 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}
#training37 textarea{min-height:75px;border:1px solid #dbe4e8;padding:9px;border-radius:8px}
#training37 .sheet37{overflow:auto;max-height:65vh;margin:12px 0;border:1px solid #dbe5e9;border-radius:10px}
#training37 td,#training37 th{padding:10px;text-align:left;vertical-align:top}
#training37 th{position:sticky;top:0;background:#12384b;color:white;white-space:nowrap}
#training37 td{min-width:90px;max-width:250px;overflow-wrap:anywhere;white-space:normal}
#training37 .pill37{display:inline-block;border-radius:20px;padding:5px 9px;color:#865812;background:#fff1d3;font-weight:600;font-size:12px}
#training37 .pill37.ok{background:#def5e9;color:#12664e}#training37 .pill37.off{background:#e9edf1;color:#536676}#training37 .pill37.gap{background:#ffe6dc;color:#99401c}
#training37 .notice37{padding:12px;border-radius:10px;background:#e4f5f1;color:#28564f}
@media(max-width:650px){#training37 .metrics37{grid-template-columns:1fr 1fr}#training37 .hero37{padding:18px}#training37 .metric37{padding:12px}}
@media print{body.trainingPrint37 *{visibility:hidden!important}body.trainingPrint37 #print37,body.trainingPrint37 #print37 *{visibility:visible!important}body.trainingPrint37 #print37{display:block!important;position:absolute;inset:0;background:white;color:black;font-size:11px;width:100%}body.trainingPrint37 #print37 table{width:100%;border-collapse:collapse}body.trainingPrint37 #print37 th,body.trainingPrint37 #print37 td{border:1px solid #cbd5e1;padding:6px;text-align:left}}
`)
const hero=mk(hub,'div','','hero37');mk(hero,'h1','Training & capability');mk(hero,'p','Plan courses, retain training evidence, review competency gaps and track training needs. Owner workspace.')
const metrics=mk(hub,'div','','metrics37'),tabs=mk(hub,'div','','row37'),page=mk(hub,'div'),feedback=mk(hub,'p','','notice37')
const views=['Course library','Training calendar','Employee training records','Skill matrix','TNI action plan','Activity log']
const state={view:0,edit:null,q:'',status:'',preset:null}
const str=(x,n=150)=>String(x??'').trim().slice(0,n),newid=()=>crypto.randomUUID(),stamp=()=>new Date().toISOString()
const cats=['GMP / SOP','Safety / EHS','Induction','Technical','Quality','Behavioural','Other'],sessionStates=['Scheduled','Completed','Cancelled'],recordStates=['Pending','Completed','Not completed'],actionStates=['Planned','In progress','Completed','Cancelled']
const levels=['1 · Awareness','2 · Assisted','3 · Independent','4 · Trainer']
function model(){
 const r=data.training37
 if(!r)return {courses:[],sessions:[],records:[],skills:[],actions:[],audit:[]}
 if(typeof r!=='object'||['courses','sessions','records','skills','actions','audit'].some(k=>!Array.isArray(r[k])||r[k].some(x=>!x||typeof x!=='object')))return null
 return r
}
const find=(k,id)=>model()?.[k].find(x=>x.id===id)
const employee=i=>data.employees.find(e=>e.id===i)
const emp=i=>{const e=employee(i);return e?e.id+' · '+e.name:i+' · Not in current master'}
const course=i=>find('courses',i)?.name||'Missing course'
const sessionName=i=>{const s=find('sessions',i);return s?s.courseName+' · '+s.day+' '+s.time:'Missing session'}
const num=(v,min,max)=>v!==''&&Number.isFinite(+v)&&+v>=min&&+v<=max
const gap=s=>s.actual===''?'Not assessed':Math.max(0,+s.target- +s.actual)
async function persist(k,row,action){
 const r=model();if(!r)return alert('Training data could not be read. No changes made.')
 const old=r[k].find(x=>x.id===row.id),next={...row,created:old?.created||stamp(),updated:stamp()}
 data.training37={...r,[k]:[...r[k].filter(x=>x.id!==next.id),next],audit:[...r.audit,{at:stamp(),action,ref:next.id}]}
 const before=rev;await save();if(rev<=before)return
 state.edit=null;state.preset=null;draw();feedback.textContent='Saved · '+action
}
function open(){
 for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav37)
 for(const s of root.querySelectorAll('section'))s.hidden=s!==hub
 state.edit=null;state.q='';state.status='';state.preset=null;draw();window.scrollTo(0,0)
}
function change(i){state.view=i;state.edit=null;state.q='';state.status='';state.preset=null;draw()}
function select(n,opts,v){for(const o of opts){const a=Array.isArray(o)?o:[o,o];n.add(new Option(a[1],a[0]))}n.value=v??''}
function field(p,label,name,type,v='',opts=[],required=false){
 const l=mk(p,'label',label),n=mk(l,type==='select'?'select':type==='textarea'?'textarea':'input');n.name=name;n.required=required;n.setAttribute('aria-label',label)
 if(type==='select')select(n,opts,v)
 else{if(type!=='textarea')n.type=type;n.value=v??'';if(type==='text'||type==='textarea')n.maxLength=type==='textarea'?1000:150}
 return n
}
function form(title,handler){
 const panel=mk(page,'div','','panel');mk(panel,'h2',title);const f=mk(panel,'form'),fields=mk(f,'div','','form37'),bar=mk(f,'div','','row37'),saveBtn=mk(bar,'button','Save','primary');saveBtn.type='submit'
 btn(bar,'Cancel',()=>{state.edit=null;state.preset=null;draw()})
 f.onsubmit=async e=>{e.preventDefault();saveBtn.disabled=true;try{await handler(Object.fromEntries(new FormData(f)))}catch{feedback.textContent='Unable to save. Check entries and try again.'}finally{saveBtn.disabled=false}}
 return fields
}
function employees37(e){return data.employees.filter(x=>active(x)||x.id===e.emp)}
function empInput(f,e,staff){return field(f,'Employee','emp','select',e.emp||'', [['','Select employee'],...staff.map(x=>[x.id,emp(x.id)])],true)}
function pill(p,v){mk(p,'span',v,'pill37 '+(['Completed','Active','Meets target'].includes(v)?'ok':['Inactive','Cancelled'].includes(v)?'off':['Gap','Not completed','Overdue','Not assessed'].includes(v)?'gap':''))}
function table(head,rows,title,editable=true,col=[],special){
 const panel=mk(page,'div','','panel'),bar=mk(panel,'div','','row37'),filtered=rows.filter(o=>JSON.stringify(o.values).toLowerCase().includes(state.q.toLowerCase())&&(!state.status||o.values.includes(state.status))),values=[head,...filtered.map(x=>x.values)]
 btn(bar,'Excel XLSX',()=>file(values,title,false));btn(bar,'Word',()=>file(values,title,true));btn(bar,'CSV',()=>csvOut('PeoplePro-'+title,values));btn(bar,'Print / PDF',()=>printReport(values,title))
 if(!filtered.length){mk(panel,'p','No matching records.');return}
 const t=mk(mk(panel,'div','','sheet37'),'table'),tr=mk(mk(t,'thead'),'tr');head.forEach(x=>mk(tr,'th',x));if(editable)mk(tr,'th','Action')
 filtered.forEach(row=>{const tr=mk(t,'tr');row.values.forEach((v,i)=>{const td=mk(tr,'td');if(col.includes(i))pill(td,v);else td.textContent=v});if(editable){const td=mk(tr,'td');btn(td,'Open',()=>{state.edit=row.id;state.preset=null;draw()});if(special)special(td,row)}})
}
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
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Training" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links('worksheets/sheet1.xml','worksheet'))
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" '+(typeof v==='number'&&Number.isFinite(v)?'><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types.join('')+'</Types>')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync(fs)],{type:'application/vnd.openxmlformats-officedocument.'+(doc?'wordprocessingml.document':'spreadsheetml.sheet')}));a.download='PeoplePro-'+title+(doc?'.docx':'.xlsx');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function printReport(rows,title){
 const p=mk(document.body,'div');p.id='print37';p.style.display='none';mk(p,'h1',title);mk(p,'p','PeoplePro HRMS · Confidential · '+today())
 const t=mk(p,'table');rows.forEach((r,i)=>{const tr=mk(t,'tr');r.forEach(x=>mk(tr,i===0?'th':'td',x))})
 document.body.classList.add('trainingPrint37');const clean=()=>{p.remove();document.body.classList.remove('trainingPrint37')};window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch{clean()}
}
function draw(){
 page.replaceChildren();metrics.replaceChildren();tabs.replaceChildren();feedback.textContent=''
 const r=model();if(!r){feedback.textContent='Invalid training backup data. No changes made.';return}
 const tile=(name,n)=>{const c=mk(metrics,'div','','metric37');mk(c,'b',n);mk(c,'span',name)}
 tile('Active courses',r.courses.filter(x=>x.status==='Active').length)
 tile('Upcoming sessions',r.sessions.filter(x=>x.status==='Scheduled'&&x.day>=today()).length)
 tile('Verified completions',r.records.filter(x=>x.status==='Completed').length)
 tile('Open TNI actions',r.actions.filter(x=>!['Completed','Cancelled'].includes(x.status)).length)
 views.forEach((name,i)=>{const b=btn(tabs,name,()=>change(i));b.setAttribute('aria-pressed',String(i===state.view))})
 const k=['courses','sessions','records','skills','actions','audit'][state.view]
 if(k!=='audit'){const row=mk(page,'div','','row37');btn(row,'+ Add '+['course','session','training record','skill assessment','TNI action'][state.view],()=>{state.edit='new';state.preset=null;draw()},'primary')
 const q=mk(row,'input');q.type='search';q.setAttribute('aria-label','Search training records');q.placeholder='Search current records';q.value=state.q;q.onchange=()=>{state.q=q.value;draw()}
 const choices=k==='courses'?['Active','Inactive']:k==='sessions'?sessionStates:k==='records'?recordStates:k==='skills'?['Gap','Meets target','Not assessed']:actionStates
 const f=mk(row,'select');f.setAttribute('aria-label','Training status filter');select(f,[['','All statuses'],...choices],state.status);f.onchange=()=>{state.status=f.value;draw()}
 }
 const e=state.edit==='new'?(state.preset||{}):state.edit?find(k,state.edit):null
 if(k==='courses'){
 if(e){const f=form(e.id?'Edit course':'New training course',async v=>{
 if(!str(v.name)||!cats.includes(v.category)||v.category==='GMP / SOP'&&(!str(v.reference)||!str(v.revision)))return alert('Enter course name and, for GMP / SOP, source document and revision references.')
 await persist(k,{id:e.id||newid(),name:str(v.name),category:v.category,reference:str(v.reference),revision:str(v.revision),status:v.status,objective:str(v.objective,1000)},e.id?'Course revised':'Course created')
 })
 field(f,'Course name','name','text',e.name,[],true);field(f,'Category','category','select',e.category||'GMP / SOP',cats,true);field(f,'SOP / source document reference','reference','text',e.reference);field(f,'Document revision','revision','text',e.revision);field(f,'Course status','status','select',e.status||'Active',['Active','Inactive'],true);field(f,'Learning objectives','objective','textarea',e.objective)
 }
 table(['Course','Category','Source document','Revision','Status','Sessions'],r.courses.map(x=>({id:x.id,values:[x.name,x.category,x.reference||'',x.revision||'',x.status,r.sessions.filter(s=>s.course===x.id).length]})),'Training-courses',true,[4])
 }else if(k==='sessions'){
 if(e){const available=r.courses.filter(c=>c.status==='Active'||c.id===e.course)
 if(!available.length)mk(page,'p','Create an active training course first.','notice37')
 else{const f=form(e.id?'Edit training session':'Schedule training session',async v=>{
 const c=available.find(x=>x.id===v.course)
 if(!c||!validDate(v.day)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.time)||!num(v.minutes,1,1440)||!Number.isInteger(+v.minutes)||!str(v.trainer))return alert('Check training date, time, duration and trainer.')
 const participant=r.records.some(x=>x.session===e.id)
 if(participant&&(v.course!==e.course||v.day!==e.day||v.time!==e.time||+v.minutes!==e.minutes||str(v.trainer)!==e.trainer||v.mode!==e.mode||str(v.location)!==e.location))return alert('Employee records already exist. Keep the original session details or create a new session.')
 if(v.status!=='Completed'&&r.records.some(x=>x.session===e.id&&x.status==='Completed'))return alert('Verified records exist for this session. Review them before changing session status.')
 const snapshot=e.id&&v.course===e.course?{courseName:e.courseName,category:e.category,reference:e.reference,revision:e.revision}:{courseName:c.name,category:c.category,reference:c.reference,revision:c.revision}
 await persist(k,{id:e.id||newid(),course:c.id,...snapshot,day:v.day,time:v.time,minutes:+v.minutes,trainer:str(v.trainer),mode:v.mode,location:str(v.location),status:v.status,notes:str(v.notes,1000)},e.id?'Training session updated':'Training session scheduled')
 })
 field(f,'Course','course','select',e.course||'', [['','Select course'],...available.map(x=>[x.id,x.name])],true);field(f,'Training date (IST)','day','date',e.day||today(),[],true);field(f,'Start time (IST)','time','time',e.time||'09:00',[],true);const n=field(f,'Duration (minutes)','minutes','number',e.minutes||60,[],true);n.min=1;n.max=1440;n.step=1
 field(f,'Trainer / facilitator','trainer','text',e.trainer,[],true);field(f,'Mode','mode','select',e.mode||'Classroom',['Classroom','On the job','Online','Other'],true);field(f,'Location','location','text',e.location);field(f,'Session status','status','select',e.status||'Scheduled',sessionStates,true);field(f,'Session notes','notes','textarea',e.notes)
 if(e.id)mk(page,'p','Course snapshot: '+e.courseName+' · '+(e.reference||'No source reference')+' · '+(e.revision||'No revision'),'notice37')
 }}
 table(['Course','Category','Date','Time IST','Minutes','Trainer','Location','SOP / revision','Status'],r.sessions.slice().sort((a,b)=>a.day.localeCompare(b.day)).map(x=>({id:x.id,values:[x.courseName,x.category,x.day,x.time,x.minutes,x.trainer,x.location||'',(x.reference||'')+' '+(x.revision||''),x.status]})),'Training-calendar',true,[8])
 }else if(k==='records'){
 if(e){const staff=employees37(e),sessions=r.sessions.filter(x=>x.status!=='Cancelled'||x.id===e.session)
 if(!staff.length||!sessions.length)mk(page,'p','Create an employee and training session first.','notice37')
 else{const f=form(e.id?'Edit employee training record':'Record employee training',async v=>{
 const session=sessions.find(x=>x.id===v.session)
 if(!session||!staff.some(x=>x.id===v.emp)||!recordStates.includes(v.status)||v.score!==''&&!num(v.score,0,100)||v.next&&(!validDate(v.next)||v.next<session.day))return alert('Check participant, assessment score and next review date.')
 if(r.records.some(x=>x.id!==e.id&&x.emp===v.emp&&x.session===v.session))return alert('This employee already has a record for the selected session.')
 if(v.status==='Completed'&&(session.status!=='Completed'||v.attendance!=='Present'||!str(v.verifier)||!str(v.evidence)||!validDate(v.verified)||v.verified<session.day))return alert('Completed records require a completed session, present attendance, verifier, evidence reference and verification date.')
 await persist(k,{id:e.id||newid(),session:session.id,emp:v.emp,attendance:v.attendance,score:v.score===''?'':+v.score,verifier:str(v.verifier),evidence:str(v.evidence),verified:v.verified,next:v.next,status:v.status,notes:str(v.notes,1000)},e.id?'Employee training record updated':'Employee training record saved')
 })
 empInput(f,e,staff);field(f,'Training session','session','select',e.session||'', [['','Select session'],...sessions.map(x=>[x.id,sessionName(x.id)])],true);field(f,'Attendance outcome','attendance','select',e.attendance||'Pending',['Pending','Present','Absent'],true)
 const scr=field(f,'Assessment score (optional %)','score','number',e.score??'');scr.min=0;scr.max=100;scr.step=.01
 field(f,'Record status','status','select',e.status||'Pending',recordStates,true);field(f,'Training verifier','verifier','text',e.verifier);field(f,'Evidence / signed record reference','evidence','text',e.evidence);field(f,'Verified date','verified','date',e.verified);field(f,'Next review date (if applicable)','next','date',e.next);field(f,'Notes / training outcomes','notes','textarea',e.notes)
 mk(page,'p','Record completion only after the authorised trainer has verified attendance and evidence. Scores do not automatically certify qualification. Confirm any retraining due date against your own approved procedure.','notice37')
 }}
 table(['Employee','Course / session','Training date','SOP revision','Attendance','Score %','Verifier','Evidence ref','Verified on','Next review','Status'],r.records.map(x=>{const s=find('sessions',x.session);return{id:x.id,values:[emp(x.emp),s?.courseName||'Missing session',s?.day||'',(s?.reference||'')+' '+(s?.revision||''),x.attendance,x.score,x.verifier||'',x.evidence||'',x.verified||'',x.next||'',x.status]}}),'Employee-training-register',true,[10])
 }else if(k==='skills'){
 if(e){const staff=employees37(e)
 if(!staff.length)mk(page,'p','Create an employee record first.','notice37')
 else{const f=form(e.id?'Edit skill assessment':'Record skill assessment',async v=>{
 if(!staff.some(x=>x.id===v.emp)||!str(v.skill)||!num(v.target,1,4)||v.actual!==''&&(!num(v.actual,1,4)||!validDate(v.day)||!str(v.assessor)||!str(v.reference)))return alert('Check employee, skill, target and assessed level. An assessed level requires assessor, date and reference.')
 if(r.skills.some(x=>x.id!==e.id&&x.emp===v.emp&&x.skill.toLowerCase()===str(v.skill).toLowerCase()))return alert('This employee already has the same skill record.')
 await persist(k,{id:e.id||newid(),emp:v.emp,skill:str(v.skill),target:+v.target,actual:v.actual===''?'':+v.actual,day:v.day,assessor:str(v.assessor),reference:str(v.reference),notes:str(v.notes,1000)},e.id?'Skill assessment revised':'Skill assessment recorded')
 })
 empInput(f,e,staff);field(f,'Competency / skill','skill','text',e.skill,[],true);field(f,'Required level','target','select',e.target??3,levels.map((v,i)=>[String(i+1),v]),true);field(f,'Assessed level','actual','select',e.actual??'', [['','Not assessed'],...levels.map((v,i)=>[String(i+1),v])])
 field(f,'Assessment date','day','date',e.day);field(f,'Assessor','assessor','text',e.assessor);field(f,'Assessment evidence reference','reference','text',e.reference);field(f,'Notes','notes','textarea',e.notes)
 }}
 mk(page,'p','Level scale: 1 Awareness, 2 Assisted, 3 Independent, 4 Trainer. Gap indicates a training need for review. It does not determine eligibility for a job or promotion.','notice37')
 table(['Employee','Skill','Required level','Assessed level','Gap','Assessed on','Assessor','Evidence','Status'],r.skills.map(x=>({id:x.id,values:[emp(x.emp),x.skill,x.target,x.actual===''?'Not assessed':x.actual,gap(x),x.day||'',x.assessor||'',x.reference||'',x.actual===''?'Not assessed':gap(x)>0?'Gap':'Meets target']})),'Skill-matrix',true,[8],(td,row)=>{
 const s=find('skills',row.id)
 if(s&&(s.actual===''||gap(s)>0))btn(td,'Plan TNI',()=>{state.view=4;state.edit='new';state.q='';state.status='';state.preset={emp:s.emp,skill:s.id,need:s.skill+' · '+(s.actual===''?'Assessment pending':'Gap '+gap(s))};draw()})
 })
 }else if(k==='actions'){
 if(e){const staff=employees37(e)
 if(!staff.length)mk(page,'p','Create an employee record first.','notice37')
 else{const f=form(e.id?'Edit TNI action':'Training Need Identification action',async v=>{
 if(!staff.some(x=>x.id===v.emp)||!str(v.need)||!validDate(v.due)||!str(v.owner)||v.skill&&!r.skills.some(x=>x.id===v.skill&&x.emp===v.emp)||v.course&&!r.courses.some(x=>x.id===v.course))return alert('Check employee, skill link, planned course, due date and owner.')
 if(v.status==='Completed'&&!str(v.reference))return alert('Add completion evidence before marking the action complete.')
 await persist(k,{id:e.id||newid(),emp:v.emp,skill:v.skill,need:str(v.need),course:v.course,due:v.due,owner:str(v.owner),status:v.status,reference:str(v.reference),notes:str(v.notes,1000)},e.id?'TNI action updated':'TNI action planned')
 })
 const empSelect=empInput(f,e,staff)
 const sk=field(f,'Linked skill (optional)','skill','select',e.skill||'', [['','No skill link'],...r.skills.filter(x=>x.emp===e.emp).map(x=>[x.id,x.skill])])
 empSelect.onchange=()=>{sk.replaceChildren();select(sk,[['','No skill link'],...r.skills.filter(x=>x.emp===empSelect.value).map(x=>[x.id,x.skill])],'')}
 field(f,'Training need / objective','need','text',e.need,[],true);field(f,'Planned course (optional)','course','select',e.course||'', [['','Not selected'],...r.courses.map(x=>[x.id,x.name])])
 field(f,'Due date','due','date',e.due,[],true);field(f,'Responsible person','owner','text',e.owner,[],true);field(f,'Action status','status','select',e.status||'Planned',actionStates,true);field(f,'Completion evidence / reference','reference','text',e.reference);field(f,'Notes','notes','textarea',e.notes)
 }}
 table(['Employee','Training need','Planned course','Due date','Responsible','Evidence reference','Status','Deadline'],r.actions.map(x=>({id:x.id,values:[emp(x.emp),x.need,x.course?course(x.course):'',x.due,x.owner,x.reference||'',x.status,!['Completed','Cancelled'].includes(x.status)&&x.due<today()?'Overdue':'—']})),'Training-need-actions',true,[6,7])
 }else table(['Time UTC','Activity','Record ID'],r.audit.slice().reverse().map(x=>({id:x.ref,values:[x.at,x.action,x.ref]})),'Training-activity',false)
 if(!state.edit)feedback.textContent='Owner pilot · Use fictional training records. The evidence tracker supports internal review and does not certify GMP compliance.'
}
})()
