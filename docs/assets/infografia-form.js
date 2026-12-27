(() => {
 const form=document.querySelector('#ib-form');
 const get=id=>document.getElementById('ib-'+id);
 const output=get('output'), result=get('result'), status=get('status'), copied=get('copied');
 const samples=[
 ['3r d’ESO','IA generativa','Descriure com es genera una resposta i explicar per què cal verificar-la','Les dades es preparen i es representen numèricament.\nDurant l’entrenament el model aprèn patrons.\nLa supervisió humana ajuda a ajustar les respostes.\nUna instrucció orienta la generació. Cal contrastar-ne el resultat.','Com funciona una IA generativa?',0,'Blau marí, blanc i ocre'],
 ['5è de primària','El cicle de l’aigua','Relacionar els canvis d’estat amb la formació de núvols i la pluja','El Sol afavoreix l’evaporació de l’aigua.\nEn refredar-se, el vapor es condensa en gotes que formen núvols.\nLes gotes creixen i poden caure en forma de pluja.\nL’aigua s’infiltra o circula fins als rius i al mar.','Com torna l’aigua al mar?',3,'Blau, verd i blanc'],
 ['1r d’ESO','La notícia i l’article d’opinió','Distingir la intenció comunicativa de dos textos sobre un mateix fet','La notícia informa sobre fets contrastats.\nL’article d’opinió defensa una tesi amb arguments.\nCompara els titulars, el llenguatge i les fonts dels dos textos.','Informar o opinar?',1,'Blau fosc i taronja sobre blanc'],
 ['4t d’ESO','La revolució industrial a la Gran Bretanya','Ordenar tres innovacions i relacionar-les amb canvis en la producció i el transport','1769 · James Watt patenta una millora de la màquina de vapor.\n1785 · Edmund Cartwright patenta un teler mecànic.\n1830 · S’inaugura la línia ferroviària entre Liverpool i Manchester.','Del vapor al ferrocarril',2,'Gris carbó, crema i coure']
 ];
 let generated='',dirty=false;
 function clear(){result.hidden=true;output.value=generated=status.textContent=copied.textContent='';dirty=false}
 function replaceOK(){return !dirty||confirm('Vols substituir el contingut actual? Es perdran els canvis.')}
 form.addEventListener('reset',e=>{if(!replaceOK()){e.preventDefault();return}clear();for(const el of form.querySelectorAll('[required]'))el.setCustomValidity('');form.elements.level.focus()});
 get('load').onclick=()=>{
  if(!replaceOK())return;
  const [level,topic,goal,ideas,title,layout,colours]=samples[form.elements.sample.selectedIndex];
  clear();
  for(const [key,value] of Object.entries({level,topic,goal,ideas,title,colours,source:'',language:'Català'}))form.elements[key].value=value;
  for(const key of ['orientation','style','medium'])form.elements[key].selectedIndex=0;
  form.elements.layout.selectedIndex=layout;
  for(const el of form.querySelectorAll('[required]'))el.setCustomValidity('');
  status.textContent='Exemple carregat. Adapta els camps i prem «Prepara el prompt».';
  form.elements.level.focus();
 };
 form.oninput=e=>{
  if(e.target===form.elements.sample)return;
  dirty=true;copied.textContent='';
  if(e.target===output)return;
  e.target.setCustomValidity('');
  status.textContent=generated?'Has modificat les opcions. Torna a preparar el prompt per actualitzar-lo.':'';
  get('copy').disabled=true;
 };
 form.onsubmit=e=>{
  e.preventDefault();
  for(const el of form.querySelectorAll('[required]')){
   if(!el.value.trim()){el.setCustomValidity('Omple aquest camp.');el.reportValidity();return}
  }
  if(output.value!==generated&&!confirm('Vols substituir el prompt que has editat pel nou?'))return;
  const v=Object.fromEntries([...new FormData(form)].map(([k,x])=>[k,x.trim()]));
  const list=v.ideas.split(/\n/).map(x=>x.trim()).filter(Boolean).map((x,i)=>(i+1)+'. '+x).join('\n');
  generated=[
   'Actua com a especialista en disseny de materials educatius. Prepara una infografia sobre «'+v.topic+'» per a alumnat de '+v.level+'.',
   'Objectiu d’aprenentatge: '+v.goal,
   'Inclou només aquestes idees, amb frases breus i precises adaptades al nivell indicat:\n'+list,
   v.source?'Material de referència: '+v.source+'. Si no hi tens accés, demana-me’l abans de continuar.':'',
   'Títol exacte: «'+(v.title||v.topic)+'».\nEstructura: '+v.layout+'. Format: '+v.orientation+'. Suport: '+v.medium+'.',
   'Estil: '+v.style+'. Colors: '+(v.colours||'paleta reduïda i coherent')+'. Utilitza un fons amb bon contrast i tipografia clara i prou gran per al suport triat. Acompanya cada apartat amb una icona o il·lustració que ajudi a entendre’l. No transmetis informació només amb el color.',
   'Idioma de tots els textos: '+v.language+'. Si cal traduir el títol, consulta-m’ho abans.',
   'No inventis dades ni fonts. Assenyala què cal verificar. Abans de crear la imatge, presenta el guió amb els textos exactes i la disposició visual. Espera la meva aprovació.'
  ].filter(Boolean).join('\n\n');
  output.value=generated;result.hidden=false;get('copy').disabled=false;
  status.textContent=copied.textContent='';output.focus({preventScroll:true});result.scrollIntoView({block:'nearest'});
 };
 get('copy').onclick=async()=>{
  if(!output.value.trim()){copied.textContent='El prompt és buit.';output.focus();return}
  try{await navigator.clipboard.writeText(output.value);copied.textContent='Prompt copiat.'}
  catch{output.focus();output.select();copied.textContent='Text seleccionat. Copia’l amb Ctrl+C o ⌘C.'}
 };
})();