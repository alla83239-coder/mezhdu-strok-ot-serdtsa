(()=>{'use strict';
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
growth:'<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/>',
results:'<path d="M4 19V5m0 14h17"/><rect x="7" y="11" width="3" height="5"/><rect x="12" y="8" width="3" height="8"/><rect x="17" y="4" width="3" height="12"/>',
print:'<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>'
};
const groups=[
{key:'planning',title:'Планирование',icon:'program',views:['program','directions','challenges','goals','assessment','balance-wheel']},
{key:'health',title:'Здоровье',icon:'health',views:['health','routine','nutrition','menstrual-cycle']},
{key:'relations',title:'Отношения',icon:'relationships',views:['route-90']},
{key:'finance',title:'Финансы',icon:'budget',views:['budget']},
{key:'home',title:'Дом и быт',icon:'homevision',views:['home-vision']},
{key:'leisure',title:'Досуг и совместное время',icon:'culture',views:['culture','shared-time','advent-calendar']},
{key:'growth',title:'Саморазвитие',icon:'growth',views:['wish-map','inner-work','release-practice','ai-assistant']},
{key:'results',title:'Результаты',icon:'results',views:['results']}
];
// A direct shortcut to the cleaning planner, which shares the apartment-planner view.
const apartmentButton=nav.querySelector('.nav-btn[data-view="home-vision"]');
if(apartmentButton&&!nav.querySelector('[data-nav-shortcut="cleaning"]')){
 const cleaningButton=document.createElement('button');
 cleaningButton.type='button';cleaningButton.className='nav-btn';
 cleaningButton.dataset.view='home-vision';cleaningButton.dataset.navLabel='Уборка помещений';
 cleaningButton.dataset.navShortcut='cleaning';cleaningButton.textContent='Уборка помещений';
 cleaningButton.addEventListener('click',()=>{
  window.diaryShowView?.('home-vision');
  document.querySelector('[data-ltt="cleaning"]')?.click();
 });
 apartmentButton.after(cleaningButton);
}
const items=[...nav.querySelectorAll('.nav-btn')];
const icon=(key)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.7');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');s.innerHTML=paths[key]||paths.results;return s};
const label=(el)=>{const old=el.dataset.navLabel||el.textContent.trim();el.dataset.navLabel=old.replace(/[\u2197\u2192\u2190\u21BB]/g,'').trim();el.classList.add('premium-nav-item');el.replaceChildren(icon(el.dataset.view==='home'?'home':el.dataset.view==='print'?'print':(groups.find(g=>g.views.includes(el.dataset.view))||{}).icon||'results'));const span=document.createElement('span');span.textContent=el.dataset.navLabel;el.append(span);el.setAttribute('aria-label',el.dataset.navLabel);};
items.forEach(label);
const home=items.find(x=>x.dataset.view==='home');
const print=items.find(x=>x.classList.contains('print-nav-link'));
nav.replaceChildren();
if(home){home.classList.add('nav-home-item');nav.append(home)}
groups.forEach((g,index)=>{
 const members=items.filter(x=>g.views.includes(x.dataset.view)&&x!==home&&x!==print);
 if(!members.length)return;
 const d=document.createElement('details');d.className='nav-group';d.dataset.group=g.key;
 const summary=document.createElement('summary');summary.append(icon(g.icon));const title=document.createElement('span');title.textContent=g.title;summary.append(title);
 const active=members.some(x=>x.classList.contains('active'));if(active)d.open=true;
 d.append(summary);const list=document.createElement('div');list.className='nav-group-items';members.forEach(x=>list.append(x));d.append(list);nav.append(d);
});
if(print){const wrap=document.createElement('div');wrap.className='nav-utility';wrap.append(print);nav.append(wrap)}
const sync=()=>{nav.querySelectorAll('.nav-group').forEach(g=>{const active=g.querySelector('.nav-btn.active');if(active)g.open=true;g.classList.toggle('has-active',!!active)});nav.querySelectorAll('.nav-btn').forEach(x=>{if(x.classList.contains('active'))x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})};
new MutationObserver(sync).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});sync();
})();