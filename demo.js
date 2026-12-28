'use strict';
const pesos = value => new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0}).format(value);
const localDate = () => {
  const d=new Date(),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());
};
document.querySelectorAll('input[type=date]').forEach(input=>input.min=localDate());
document.querySelectorAll('[data-filter-group]').forEach(group=>{
  const target=document.getElementById(group.dataset.filterGroup);
  const buttons=[...group.querySelectorAll('button[data-filter]')];
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    target.querySelectorAll('[data-category]').forEach(card=>card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter);
  }));
});
document.querySelectorAll('[data-choose-service]').forEach(btn=>btn.addEventListener('click',()=>{
  const select=document.getElementById('service');
  select.value=btn.dataset.chooseService;
  document.getElementById('agenda').scrollIntoView({block:'start'});
  select.focus({preventScroll:true});
}));
const reservation=document.querySelector('#reservation');
if(reservation)reservation.addEventListener('submit',event=>{
  event.preventDefault();
  const f=new FormData(reservation);
  document.querySelector('#reservation-result').textContent='Simulación completada: mesa para '+f.get('people')+' personas, '+f.get('date')+' a las '+f.get('time')+'. No se realizó ninguna reserva real.';
});
const agenda=document.querySelector('#booking');
if(agenda)agenda.addEventListener('submit',event=>{
  event.preventDefault();
  const f=new FormData(agenda);
  document.querySelector('#booking-result').textContent='Simulación completada: '+f.get('service')+', '+f.get('date')+' a las '+f.get('time')+'. No se reservó ninguna hora real.';
});
const brief=document.querySelector('#brief');
if(brief)brief.addEventListener('submit',event=>{
  event.preventDefault();
  const f=new FormData(brief);
  document.querySelector('#brief-result').textContent='Resumen de ejemplo: '+f.get('type')+' · '+f.get('size')+' · presupuesto '+f.get('budget')+'. Este resumen no se envía ni constituye una cotización profesional.';
});
const shop=document.querySelector('#catalogue');
if(shop){
  const cart=new Map(),list=document.querySelector('#cart-items'),empty=document.querySelector('#cart-empty'),total=document.querySelector('#cart-total'),checkout=document.querySelector('#checkout'),message=document.querySelector('#cart-message'),count=document.querySelector('#cart-count');
  function render(){
    list.replaceChildren();
    let sum=0,units=0;
    cart.forEach((item,id)=>{
      sum+=item.price*item.qty;units+=item.qty;
      const li=document.createElement('li'),info=document.createElement('div'),title=document.createElement('strong'),sub=document.createElement('small'),remove=document.createElement('button');
      title.textContent=item.name;sub.textContent=item.qty+' × '+pesos(item.price);info.append(title,sub);remove.type='button';remove.textContent='Quitar 1';remove.setAttribute('aria-label','Quitar una unidad de '+item.name);
      remove.addEventListener('click',()=>{if(item.qty===1)cart.delete(id);else item.qty--;message.textContent='';render();});
      li.append(info,remove);list.append(li);
    });
    empty.hidden=units!==0;total.textContent=pesos(sum);count.textContent=String(units);checkout.disabled=units===0;message.textContent=message.textContent||'';
  }
  shop.querySelectorAll('[data-add]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=btn.dataset.add;const existing=cart.get(id);
    if(existing)existing.qty++;else cart.set(id,{name:btn.dataset.name,price:Number(btn.dataset.price),qty:1});
    render();message.textContent='Añadido: '+btn.dataset.name+'.';
  }));
  checkout.addEventListener('click',()=>{if(!cart.size)return;message.textContent='Pedido simulado: '+total.textContent+'. No se enviará ningún pedido ni se cobrará dinero.';cart.clear();render();});
  render();
}
const pet=document.querySelector('#pet-demo');
if(pet){
  const buttons=[...pet.querySelectorAll('[data-panel]')],panels=[...pet.querySelectorAll('[data-screen]')];
  buttons.forEach(btn=>btn.addEventListener('click',()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    panels.forEach(p=>p.hidden=p.dataset.screen!==btn.dataset.panel);
  }));
}
