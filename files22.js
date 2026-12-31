;(()=>{
'use strict'
const el=id=>document.getElementById(id)
function tag(p,t,v='',cls=''){let n=document.createElement(t);n.textContent=v;n.className=cls;p.append(n);return n}
function button(p,v,fn,cls='secondary'){let n=tag(p,'button',v,cls);n.type='button';n.onclick=fn;return n}
function esc(v){return String(v??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function office(doc,rows,title,sub,titles){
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
 const row=(r,i)=>'<row r="'+i+'">'+r.map((v,j)=>{let addr='ABCDEFGHIJKLMN'[j]+i;return typeof v==='number'?'<c r="'+addr+'" s="2"><v>'+v+'</v></c>':'<c r="'+addr+'" s="'+(i===1||i===3?1:0)+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>'}).join('')+'</row>'
 put('xl/worksheets/sheet1.xml','<worksheet xmlns="'+x+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="3" topLeftCell="A4" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+[20,30,22,22,22,22,22,22,22,22,22,22,22,22].map((n,j)=>'<col min="'+(j+1)+'" max="'+(j+1)+'" width="'+n+'" customWidth="1"/>').join('')+'</cols><sheetData>'+row(['PeoplePro · '+title+' · Confidential'],1)+row([sub],2)+row(titles,3)+rows.map((r,i)=>row(r,i+4)).join('')+'</sheetData><autoFilter ref="A3:N'+(rows.length+3)+'"/><mergeCells count="2"><mergeCell ref="A1:H1"/><mergeCell ref="A2:H2"/></mergeCells><pageSetup orientation="landscape"/></worksheet>','spreadsheetml.worksheet')
 }
 put('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+types+'</Types>')
 return fflate.zipSync(fs,{level:3})}
const panel=tag(el('pay21'),'div','','panel')
tag(panel,'h2','Payroll files')
tag(panel,'p','Uses the full reviewed run, independent of employee search. Drafts only. Verify coverage, wage bases, identifiers and current portal formats before filing. No submission or bank instruction.')
let type=tag(tag(panel,'label','Prepare file'),'select')
for(let name of ['PF ECR','ESIC contribution','Bank statement'])type.add(new Option(name))
let info=tag(panel,'p'),tools=tag(panel,'div'),input=tag(panel,'textarea')
input.setAttribute('aria-label','Paste Excel rows');input.autocomplete='off';input.spellcheck=false;input.rows=5;input.style='width:100%;white-space:pre;overflow:auto;font:13px monospace'
let output=tag(panel,'div'),status=tag(panel,'p','','warn'),preview=tag(panel,'div','','scroll')
let select=el('pay21').querySelector('select'),fields=[
['UAN','Member name','Gross wages','EPF wages','EPS wages','EDLI wages','Employee PF','Employer EPS','Employer PF','NCP days','Refund'],
['IP number','IP name','Days payable','ESI wages','Zero days reason','Last working day'],
['Account number','Beneficiary','IFSC','Net INR']]
let run,head,mode
function clear(){input.value='';status.textContent='No rows checked.';preview.replaceChildren();output.replaceChildren()}
function reset(){
 clear();mode=type.selectedIndex;head=['Employee code','Include Y/N',...fields[mode]]
 run=[...(data.runLog||[])].reverse().sort((a,b)=>b.month.localeCompare(a.month))[select.value]
 panel.hidden=!run
 if(!run)return
 info.textContent=run.month+' · '+run.ref+' · '+run.rows.length+' records. Download the template, complete all rows, then paste data cells only, starting at A4. Set Y or N on every row. Format IDs and account numbers as text to preserve leading zeros. '+(mode===1?'Use YYYY-MM-DD for last working day. Transfer checked rows to your current ESIC template. ':mode===2?'Check beneficiary details independently. ':'Enter reviewed statutory values in whole rupees. ')+'Draft inputs clear on leaving Payroll review or changing the run. Keep downloads private.'
 input.placeholder=head.join(' | ')
}
function file(rows,headers,stage){
 let name=type.value+' '+stage+' '+run.month
 saveFile(new Blob([office(false,rows,name,run.ref,headers)]),name+'.xlsx')}
function saveFile(blob,name){let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
button(tools,'Excel template',()=>file(run.rows.map(r=>[String(r[0]),'',...[
 ['',r[1],r[3],'','','',r[4],'','','',''],['',r[1],r[2],'','',''],['',r[1],'',r[7]]][mode]]),head,'template'))
button(tools,'Clear entries',clear)
input.oninput=()=>{output.replaceChildren();preview.replaceChildren();status.textContent='Check the edited rows before downloading.'}
button(tools,'Check rows',()=>{
 input.oninput()
 const source=new Map(run.rows.map(x=>[String(x[0]),x])),seen=new Set(),ids=new Set(),errors=[],result=[]
 if(source.size!==run.rows.length)return status.textContent='Duplicate employee code in saved payroll.'
 const integer=v=>/^\d{1,10}$/.test(v),max=new Date(Date.parse(run.month+'-01')).getUTCFullYear(),days=new Date(Date.UTC(max,+run.month.slice(-2),0)).getUTCDate()
 let total=0
 for(let line of input.value.split(/\r?\n/).filter(x=>x.trim())){
 let [id,include,...v]=line.split('\t').map(x=>x.trim()),r=source.get(id),err=s=>errors.push(id.slice(0,32)+' · '+s)
 if(!r||seen.has(id)){err('Unknown or duplicate employee');continue}
 seen.add(id)
 if(include.toUpperCase()==='N'){if(mode!==2&&r[4+mode]>0)err('Cannot omit a recorded contribution');continue}
 if(include.toUpperCase()!=='Y'){err('Enter Y or N');continue}
 while(v.length<fields[mode].length)v.push('')
 let [num,name,g,w,p,d,ee,eps,er,ncp,refund]=v
 if(v.length!==fields[mode].length||!name||/^[=+@-]|[#~\x00-\x1f]/.test(name)){err('Check columns and name');continue}
 if(ids.has(num)){err('Duplicate identifier');continue}ids.add(num)
 if(mode===0){
 if(!/^\d{12}$/.test(num)||!v.slice(2).every(integer)||+w>+g||+p>+w||+d>+w||+ncp>days||+ee!==r[4]||+g!==r[3])err('Check UAN, whole amounts, wage bases, gross, employee PF and NCP')
 total+=+ee
 }else if(mode===1){
 if(!/^\d{10}$/.test(num)||!integer(g)||+g>days||!integer(w)||(!+g&&!integer(p))||(p&&!integer(p))||(d&&(!validDate(d)||d>run.month+'-'+days)))err('Check IP number, days, wages, reason and last working day')
 total+=+w
 }else{
 if(!/^\d{6,24}$/.test(num)||!/^([A-Z]{4})0[A-Z0-9]{6}$/.test(g)||!/^\d{1,12}(\.\d{1,2})?$/.test(w)||+w!==r[7]||+w<=0||Math.round((r[3]-r[4]-r[5]-r[6]-r[7])*100)!==0||name!==r[1])err('Check account, name, IFSC and reconciled net pay')
 total+=+w}
 result.push([id,...v])}
 if(seen.size!==source.size)errors.push('Include a Y or N row for each employee. Missing '+(source.size-seen.size))
 if(errors.length||!result.length){status.textContent=errors.length?errors.length+' issue(s) · '+errors.slice(0,8).join(' | '):'No included employees.';return}
 status.textContent=result.length+' included · '+(source.size-result.length)+' excluded · '+['Employee PF','ESI wages','Net pay'][mode]+' ₹'+total.toLocaleString('en-IN',{maximumFractionDigits:2})+' · Format checks only. Confirm the employee mapping and values.'
 let table=tag(preview,'table')
 for(let [i,row] of [['Code',...fields[mode]],...result].entries()){let tr=tag(table,'tr');row.forEach((v,j)=>tag(tr,i?'td':'th',i&&j===1?'••••'+v.slice(-4):v))}
 button(output,'Reviewed Excel',()=>file(result,['Code',...fields[mode]],'review'),'primary')
 if(!mode)button(output,'ECR draft TXT',()=>saveFile(new Blob([result.map(r=>r.slice(1).join('#~#')).join('\r\n')]),'ECR-draft-'+run.month+'.txt'),'primary')
})
select.addEventListener('change',reset);type.onchange=reset
menu.addEventListener('click',ev=>{if(ev.target.closest('[data-tab]')===nav('pay21'))reset();else{clear();run=null}})
panel.hidden=true
})()
