/* KHALUC — GA4 con consentimiento básico: no se solicita la etiqueta antes de aceptar. */
(()=>{
  'use strict';
  // Solo un identificador de medición público y verificado. Vacío = medición desactivada.
  const measurementId = 'G-Q13EZ5QTN3';
  const key='khaluc_analytics_preference_v1';
  const isPublished=location.protocol==='https:'&&location.hostname==='paulinaescuderodiaz.github.io'&&location.pathname.startsWith('/khaluc-estudio-digital/');
  const valid=isPublished&&/^G-[A-Z0-9]{6,20}$/.test(measurementId);
  const disabled='ga-disable-'+measurementId;
  const allowedPages=new Set(['','index.html','diagnostico.html','privacidad.html','pethub.html','demo-restaurante.html','demo-estetica.html','demo-profesional.html','demo-tienda.html']);
  const pathname=location.pathname;
  const filename=pathname.split('/').pop()||'';
  const pageName=allowedPages.has(filename)?(filename==='index.html'||!filename?'inicio':filename.replace('.html','')):'otra';
  const planCodes=new Set(['Esencial','Profesional','Negocio Digital','Reservas online','Digitalización','Rediseño y mantenimiento','Otro / No estoy seguro']);
  const eventNames=new Set(['quote_cta','quote_start','generate_lead','diagnostic_open','diagnostic_start','diagnostic_complete','diagnostic_quote','view_portfolio_item','contact_email','select_plan']);
  const portfolioNames=new Set(['pethub','demo-restaurante','demo-estetica','demo-profesional','demo-tienda']);
  // Evitar parámetros arbitrarios en URLs de medición; solo etiquetas de campaña alfanuméricas y cortas.
  function safePage(){
    const url=new URL(pathname,location.href);
    for(const name of ['utm_source','utm_medium','utm_campaign','utm_content']){
      const value=new URLSearchParams(location.search).get(name);
      if(value&&/^[a-z0-9_-]{1,50}$/i.test(value)&& !/\d{8,}/.test(value))url.searchParams.set(name,value);
    }
    return url.href;
  }
  function safeReferrer(){try{const ref=new URL(document.referrer);return ref.origin;}catch{return '';}}
  let preference='';
  try{preference=localStorage.getItem(key)||'';}catch{}
  if(!['accepted','declined'].includes(preference))preference='';
  let initialized=false,banner=null,previousFocus=null;
  const baseParams={page_location:safePage(),page_title:document.title,page_referrer:safeReferrer()};
  function activate(){
    if(!valid||preference!=='accepted')return;
    window[disabled]=false;
    if(initialized){
      window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      return;
    }
    initialized=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    // Una sola vista automática de la etiqueta por documento; no emitir otra vista manual.
    window.gtag('set',baseParams);
    window.gtag('js',new Date());
    window.gtag('config',measurementId,{...baseParams,send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:'khaluc',cookie_path:pathname.slice(0,pathname.lastIndexOf('/')+1),cookie_expires:15552000,cookie_update:false});
    const tag=document.createElement('script');tag.async=true;tag.referrerPolicy='no-referrer';tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(measurementId);
    document.head.append(tag);
  }
  function deactivate(){
    if(!valid)return;
    window[disabled]=true;
    if(initialized)window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    // Solo cookies propias con el prefijo de KHALUC; no tocar cookies de otros proyectos.
    const path=pathname.slice(0,pathname.lastIndexOf('/')+1);
    for(const item of document.cookie.split(';')){
      const name=item.split('=')[0].trim();
      if(/^khaluc_ga(?:_|$)/i.test(name)){
        for(const cookiePath of new Set([path,'/'])){
          document.cookie=name+'=; Max-Age=0; path='+cookiePath+'; SameSite=Lax';
          document.cookie=name+'=; Max-Age=0; path='+cookiePath+'; domain='+location.hostname+'; SameSite=Lax';
        }
      }
    }
  }
  function track(name,info={}){
    if(!valid||!initialized||preference!=='accepted'||window[disabled]||!eventNames.has(name))return;
    const params={page_name:pageName};
    if((name==='select_plan'||name==='generate_lead')&&planCodes.has(info.plan))params.service_plan=info.plan;
    if(name==='view_portfolio_item'&&portfolioNames.has(info.item))params.portfolio_item=info.item;
    if(name==='generate_lead'&&['diagnostico','directo'].includes(info.source))params.lead_source=info.source;
    window.gtag('event',name,{...baseParams,...params,send_to:measurementId});
  }
  window.khalucTrack=track;
  if(!valid)return; // No banner, cookies ni conexiones con Google si aún falta el ID.
  window[disabled]=preference!=='accepted';
  const buttons=[...document.querySelectorAll('.analytics-settings')];
  function closeBanner(){
    if(!banner)return;
    banner.hidden=true;
    const focus=previousFocus;previousFocus=null;if(focus?.isConnected)focus.focus({preventScroll:true});
  }
  function choose(value){
    preference=value;try{localStorage.setItem(key,value);}catch{}
    if(value==='accepted')activate();else deactivate();
    closeBanner();
  }
  function showBanner(trigger){
    if(!banner){
      banner=document.createElement('section');banner.className='analytics-consent';banner.setAttribute('aria-labelledby','analytics-title');banner.setAttribute('role','region');
      banner.innerHTML='<div class="analytics-copy"><h2 id="analytics-title">¿Nos ayudas a mejorar KHALUC?</h2><p>Con tu permiso usamos Google Analytics para entender visitas y acciones generales. No enviamos tus datos de contacto ni tus respuestas al diagnóstico. Puedes rechazarlo y seguir usando el sitio.</p><a href="privacidad.html">Privacidad y cookies</a> · <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener noreferrer">Cómo utiliza Google los datos</a></div><div class="analytics-actions"><button type="button" data-choice="declined">Rechazar</button><button type="button" data-choice="accepted">Aceptar medición</button></div>';
      document.body.append(banner);
      banner.querySelectorAll('[data-choice]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.choice)));
    }
    previousFocus=trigger||null;banner.hidden=false;
    if(trigger)banner.querySelector('button').focus();
  }
  buttons.forEach(button=>{button.hidden=false;button.addEventListener('click',()=>showBanner(button));});
  if(preference==='accepted')activate();
  else if(!preference)showBanner(null);
  document.addEventListener('click',event=>{
    const a=event.target.closest?.('a');if(!a)return;
    const href=a.getAttribute('href')||'';
    if(href.startsWith('mailto:khalucestudiodigital@gmail.com'))track('contact_email');
    else if(href.includes('diagnostico.html') && !href.startsWith('https://'))track('diagnostic_open');
    else if(a.id!=='diag-quote'&&(href==='#cotizar'||href.endsWith('index.html#cotizar')))track('quote_cta');
    else if(a.classList.contains('portfolio-link')){
      const item=href.split('/').pop().replace('.html','');
      if(portfolioNames.has(item))track('view_portfolio_item',{item});
    }
  });
})();
