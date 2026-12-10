(()=>{'use strict';
const initializeNavigation=()=>{
const nav=document.querySelector('.main-nav'),shell=document.querySelector('.app-shell');
if(!nav||!shell||nav.dataset.grouped==='true')return;
nav.dataset.grouped='true';shell.classList.add('app-shell-sidebar','app-shell-grouped');
const paths={
home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
program:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4m8-4v4M3 9h18"/>',
routine:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
health:'<path d="M3 12h4l2.5-7 4 14 2.5-7H21"/>',
relationships:'<path d="M20.8 8.6c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 2.6Z"/>',
budget:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M7 5V3h10v2"/>',
homevision:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
work:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v2h4v-2"/>',
culture:'<path d="M4 5h16v14H4z"/><path d="M8 9h8m-8 4h5"/>',
growth:'<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/>' ,
results:'<path d="M4 19V5m0 14h17"/><rect x="7" y="11" width="3" height="5"/><rect x="12" y="8" width="3" height="8"/><rect x="17" y="4" width="3" height="12"/>',
print:'<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>',
shopping:'<path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>'
};
const groups=[
{key:'planning',title:'Планирование',icon:'program',views:['program','directions','challenges','goals','assessment','balance-wheel','route-start']},
{key:'health',title:'Здоровье',icon:'health',views:['health','routine','nutrition','menstrual-cycle']},
{key:'relations',title:'Отношения',icon:'relationships',views:['daughter-time']},
{key:'finance',title:'Финансы',icon:'budget',views:['budget']},
{key:'home',title:'Дом и быт',icon:'homevision',views:['home-vision']},
{key:'work',title:'Работа и проекты',icon:'work',views:[]},
{key:'leisure',title:'Досуг и совместное время',icon:'culture',views:['culture','shared-time','advent-calendar','video-library']},
{key:'growth',title:'Саморазвитие',icon:'growth',views:['wish-map','inner-work','release-practice','ai-assistant','feminine-energy']},
{key:'results',title:'Результаты',icon:'results',views:['results']}
];
// Keep the broad 90-day overview in Planning. The domain shortcuts below
// route directly to the matching tab inside that workspace.
const routeView=document.getElementById('view-route-90');
nav.querySelector('.nav-btn[data-view="route-90"][data-domain="daughter"]')?.remove();
const overview=nav.querySelector('.nav-btn[data-view="route-90"]');
if(overview){
 overview.dataset.navCategory='planning';
 overview.dataset.navLabel='Обзор 90-дневных маршрутов';
 overview.addEventListener('click',()=>{
  nav.querySelectorAll('.nav-btn[data-view="route-90"]').forEach(x=>x.classList.toggle('active',x===overview));
 });
}
// The former daughter-route duplicate pointed to the same screen without selecting
// a domain. Remove only that redundant navigation entry; its actual domain remains.
const routeLabels={
 body:'Здоровье · 90 дней',self:'Внутренняя опора · 90 дней',
 career:'Работа и проекты · 90 дней',daughter:'Отношения с дочерью · 90 дней',
 parents:'Родители и границы · 90 дней',family:'Близкие и общение · 90 дней',
 social:'Дружба и окружение · 90 дней',finance:'Финансовая самостоятельность · 90 дней',
 relationships:'Личная жизнь и отношения · 90 дней',home:'Дом и режим · 90 дней'
};
const routeCategories={
 body:'health',self:'growth',career:'work',daughter:'relations',
 parents:'relations',family:'relations',social:'relations',
 finance:'finance',relationships:'relations',home:'home'
};
if(routeView){
 document.querySelectorAll('#routesDomainNav [data-domain]').forEach(tab=>{
  const domain=tab.dataset.domain;
  if(nav.querySelector('[data-nav-domain="'+domain+'"]'))return;
  const b=document.createElement('button');
  b.type='button';b.className='nav-btn';b.dataset.view='route-90';
  b.dataset.navDomain=domain;b.dataset.navCategory=routeCategories[domain]||'planning';
  b.dataset.navLabel=routeLabels[domain]||tab.querySelector('b')?.textContent||domain;
  b.addEventListener('click',()=>{
   window.diaryShowView?.('route-90');
   document.querySelector('#routesDomainNav [data-domain="'+domain+'"]')?.click();
   if(domain==='relationships')document.querySelector('[data-route-screen="stories"]')?.click();
   nav.querySelectorAll('.nav-btn[data-view="route-90"]').forEach(x=>x.classList.toggle('active',x===b));
  });
  nav.append(b);
 });
}
// The daughter-time screen exists only in the personal edition; expose it directly.
if(document.getElementById('view-daughter-time')&&!nav.querySelector('[data-view="daughter-time"]')){
 const b=document.createElement('button');b.type='button';b.className='nav-btn';
 b.dataset.view='daughter-time';b.dataset.navCategory='relations';
 b.dataset.navLabel='Совместное время с дочерью';
 b.addEventListener('click',()=>window.diaryShowView?.('daughter-time'));
 nav.append(b);
}
// Give the existing achievement collection a direct, discoverable entry.
if(document.getElementById('view-results')&&!nav.querySelector('[data-nav-shortcut="achievements"]')){
 const b=document.createElement('button');b.type='button';b.className='nav-btn';
 b.dataset.view='results';b.dataset.navCategory='results';b.dataset.navShortcut='achievements';
 b.dataset.navLabel='Значки и достижения';
 b.addEventListener('click',()=>{
  window.diaryShowView?.('results');
  window.setTimeout(()=>document.getElementById('achievementAnalytics')?.scrollIntoView({behavior:'smooth',block:'start'}),350);
 });
 nav.append(b);
}
// Cleaning and shopping are distinct destinations inside the apartment planner.
// Expose both as direct shortcuts in the Home & household navigation group.
const apartmentButton=nav.querySelector('.nav-btn[data-view="home-vision"]');
if(apartmentButton&&!nav.querySelector('[data-nav-shortcut="cleaning"]')){
 const cleaningButton=document.createElement('button');
 cleaningButton.type='button';cleaningButton.className='nav-btn';
 cleaningButton.dataset.view='home-vision';cleaningButton.dataset.navLabel='Уборка помещений';
 cleaningButton.dataset.navShortcut='cleaning';cleaningButton.dataset.navCategory='home';
 cleaningButton.addEventListener('click',()=>{
  window.diaryShowView?.('home-vision');
  document.querySelector('[data-ltt="cleaning"]')?.click();
 });
 nav.append(cleaningButton);
}
if(apartmentButton&&!nav.querySelector('[data-nav-shortcut="shopping"]')){
 const shoppingButton=document.createElement('button');
 shoppingButton.type='button';shoppingButton.className='nav-btn';
 shoppingButton.dataset.view='home-vision';shoppingButton.dataset.navLabel='Список покупок';
 shoppingButton.dataset.navShortcut='shopping';shoppingButton.dataset.navCategory='home';
 shoppingButton.addEventListener('click',()=>{
  window.diaryShowView?.('home-vision');
  document.querySelector('[data-ltt="shopping"]')?.click();
 });
 nav.append(shoppingButton);
}
const items=[...nav.querySelectorAll('.nav-btn')];
const icon=(key)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.7');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');s.innerHTML=paths[key]||paths.results;return s};
const label=(el)=>{const old=el.dataset.navLabel||el.textContent.trim();el.dataset.navLabel=old.replace(/[\u2197\u2192\u2190\u21BB]/g,'').trim();el.classList.add('premium-nav-item');el.replaceChildren(icon(el.dataset.navShortcut==='shopping'?'shopping':el.dataset.view==='home'?'home':el.dataset.view==='print'?'print':(groups.find(g=>g.key===el.dataset.navCategory)||groups.find(g=>g.views.includes(el.dataset.view))||{}).icon||'results'));const span=document.createElement('span');span.textContent=el.dataset.navLabel;el.append(span);el.setAttribute('aria-label',el.dataset.navLabel);};
items.forEach(label);
const home=items.find(x=>x.dataset.view==='home');
const print=items.find(x=>x.classList.contains('print-nav-link'));
nav.replaceChildren();
if(home){home.classList.add('nav-home-item');nav.append(home)}
groups.forEach((g,index)=>{
 const members=items.filter(x=>!x.dataset.navStandalone&&(x.dataset.navCategory?x.dataset.navCategory===g.key:g.views.includes(x.dataset.view))&&x!==home&&x!==print);
 const d=document.createElement('details');d.className='nav-group';d.dataset.group=g.key;
 const summary=document.createElement('summary');summary.append(icon(g.icon));const title=document.createElement('span');title.textContent=g.title;summary.append(title);
 const active=members.some(x=>x.classList.contains('active'));if(active)d.open=true;
 d.append(summary);const list=document.createElement('div');list.className='nav-group-items';members.forEach(x=>list.append(x));d.append(list);nav.append(d);
 
});
if(print){const wrap=document.createElement('div');wrap.className='nav-utility';wrap.append(print);nav.append(wrap)}
const groupByKey=Object.fromEntries([...nav.querySelectorAll('.nav-group')].map(g=>[g.dataset.group,g.querySelector('.nav-group-items')]));
const categoryFor=(b)=>{
 if(b.dataset.navCategory)return b.dataset.navCategory;
 const v=b.dataset.view||'';
 const map={home:'',program:'planning',directions:'planning',challenges:'planning',goals:'planning',assessment:'planning','balance-wheel':'planning','route-start':'planning','route-90':'planning',health:'health',routine:'health',nutrition:'health','menstrual-cycle':'health','daughter-time':'relations',budget:'finance','home-vision':'home',culture:'leisure','shared-time':'leisure','advent-calendar':'leisure','video-library':'leisure','wish-map':'growth','inner-work':'growth','release-practice':'growth','ai-assistant':'growth','feminine-energy':'growth',results:'results'};
 return map[v]||'growth';
};
const adoptLateItems=()=>{
 nav.querySelectorAll(':scope > .nav-btn:not(.nav-home-item):not(.print-nav-link)').forEach(b=>{
  const key=categoryFor(b),target=groupByKey[key]||groupByKey.growth;
  if(!target)return;
  if(!b.classList.contains('premium-nav-item'))label(b);
  target.append(b);
 });
 sync();
};
const sync=()=>{nav.querySelectorAll('.nav-group').forEach(g=>{const active=g.querySelector('.nav-btn.active');if(active)g.open=true;g.classList.toggle('has-active',!!active)});nav.querySelectorAll('.nav-btn').forEach(x=>{if(x.classList.contains('active'))x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})};
const observer=new MutationObserver(records=>{if(records.some(r=>r.type==='childList'))adoptLateItems();else sync()});
observer.observe(nav,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
// Central capture-phase navigation: works for original and late-mounted menu items,
// even when a feature module stops click bubbling or forgets its own handler.
if(nav.dataset.delegatedNavigation!=='capture-v2'){
 nav.dataset.delegatedNavigation='capture-v2';
 nav.addEventListener('click',event=>{
  const button=event.target.closest('button.nav-btn[data-view]');
  if(!button||!nav.contains(button))return;
  const target=button.dataset.view;
  const view=document.getElementById('view-'+target);
  if(!view){
   console.warn('[diary navigation] target view is missing:',target,button);
   return;
  }
  window.diaryShowView?.(target);
 },true);
}
sync();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initializeNavigation,{once:true});
else initializeNavigation();
})();