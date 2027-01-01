const sessions29=(()=>{
 const base=k=>k==='EL'?'PL':String(k).split(' · ')[0]
 const half=k=>/ · (First|Second) session$/.test(k)
 const label=k=>k==='EL'?'PL':k
 const units=k=>half(k)?.5:1
 const valid=(k,a,b)=>['PL','EL','CL','SL','Unpaid','CO','OD'].includes(k)||a===b&&/^(CL|SL|Unpaid|CO|OD) · (First|Second) session$/.test(k)
 function setup(f,k,a,b){
 const wrap=document.createElement('label')
 wrap.innerHTML='Session<select style="width:100%;padding:10px;display:block"><option value="">Full day</option><option value="First session">First session · 0.5 day</option><option value="Second session">Second session · 0.5 day</option></select><small aria-live="polite"></small>'
 k.closest('label').after(wrap)
 const s=wrap.querySelector('select'),note=wrap.querySelector('small')
 function sync(){
 s.disabled=k.value==='PL'
 if(s.disabled)s.value=''
 b.readOnly=!!s.value
 if(s.value)b.value=a.value
 note.textContent=s.disabled?'PL is full day only.':k.value==='OD'?'On duty. No leave deduction.':k.value==='CO'?'Use existing comp off. Request credits under Requests.':s.value?'Choose one date.':''
 }
 for(let n of [s,k,a])n.addEventListener('change',sync)
 a.addEventListener('input',sync)
 f.addEventListener('reset',()=>queueMicrotask(sync));sync()
 return ()=>{sync();return k.value+(s.value?' · '+s.value:'')}
 }
 return {base,half,label,units,valid,setup}
})()
