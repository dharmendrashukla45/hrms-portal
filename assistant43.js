;(()=>{
'use strict'
const root=document.getElementById('work'),menu=root?.querySelector('.tabs'),home=document.getElementById('dashboard')
if(!menu||!home)return
const mk=(p,t,v='',cls='')=>{const n=document.createElement(t);n.textContent=v;if(cls)n.className=cls;p.append(n);return n}
const btn=(p,v,fn,cls='secondary')=>{const b=mk(p,'button',v,cls);b.type='button';b.onclick=fn;return b}
const hub=mk(root,'section');hub.id='assistant43';hub.hidden=true
const nav43=btn(menu,'Smart HR Assistant',open);nav43.dataset.tab=hub.id
btn(home,'Open Smart HR Assistant',()=>nav43.click())
mk(document.head,'style',`
#assistant43 .hero43{background:linear-gradient(118deg,#12384b,#087a6d);color:white;padding:24px;border-radius:16px;margin-bottom:16px}
#assistant43 .hero43 h1{font-size:clamp(24px,4vw,34px);margin:4px 0 8px}#assistant43 .hero43 p{color:#d4eeeb;margin:0}
#assistant43 .cards43{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px}
#assistant43 .card43{background:#fff;border:1px solid #dbe5e9;border-top:4px solid #0d9488;border-radius:12px;padding:14px;min-width:0}
#assistant43 .card43 b{display:block;color:#143b4b;font-size:26px}
#assistant43 .row43{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}#assistant43 .row43 button{min-width:0}
#assistant43 .ask43{display:flex;flex-wrap:wrap;gap:8px;align-items:end}#assistant43 .ask43 label{flex:1 1 220px}#assistant43 .ask43 input{display:block;width:100%;box-sizing:border-box}
#assistant43 .reply43{background:#e6f5ef;color:#254e49;padding:14px;border-radius:10px;line-height:1.5}
#assistant43 .reply43 ul{margin-bottom:10px;padding-left:20px}#assistant43 .reply43 h3{margin-top:0}#assistant43 .reply43 li{margin:5px 0}
@media(max-width:650px){#assistant43 .cards43{grid-template-columns:1fr 1fr}#assistant43 .hero43{padding:18px}}
`)
const hero=mk(hub,'div','','hero43');mk(hero,'h1','Smart HR Assistant');mk(hero,'p','Local, rule-based management insights. No external AI service, no employee data sent outside this workspace.')
const cards=mk(hub,'div','','cards43'),panel=mk(hub,'div','','panel'),quick=mk(panel,'div','','row43')
const form=mk(panel,'form','','ask43'),label=mk(form,'label','Ask about your HR workspace'),input=mk(label,'input');input.placeholder='Example: Aaj kitne employees present hain?';input.setAttribute('aria-label','Ask Smart HR Assistant');input.maxLength=180;input.autocomplete='off';input.required=true
const submit=mk(form,'button','Get answer','primary');submit.type='submit'
const reply=mk(panel,'div','','reply43');reply.setAttribute('aria-live','polite')
const list=(obj,k)=>Array.isArray(obj?.[k])?obj[k].filter(x=>x&&typeof x==='object'):[]
const closed=['Completed','Cancelled','Closed / verified','Not applicable','Confirmed','Closed without confirmation','Implemented','Returned','Closed by review','Cleared']
const pending=(x)=>!closed.includes(x.status)
const go=id=>menu.querySelector('[data-tab="'+id+'"]')?.click()
function facts(){
 const day=today(),staff=list(data,'employees').filter(active),ids=new Set(staff.map(x=>x.id)),att=list(data,'attendance').filter(x=>x.date===day&&ids.has(x.employeeId)),tasks=list(data,'tasks').filter(pending),rec=data.recruit35,perf=data.pms36,train=data.training37,lifecycle=data.lifecycle38,comp=data.compliance42
 const vacancies=list(rec,'vacancies').filter(v=>v.status==='Open'),candidates=list(rec,'candidates'),actions=list(comp,'actions').filter(pending),obligations=list(comp,'obligations').filter(pending)
 const due=x=>validDate(x.due)&&x.due<day,unmarked=staff.filter(e=>e.doj<=day&&!att.some(a=>a.employeeId===e.id)).length
 return {day,staff:staff.length,present:att.filter(x=>x.status==='Present').length,absent:att.filter(x=>x.status==='Absent').length,leave:att.filter(x=>x.status==='Leave').length,unmarked,missingPunch:att.filter(x=>!!x.clockIn!==!!x.clockOut).length,openTasks:tasks.length,overdueTasks:tasks.filter(due).length,openVacancies:vacancies.length,openPositions:vacancies.reduce((sum,v)=>sum+Math.max(0,(Number(v.positions)||0)-candidates.filter(c=>c.vacancy===v.id&&c.stage==='Joined').length),0),onboarding:list(rec,'onboarding').filter(x=>!Array.isArray(x.done)||x.done.slice(0,6).filter(Boolean).length<6).length,draftReviews:list(perf,'reviews').filter(x=>x.status==='Draft').length,openCycles:list(perf,'cycles').filter(x=>x.status==='Open').length,trainingPending:list(train,'actions').filter(pending).length,trainingOverdue:list(train,'actions').filter(x=>pending(x)&&due(x)).length,probationDue:list(lifecycle,'probations').filter(x=>pending(x)&&validDate(x.due)&&x.due<=day).length,exitOpen:list(lifecycle,'exits').filter(pending).length,unverified:obligations.filter(x=>x.status==='Verification needed').length,verifiedOverdue:obligations.filter(x=>['Verified / open','Submitted'].includes(x.status)&&due(x)).length,openCapa:actions.length,overdueCapa:actions.filter(due).length}
}
const topics=[['Today overview','today'],['Attendance','attendance'],['HR tasks','tasks'],['Recruitment','recruitment'],['Appraisals','performance'],['Training','training'],['Lifecycle','lifecycle'],['Compliance & CAPA','compliance']]
function answer(key){
 const f=facts();reply.replaceChildren()
 const answers={
 today:['Today’s workspace summary',['Active roster: '+f.staff,'Present marked: '+f.present+' · Absent marked: '+f.absent,'Open HR tasks: '+f.openTasks+' · Overdue: '+f.overdueTasks,'Verified compliance items overdue: '+f.verifiedOverdue,'CAPA overdue: '+f.overdueCapa],['Dashboard','dashboard']],
 attendance:['Attendance recorded for '+f.day+' (IST)',['Active roster: '+f.staff,'Present status: '+f.present,'Absent status: '+f.absent,'Leave status: '+f.leave,'Not marked among active staff with joining date reached: '+f.unmarked,'Records with only one time punch: '+f.missingPunch,'Unmarked records are not automatic absences.'],['Review attendance','attendance']],
 tasks:['HR task follow-up',['Open tasks: '+f.openTasks,'Past-due open tasks: '+f.overdueTasks],['Open HR tasks','tasks']],
 recruitment:['Recruitment follow-up',['Open vacancies: '+f.openVacancies,'Unfilled positions in open vacancies: '+f.openPositions,'Incomplete onboarding checklists: '+f.onboarding],['Open talent operations','talent41']],
 performance:['Appraisal follow-up',['Open appraisal cycles: '+f.openCycles,'Draft appraisals: '+f.draftReviews,'Use the coverage report to review the current roster.'],['Review talent operations','talent41']],
 training:['Training needs follow-up',['Open TNI actions: '+f.trainingPending,'Overdue TNI actions: '+f.trainingOverdue,'Verify training evidence before recording completion.'],['Open training records','training37']],
 lifecycle:['Employment lifecycle follow-up',['Probation decisions due: '+f.probationDue,'Open exit cases: '+f.exitOpen,'No status, salary or access is changed by this assistant.'],['Open lifecycle','lifecycle38']],
 compliance:['Compliance and audit follow-up',['Obligations awaiting manual verification: '+f.unverified,'Verified overdue obligations: '+f.verifiedOverdue,'Open CAPA: '+f.openCapa+' · Overdue: '+f.overdueCapa,'Dates and legal applicability must be independently verified.'],['Open compliance centre','compliance42']]
 }
 const a=answers[key];if(!a){mk(reply,'h3','Supported questions');mk(reply,'p','I can report the current workspace counts for attendance, HR tasks, hiring, appraisals, training, lifecycle and compliance. I cannot provide legal advice, identify individual salaries or make HR decisions. Choose a topic above.');return}
 mk(reply,'h3',a[0]);const ul=mk(reply,'ul');for(const x of a[1])mk(ul,'li',x);btn(reply,a[2][0],()=>go(a[2][1]));mk(reply,'p','Source: records already loaded in the owner workspace. As of '+f.day+' IST. No data writes.')
}
function intent(q){
 q=q.toLowerCase().trim()
 if(/\b(salary|salaries|password|token|secret|payroll|legal|law|act|pf|esic|gratuity|increment|rank|fire|terminate|reject)\b/.test(q))return ''
 if(/attendance|present|absent|punch|hazir|hajir|upasthit/.test(q))return 'attendance'
 if(/capa|audit|compliance|statutory|anupalan/.test(q))return 'compliance'
 if(/training|skill|tni|competency|gmp/.test(q))return 'training'
 if(/appraisal|performance|kpi|kra/.test(q))return 'performance'
 if(/vacan|recruit|hiring|joining|onboard|candidate|interview|bharti/.test(q))return 'recruitment'
 if(/probation|confirmation|promotion|transfer|asset|no dues|no-dues|exit|separation/.test(q))return 'lifecycle'
 if(/task|pending kaam|work reminder|action plan|kaam/.test(q))return 'tasks'
 if(/today|aaj|overview|dashboard|summary/.test(q))return 'today'
 return ''
}
for(const [label,key] of topics)btn(quick,label,()=>answer(key))
form.onsubmit=e=>{e.preventDefault();answer(intent(input.value));input.value=''}
function open(){
 for(const b of menu.querySelectorAll('[data-tab]'))b.classList.toggle('active',b===nav43)
 for(const s of root.querySelectorAll('section'))s.hidden=s!==hub
 cards.replaceChildren();const f=facts();for(const [name,n] of [['Active roster',f.staff],['Unmarked attendance',f.unmarked],['Overdue HR tasks',f.overdueTasks],['Open vacancies',f.openVacancies],['Review dates unverified',f.unverified],['Overdue CAPA',f.overdueCapa]]){const c=mk(cards,'div','','card43');mk(c,'b',n);mk(c,'span',name)}
 input.value='';answer('today');window.scrollTo(0,0)
}
})()
