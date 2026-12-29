(() => {
 document.addEventListener('click',e=>{
  const b=e.target.closest('.ips-chart button')
  if(!b)return
  const chart=b.closest('figure'), d=Number(b.dataset.v)-11
  chart.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  chart.querySelector('[role=status]').textContent=b.querySelector('span').textContent+' · '+(d===0?'11%, valor de referència':Math.abs(d)+' '+(Math.abs(d)===1?'punt':'punts')+(d>0?' per sobre':' per sota')+' de l’escola')+'. '+b.dataset.h
 })
 function clear(e){
  if(e.target.closest('.ips-quiz'))e.target.closest('form').querySelectorAll('.ips-answer,[role=status]').forEach(x=>x.textContent='')
 }
 document.addEventListener('reset',clear)
 document.addEventListener('input',clear)
 document.addEventListener('submit',e=>{
  const f=e.target
  if(!f.matches('.ips-quiz'))return
  e.preventDefault()
  const delta=Array.from(f.querySelectorAll('input'),i=>{
   const d=Number(i.value)-Number(i.dataset.real)
   i.closest('label').nextElementSibling.textContent='Itàlia · '+i.dataset.real+'% — '+(d===0?'Hi has encertat!':Math.abs(d)+(Math.abs(d)===1?' punt':' punts')+(d>0?' per sobre':' per sota')+' en la teva estimació.')
   return Math.abs(d)
  })
  const m=Math.max(...delta), out=f.querySelector('[role=status]')
  out.textContent=m?'La diferència més gran és a la pregunta '+(delta.indexOf(m)+1)+'. Què et fa pensar que al teu centre la resposta seria diferent o semblant?':'Has encertat les cinc xifres. Quina voldries contrastar al teu centre?'
  out.focus()
 })
})()