;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='org44';hub.hidden=true
const nav44=btn(menu,'Organisation Readiness',open);nav44.dataset.tab=hub.id
btn(home,'Open Organisation Readiness',()=>nav44.click())
mk(document.head,'style',`
#org44 .hero44{background:linear-gradient(118deg,#12444b,#087a6d);color:#fff;padding:24px;border-radius:16px;margin-bottom:16px}
#org44 .hero44 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#org44 .hero44 p{color:#d4eeeb;margin:0;max-width:720px}
#org44 .metrics44{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
#org44 .metric44{border:1px solid #d7e4e8;border-top:4px solid #0d9488;border-radius:14px;background:white;padding:15px;min-width:0}
#org44 .metric44 b{display:block;font-size:27px;color:#12444a;font-variant-numeric:tabular-nums}
#org44 .row44{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0}#org44 .row44 button[aria-pressed=true]{background:#076a63;color:white}
#org44 .row44 input,#org44 .row44 select{max-width:100%;min-width:0}
#org44 .form44{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:12px}
#org44 .form44 label{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:13px}
#org44 .form44 input,#org44 .form44 select,#org44 .form44 textarea{width:100%;max-width:100%;box-sizing:border-box;font:inherit}
#org44 textarea{min-height:75px;border:1px solid #dbe4e8;padding:9px;border-radius:8px}
#org44 .sheet44{overflow:auto;max-height:65vh;margin:12px 0;border:1px solid #dbe5e9;border-radius:10px}
#org44 td,#org44 th{padding:10px;text-align:left;vertical-align:top}
#org44 th{position:sticky;top:0;background:#12444b;color:white;white-space:nowrap}
#org44 td{min-width:90px;max-width:250px;overflow-wrap:anywhere;white-space:normal}
#org44 .pill44{display:inline-block;border-radius:20px;padding:5px 9px;color:#865812;background:#fff1d3;font-weight:600;font-size:12px}
#org44 .pill44.ok{background:#def5e9;color:#12664e}#org44 .pill44.off{background:#e9edf1;color:#536676}#org44 .pill44.gap{background:#ffe6dc;color:#99401c}
#org44 .notice44{padding:12px;border-radius:10px;background:#e4f5f1;color:#28564f}
@media(max-width:650px){#org44 .metrics44{grid-template-columns:1fr 1fr}#org44 .hero44{padding:18px}#org44 .metric44{padding:12px}}
@media print{body.orgPrint44 *{visibility:hidden!important}body.orgPrint44 #print44,body.orgPrint44 #print44 *{visibility:visible!important}body.orgPrint44 #print44{display:block!important;position:absolute;inset:0;background:white;color:black;font-size:11px;width:100%}body.orgPrint44 #print44 table{width:100%;border-collapse:collapse}body.orgPrint44 #print44 th,body.orgPrint44 #print44 td{border:1px solid #cbd5e1;padding:6px;text-align:left}}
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
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Organisation" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links('worksheets/sheet1.xml','worksheet'))
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><cols>'+rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="24" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>'<c r="'+String.fromCharCode(65+j)+(i+1)+'" '+(typeof v==='number'&&Number.isFinite(v)?'><v>'+v+'</v>':'t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is>')+'</c>').join('')+'</row>').join('')+'</sheetData></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types.join('')+'</Types>')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([fflate.zipSync(fs)],{type:'application/vnd.openxmlformats-officedocument.'+(doc?'wordprocessingml.document':'spreadsheetml.sheet')}));a.download='PeoplePro-'+title+(doc?'.docx':'.xlsx');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function printReport(rows,title){
 const p=mk(document.body,'div');p.id='print44';p.style.display='none';mk(p,'h1',title);mk(p,'p','PeoplePro HRMS · Confidential · '+today())
 const t=mk(p,'table');rows.forEach((r,i)=>{const tr=mk(t,'tr');r.forEach(x=>mk(tr,i===0?'th':'td',x))})
 document.body.classList.add('orgPrint44');const clean=()=>{p.remove();document.body.classList.remove('orgPrint44')};window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch{clean()}
}
const hero=mk(hub,'div','','hero44');mk(hero,'h1','Organisation readiness');mk(hero,'p','Review company and unit assignments before a commercial rollout. This workspace remains shared by its owner. Company filtering is not tenant isolation.')
const cards=mk(hub,'div','','metrics44'),tabs=mk(hub,'div','','row44'),page=mk(hub,'div')
let view=0,company='',q=''
const array=(obj,k)=>Array.isArray(obj?.[k])?obj[k].filter(x=>x&&typeof x==='object'):[]
function go(k){menu.querySelector('[data-tab="'+k+'"]')?.click()}
function open(){for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav44);for(const s of root.querySelectorAll('section'))s.hidden=s!==hub;company='';q='';draw();window.scrollTo(0,0)}
function tile(label,n){const c=mk(cards,'div','','metric44');mk(c,'b',n);mk(c,'span',label)}
function table(head,rows,title){const f=rows.filter(x=>x.join(' ').toLowerCase().includes(q.toLowerCase())),vals=[head,...f],panel=mk(page,'div','','panel'),bar=mk(panel,'div','','row44')
 btn(bar,'Excel XLSX',()=>file(vals,title,false));btn(bar,'Word',()=>file(vals,title,true));btn(bar,'CSV',()=>csvOut('PeoplePro-'+title,vals));btn(bar,'Print / PDF',()=>printReport(vals,title))
 if(!f.length){mk(panel,'p','No matching records.');return}
 const t=mk(mk(panel,'div','','sheet44'),'table'),tr=mk(mk(t,'thead'),'tr');head.forEach(x=>mk(tr,'th',x));for(const row of f){const rr=mk(t,'tr');row.forEach(x=>mk(rr,'td',x))}
}
function draw(){
 cards.replaceChildren();tabs.replaceChildren();page.replaceChildren()
 const units=array(data,'units'),staff=array(data,'employees'),names=[...new Set(units.map(x=>x.company).filter(Boolean))].sort(),activeStaff=staff.filter(active),mapped=new Map(units.map(x=>[x.code,x]))
 const issues=staff.filter(e=>!e.unitCode||!mapped.has(e.unitCode)),dup=units.filter((u,i)=>units.findIndex(x=>x.code===u.code)!==i)
 tile('Companies in owner workspace',names.length);tile('Company / unit records',units.length);tile('Active employees',activeStaff.length);tile('Employees needing unit review',issues.length)
 ;['Company / unit overview','Allocation exceptions','Commercial launch readiness'].forEach((x,i)=>{const b=btn(tabs,x,()=>{view=i;company='';q='';draw()});b.setAttribute('aria-pressed',String(view===i))})
 if(view===2){
 const p=mk(page,'div','','panel');mk(p,'h2','Production launch gates');mk(p,'p','The current application is an owner pilot. No customer workspaces or commercial access are enabled.')
 const items=[['Company master and unit reports','Available in owner workspace'],['Owner and employee login','Existing HRMS authentication flow'],['Separate company identity and tenant ID','Not implemented for independent customers'],['Server-side tenant access isolation','Required; not verified'],['Per-tenant roles, files and data export','Required; not verified'],['Tenant-scoped backups and recovery drill','Required'],['Audit log integrity and privacy controls','Requires production review'],['Cross-tenant tests and load test','Required before commercial release']]
 const t=mk(mk(p,'div','','sheet44'),'table'),tr=mk(mk(t,'thead'),'tr');['Launch gate','Status'].forEach(x=>mk(tr,'th',x));for(const item of items){const rr=mk(t,'tr');item.forEach(x=>mk(rr,'td',x))}
 mk(p,'p','Do not give customers access to this shared workspace or use real customer employee data until separate backend isolation, authorisation and recovery are tested.','notice44');return
 }
 const bar=mk(page,'div','','row44');const sel=mk(bar,'select');sel.setAttribute('aria-label','Company filter');sel.add(new Option('All companies',''));for(const n of names)sel.add(new Option(n,n));sel.value=company;sel.onchange=()=>{company=sel.value;draw()};if(view===1)sel.hidden=true
 const input=mk(bar,'input');input.type='search';input.setAttribute('aria-label','Search organisation report');input.placeholder='Search report';input.value=q;input.onchange=()=>{q=input.value;draw()};btn(bar,'Open Company Master',()=>go('companies'));btn(bar,'Open Employee Master',()=>go('employees'))
 if(view===0){
 const selected=units.filter(u=>!company||u.company===company)
 table(['Company','Unit','Code','Workplace','City','Active employees','All employee records','Master review'],selected.map(u=>{const rows=staff.filter(e=>e.unitCode===u.code);return[u.company||'Missing',u.unit||'Missing',u.code,u.type||'',u.city||'',rows.filter(active).length,rows.length,!u.company||!u.unit||!u.code||dup.some(x=>x.code===u.code)?'Review master record':'Mapped']}),'Company-unit-report')
 }else{
 const rows=issues.map(e=>[e.id,e.name,e.dept||'',e.unitCode||'Unassigned',e.unitCode?'Unknown unit code':'Unit not assigned',active(e)?'Active':'Not active'])
 table(['Employee code','Name','Department','Recorded unit code','Allocation issue','Employee status'],rows,'Unit-allocation-exceptions')
 }
 mk(page,'p','Read-only allocation report. No employee records, payroll, accounts or permissions are changed. Exported files are confidential.','notice44')
}
})()
