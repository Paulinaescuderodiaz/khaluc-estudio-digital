(()=>{'use strict';
  const form=document.getElementById('diag-form'),result=document.getElementById('diag-result');
  if(!form||!result)return;
  const q=[...form.querySelectorAll('fieldset')],prev=document.getElementById('diag-prev'),next=document.getElementById('diag-next'),error=document.getElementById('diag-error');
  const goalNames={web:'Primera página web',leads:'Más consultas y cotizaciones',catalog:'Catálogo y pedidos',booking:'Reservas o citas',process:'Digitalización de procesos',redesign:'Mejorar una web existente'};
  const dimensions=[
    {key:'presence',name:'Presencia web',title:'Consolida tu presencia web',tip:'Crea o actualiza un sitio con información vigente de tu negocio, servicios y un camino claro hacia el contacto.'},
    {key:'mobile',name:'Experiencia móvil',title:'Facilita la navegación móvil',tip:'Revisa el sitio desde un celular: lectura, botones, tiempos de carga y facilidad para solicitar información.'},
    {key:'visibility',name:'Visibilidad',title:'Mejora la visibilidad en Google',tip:'Revisa títulos, información de contacto, Search Console y, si tu negocio cumple los requisitos, su Perfil de Empresa en Google.'},
    {key:'contact',name:'Contacto',title:'Simplifica las consultas',tip:'Organiza preguntas frecuentes, un llamado claro a cotizar y un canal de contacto como WhatsApp o un formulario.'},
    {key:'process',name:'Organización',title:'Ordena las solicitudes',tip:'Centraliza los registros y define cómo dar seguimiento a consultas, reservas o pedidos antes de automatizar.'}
  ];
  const solution={
    web:['Esencial','Landing page inicial','Un primer sitio sencillo para presentar tu negocio, servicios y canales de contacto.'],
    leads:['Profesional','Sitio profesional con contacto','Una web con contenido claro y un flujo de consultas, formulario de contacto y SEO básico.'],
    catalog:['Negocio Digital','Catálogo digital','Mostrar productos organizados y facilitar pedidos por WhatsApp. Si necesitas pagos online evaluaremos el alcance aparte.'],
    booking:['Reservas online','Agenda y reservas','Una página con servicios y un mecanismo de reservas ajustado a tu operación; las integraciones se evalúan primero.'],
    process:['Digitalización','Organización digital','Definir un flujo de registro, seguimiento y herramientas simples que reduzcan tareas repetidas.'],
    redesign:['Rediseño y mantenimiento','Rediseño y mantenimiento','Revisar técnicamente la web existente y definir mejoras de experiencia, accesibilidad y rendimiento.']
  };
  let step=0,started=false,last=null;
  const el=id=>document.getElementById(id);
  const track=(name,params)=>window.khalucTrack?.(name,params);
  const checked=field=>field.querySelector('input:checked');
  function showStep(index,focus=true){
    step=index; q.forEach((item,i)=>item.hidden=i!==step);
    el('diag-step').textContent='Pregunta '+(step+1)+' de '+q.length;
    el('diag-progress').value=step+1;
    prev.hidden=step===0;next.textContent=step===q.length-1?'Ver mi resultado →':'Siguiente →';
    error.hidden=true;if(focus)q[step].querySelector('legend').focus();
  }
  function scoreLabel(score){return ['Por desarrollar','En progreso','Según tus respuestas, instalado'][score];}
  function showResult(){
    const values=Object.fromEntries(q.map(f=>[f.dataset.question,checked(f)?.value]));
    if(Object.values(values).some(v=>v===undefined)){showStep(q.findIndex(f=>!checked(f)));return;}
    if(values.presence==='0')values.mobile='0';
    const scores=dimensions.map(d=>({...d,score:Number(values[d.key])}));
    const score=scores.reduce((total,d)=>total+d.score,0)*10;
    const level=score<=30?'Construye una base digital':score<=70?'Refuerza tu presencia digital':'Optimiza y mide tu presencia digital';
    const description=score<=30?'Tus respuestas indican que conviene comenzar por los fundamentos y priorizar las necesidades de tus clientes.':score<=70?'Ya tienes parte del camino recorrido. Hay oportunidades concretas para simplificar la experiencia y mejorar la organización.':'Según tus respuestas, tienes una buena base. El siguiente paso es revisar los resultados reales y detectar mejoras específicas.';
    const useful=scores.filter(d=>d.score<2).sort((a,b)=>a.score-b.score).slice(0,3);
    const nextTips=[
      {title:'Mide lo que importa',tip:'Define indicadores que puedas comprobar: consultas recibidas, respuesta a clientes y fuentes de visitas.'},
      {title:'Revisa la experiencia periódicamente',tip:'Pide comentarios a clientes y prueba los recorridos habituales de tu sitio antes de hacer cambios.'},
      {title:'Evalúa automatizaciones',tip:'Identifica tareas repetitivas, mide el tiempo que ocupan y valida si una automatización compensa su costo.'}
    ];
    const tips=[...useful,...nextTips].slice(0,3);
    const recommended=solution[values.goal]||solution.web;
    el('result-title').textContent=level;el('result-description').textContent=description;
    el('diag-score-value').textContent=score;el('diag-meter').value=score;
    const areas=el('diag-dimensions');areas.replaceChildren();
    scores.forEach(d=>{
      const item=document.createElement('div');item.className='diag-dimension';
      const label=document.createElement('strong');label.textContent=d.name;
      const bar=document.createElement('progress');bar.max=2;bar.value=d.score;bar.setAttribute('aria-label',d.name+': '+scoreLabel(d.score));
      const detail=document.createElement('span');detail.textContent=scoreLabel(d.score);
      item.append(label,bar,detail);areas.append(item);
    });
    const recommendations=el('diag-recommendations');recommendations.replaceChildren();
    tips.forEach(d=>{
      const article=document.createElement('article');article.className='diag-tip';
      const h=document.createElement('h4');h.textContent=d.title;
      const text=document.createElement('p');text.textContent=d.tip;
      article.append(h,text);recommendations.append(article);
    });
    el('diag-plan').textContent=recommended[1];el('diag-plan-copy').textContent=recommended[2];
    const brief=['Diagnóstico digital orientativo de KHALUC.','Objetivo: '+goalNames[values.goal]+'.','Autoevaluación: '+score+'/100.','Áreas a priorizar: '+tips.map(t=>t.title).join('; ')+'.','Quisiera evaluar una propuesta para '+recommended[1].toLowerCase()+'.'].join('\n');
    last={plan:recommended[0],brief};
    form.hidden=true;result.hidden=false;el('result-title').focus();track('diagnostic_complete');
  }
  form.addEventListener('change',()=>{error.hidden=true;if(!started){started=true;track('diagnostic_start');}});
  form.addEventListener('submit',e=>{e.preventDefault();next.click();});
  next.addEventListener('click',()=>{
    if(!checked(q[step])){error.hidden=false;q[step].querySelector('input').focus();return;}
    if(step===q.length-1)showResult();else showStep(step+1);
  });
  prev.addEventListener('click',()=>{if(step>0)showStep(step-1);});
  el('diag-restart').addEventListener('click',()=>{form.reset();last=null;started=false;result.hidden=true;form.hidden=false;el('diag-copy-status').textContent='';showStep(0);});
  el('diag-copy').addEventListener('click',async()=>{
    if(!last)return;
    try{await navigator.clipboard.writeText(last.brief);el('diag-copy-status').textContent='Resumen copiado.';}
    catch{el('diag-copy-status').textContent='No fue posible copiar. Puedes seleccionar el texto del resultado.';}
  });
  el('diag-quote').addEventListener('click',()=>{
    if(!last)return;
    try{sessionStorage.setItem('khaluc_diagnostico_propuesta_v1',JSON.stringify(last));}catch{}
    track('diagnostic_quote');
  });
  form.hidden=false;showStep(0,false);
})();
