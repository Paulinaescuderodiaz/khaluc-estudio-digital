/* KHALUC: validación de formulario, comprobación de dominio y envío seguro con Formspree. */
const typoDomains = Object.freeze({
  'gmailm.com':'gmail.com','gmai.com':'gmail.com','gmal.com':'gmail.com',
  'gmial.com':'gmail.com','gmaill.com':'gmail.com','gmail.co':'gmail.com',
  'gmail.con':'gmail.com','gmail.cl':'gmail.com','gmail.c om':'gmail.com',
  'hotmial.com':'hotmail.com','hotmai.com':'hotmail.com','hotmail.con':'hotmail.com',
  'outlok.com':'outlook.com','outlook.con':'outlook.com','yaho.com':'yahoo.com'
});
function emailProblem(value) {
  const email = value.trim();
  if (!email) return 'Ingresa un correo de contacto.';
  const parts = email.split('@');
  if (parts.length !== 2 || email.length > 254) return 'Ingresa un correo válido, por ejemplo nombre@gmail.com.';
  const [local, rawDomain] = parts;
  const domain = rawDomain.toLowerCase();
  if (!local || local.length > 64 || !/^[a-z0-9.!#$%&'*+\/=?^_\x60{|}~-]+$/i.test(local) || local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
    return 'Ingresa un correo válido, por ejemplo nombre@gmail.com.';
  }
  if (Object.hasOwn(typoDomains, domain)) return '¿Quisiste escribir @' + typoDomains[domain] + '? Corrige el dominio de tu correo.';
  const labels=domain.split('.');
  if (domain.length > 253 || labels.length < 2 || !/^(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(labels.at(-1)) ||
    labels.some(label=>! /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) {
    return 'Revisa el dominio de tu correo, por ejemplo @gmail.com o @empresa.cl.';
  }
  return '';
}
function validateField(name, value) {
  const clean=value.trim();
  switch(name) {
    case 'nombre': return clean.length >= 2 && clean.length <= 100 ? '' : 'Ingresa tu nombre (mínimo 2 caracteres).';
    case 'negocio': return clean.length >= 2 && clean.length <= 120 ? '' : 'Ingresa el nombre de tu negocio (mínimo 2 caracteres).';
    case 'correo':
    case 'email': return emailProblem(clean);
    case 'plan': return ['Esencial','Profesional','Negocio Digital','Reservas online','Digitalización','Rediseño y mantenimiento','Otro / No estoy seguro'].includes(clean) ? '' : 'Selecciona el servicio que necesitas.';
    case 'idea': return clean.length >= 20 && clean.length <= 2000 ? '' : 'Cuéntanos un poco más sobre tu proyecto (mínimo 20 caracteres).';
    default: return '';
  }
}
async function verifyMailDomain(domain, signal, fetcher=fetch) {
  const params=new URLSearchParams({name:domain,type:'MX',edns_client_subnet:'0.0.0.0/0'});
  const response=await fetcher('https://dns.google/resolve?'+params,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if (!response.ok) throw new Error('DNS no disponible');
  const data=await response.json();
  if (data.Status===3) return false;
  if (data.Status!==0 || data.TC===true) throw new Error('DNS no disponible');
  return (data.Answer||[]).some(record=>record.type===15 && /^\d+\s+[^\s.][^\s]*$/.test(record.data.trim()));
}
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');
}));
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
    nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');menu.focus();
  }
});
const form=document.querySelector('#quote-form'),plan=document.querySelector('#plan-select');
const result=document.querySelector('#quote-result'),status=document.querySelector('#copy-status');
const feedback=document.querySelector('#quote-feedback'),submit=document.querySelector('#quote-submit');
const fields=['nombre','negocio','email','plan','idea'].map(name=>form.elements.namedItem(name));
const planButtons=[...document.querySelectorAll('.plan-btn')];
const touched=new Set();
let request='',activeCheck=null,sending=false,quoteStarted=false,leadSource='directo';
function markQuoteStart(){
  if(!quoteStarted){quoteStarted=true;window.khalucTrack?.('quote_start');}
}
form.noValidate=true;
function fieldError(field,message) {
  const element=document.querySelector('#'+field.name+'-error');
  element.textContent=message;
  element.hidden=!message;
  if(message) field.setAttribute('aria-invalid','true');
  else field.removeAttribute('aria-invalid');
}
function showFeedback(message,kind='status') {
  feedback.textContent=message;
  feedback.dataset.kind=kind;
  feedback.hidden=!message;
}
function resetResult() {
  result.hidden=true;request='';status.textContent='';
}
function setBusy(busy) {
  submit.disabled=busy;
  submit.textContent=busy?(sending?'Enviando solicitud…':'Verificando correo…'):'Enviar solicitud';
  if(busy) form.setAttribute('aria-busy','true'); else form.removeAttribute('aria-busy');
}
function fieldChanged(field) {
  if(sending) return;
  if(activeCheck){activeCheck.abort();activeCheck=null;setBusy(false);}
  resetResult();showFeedback('');
  if(touched.has(field.name)) fieldError(field,validateField(field.name,field.value));
}
fields.forEach(field=>{
  field.addEventListener('blur',()=>{touched.add(field.name);fieldError(field,validateField(field.name,field.value));});
  field.addEventListener('input',()=>{markQuoteStart();fieldChanged(field);});
  if(field.tagName==='SELECT') field.addEventListener('change',()=>{markQuoteStart();fieldChanged(field);});
});
planButtons.forEach(b=>b.addEventListener('click',()=>{
  if(sending) return;
  plan.value=b.dataset.plan;window.khalucTrack?.('select_plan',{plan:plan.value});markQuoteStart();fieldChanged(plan);document.querySelector('#cotizar').scrollIntoView();
  plan.focus({preventScroll:true});
}));
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(activeCheck) return;
  markQuoteStart();
  resetResult();showFeedback('');
  let firstInvalid=null;
  for(const field of fields){
    touched.add(field.name);
    const error=validateField(field.name,field.value);
    fieldError(field,error);
    if(error&&!firstInvalid)firstInvalid=field;
  }
  if(firstInvalid){
    showFeedback('Revisa los campos marcados antes de continuar.','error');
    firstInvalid.focus();return;
  }
  const snapshot=Object.fromEntries(fields.map(field=>[field.name,field.value.trim()]));
  const domain=snapshot.email.split('@')[1].toLowerCase();
  const controller=new AbortController();activeCheck=controller;
  setBusy(true);showFeedback('Estamos comprobando el dominio de tu correo…');
  let timer=setTimeout(()=>controller.abort(),8000);
  try{
    const valid=await verifyMailDomain(domain,controller.signal);
    if(activeCheck!==controller) return;
    if(!valid){
      fieldError(form.elements.namedItem('email'),'El dominio no tiene un servidor de correo válido. Revisa la dirección e inténtalo nuevamente.');
      showFeedback('No pudimos validar el dominio de tu correo.','error');
      form.elements.namedItem('email').focus();return;
    }
    clearTimeout(timer);
    sending=true;
    [...fields,...planButtons].forEach(field=>field.disabled=true);
    setBusy(true);
    showFeedback('Estamos enviando tu solicitud…');
    timer=setTimeout(()=>controller.abort(),20000);
    const response=await fetch(form.action,{
      method:'POST',
      headers:{'Accept':'application/json','Content-Type':'application/json'},
      body:JSON.stringify({...snapshot,_subject:'Nueva cotización — KHALUC Estudio Digital'}),
      credentials:'omit',signal:controller.signal
    });
    const data=await response.json().catch(()=>null);
    if(!response.ok||!data||data.ok!==true){
      showFeedback('No se pudo confirmar el envío. Revisa los datos o contacta a KHALUC por correo.','error');
      return;
    }
    showFeedback('');
    window.khalucTrack?.('generate_lead',{plan:snapshot.plan,source:leadSource});
    request=['SOLICITUD DE COTIZACIÓN — KHALUC ESTUDIO DIGITAL','Nombre: '+snapshot.nombre,'Negocio: '+snapshot.negocio,'Correo: '+snapshot.email,'Servicio: '+snapshot.plan,'Descripción: '+snapshot.idea].join('\n');
    form.reset();quoteStarted=false;leadSource='directo';touched.clear();fields.forEach(field=>fieldError(field,''));
    result.hidden=false;status.textContent='';
    result.scrollIntoView({block:'nearest',behavior:'smooth'});
  }catch(error){
    if(activeCheck!==controller) return;
    showFeedback(sending?'No pudimos confirmar si la solicitud llegó. Antes de reenviarla, puedes consultar por correo a KHALUC.':'No pudimos comprobar el dominio en este momento. Revisa tu conexión e inténtalo nuevamente.','error');
  }finally{
    clearTimeout(timer);
    if(activeCheck===controller){
      activeCheck=null;
      if(sending){sending=false;[...fields,...planButtons].forEach(field=>field.disabled=false);}
      setBusy(false);
    }
  }
});
document.querySelector('#download').addEventListener('click',()=>{
  if(!request)return;
  const url=URL.createObjectURL(new Blob([request],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='solicitud-cotizacion.txt';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
document.querySelector('#copy').addEventListener('click',async()=>{
  if(!request)return;
  try{await navigator.clipboard.writeText(request);status.textContent='Solicitud copiada.';}
  catch{status.textContent='No se pudo copiar. Usa la opción Descargar solicitud.';}
});




/* El diagnóstico entrega solo un borrador local, nunca realiza un envío. */
if(new URLSearchParams(location.search).get('origen')==='diagnostico'){
  const storageKey='khaluc_diagnostico_propuesta_v1';
  try{
    const raw=sessionStorage.getItem(storageKey);sessionStorage.removeItem(storageKey);
    const draft=JSON.parse(raw||'null');
    if(draft&&typeof draft.brief==='string'&&draft.brief.length>=20&&draft.brief.length<=2000&&!validateField('plan',String(draft.plan))){
      const idea=form.elements.namedItem('idea');
      if(!idea.value.trim()&&!plan.value){
        idea.value=draft.brief;plan.value=draft.plan;leadSource='diagnostico';
        const notice=document.createElement('p');notice.setAttribute('role','status');notice.className='diagnosis-prefill';notice.textContent='Tu resumen del diagnóstico fue agregado. Puedes editarlo y completar los datos antes de enviar tu solicitud.';
        form.prepend(notice);
      }
    }
  }catch{/* El formulario sigue disponible si el almacenamiento está bloqueado. */}
}
