;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='talent41';hub.hidden=true
const nav41=btn(menu,'Talent Operations',open);nav41.dataset.tab=hub.id
btn(home,'Open Talent Operations',()=>nav41.click())
mk(document.head,'style',`
#talent41 .hero41{background:linear-gradient(118deg,#12414b,#087a6d);color:#fff;padding:24px;border-radius:16px;margin-bottom:16px}
#talent41 .hero41 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#talent41 .hero41 p{color:#d4eeeb;margin:0;max-width:720px}
#talent41 .metrics41{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#talent41 .metric41{border:1px solid #d7e4e8;border-top:4px solid #0d9488;border-radius:14px;background:white;padding:15px;min-width:0}
#talent41 .metric41 b{display:block;font-size:27px;color:#12414a;font-variant-numeric:tabular-nums}
#talent41 .row41{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}#talent41 .row41 button[aria-pressed=true]{background:#076a63;color:white}
#talent41 .row41 input,#talent41 .row41 select{max-width:100%;min-width:0}
#talent41 .form41{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px}
#talent41 .form41 label{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:13px}
#talent41 .form41 input,#talent41 .form41 select,#talent41 .form41 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}
#talent41 textarea{min-height:75px;border:1px solid #dbe4e8;padding:9px;border-radius:8px}
#talent41 .sheet41{overflow:auto;max-height:65vh;margin:12px 0;border:1px solid #dbe5e9;border-radius:10px}
#talent41 td,#talent41 th{padding:10px;text-align:left;vertical-align:top}
#talent41 th{position:sticky;top:0;background:#12414b;color:white;white-space:nowrap}
#talent41 td{min-width:90px;max-width:250px;overflow-wrap:anywhere;white-space:normal}
#talent41 .pill41{display:inline-block;border-radius:20px;padding:5px 9px;color:#865812;background:#fff1d3;font-weight:600;font-size:12px}
#talent41 .pill41.ok{background:#def5e9;color:#12664e}#talent41 .pill41.off{background:#e9edf1;color:#536676}#talent41 .pill41.gap{background:#ffe6dc;color:#99401c}
#talent41 .notice41{padding:12px;border-radius:10px;background:#e4f5f1;color:#28564f}
@media(max-width:650px){#talent41 .metrics41{grid-template-columns:1fr 1fr}#talent41 .hero41{padding:18px}#talent41 .metric41{padding:12px}}
@media print{body.talentPrint41 *{visibility:hidden!important}body.talentPrint41 #print41,body.talentPrint41 #print41 *{visibility:visible!important}body.talentPrint41 #print41{display:block!important;position:absolute;inset:0;background:white;color:black;font-size:11px;width:100%}body.talentPrint41 #print41 table{width:100%;border-collapse:collapse}body.talentPrint41 #print41 th,body.talentPrint41 #print41 td{border:1px solid #cbd5e1;padding:6px;text-align:left}}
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
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Talent" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links('worksheets/sheet1.xml','worksheet'))
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" '+(typeof v==='number'&&Number.isFinite(v)?'><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types.join('')+'</Types>')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync(fs)],{type:'application/vnd.openxmlformats-officedocument.'+(doc?'wordprocessingml.document':'spreadsheetml.sheet')}));a.download='PeoplePro-'+title+(doc?'.docx':'.xlsx');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function printReport(rows,title){
 const p=mk(document.body,'div');p.id='print41';p.style.display='none';mk(p,'h1',title);mk(p,'p','PeoplePro HRMS · Confidential · '+today())
 const t=mk(p,'table');rows.forEach((r,i)=>{const tr=mk(t,'tr');r.forEach(x=>mk(tr,i===0?'th':'td',x))})
 document.body.classList.add('talentPrint41');const clean=()=>{p.remove();document.body.classList.remove('talentPrint41')};window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch{clean()}
}
const hero=mk(hub,'div','','hero41');mk(hero,'h1','Talent operations');mk(hero,'p','Follow up vacancy targets, joining readiness and review-cycle coverage. Data is read from the existing recruitment and performance registers.')
const cards=mk(hub,'div','','metrics41'),tabs=mk(hub,'div','','row41'),page=mk(hub,'div')
const emp=id=>data.employees.find(x=>x.id===id),empName=id=>{const e=emp(id);return e?id+' · '+e.name:id+' · Not in current master'}
const list=(obj,key)=>Array.isArray(obj?.[key])?obj[key].filter(v=>v&&typeof v==='object'):[]
let mode=0,scope='',query=''
function open(){for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav41);for(const s of root.querySelectorAll('section'))s.hidden=s!==hub;scope='';query='';draw();window.scrollTo(0,0)}
function jump(id){menu.querySelector('[data-tab="'+id+'"]')?.click()}
function tile(name,value){const n=mk(cards,'div','','metric41');mk(n,'b',value);mk(n,'span',name)}
function tbl(head,rows,title){const filtered=rows.filter(x=>x.join(' ').toLowerCase().includes(query.toLowerCase())),vals=[head,...filtered],panel=mk(page,'div','','panel'),bar=mk(panel,'div','','row41')
 btn(bar,'Excel XLSX',()=>file(vals,title,false));btn(bar,'Word',()=>file(vals,title,true));btn(bar,'CSV',()=>csvOut('PeoplePro-'+title,vals));btn(bar,'Print / PDF',()=>printReport(vals,title))
 if(!filtered.length){mk(panel,'p','No matching records.');return}const table=mk(mk(panel,'div','','sheet41'),'table'),tr=mk(mk(table,'thead'),'tr');head.forEach(x=>mk(tr,'th',x));for(const row of filtered){const r=mk(table,'tr');for(const x of row){const cell=mk(r,'td');if(['Overdue','Ready for review','Reviewed','Pending checklist','Review missing','Completed','Draft'].includes(x))mk(cell,'span',x,'pill41 '+(['Reviewed','Ready for review','Completed'].includes(x)?'ok':x==='Overdue'?'gap':''));else cell.textContent=x}}}
function draw(){cards.replaceChildren();tabs.replaceChildren();page.replaceChildren()
const r=data.recruit35,p=data.pms36,vacs=list(r,'vacancies'),cands=list(r,'candidates'),ints=list(r,'interviews'),onb=list(r,'onboarding'),cycles=list(p,'cycles'),reviews=list(p,'reviews'),staff=data.employees.filter(active)
const open=vacs.filter(v=>v.status==='Open'),todayDate=today(),joined=id=>cands.filter(c=>c.vacancy===id&&c.stage==='Joined').length
tile('Open hiring positions',open.reduce((sum,v)=>sum+Math.max(0,(Number(v.positions)||0)-joined(v.id)),0))
tile('Hiring targets overdue',open.filter(v=>v.target&&v.target<todayDate&&joined(v.id)<Number(v.positions)).length)
tile('Joining checklists pending',onb.filter(x=>!Array.isArray(x.done)||x.done.slice(0,6).filter(Boolean).length<6).length)
tile('Open appraisal cycles',cycles.filter(c=>c.status==='Open').length)
;['Recruitment pipeline','Joining follow-up','Review coverage'].forEach((x,i)=>{const b=btn(tabs,x,()=>{mode=i;scope='';query='';draw()});b.setAttribute('aria-pressed',String(i===mode))})
const bar=mk(page,'div','','row41');const select=mk(bar,'select');select.setAttribute('aria-label',mode===2?'Appraisal cycle':'Vacancy');const opts=mode===2?cycles.map(x=>[x.id,x.title]):vacs.map(x=>[x.id,x.title+' · '+x.dept]);select.add(new Option(mode===2?'Select appraisal cycle':'All vacancies',''));for(const [id,name] of opts)select.add(new Option(name,id));select.value=scope;select.onchange=()=>{scope=select.value;draw()};const q=mk(bar,'input');q.type='search';q.placeholder='Search this report';q.setAttribute('aria-label','Search talent report');q.value=query;q.onchange=()=>{query=q.value;draw()};btn(bar,mode===2?'Open Performance Management':'Open Recruitment & Onboarding',()=>jump(mode===2?'pms36':'recruit35'))
if(mode===0){
 const selected=vacs.filter(x=>!scope||x.id===scope),rows=selected.map(v=>{const c=cands.filter(x=>x.vacancy===v.id),actual=c.filter(x=>x.stage==='Joined').length,remaining=Math.max(0,(Number(v.positions)||0)-actual),scheduled=ints.filter(i=>i.status==='Scheduled'&&c.some(x=>x.id===i.candidate)).length;return [v.title,v.dept,v.status,v.positions,c.length,c.filter(x=>x.stage==='Shortlisted').length,c.filter(x=>['Selected','Offer draft','Offer accepted'].includes(x.stage)).length,scheduled,actual,remaining,v.target||'Not set',v.status==='Open'&&remaining>0&&v.target&&v.target<todayDate?'Overdue':'—']})
 tbl(['Vacancy','Department','Status','Openings','Applications','Shortlisted','Offer pipeline','Scheduled interviews','Joined','Unfilled','Target date','Follow-up'],rows,'Hiring-pipeline')
}else if(mode===1){
const checklist=['Joining details','Documents','Induction','Manager assignment','Employee master','Access review']
const accepted=cands.filter(x=>['Offer accepted','Joined'].includes(x.stage)&&(!scope||x.vacancy===scope))
const rows=accepted.map(c=>{const o=onb.find(x=>x.candidate===c.id),v=vacs.find(x=>x.id===c.vacancy),remaining=checklist.filter((_,i)=>!o?.done?.[i]),linked=o?.employee?emp(o.employee):null;return [c.name,v?.title||'Missing vacancy',c.stage,o?.joining||'Not scheduled',o?.owner||'Unassigned',o?.employee||'Not linked',o?.employee&&!linked?'Check employee code':linked?'Code exists; verify identity':'Not linked',remaining.join(', ')||'None',!o?'Checklist missing':remaining.length&&o.joining<todayDate?'Overdue':remaining.length?'Pending checklist':'Completed']})
tbl(['Candidate','Vacancy','Stage','Joining','Coordinator','Recorded employee code','Link check','Remaining tasks','Follow-up'],rows,'Joining-follow-up')
}else{
const cycle=cycles.find(x=>x.id===scope);if(!cycle){mk(page,'p','Select an appraisal cycle to see coverage.','notice41');return}
const curr=staff.map(x=>x.id),historical=reviews.filter(x=>x.cycle===cycle.id&&!curr.includes(x.emp)).map(x=>x.emp),population=[...new Set([...curr,...historical])],reviewed=curr.filter(id=>reviews.some(x=>x.cycle===cycle.id&&x.emp===id&&x.status==='Reviewed')).length
mk(page,'p','Current active roster: '+staff.length+' · Reviewed: '+reviewed+' · Coverage: '+(staff.length?(100*reviewed/staff.length).toFixed(1)+'%':'Not applicable')+' · Review due: '+(cycle.due||'Not set')+'. Current roster is not a historical cycle eligibility list.','notice41')
tbl(['Employee','Department','Population','Review status','Reviewer','Review reference','Follow-up'],population.map(id=>{const e=emp(id),matches=reviews.filter(x=>x.cycle===cycle.id&&x.emp===id),a=matches.find(x=>x.status==='Reviewed')||matches[0];return [empName(id),e?.dept||'Unknown',curr.includes(id)?'Current active roster':'Historical review record',a?.status||'Review missing',a?.reviewer||'',a?.reference||'',!a||a.status!=='Reviewed'?cycle.due&&cycle.due<todayDate?'Overdue':'Pending review':'—']}),'Appraisal-coverage')
}
mk(page,'p','Read-only report. No candidate ranking, hiring, appraisal score, promotion, salary or employee account is changed.','notice41')
}
})()
