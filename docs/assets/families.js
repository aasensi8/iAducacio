(() => {
 document.addEventListener('click',e=>{
  const b=e.target.closest('.fam-map [data-place]')
  if(!b)return
  const map=b.closest('.fam-map'), n=Number(b.dataset.place)
  map.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.place)===n)))
  map.querySelectorAll('.fam-place').forEach((el,i)=>el.hidden=i!==n)
 })
 function update(f,count){
  f.querySelector('.fam-progress').textContent=count+' de 7 respostes'
  f.querySelector('.fam-result').hidden=true
 }
 document.addEventListener('change',e=>{
  const f=e.target.closest('.fam-check')
  if(f)update(f,f.querySelectorAll(':checked').length)
 })
 document.addEventListener('reset',e=>{if(e.target.matches('.fam-check'))update(e.target,0)})
 document.addEventListener('submit',e=>{
  const f=e.target
  if(!f.matches('.fam-check'))return
  e.preventDefault()
  const answers=Array.from(f.querySelectorAll('fieldset'),(field,i)=>({n:i+1,v:Number(field.querySelector(':checked').value),hint:field.dataset.hint}))
  const pending=answers.filter(a=>a.v===2), partial=answers.filter(a=>a.v===1)
  const result=f.querySelector('.fam-result')
  result.replaceChildren()
  function add(tag,txt,parent=result){const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el}
  add('h3','Acords del centre')
  add('p','Punts acordats · '+(7-pending.length-partial.length)+' de 7. Acords parcials · '+partial.length+'. Pendents · '+pending.length+'.')
  for(const [items,title] of [[pending,'Per decidir al claustre'],[partial,'Per acabar de concretar']]){
   if(!items.length)continue
   add('strong',title)
   const ul=add('ul','')
   items.forEach(a=>add('li','Pregunta '+a.n+'. '+a.hint,ul))
  }
  add('p',pending.length+partial.length?'Escolliu una acció, assigneu-hi una persona responsable i fixeu una data per comunicar l’acord a les famílies.':'Demaneu a dues famílies que localitzin les normes i les apliquin a una tasca real. Reviseu els punts que generin dubtes.')
  result.hidden=false
  result.focus()
 })
})()
