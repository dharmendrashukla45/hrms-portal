const pp28=(()=>{
const colors=[
 ['Green','✓','D8F6E7','105336','Approved|Present|Completed|Published|Active|Enabled|Paid|Archived|Registered|Reviewed|Success|Posted'],
 ['Amber','◷','FFF1C2','694600','Pending|Open|HR|Final review|Pending approval|Pending verification|Half Day|Waiting'],
 ['Red','×','FFE0E2','851D32','Absent|Rejected|Declined|Overdue|Failed|Error|Blocked'],
 ['Blue','●','DFEBFF','154792','Submitted|In Progress|Processing|In Process|Leave|Paid Leave|Draft|Sent'],
 ['Orange','!','FFE6CF','873809','Correction required|Returned|Needs revision|Miss Punch|Missing IN|Missing OUT|Incomplete punch|Status only|Review'],
 ['Purple','↗','EFE3FF','56298D','Manager|HOD|Forwarded|Weekly Off|Management'],
 ['Grey','–','E9EDF3','344556','Cancelled|Canceled|Withdrawn|Suspended|Inactive|Exited|Unmarked|Not Marked|Locked|Paused'],
 ['Sky blue','◇','D7F5FF','07526B','Holiday'],
 ['Brown','◷','F2E3D6','683A1C','Late|Late coming']
]
const index=new Map()
colors.forEach((a,i)=>a[4].split('|').forEach(k=>index.set(k.toLowerCase(),i)))
function tone(s){return index.get(String(s).trim().toLowerCase())??-1}
function paint(n,s){
 const i=tone(s)
 if(i<0)return
 const [,symbol,bg,fg]=colors[i]
 n.style.setProperty('--bg28','#'+bg);n.style.setProperty('--fg28','#'+fg)
 n.classList.add('tone28');n.dataset.mark28=symbol;n.title=s
}
function chip(n,s){
 if(tone(s)<0)return
 const b=document.createElement('span');b.className='chip28';b.textContent=s;paint(b,s);n.append(b)
}
function attendance(s,a,b,late){return s!=='Present'?s:!a&&!b?'Status only':!a||!b?'Miss Punch':late?'Late':s}
function label(r){
 if(r[1]==='HR tasks'&&r[5]!=='Completed'&&r[0]&&r[0]<today())return 'Overdue'
 if(['Attendance','Punch exceptions'].includes(r[1])&&r[5]==='Present'){
 if(/Status only|Missing IN|Missing OUT/.test(r[7]))return /Status only/.test(r[7])?'Status only':'Miss Punch'
 if(/Late \d+m/.test(r[7]))return 'Late'
 }
 return r[5]
}
function timeline(n,r){
 const details=document.createElement('details'),head=document.createElement('summary')
 head.textContent='Approval history';details.append(head)
 const list=document.createElement('ol');list.className='flow28'
 for(const line of (r.trail||'').split('\n').filter(Boolean)){
 const li=document.createElement('li');li.textContent=line
 const k=line.split(' · ')[0].split(' to ').pop()
 if(tone(k)>=0)paint(li,k)
 list.append(li)
 }
 const li=document.createElement('li');li.textContent='Current · '+r.stage;paint(li,r.stage);list.append(li)
 details.append(list);n.append(details)
}
const style=document.createElement('style')
style.textContent=`
body .tone28{background:var(--bg28)!important;color:var(--fg28)!important}
body .chip28{display:inline-flex;align-items:center;gap:5px;margin:3px 4px 3px 0;padding:4px 9px;border-radius:14px;font:600 12px/1.35 system-ui;vertical-align:middle;white-space:normal}
.chip28:before,.flow28 li:before,#metrics19 .tone28:before{content:attr(data-mark28) ' ';font-weight:800}
.flow28{list-style:none;border-left:2px solid #9cb6bf;padding-left:10px}
.flow28 li{margin:6px 0;padding:7px 10px;border-radius:8px;font-size:13px}
#metrics19 .tone28 small,#metrics19 .tone28 b{color:inherit!important}
#cal i.tone28{position:relative;font-weight:700}
#cal i.tone28:after{content:attr(data-mark28);font:700 10px system-ui;position:absolute;top:0;right:2px}
#taskRows tr.due28 td:first-child{border-left:4px solid #c4384b}
#legend28{display:flex;flex-wrap:wrap;margin:8px 0}
`
document.head.append(style)
return {colors,tone,paint,chip,attendance,label,timeline}
})()
