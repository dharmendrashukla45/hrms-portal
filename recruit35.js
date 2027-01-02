;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs')
if(!menu||!document.getElementById('dashboard'))return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const button=(p,v,f,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=f;return b}
const hub=mk(root,'section');hub.id='recruit35';hub.hidden=true
const nav35=button(menu,'Recruitment',()=>open());nav35.dataset.tab=hub.id
const home=document.getElementById('dashboard')
button(home,'Open Recruitment & Onboarding',()=>nav35.click())
mk(document.head,'style',`
#recruit35 .hero35{background:linear-gradient(115deg,#103349,#086a64);color:white;padding:24px;border-radius:16px;margin-bottom:16px}
#recruit35 .hero35 h1{margin:4px 0 8px;font-size:clamp(24px,4vw,34px)}
#recruit35 .hero35 p{color:#d8efed;margin:0;max-width:700px}
#recruit35 .metrics35{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#recruit35 .metric35{background:white;padding:15px;border-radius:14px;border:1px solid #d9e4ea;border-top:4px solid #159a89}
#recruit35 .metric35 b{display:block;color:#16364a;font-size:28px;font-variant-numeric:tabular-nums}
#recruit35 .tool35{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
#recruit35 .tool35 input,#recruit35 .tool35 select{max-width:100%;min-width:0}
#recruit35 .tool35 button[aria-pressed=true]{background:#076b64;color:white}
#recruit35 .fields35{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:10px}
#recruit35 .fields35 label{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:13px}
#recruit35 .fields35 input,#recruit35 .fields35 select,#recruit35 .fields35 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}
#recruit35 textarea{min-height:70px;padding:9px;border:1px solid #dbe4e8;border-radius:8px}
#recruit35 .sheet35{overflow:auto;margin:12px 0;max-height:60vh;border:1px solid #dbe4ea;border-radius:10px}
#recruit35 th,#recruit35 td{padding:10px;text-align:left;white-space:normal}
#recruit35 th{position:sticky;top:0;background:#12384a;color:white;white-space:nowrap}
#recruit35 td{min-width:100px;max-width:280px;overflow-wrap:anywhere}
#recruit35 td button{white-space:nowrap}
#recruit35 .pill35{display:inline-block;border-radius:20px;padding:4px 9px;background:#e6f0f5;color:#23485d;font-size:12px;font-weight:700}
#recruit35 .pill35.ok{background:#d7f5e7;color:#17634e}#recruit35 .pill35.wait{background:#fff1d3;color:#80570b}#recruit35 .pill35.closed{background:#f2e8e5;color:#8b4a43}
#recruit35 .notice35{background:#e7f5f2;border-radius:10px;padding:12px;color:#28534f}
#recruit35 .check35{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}#recruit35 .check35 label{display:flex;gap:6px;align-items:center}
#recruit35 .check35 input{width:auto}
@media(max-width:650px){#recruit35 .metrics35{grid-template-columns:1fr 1fr}#recruit35 .hero35{padding:18px}#recruit35 .metric35{padding:12px}}
@media print{body.print35 *{visibility:hidden!important}body.print35 #print35,body.print35 #print35 *{visibility:visible!important}body.print35 #print35{display:block!important;position:absolute;inset:0;color:black;background:white;font-size:12px;width:100%;padding:12px}body.print35 #print35 table{width:100%;border-collapse:collapse}body.print35 #print35 td,body.print35 #print35 th{border:1px solid #cbd5e1;padding:6px;text-align:left}body.print35 #print35 pre{white-space:pre-wrap;font-family:Arial,sans-serif;line-height:1.6}}
`)
const panels=['Vacancies','Candidates','Interviews','Offer drafts','Onboarding','Activity log'],stages=['Applied','Shortlisted','Interview','Selected','Offer draft','Offer accepted','Joined','Rejected','Withdrawn']
const vacancyStatus=['Open','On hold','Closed'],interviewStatus=['Scheduled','Completed','Rescheduled','Cancelled']
const checklist=['Joining details confirmed','Documents verified by HR','Induction scheduled','Reporting manager assigned','Employee master reviewed','Access request reviewed']
const state35={page:0,edit:null,query:'',filter:''}
const hero=mk(hub,'div','','hero35');mk(hero,'h1','Recruitment & onboarding');mk(hero,'p','Plan vacancies, track interview progress, prepare offer drafts and manage joining tasks. Owner workspace.')
const metrics=mk(hub,'div','','metrics35'),tools35=mk(hub,'div','','tool35'),page=mk(hub,'div'),notice=mk(hub,'p','','notice35')
const now=()=>new Date().toISOString()
const trim=(x,n=150)=>String(x??'').trim().slice(0,n)
const id35=()=>crypto.randomUUID()
function model(){
 const r=data.recruit35
 if(!r)return {vacancies:[],candidates:[],interviews:[],offers:[],onboarding:[],audit:[]}
 if(typeof r!=='object'||['vacancies','candidates','interviews','offers','onboarding','audit'].some(k=>!Array.isArray(r[k])||r[k].some(x=>!x||typeof x!=='object')))return null
 return r
}
function find(k,id){return model()?.[k].find(x=>x?.id===id)}
function candidateName(id){return find('candidates',id)?.name||'Missing candidate'}
function jobName(id){const v=find('vacancies',id);return v?v.title+' · '+v.dept:'Missing vacancy'}
function selectLabel(k,x){return k==='candidates'?candidateName(x.id):jobName(x.id)}
const numeric=(x,min,max)=>Number.isFinite(+x)&&+x>=min&&+x<=max
const safeDay=x=>validDate(x)
async function record(k,row,action){
 const r=model();if(!r){alert('Recruitment data could not be read. Review the backup before editing.');return false}
 const old=r[k].find(x=>x.id===row.id)
 const next={...row,created:old?.created||now(),updated:now()}
 data.recruit35={...r,[k]:[...r[k].filter(x=>x.id!==row.id),next],audit:[...r.audit,{at:now(),action,ref:row.id}]}
 const before=rev
 await save()
 if(rev<=before)return false
 state35.edit=null;draw();notice.textContent='Saved · '+action
 return true
}
function open(){
 for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav35)
 for(const s of root.querySelectorAll('section'))s.hidden=s!==hub
 state35.edit=null;state35.query='';state35.filter='';draw();window.scrollTo(0,0)
}
function switchTo(i){state35.page=i;state35.edit=null;state35.query='';state35.filter='';draw()}
function options(p,opts,val){
 p.replaceChildren();for(const v of opts){const arr=Array.isArray(v)?v:[v,v];p.add(new Option(arr[1],arr[0]))}p.value=val??''
}
function field(form,label,name,type='text',value='',opts=[],required=false){
 const l=mk(form,'label',label),n=mk(l,type==='select'?'select':type==='textarea'?'textarea':'input')
 n.name=name;n.setAttribute('aria-label',label);n.required=required
 if(type==='select')options(n,opts,value)
 else {if(type!=='textarea')n.type=type;n.value=value??'';if(type==='text'||type==='textarea'||type==='email'||type==='tel')n.maxLength=type==='textarea'?1000:150}
 return n
}
function editor(title,fn){
 const p=mk(page,'div','','panel');mk(p,'h2',title);const f=mk(p,'form'),fields=mk(f,'div','','fields35'),buttons=mk(f,'div','','tool35'),saveBtn=mk(buttons,'button','Save','primary');saveBtn.type='submit'
 button(buttons,'Cancel',()=>{state35.edit=null;draw()})
 f.onsubmit=async e=>{e.preventDefault();saveBtn.disabled=true;try{await fn(Object.fromEntries(new FormData(f)),f)}catch{notice.textContent='Could not save. Check the form and try again.'}finally{saveBtn.disabled=false}}
 return fields
}
function pill(td,v){const ok=['Open','Joined','Completed','Offer accepted'].includes(v),no=['Closed','Cancelled','Rejected','Withdrawn'].includes(v);mk(td,'span',v,'pill35 '+(ok?'ok':no?'closed':'wait'))}
function table(head,rows,ed,colors=[],name='Recruitment'){
 const p=mk(page,'div','','panel'),bar=mk(p,'div','','tool35')
 button(bar,'Excel XLSX',()=>workbook35([head,...rows.map(x=>x.values)],'PeoplePro-'+name))
 button(bar,'CSV',()=>csvOut('PeoplePro-'+name,[head,...rows.map(x=>x.values)]))
 button(bar,'Word report',()=>downloadWord(['PEOPLEPRO · '+name,'Confidential · '+today(),'',head.join(' | '),...rows.map(x=>x.values.join(' | '))].join('\n'),'PeoplePro-'+name))
 button(bar,'Print / Save PDF',()=>printTable(head,rows.map(x=>x.values),name))
 if(!rows.length){mk(p,'p','No matching records.');return}
 const sheet=mk(p,'div','','sheet35'),t=mk(sheet,'table'),tr=mk(mk(t,'thead'),'tr')
 head.forEach(x=>mk(tr,'th',x));if(ed)mk(tr,'th','Action')
 const body=mk(t,'tbody')
 rows.forEach(x=>{const tr=mk(body,'tr');x.values.forEach((v,i)=>{const td=mk(tr,'td');if(colors.includes(i))pill(td,v);else td.textContent=v});if(ed)button(mk(tr,'td'),'Open',()=>{state35.edit=x.id;draw()})})
}
let printNode
function printing(title,build){
 if(printNode)printNode.remove()
 printNode=mk(document.body,'div');printNode.id='print35';printNode.style.display='none'
 mk(printNode,'h1',title);mk(printNode,'p','PeoplePro HRMS · Confidential · '+today());build(printNode)
 document.body.classList.add('print35')
 const clear=()=>{document.body.classList.remove('print35');printNode?.remove();printNode=null}
 window.addEventListener('afterprint',clear,{once:true});try{window.print()}catch{clear()}
}
function printTable(head,rows,title){
 printing(title,p=>{const t=mk(p,'table'),tr=mk(t,'tr');head.forEach(v=>mk(tr,'th',v));for(const r of rows){const tr=mk(t,'tr');r.forEach(v=>mk(tr,'td',v))}})
}
function workbook35(rows,title){
 const esc=x=>String(x??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',x='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pack='http://schemas.openxmlformats.org/package/2006/relationships'
 const sheet=rows.map((row,i)=>'<row r="'+(i+1)+'">'+row.map((v,j)=>{
 const a=String.fromCharCode(65+j)+(i+1)
 return typeof v==='number'&&Number.isFinite(v)?'<c r="'+a+'"><v>'+v+'</v></c>':'<c r="'+a+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>'
 }).join('')+'</row>').join('')
 const files={'[Content_Types].xml':xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
 '_rels/.rels':xml+'<Relationships xmlns="'+pack+'"><Relationship Id="rId1" Type="'+rel+'/officeDocument" Target="xl/workbook.xml"/></Relationships>',
 'xl/workbook.xml':xml+'<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Recruitment" sheetId="1" r:id="rId1"/></sheets></workbook>',
 'xl/_rels/workbook.xml.rels':xml+'<Relationships xmlns="'+pack+'"><Relationship Id="rId1" Type="'+rel+'/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
 'xl/worksheets/sheet1.xml':xml+'<worksheet xmlns="'+x+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+sheet+'</sheetData></worksheet>'}
 const blob=new Blob([fflate.zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,fflate.strToU8(v)])))],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=title+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function downloadWord(text,title){
 const esc=x=>String(x).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const x='http://schemas.openxmlformats.org/wordprocessingml/2006/main'
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
 const paras=text.split('\n').map((v,i)=>'<w:p><w:r>'+(i===0?'<w:rPr><w:b/><w:sz w:val="32"/></w:rPr>':'')+'<w:t xml:space="preserve">'+esc(v)+'</w:t></w:r></w:p>').join('')
 const files={'[Content_Types].xml':xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 '_rels/.rels':xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':xml+'<w:document xmlns:w="'+x+'"><w:body>'+paras+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:bottom="1134" w:left="1134" w:right="1134"/></w:sectPr></w:body></w:document>'}
 const blob=new Blob([fflate.zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,fflate.strToU8(v)])))],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=title+'.docx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function offerText(o){
 return ['DRAFT OFFER · FOR HR REVIEW',o.company,'Date: '+o.date,'','To: '+o.candidateName,'Position: '+o.title,'Location: '+o.location,'Proposed joining date: '+o.joining,'Proposed annual CTC: INR '+Number(o.ctc).toLocaleString('en-IN'),'','Proposed terms:',o.terms||'To be confirmed by the authorised HR reviewer.','','This document is an internal draft. Any formal offer and its terms require separate authorised approval and communication.','', 'Reference: '+o.id].join('\n')
}
function draw(){
 const r=model();page.replaceChildren();metrics.replaceChildren();tools35.replaceChildren();notice.textContent=''
 if(!r){notice.textContent='Recruitment backup format is invalid. No changes made.';return}
 const tile=(label,n)=>{const c=mk(metrics,'div','','metric35');mk(c,'b',n);mk(c,'span',label)}
 tile('Open vacancies',r.vacancies.filter(x=>x.status==='Open').length)
 tile('Active candidates',r.candidates.filter(x=>!['Joined','Rejected','Withdrawn'].includes(x.stage)).length)
 tile('Interviews scheduled',r.interviews.filter(x=>x.status==='Scheduled'&&x.day>=today()).length)
 tile('Onboarding in progress',r.onboarding.filter(x=>!checklist.every((_,i)=>x.done?.[i])).length)
 panels.forEach((x,i)=>{const b=button(tools35,x,()=>switchTo(i));b.setAttribute('aria-pressed',String(state35.page===i))})
 const k=['vacancies','candidates','interviews','offers','onboarding','audit'][state35.page]
 const filtered=x=>JSON.stringify(x.values).toLowerCase().includes(state35.query.toLowerCase())&&(!state35.filter||x.values.includes(state35.filter))
 if(state35.page!==5){
 const bar=mk(page,'div','','tool35');button(bar,'+ Add '+['vacancy','candidate','interview','offer draft','onboarding'][state35.page],()=>{state35.edit='new';draw()},'primary')
 const q=mk(bar,'input');q.type='search';q.placeholder='Search current records';q.setAttribute('aria-label','Search recruitment records');q.value=state35.query;q.onchange=()=>{state35.query=q.value;draw()}
 const opts=state35.page===0?vacancyStatus:state35.page===1?stages:state35.page===2?interviewStatus:[]
 if(opts.length){const s=mk(bar,'select');s.setAttribute('aria-label','Recruitment status filter');options(s,[['','All statuses'],...opts],state35.filter);s.onchange=()=>{state35.filter=s.value;draw()}}
 }
 const editing=state35.edit==='new'?{}:state35.edit?find(k,state35.edit):null
 if(k==='vacancies'){
 if(editing){const e=editing
 const f=editor(e.id?'Edit vacancy':'New vacancy',async v=>{
 if(!trim(v.title)||!trim(v.dept)||!trim(v.company)||!Number.isInteger(+v.positions)||!numeric(v.positions,1,10000)||!safeDay(v.opened)||v.target&&!safeDay(v.target)||v.target&&v.target<v.opened)return alert('Check required fields, headcount and dates.')
 await record(k,{id:e.id||id35(),title:trim(v.title),dept:trim(v.dept),company:trim(v.company),location:trim(v.location),positions:+v.positions,opened:v.opened,target:v.target,status:v.status,notes:trim(v.notes,1000)},e.id?'Vacancy updated':'Vacancy created')
 })
 field(f,'Job title','title','text',e.title,[],true);field(f,'Department','dept','text',e.dept,[],true);field(f,'Company / unit','company','text',e.company,[],true);field(f,'Location','location','text',e.location);const n=field(f,'Approved openings','positions','number',e.positions||1,[],true);n.min=1;n.max=10000;n.step=1
 field(f,'Opened on','opened','date',e.opened||today(),[],true);field(f,'Target closure','target','date',e.target);field(f,'Vacancy status','status','select',e.status||'Open',vacancyStatus,true);field(f,'Requirements / reference','notes','textarea',e.notes)
 }
 table(['Position','Department','Company / unit','Location','Openings','Candidates','Joined','Target','Status'],r.vacancies.map(v=>({id:v.id,values:[v.title,v.dept,v.company,v.location,v.positions,r.candidates.filter(c=>c.vacancy===v.id).length,r.candidates.filter(c=>c.vacancy===v.id&&c.stage==='Joined').length,v.target||'',v.status]})).filter(filtered),true,[8],'Vacancies')
 }else if(k==='candidates'){
 if(editing){const e=editing,available=r.vacancies.filter(x=>x.status==='Open'||x.id===e.vacancy)
 if(!available.length)mk(page,'p','Create an open vacancy first.','notice35')
 else{
 const f=editor(e.id?'Edit candidate':'New candidate',async v=>{
 if(!trim(v.name)||!available.some(x=>x.id===v.vacancy)||!safeDay(v.applied)||!stages.includes(v.stage))return alert('Check candidate details.')
 if(v.stage==='Joined'&&e.stage!=='Joined'){const job=find('vacancies',v.vacancy),joined=r.candidates.filter(c=>c.id!==e.id&&c.vacancy===v.vacancy&&c.stage==='Joined').length;if(joined>=job.positions)return alert('Joined count would exceed the approved openings.')}
 await record(k,{id:e.id||id35(),vacancy:v.vacancy,name:trim(v.name),applied:v.applied,source:trim(v.source),stage:v.stage,reference:trim(v.reference),notes:trim(v.notes,1000)},e.id?'Candidate record updated':'Candidate recorded')
 })
 field(f,'Candidate name / alias','name','text',e.name,[],true);field(f,'Vacancy','vacancy','select',e.vacancy||'',[['','Select vacancy'],...available.map(x=>[x.id,jobName(x.id)])],true)
 field(f,'Application date','applied','date',e.applied||today(),[],true);field(f,'Source','source','text',e.source);field(f,'Recorded stage','stage','select',e.stage||'Applied',stages,true);field(f,'Resume / file reference','reference','text',e.reference);field(f,'Interview notes / reference','notes','textarea',e.notes)
 mk(page,'p','Stage is recorded manually by the owner. No candidate is automatically ranked, selected, rejected or contacted.','notice35')
 }}
 table(['Candidate','Vacancy','Applied','Source','Stage','Reference'],r.candidates.map(v=>({id:v.id,values:[v.name,jobName(v.vacancy),v.applied,v.source||'',v.stage,v.reference||'']})).filter(filtered),true,[4],'Candidates')
 }else if(k==='interviews'){
 if(editing){const e=editing,candidates=r.candidates.filter(x=>!['Rejected','Withdrawn','Joined'].includes(x.stage)||x.id===e.candidate)
 if(!candidates.length)mk(page,'p','Add an active candidate first.','notice35')
 else{
 const f=editor(e.id?'Edit interview':'Schedule interview',async v=>{
 if(!candidates.some(x=>x.id===v.candidate)||!safeDay(v.day)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.time)||!trim(v.round)||!trim(v.panel))return alert('Check interview date, time and panel.')
 await record(k,{id:e.id||id35(),candidate:v.candidate,day:v.day,time:v.time,round:trim(v.round),panel:trim(v.panel),style:v.style,status:v.status,notes:trim(v.notes,1000)},e.id?'Interview updated':'Interview scheduled')
 })
 field(f,'Candidate','candidate','select',e.candidate||'',[['','Select candidate'],...candidates.map(x=>[x.id,x.name])],true);field(f,'Date (IST)','day','date',e.day||today(),[],true);field(f,'Time (IST)','time','time',e.time||'09:00',[],true);field(f,'Interview round','round','text',e.round||'Technical',[],true);field(f,'Panel / interviewer','panel','text',e.panel,[],true)
 field(f,'Mode','style','select',e.style||'In person',['In person','Video','Phone'],true);field(f,'Status','status','select',e.status||'Scheduled',interviewStatus,true);field(f,'Notes / interview reference','notes','textarea',e.notes)
 }}
 table(['Candidate','Vacancy','Date','Time IST','Round','Panel','Mode','Status'],r.interviews.map(v=>({id:v.id,values:[candidateName(v.candidate),jobName(find('candidates',v.candidate)?.vacancy),v.day,v.time,v.round,v.panel,v.style,v.status]})).filter(filtered),true,[7],'Interviews')
 }else if(k==='offers'){
 if(editing){const e=editing,candidates=r.candidates.filter(x=>['Selected','Offer draft','Offer accepted'].includes(x.stage)||x.id===e.candidate)
 if(!candidates.length)mk(page,'p','Record a selected candidate first.','notice35')
 else{
 const f=editor(e.id?'Edit offer draft':'Prepare offer draft',async v=>{
 const c=find('candidates',v.candidate),j=c&&find('vacancies',c.vacancy)
 if(!c||!j||!candidates.some(x=>x.id===c.id)||!safeDay(v.date)||!safeDay(v.joining)||v.joining<v.date||!numeric(v.ctc,0,999999999)||!trim(v.company)||!trim(v.title)||!trim(v.location))return alert('Review candidate, dates and compensation.')
 await record(k,{id:e.id||id35(),candidate:c.id,candidateName:c.name,company:trim(v.company),title:trim(v.title),location:trim(v.location),date:v.date,joining:v.joining,ctc:+v.ctc,terms:trim(v.terms,1000)},e.id?'Offer draft revised':'Offer draft prepared')
 })
 const cp=field(f,'Candidate','candidate','select',e.candidate||'',[['','Select candidate'],...candidates.map(x=>[x.id,x.name])],true)
 const co=field(f,'Company','company','text',e.company,[],true),ti=field(f,'Position','title','text',e.title,[],true),lo=field(f,'Location','location','text',e.location,[],true)
 cp.onchange=()=>{const j=find('vacancies',find('candidates',cp.value)?.vacancy);if(j){co.value=j.company;ti.value=j.title;lo.value=j.location||''}}
 field(f,'Draft date','date','date',e.date||today(),[],true);field(f,'Proposed joining date','joining','date',e.joining,[],true);const ctc=field(f,'Proposed annual CTC (₹)','ctc','number',e.ctc,[],true);ctc.min=0;ctc.max=999999999;ctc.step='0.01';field(f,'Proposed terms / notes','terms','textarea',e.terms)
 if(e.id){const box=mk(page,'div','','panel');mk(box,'h3','Saved draft preview');mk(box,'pre',offerText(e)).style.whiteSpace='pre-wrap';const bar=mk(box,'div','','tool35');button(bar,'Download Word draft',()=>downloadWord(offerText(e),'PeoplePro-Offer-Draft-'+e.id.slice(0,8)));button(bar,'Print / Save PDF draft',()=>printing('Offer draft',p=>mk(p,'pre',offerText(e))))}
 }}
 table(['Candidate','Position','Company','Draft date','Proposed joining','Annual CTC (₹)'],r.offers.map(v=>({id:v.id,values:[v.candidateName,v.title,v.company,v.date,v.joining,v.ctc]})).filter(filtered),true,[],'Offer-drafts')
 }else if(k==='onboarding'){
 if(editing){const e=editing,candidates=r.candidates.filter(x=>['Offer accepted','Joined'].includes(x.stage)&&(!r.onboarding.some(y=>y.candidate===x.id)||x.id===e.candidate))
 if(!candidates.length)mk(page,'p','Record an offer accepted or joined candidate first. One checklist per candidate.','notice35')
 else{
 const f=editor(e.id?'Edit onboarding':'Start onboarding',async(v,form)=>{
 if(!candidates.some(x=>x.id===v.candidate)||!safeDay(v.joining))return alert('Check candidate and joining date.')
 if(r.onboarding.some(x=>x.candidate===v.candidate&&x.id!==e.id))return alert('An onboarding checklist exists for this candidate.')
 const done=checklist.map((_,i)=>form.elements['item'+i].checked)
 await record(k,{id:e.id||id35(),candidate:v.candidate,joining:v.joining,owner:trim(v.owner),employee:trim(v.employee),done,notes:trim(v.notes,1000)},e.id?'Onboarding checklist updated':'Onboarding checklist started')
 })
 field(f,'Candidate','candidate','select',e.candidate||'',[['','Select candidate'],...candidates.map(x=>[x.id,x.name])],true);field(f,'Expected / actual joining','joining','date',e.joining,[],true);field(f,'HR coordinator','owner','text',e.owner);field(f,'Existing employee code (optional)','employee','text',e.employee);field(f,'Notes / reference','notes','textarea',e.notes)
 const box=mk(f.parentNode,'div','','check35');for(const [i,label] of checklist.entries()){const l=mk(box,'label'),c=mk(l,'input');c.type='checkbox';c.name='item'+i;c.checked=!!e.done?.[i];mk(l,'span',label)}
 f.after(box)
 }}
 table(['Candidate','Vacancy','Joining','Coordinator','Employee code','Checklist','Status'],r.onboarding.map(v=>{const n=checklist.filter((_,i)=>v.done?.[i]).length;return{id:v.id,values:[candidateName(v.candidate),jobName(find('candidates',v.candidate)?.vacancy),v.joining,v.owner||'',v.employee||'',n+'/'+checklist.length,n===checklist.length?'Completed':'In progress']}}).filter(filtered),true,[6],'Onboarding')
 button(page,'Open Employee Master',()=>document.querySelector('[data-tab="employees"]')?.click())
 mk(page,'p','This checklist tracks joining readiness. Employee account creation and permissions remain in existing owner-controlled modules.','notice35')
 }else table(['Timestamp UTC','Activity','Record ID'],r.audit.slice().reverse().map(v=>({id:v.ref,values:[v.at,v.action,v.ref]})),false,[],'Recruitment-audit')
 if(!state35.edit)notice.textContent='Use fictional pilot records until approved for real HR use. No external messages, candidate decisions or accounts are generated automatically.'
}
})()
