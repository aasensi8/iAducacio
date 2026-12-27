(()=>{
const root=document.querySelector('.ig');
if(!root)return;
const all=s=>Array.from(root.querySelectorAll(s)), one=s=>root.querySelector(s);
const steps=all('.map button'), panels=all('.stage');
let active=0;
function show(n){
 active=n;
 one('.step-count').textContent=(n+1)+' / '+steps.length;
 steps.forEach((b,i)=>{b.setAttribute('aria-pressed',i===n);panels[i].hidden=i!==n});
}
steps.forEach((b,i)=>b.onclick=()=>show(i));
const move=delta=>show((active+delta+steps.length)%steps.length);
one('.prev').onclick=()=>move(-1);
one('.next').onclick=()=>move(1);
one('.step-nav').hidden=false;
show(0);
const rows=all('.branch'),finish=one('.finish'),reset=one('.reset');
function advance(n,yes){
 rows.forEach((row,i)=>{
  row.hidden=i>n+(yes?1:0);
  if(i>=n){row.querySelector('p').hidden=i!==n||yes;
  row.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===n&&j===Number(!yes)))}
 });
 finish.hidden=!(yes&&n===rows.length-1);reset.hidden=n<0;
 if(n>=0)(yes?(rows[n+1]?.querySelector('strong')||finish):rows[n].querySelector('p')).focus();
}
rows.forEach((r,i)=>r.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>advance(i,j===0)));
reset.onclick=()=>{advance(-1,true);rows[0].querySelector('strong').focus()};advance(-1,true);
const checks=all('.audit input'),groups=[[0,1],[2,8],[3,4,5],[6,7],[9,10,11],checks.map((_,i)=>i)];
function count(){
 const n=checks.filter(c=>c.checked).length;
 one('progress').value=n;one('output').value=n+' / 12';
 all('.audit li').forEach((el,i)=>el.hidden=i===5?n!==12:groups[i].every(j=>checks[j].checked));
}
checks.forEach(c=>c.onchange=count);count();window.addEventListener('pageshow',count);
one('.audit button').onclick=()=>{
 one('.paper').textContent=one('textarea').value;
 document.body.classList.add('audit-print');window.print();
};
window.addEventListener('afterprint',()=>document.body.classList.remove('audit-print'));
})();