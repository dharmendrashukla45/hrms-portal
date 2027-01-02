;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='pms36';hub.hidden=true
const tab=btn(menu,'Performance Management',open);tab.dataset.tab=hub.id
btn(home,'Open Performance Management',()=>tab.click())
mk(document.head,'style',`
#pms36 .hero36{background:linear-gradient(120deg,#10354c,#08786c);padding:24px;border-radius:16px;color:white;margin-bottom:16px}
#pms36 .hero36 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#pms36 .hero36 p{color:#d6efec;max-width:700px;margin:0}
#pms36 .metrics36{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#pms36 .metric36{border:1px solid #dbe5ea;border-top:4px solid #159a89;background:white;padding:16px;border-radius:12px;min-width:0}#pms36 .metric36 b{display:block;font-size:27px;font-variant-numeric:tabular-nums;color:#12374a}
#pms36 .row36{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}#pms36 .row36 button[aria-pressed=true]{background:#086960;color:white}
#pms36 .row36 input,#pms36 .row36 select{min-width:0;max-width:100%}
#pms36 .form36{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:12px}
#pms36 .form36 label{display:flex;flex-direction:column;gap:5px;font-size:13px;min-width:0}
#pms36 .form36 input,#pms36 .form36 select,#pms36 .form36 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}#pms36 textarea{min-height:80px;padding:9px;border:1px solid #dbe4e8;border-radius:8px}
#pms36 .goal36{border:1px solid #d6e4e8;border-left:4px solid #0d9488;border-radius:10px;padding:14px;margin:10px 0;background:#f4faf9}
#pms36 .goal36 h3{margin:6px 0 10px}
#pms36 .sheet36{overflow:auto;max-height:65vh;margin:12px 0;border:1px solid #dbe5ea;border-radius:10px}
#pms36 td,#pms36 th{padding:10px;text-align:left;vertical-align:top}#pms36 th{position:sticky;top:0;background:#11384b;color:white;white-space:nowrap}
#pms36 td{min-width:85px;max-width:260px;overflow-wrap:anywhere;white-space:normal}
#pms36 .badge36{display:inline-block;border-radius:20px;padding:5px 9px;font-size:12px;font-weight:600;color:#7b510c;background:#fff1d6}
#pms36 .badge36.good{color:#126350;background:#dbf4e7}#pms36 .badge36.off{background:#e8edf2;color:#476176}
#pms36 .notice36{background:#e6f4f1;border-radius:9px;padding:12px;color:#26554e}
#pms36 .bad36{color:#9a3412;background:#fff1e5}
@media(max-width:650px){#pms36 .metrics36{grid-template-columns:1fr 1fr}#pms36 .hero36{padding:18px}#pms36 .metric36{padding:12px}}
@media print{body.pmsPrint36 *{visibility:hidden!important}body.pmsPrint36 #print36,body.pmsPrint36 #print36 *{visibility:visible!important}body.pmsPrint36 #print36{display:block!important;position:absolute;inset:0;background:white;color:black;font-size:11px;width:100%}body.pmsPrint36 #print36 table{width:100%;border-collapse:collapse}body.pmsPrint36 #print36 th,body.pmsPrint36 #print36 td{border:1px solid #cbd5e1;padding:6px;text-align:left}}
`)
const hero=mk(hub,'div','','hero36');mk(hero,'h1','Performance management');mk(hero,'p','Plan KRA and KPI targets, record appraisal reviews and prepare compensation proposals. Owner workspace.')
const metrics=mk(hub,'div','','metrics36'),tabs=mk(hub,'div','','row36'),page=mk(hub,'div'),feedback=mk(hub,'p','','notice36')
const views=['Appraisal cycles','KRA / KPI appraisals','Increment & promotion','Activity log']
const state={view:0,edit:null,query:'',filter:''}
const stamp=()=>new Date().toISOString(),str=(x,n=150)=>String(x??'').trim().slice(0,n),id=()=>crypto.randomUUID(),round=x=>Math.round(x*100)/100
const num=(x,min,max)=>x!==''&&Number.isFinite(+x)&&+x>=min&&+x<=max
function model(){
 const o=data.pms36
 if(!o)return {cycles:[],reviews:[],proposals:[],audit:[]}
 if(typeof o!=='object'||['cycles','reviews','proposals','audit'].some(k=>!Array.isArray(o[k])||o[k].some(x=>!x||typeof x!=='object')))return null
 return o
}
const find=(k,i)=>model()?.[k].find(x=>x.id===i)
const employee=i=>data.employees.find(e=>e.id===i)
const empName=i=>{const e=employee(i);return e?e.id+' · '+e.name:i+' · Not in current master'}
const cycleName=i=>find('cycles',i)?.title||'Unknown cycle'
function score(r){
 const list=Array.isArray(r?.goals)?r.goals:[]
 if(!list.length||round(list.reduce((a,g)=>a+Number(g.weight||0),0))!==100||list.some(g=>!num(g.score,0,100)||!num(g.weight,0.01,100)))return null
 return round(list.reduce((v,g)=>v+Number(g.weight)*Number(g.score)/100,0))
}
async function persist(k,row,action){
 const o=model();if(!o)return alert('Performance data could not be read. No changes made.')
 const prior=o[k].find(x=>x.id===row.id),next={...row,created:prior?.created||stamp(),updated:stamp()}
 data.pms36={...o,[k]:[...o[k].filter(x=>x.id!==next.id),next],audit:[...o.audit,{at:stamp(),action,ref:next.id}]}
 const before=rev;await save()
 if(rev<=before)return
 state.edit=null;draw();feedback.textContent='Saved · '+action
}
function open(){
 for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===tab)
 for(const s of root.querySelectorAll('section'))s.hidden=s!==hub
 state.edit=null;state.query='';state.filter='';draw();window.scrollTo(0,0)
}
function change(i){state.view=i;state.edit=null;state.query='';state.filter='';draw()}
function select(n,opts,value){for(const o of opts){const a=Array.isArray(o)?o:[o,o];n.add(new Option(a[1],a[0]))}n.value=value??''}
function field(p,label,name,type,val='',opts=[],required=false){
 const l=mk(p,'label',label),n=mk(l,type==='select'?'select':type==='textarea'?'textarea':'input');n.name=name;n.required=required;n.setAttribute('aria-label',label)
 if(type==='select')select(n,opts,val)
 else{if(type!=='textarea')n.type=type;n.value=val??'';if(type==='textarea'||type==='text')n.maxLength=type==='textarea'?1000:150}
 return n
}
function form(title,savefn){
 const panel=mk(page,'div','','panel');mk(panel,'h2',title);const f=mk(panel,'form'),fields=mk(f,'div','','form36'),more=mk(f,'div'),buttons=mk(f,'div','','row36'),saveBtn=mk(buttons,'button','Save','primary');saveBtn.type='submit'
 btn(buttons,'Cancel',()=>{state.edit=null;draw()})
 f.onsubmit=async e=>{e.preventDefault();saveBtn.disabled=true;try{await savefn(Object.fromEntries(new FormData(f)),f)}catch{feedback.textContent='Unable to save. Check the entries and try again.'}finally{saveBtn.disabled=false}}
 return {fields,more,f}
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
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Appraisals" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links('worksheets/sheet1.xml','worksheet'))
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" '+(typeof v==='number'&&Number.isFinite(v)?'><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types.join('')+'</Types>')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync(fs)],{type:'application/vnd.openxmlformats-officedocument.'+(doc?'wordprocessingml.document':'spreadsheetml.sheet')}));a.download='PeoplePro-'+title+(doc?'.docx':'.xlsx');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function printReport(rows,title){
 const p=mk(document.body,'div');p.id='print36';p.style.display='none';mk(p,'h1',title);mk(p,'p','PeoplePro HRMS · Confidential · '+today())
 const t=mk(p,'table');rows.forEach((r,i)=>{const tr=mk(t,'tr');r.forEach(x=>mk(tr,i===0?'th':'td',x))})
 document.body.classList.add('pmsPrint36');const clean=()=>{p.remove();document.body.classList.remove('pmsPrint36')};window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch{clean()}
}
function table(head,rows,title,edit=true,tone=[]){
 const panel=mk(page,'div','','panel'),bar=mk(panel,'div','','row36'),filtered=rows.filter(o=>JSON.stringify(o.values).toLowerCase().includes(state.query.toLowerCase())&&(!state.filter||o.values.includes(state.filter))),values=[head,...filtered.map(x=>x.values)]
 btn(bar,'Excel XLSX',()=>file(values,title,false));btn(bar,'Word',()=>file(values,title,true));btn(bar,'CSV',()=>csvOut('PeoplePro-'+title,values));btn(bar,'Print / PDF',()=>printReport(values,title))
 if(!filtered.length){mk(panel,'p','No matching records.');return}
 const t=mk(mk(panel,'div','','sheet36'),'table'),tr=mk(mk(t,'thead'),'tr');head.forEach(x=>mk(tr,'th',x));if(edit)mk(tr,'th','Action')
 for(const row of filtered){const tr=mk(t,'tr');row.values.forEach((v,i)=>{const td=mk(tr,'td');if(tone.includes(i))mk(td,'span',v,'badge36 '+(['Open','Reviewed'].includes(v)?'good':['Closed','Withdrawn'].includes(v)?'off':''));else td.textContent=v});if(edit)btn(mk(tr,'td'),'Open',()=>{state.edit=row.id;draw()})}
}
function draw(){
 page.replaceChildren();metrics.replaceChildren();tabs.replaceChildren();feedback.textContent=''
 const o=model();if(!o){feedback.textContent='Invalid performance backup data. No changes made.';return}
 const tile=(s,n)=>{const c=mk(metrics,'div','','metric36');mk(c,'b',n);mk(c,'span',s)}
 tile('Open cycles',o.cycles.filter(x=>x.status==='Open').length);tile('Draft appraisals',o.reviews.filter(x=>x.status==='Draft').length);tile('Reviewed appraisals',o.reviews.filter(x=>x.status==='Reviewed').length);tile('Active proposals',o.proposals.filter(x=>x.status!=='Withdrawn').length)
 views.forEach((v,i)=>{const b=btn(tabs,v,()=>change(i));b.setAttribute('aria-pressed',String(i===state.view))})
 const k=['cycles','reviews','proposals','audit'][state.view]
 if(k!=='audit'){const bar=mk(page,'div','','row36');btn(bar,'+ Add '+['cycle','appraisal','proposal'][state.view],()=>{state.edit='new';draw()},'primary')
 const q=mk(bar,'input');q.type='search';q.placeholder='Search current records';q.setAttribute('aria-label','Search performance records');q.value=state.query;q.onchange=()=>{state.query=q.value;draw()}
 const filter=mk(bar,'select');filter.setAttribute('aria-label','Performance status filter');select(filter,[['','All statuses'],...(k==='cycles'?['Open','Closed']:k==='reviews'?['Draft','Reviewed']:['Draft','Reviewed','Withdrawn'])],state.filter);filter.onchange=()=>{state.filter=filter.value;draw()}}
 const e=state.edit==='new'?{}:state.edit?find(k,state.edit):null
 if(k==='cycles'){
 if(e){const {fields:f}=form(e.id?'Edit appraisal cycle':'Create appraisal cycle',async v=>{
 if(!str(v.title)||!validDate(v.start)||!validDate(v.end)||v.start>v.end||v.due&&(!validDate(v.due)||v.due<v.end))return alert('Check cycle dates and name.')
 if(v.status==='Closed'&&o.reviews.some(r=>r.cycle===e.id&&r.status==='Draft'))return alert('Finish or review draft appraisals before closing this cycle.')
 if(v.status==='Closed'&&e.status!=='Closed'&&!confirm('Close this cycle for editing? Existing review records will be retained.'))return
 await persist(k,{id:e.id||id(),title:str(v.title),start:v.start,end:v.end,due:v.due,status:v.status,notes:str(v.notes,1000)},e.id?'Appraisal cycle updated':'Appraisal cycle created')
 })
 field(f,'Cycle name','title','text',e.title,[],true);field(f,'Start date','start','date',e.start||today(),[],true);field(f,'End date','end','date',e.end,[],true);field(f,'Review due','due','date',e.due);field(f,'Cycle status','status','select',e.status||'Open',['Open','Closed'],true);field(f,'Cycle notes','notes','textarea',e.notes)
 }
 table(['Cycle','Start','End','Review due','Reviews','Reviewed','Status'],o.cycles.map(x=>({id:x.id,values:[x.title,x.start,x.end,x.due||'',o.reviews.filter(r=>r.cycle===x.id).length,o.reviews.filter(r=>r.cycle===x.id&&r.status==='Reviewed').length,x.status]})),'Appraisal-cycles',true,[6])
 }else if(k==='reviews'){
 if(e){
 const cycles=o.cycles.filter(x=>x.status==='Open'||x.id===e.cycle),staff=data.employees.filter(x=>active(x)||x.id===e.emp)
 if(!cycles.length||!staff.length)mk(page,'p','Create an open cycle and an employee record first.','notice36')
 else if(e.id&&find('cycles',e.cycle)?.status==='Closed'){mk(page,'p','This cycle is closed. Appraisal can be exported below. Reopen the cycle to revise it.','notice36');goalsTable(e)}
 else{
 const goals=[]
 const {fields:f,more}=form(e.id?'Edit appraisal':'Create KRA / KPI appraisal',async v=>{
 if(!cycles.some(c=>c.id===v.cycle&&c.status==='Open')||!staff.some(x=>x.id===v.emp)||!str(v.reviewer))return alert('Choose open cycle, employee and reviewer.')
 if(o.reviews.some(x=>x.id!==e.id&&x.emp===v.emp&&x.cycle===v.cycle))return alert('An appraisal already exists for this employee in this cycle.')
 const g=goals.map(x=>({kra:str(x.kra.value),kpi:str(x.kpi.value),target:str(x.target.value),actual:str(x.actual.value),weight:round(+x.weight.value),score:x.score.value===''?'':round(+x.score.value)}))
 if(!g.length||g.some(x=>!x.kra||!x.kpi||!x.target||!num(x.weight,.01,100)||x.score!==''&&!num(x.score,0,100)))return alert('Check all KRA, KPI, target, weights and scores.')
 const total=round(g.reduce((a,x)=>a+x.weight,0));if(total>100)return alert('Total weight cannot exceed 100%.')
 if(v.status==='Reviewed'&&(score({goals:g})===null||g.some(x=>!x.actual)||!str(v.reference)))return alert('Reviewed appraisals require 100% weight, all scores, actuals and a review reference.')
 if(v.status==='Reviewed'&&!confirm('Record the manual appraisal review? No salary or employment action will occur.'))return
 await persist(k,{id:e.id||id(),cycle:v.cycle,emp:v.emp,reviewer:str(v.reviewer),status:v.status,reference:str(v.reference),notes:str(v.notes,1000),goals:g},e.id?'Appraisal updated':'Appraisal recorded')
 })
 field(f,'Appraisal cycle','cycle','select',e.cycle||'', [['','Select cycle'],...cycles.map(c=>[c.id,c.title])],true);field(f,'Employee','emp','select',e.emp||'', [['','Select employee'],...staff.map(x=>[x.id,empName(x.id)])],true)
 field(f,'Reviewer (recorded)','reviewer','text',e.reviewer,[],true);field(f,'Review status','status','select',e.status||'Draft',['Draft','Reviewed'],true);field(f,'Review reference','reference','text',e.reference);field(f,'Review notes','notes','textarea',e.notes)
 mk(more,'h3','KRA and KPI scorecard');mk(more,'p','Enter weights and reviewer scores manually. Scores are calculations only. No automatic rating, selection, promotion or increment.','notice36')
 const totals=mk(more,'p','','notice36'),rowHolder=mk(more,'div')
 function total(){
 const weight=round(goals.reduce((a,x)=>a+(Number(x.weight.value)||0),0)),earned=score({goals:goals.map(x=>({weight:x.weight.value,score:x.score.value}))})
 totals.textContent='Total weight: '+weight+'% · Weighted score: '+(earned===null?'Pending complete scorecard':earned.toFixed(2)+' / 100');totals.classList.toggle('bad36',weight!==100)
 }
 function addGoal(g={}){
 const card=mk(rowHolder,'div','','goal36'),head=mk(card,'div','','row36');mk(head,'h3','Performance goal');const grid=mk(card,'div','','form36')
 const x={card,kra:field(grid,'Key result area','kra','text',g.kra,[],true),kpi:field(grid,'KPI / measure','kpi','text',g.kpi,[],true),target:field(grid,'Target / expectation','target','text',g.target,[],true),actual:field(grid,'Actual / evidence','actual','text',g.actual),weight:field(grid,'Weight (%)','weight','number',g.weight??'',[],true),score:field(grid,'Reviewer score (0–100)','score','number',g.score??'')}
 x.weight.min=.01;x.weight.max=100;x.weight.step=.01;x.score.min=0;x.score.max=100;x.score.step=.01;x.weight.oninput=x.score.oninput=total;goals.push(x)
 btn(head,'Remove goal',()=>{if(goals.length===1)return alert('Keep at least one goal.');goals.splice(goals.indexOf(x),1);card.remove();total()});total()
 }
 if(Array.isArray(e.goals)&&e.goals.length)e.goals.forEach(addGoal);else addGoal({weight:100})
 btn(more,'+ Add KRA / KPI',()=>{if(goals.length>=30)return alert('A maximum of 30 goals per appraisal is supported.');addGoal()})
 if(e.id){mk(page,'h3','Saved scorecard export');goalsTable(e)}
 }
 }
 table(['Cycle','Employee','Reviewer','Goals','Weighted score / 100','Reference','Status'],o.reviews.map(x=>({id:x.id,values:[cycleName(x.cycle),empName(x.emp),x.reviewer,(x.goals||[]).length,score(x)??'Pending',x.reference||'',x.status]})),'Appraisals',true,[6])
 }else if(k==='proposals'){
 if(e){const eligible=o.reviews.filter(x=>x.status==='Reviewed'||x.id===e.review)
 if(!eligible.length)mk(page,'p','Record a reviewed appraisal first.','notice36')
 else{
 const {fields:f,more}=form(e.id?'Edit compensation proposal':'Prepare compensation / promotion proposal',async v=>{
 const r=find('reviews',v.review);if(!r||r.status!=='Reviewed'||!validDate(v.effective)||!num(v.current,0,999999999)||!num(v.percent,0,1000)||!str(v.reason))return alert('Check review, effective date and proposal details.')
 if(v.type==='Promotion'&&!str(v.title))return alert('Enter proposed designation.')
 if(v.status==='Reviewed'&&!str(v.reference))return alert('Enter a review reference.')
 if(!confirm('Save the proposal for internal review? No payroll or designation will be changed.'))return
 await persist(k,{id:e.id||id(),review:r.id,reviewUpdated:r.updated,emp:r.emp,type:v.type,current:round(+v.current),percent:round(+v.percent),proposed:round(+v.current*(1+ +v.percent/100)),title:str(v.title),effective:v.effective,reason:str(v.reason,1000),reference:str(v.reference),status:v.status},e.id?'Compensation proposal revised':'Compensation proposal recorded')
 })
 field(f,'Reviewed appraisal','review','select',e.review||'', [['','Select reviewed appraisal'],...eligible.map(x=>[x.id,empName(x.emp)+' · '+cycleName(x.cycle)])],true);field(f,'Proposal type','type','select',e.type||'Increment',['Increment','Promotion'],true)
 const current=field(f,'Current monthly gross (₹, entered)','current','number',e.current??'',[],true),pct=field(f,'Proposed increase (%)','percent','number',e.percent??0,[],true);current.min=0;current.max=999999999;current.step=.01;pct.min=0;pct.max=1000;pct.step=.01
 field(f,'Proposed designation (if promotion)','title','text',e.title);field(f,'Proposed effective date','effective','date',e.effective,[],true);field(f,'Proposal status','status','select',e.status||'Draft',['Draft','Reviewed','Withdrawn'],true);field(f,'Review reference','reference','text',e.reference);field(f,'Reason / business justification','reason','textarea',e.reason,[],true)
 const total=mk(more,'p','','notice36');function calc(){total.textContent='Proposed monthly gross (₹): '+(num(current.value,0,999999999)&&num(pct.value,0,1000)?round(+current.value*(1+ +pct.value/100)).toLocaleString('en-IN'):'Enter current amount and proposed increase')+' · Draft only. Statutory deductions are excluded.'}
 current.oninput=pct.oninput=calc;calc()
 }}
 table(['Employee','Proposal','Current gross ₹','Increase %','Proposed gross ₹','Proposed designation','Effective','Reference','Status'],o.proposals.map(x=>({id:x.id,values:[empName(x.emp),x.type,x.current,x.percent,x.proposed,x.title||'',x.effective,x.reference||'',find('reviews',x.review)?.updated!==x.reviewUpdated&&x.status!=='Withdrawn'?'Recheck appraisal':x.status]})),'Performance-proposals',true,[8])
 }else table(['Time UTC','Activity','Record ID'],o.audit.slice().reverse().map(x=>({id:x.ref,values:[x.at,x.action,x.ref]})),'Performance-activity',false)
 if(!state.edit)feedback.textContent='Owner pilot · Use fictional records. Appraisal and compensation proposals do not change employee master, salaries or permissions.'
}
function goalsTable(e){
 table(['KRA','KPI','Target','Actual','Weight %','Reviewer score'],(e.goals||[]).map((x,i)=>({id:i,values:[x.kra,x.kpi,x.target,x.actual,x.weight,x.score]})),'Appraisal-scorecard',false)
}
})()
