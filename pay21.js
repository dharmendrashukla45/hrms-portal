;(()=>{
'use strict'
const el=id=>document.getElementById(id)
function tag(p,t,v='',cls=''){let n=document.createElement(t);n.textContent=v;n.className=cls;p.append(n);return n}
function button(p,v,fn,cls='secondary'){let n=tag(p,'button',v,cls);n.type='button';n.onclick=fn;return n}
function esc(v){return String(v??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function office(doc,rows,title,sub){
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pack='http://schemas.openxmlformats.org/package/2006/relationships',w='http://schemas.openxmlformats.org/wordprocessingml/2006/main',x='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
 let fs={},types='',put=(path,content,type)=>{fs[path]=fflate.strToU8(xml+content);if(type)types+='<Override PartName="/'+path+'" ContentType="application/vnd.openxmlformats-officedocument.'+type+'+xml"/>'}
 const links=arr=>'<Relationships xmlns="'+pack+'">'+arr.map(([t,a],i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+rel+'/'+t+'" Target="'+a+'"/>').join('')+'</Relationships>'
 put('_rels/.rels',links([['officeDocument',doc?'word/document.xml':'xl/workbook.xml']]))
 if(doc){
 const widths=[1240,1650,1210,1600,1420,1410,1350,4900],p=(v,b=false,color='16354A',size=17)=>'<w:p><w:pPr><w:spacing w:before="38" w:after="44"/></w:pPr><w:r><w:rPr>'+(b?'<w:b/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+esc(v).replaceAll('\n','</w:t><w:br/><w:t xml:space="preserve">')+'</w:t></w:r></w:p>'
 let table='<w:tbl><w:tblPr><w:tblW w:w="14780" w:type="dxa"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="65" w:type="dxa"/><w:right w:w="65" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+widths.map(n=>'<w:gridCol w:w="'+n+'"/>').join('')+'</w:tblGrid>'
 let tr=(r,i)=>'<w:tr>'+(i?'':'<w:trPr><w:tblHeader/></w:trPr>')+r.map((v,j)=>'<w:tc><w:tcPr><w:tcW w:w="'+widths[j]+'" w:type="dxa"/><w:shd w:fill="'+(!i?'124356':i%2?'EAF4F3':'F8FAFB')+'"/></w:tcPr>'+p(v,!i,i?'16354A':'FFFFFF')+'</w:tc>').join('')+'</w:tr>'
 put('word/document.xml','<w:document xmlns:w="'+w+'"><w:body>'+p('PEOPLEPRO   /   CONFIDENTIAL',true,'08756B',18)+p(title,true,'12364B',34)+p(sub,false,'486279',18)+table+tr(titles,0)+rows.map((r,i)=>tr(r,i+1)).join('')+'</w:tbl><w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:left="800" w:right="800" w:top="680" w:bottom="680" w:header="300" w:footer="300" w:gutter="0"/></w:sectPr></w:body></w:document>','wordprocessingml.document.main')
 }else{
 put('xl/workbook.xml','<workbook xmlns="'+x+'" xmlns:r="'+rel+'"><sheets><sheet name="Transactions" sheetId="1" r:id="rId1"/></sheets></workbook>','spreadsheetml.sheet.main')
 put('xl/_rels/workbook.xml.rels',links([['worksheet','worksheets/sheet1.xml'],['styles','styles.xml']]))
 put('xl/styles.xml','<styleSheet xmlns="'+x+'"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF11545D"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3">'+[0,1,2].map(i=>'<xf xfId="0" fontId="'+(i===1?1:0)+'" fillId="'+(i===1?2:0)+'" borderId="0" numFmtId="'+(i===2?4:0)+'" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>').join('')+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>','spreadsheetml.styles')
 const row=(r,i)=>'<row r="'+i+'">'+r.map((v,j)=>{let addr='ABCDEFGH'[j]+i;return typeof v==='number'?'<c r="'+addr+'" s="2"><v>'+v+'</v></c>':'<c r="'+addr+'" s="'+(i===1||i===3?1:0)+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>'}).join('')+'</row>'
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+[15,24,17,24,22,20,18,74].map((n,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+n+'" customWidth="1"/>').join('')+'</cols><sheetData>'+row(['PeoplePro · '+title+' · Confidential'],1)+row([sub],2)+row(titles,3)+rows.map((r,i)=>row(r,i+4)).join('')+'</sheetData><autoFilter ref="A3:H'+(rows.length+3)+'"/><mergeCells count="2"><mergeCell ref="A1:H1"/><mergeCell ref="A2:H2"/></mergeCells><pageSetup orientation="landscape"/></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types+'</Types>')
 return fflate.zipSync(fs,{level:3})}
async function pdf(rows,title,sub,headers=titles){
 const enc=new TextEncoder(),parts=[],offsets=[0],kids=[];let size=0
 function emit(x){let a=typeof x==='string'?enc.encode(x):x;parts.push(a);size+=a.length}
 function obj(id,s){offsets[id]=size;emit(id+' 0 obj\n'+s+'\nendobj\n')}
 emit('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 let c=document.createElement('canvas');c.width=2105;c.height=1488
 let ctx=c.getContext('2d');ctx.scale(2.5,2.5)
 const widths=[63,89,63,91,80,80,75,245]
 function rect(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 function print(v,x,y,font='9px sans-serif',col='#16354A'){ctx.font=font;ctx.fillStyle=col;ctx.fillText(v,x,y)}
 function wrap(v,w){
 ctx.font='9px sans-serif';let lines=[],s=''
 for(let ch of String(v??'')){if(ch==='\n'||ctx.measureText(s+ch).width>w-8){lines.push(s);s=''}if(ch!=='\n')s+=ch}
 lines.push(s);return lines}
 let y
 function start(){
 rect(0,0,842,596,'white');rect(0,0,842,6,'#09786b')
 print('PEOPLEPRO    /    CONFIDENTIAL',23,24,'bold 9px sans-serif','#09786b')
 print(title,23,46,'bold 18px sans-serif')
 y=62;for(let line of wrap(sub,796)){print(line,23,y);y+=12}
 rect(23,y,786,22,'#11394e');let x=23
 headers.forEach((s,i)=>{print(s,x+4,y+14,'bold 8px sans-serif','white');x+=widths[i]});y+=22}
 async function finish(){
 let i=3+kids.length*3;kids.push(i+' 0 R')
 print('PeoplePro HRMS   /   Private employee records',23,578,'9px sans-serif','#526474');print('Page '+kids.length,755,578)
 let jpg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.91));if(!jpg)throw Error()
 obj(i,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im '+(i+1)+' 0 R >> >> /Contents '+(i+2)+' 0 R >>')
 offsets[i+1]=size;emit((i+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 2105 /Height 1488 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');emit(new Uint8Array(await jpg.arrayBuffer()));emit('\nendstream\nendobj\n')
 let cmd='q 842 0 0 595 0 0 cm /Im Do Q\n';obj(i+2,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'endstream')}
 start()
 for(let [index,r] of rows.entries()){
 let cells=r.map((v,j)=>wrap(v,widths[j])),lines=Math.max(...cells.map(x=>x.length)),pos=0
 if(y+lines*12+8>560&&y>125){await finish();start()}
 while(pos<lines){
 let take=Math.min(lines-pos,Math.floor((560-y-8)/12))
 if(take<1){await finish();start();continue}
 let h=take*12+8,x=23;rect(23,y,786,h,index%2?'#f5f9fb':'#e7f3f0')
 cells.forEach((cell,j)=>{cell.slice(pos,pos+take).forEach((s,i)=>print(s,x+4,y+13+i*12));x+=widths[j]})
 y+=h;pos+=take}}
 await finish();obj(2,'<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>')
 let ref=size;emit('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let n of offsets.slice(1))emit(String(n).padStart(10,'0')+' 00000 n \n')
 emit('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+ref+'\n%%EOF')
 return new Blob(parts,{type:'application/pdf'})}
const hub=tag(el('work'),'section'),tab=button(menu,'Payroll review',open)
hub.id=tab.dataset.tab='pay21';hub.hidden=true;nav('salary').after(tab)
tag(document.head,'style',`
#pay21{min-width:0}#pay21 .hero{background:linear-gradient(120deg,#102f42,#08746b);color:white;padding:22px;border-radius:18px}
#pay21 .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:14px;margin:14px 0}
#pay21 label,#pay21 select,#pay21 input{width:100%;min-width:0;display:block}
#pay21 button{margin:4px 6px 4px 0}#pay21 .scroll{overflow:auto;max-height:475px}
#pay21 td,#pay21 th{white-space:nowrap;text-align:right;padding:11px}#pay21 th{position:sticky;top:0;background:#123649;color:white}
#pay21 td:first-child,#pay21 th:first-child{text-align:left}
#pay21 .cols article{border-top:4px solid #18a38a;background:#f0f7f7;border-radius:10px;padding:13px;overflow-wrap:anywhere}
#pay21 b{display:block;font-size:19px}#pay21 .warn{color:#9a4206;background:#fff6ea;padding:10px;border-radius:8px}
`)
let hero=tag(hub,'div','','hero');tag(hero,'small','OWNER   /   PAYROLL');tag(hero,'h1','Payroll review');tag(hero,'p','Compare archived runs and check deductions before sharing a payslip.')
button(hero,'Open payroll',()=>nav('salary').click())
const panel=tag(hub,'div','','panel'),filters=tag(panel,'div','','cols')
function field(p,label,type){let n=tag(tag(p,'label',label),type==='select'?'select':'input');if(type!=='select')n.type=type;return n}
let current=field(filters,'Reviewed run','select'),previous=field(filters,'Compare with','select'),search=field(filters,'Employee code or name','search'),mode=field(filters,'Report','select')
for(let k of ['Net pay comparison','PF & ESIC review','Gross to net'])mode.add(new Option(k,k))
const note=tag(panel,'p','','muted'),metrics=tag(panel,'div','','cols'),actions=tag(panel,'div'),grid=tag(panel,'div','','scroll'),detail=tag(hub,'div','','panel')
const money=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}),round=n=>Math.round(n*100)/100
let runs=[],titles=[],rows=[],label=''
function open(){
 for(let b of menu.querySelectorAll('button'))b.classList.toggle('active',b===tab)
 for(let s of document.querySelectorAll('main section'))s.hidden=s!==hub
 runs=[...(data.runLog||[])].reverse().sort((a,b)=>b.month.localeCompare(a.month))
 current.replaceChildren();runs.forEach((r,i)=>current.add(new Option(runName(r),i)))
 search.value='';compare();window.scrollTo(0,0)}
function runName(r){return r.month+' · '+r.ref+' · '+r.stamp.slice(0,16)+' UTC'}
function compare(){
 previous.replaceChildren(new Option('No comparison',''))
 let a=runs[current.value]
 if(a){let monthBefore=new Date(Date.parse(a.month+'-01')-86400000).toISOString().slice(0,7)
 runs.forEach((r,i)=>{if(i!=current.value&&r.month<=a.month){previous.add(new Option(runName(r),i));if(r.month===monthBefore&&!previous.value)previous.value=i}})}
 draw()}
current.onchange=compare;previous.onchange=mode.onchange=search.oninput=draw
function amounts(r){return r.slice(2,8).map(Number)}
function validRun(r){return new Set(r.rows.map(x=>String(x[0]))).size===r.rows.length&&r.rows.every(x=>x.length>=8&&x[0]&&x.slice(2,8).every(n=>typeof n==='number'&&Number.isFinite(n)))}
function mismatch(x){return Math.abs(round(x[3]-x[4]-x[5]-x[6]-x[7]))>0}
function draw(){
 for(let x of [metrics,actions,grid,detail])x.replaceChildren()
 detail.hidden=true;rows=[]
 let a=runs[current.value],b=runs[previous.value]
 if(!a){note.textContent='No reviewed payroll runs yet. Open Payroll to review and archive a run.';return}
 if(!validRun(a)||b&&!validRun(b)){note.textContent='Review duplicate codes or invalid amounts in the archive.';return}
 let q=search.value.trim().toLowerCase(),idx=r=>new Map((r?.rows||[]).map(x=>[String(x[0]),x])),now=idx(a),old=idx(b)
 let ids=[...new Set([...now.keys(),...old.keys()])].filter(id=>[id,now.get(id)?.[1],old.get(id)?.[1]].join(' ').toLowerCase().includes(q))
 let n=mode.selectedIndex
 if(n)ids=ids.filter(k=>now.has(k))
 const sum=(source,j)=>round(ids.reduce((s,k)=>s+(source.get(k)?.[j]||0),0))
 for(let [k,v] of [['Gross',sum(now,3)],['Employee PF',sum(now,4)],['Employee ESIC',sum(now,5)],['Net pay',sum(now,7)],['Net change',b&&!n?round(sum(now,7)-sum(old,7)):null]]){
 let card=tag(metrics,'article',k);tag(card,'b',v===null?'—':money(v))}
 label=runName(a)+(b&&!n?' vs '+runName(b):'')+' · '+ids.length+' rows · INR'
 note.textContent=label+' · '+ids.filter(k=>now.has(k)&&mismatch(now.get(k))).length+' net mismatches. '+(n===1?'Employee deductions only. Not a filing or eligibility check.':'Totals follow the filter. Select a code for details.')
 titles=['Code','Employee',...[['Paid days','Earlier net','Net','Change','Gross','Review'],['Paid days','Gross','PF','ESIC','Total','Review'],['Gross','PF','ESIC','Other','Net','Review']][n]]
 let table=tag(grid,'table'),h=tag(tag(table,'thead'),'tr');titles.forEach(v=>tag(h,'th',v))
 let body=tag(table,'tbody')
 for(let id of ids){
 let x=now.get(id),y=old.get(id),r=x||y,flags=[]
 if(!x)flags.push('Earlier run only')
 if(!n&&b&&!y)flags.push('Current run only')
 if(x&&mismatch(x))flags.push('Net mismatch')
 if(x&&x[7]<0)flags.push('Negative net')
 if(!n&&x&&y)for(let [i,key] of ['Paid days','Gross','PF','ESIC','Other'].entries())if(x[i+2]!==y[i+2])flags.push(key+' changed')
 let values=!n?[x?.[2],y?.[7],x?.[7],b?round((x?.[7]||0)-(y?.[7]||0)):null,x?.[3]]:n===1?[...x.slice(2,6),round(x[4]+x[5])]:x.slice(3,8)
 let line=[id,r[1],...values.map(v=>v??''),flags.join(', ')];rows.push(line)
 let tr=tag(body,'tr');button(tag(tr,'td'),id,()=>slip(r,x?a:b));line.slice(1).forEach(v=>tag(tr,'td',v===''?'—':v))
 if(flags.length)tr.lastChild.className='warn'}
 if(!rows.length){tag(actions,'p','No matching records.');return}
 for(let k of ['Excel','PDF','Word'])button(actions,k,()=>download(k,mode.value,rows,label),'primary')
}
async function download(k,title,items,sub){
 let ext={Excel:'xlsx',PDF:'pdf',Word:'docx'}[k]
 let blob=k==='PDF'?await pdf(items,title,sub):new Blob([office(k==='Word',items,title,sub)])
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='PeoplePro-'+title.replace(/[^a-z0-9]/gi,'-')+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
function slip(r,a){
 detail.hidden=false;detail.replaceChildren();tag(detail,'h2','Payslip preview · '+r[1]);tag(detail,'p',r[0]+' · '+runName(a))
 let cards=tag(detail,'div','','cols')
 ;['Paid days','Gross','PF','ESIC','Other deductions','Net pay'].forEach((k,i)=>tag(tag(cards,'article',k),'b',i?money(r[i+2]):r[2]))
 if(mismatch(r))tag(detail,'p','Net mismatch. Review the archived run.','warn')
 else button(detail,'Download preview PDF',async()=>{
 const title='Pay summary '+a.month+' '+r[0],sub=runName(a)+' · INR · Private preview only'
 const make=async headers=>{
 return pdf([[r[0],r[1],...amounts(r)]],title,sub,headers)}
 let blob=await make(['Code','Employee','Days','Gross','PF','ESIC','Other','Net pay'])
 let link=document.createElement('a');link.download='Pay-summary-'+a.month+'.pdf';link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 })
 tag(detail,'h3','Adjustment preview');tag(detail,'p','Enter already reviewed adjustments in INR. No tax recalculation, saving, payment or change to the archived run.')
 let fields=tag(detail,'div','','cols'),output=tag(detail,'p','','warn')
 let inputs=['Arrears','Bonus','Loan recovery','Other extra deductions'].map(k=>{let f=field(fields,k,'number');f.min=0;f.step='0.01';f.max=99999999;f.value=0;f.oninput=update;return f})
 function update(){if(inputs.some(f=>!f.value||!f.checkValidity()))return output.textContent='Enter non-negative amounts with up to two decimals.'
 let [ar,bo,lo,de]=inputs.map(f=>Math.round(+f.value*100)),net=(Math.round(r[7]*100)+ar+bo-lo-de)/100
 output.textContent='Illustrative net '+money(net)+(net<0?' · Review deductions':'')}
 update();detail.scrollIntoView({block:'start'})}
})()
