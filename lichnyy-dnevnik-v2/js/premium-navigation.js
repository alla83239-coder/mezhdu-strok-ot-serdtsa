(()=>{'use strict';
const nav=document.querySelector('.main-nav'),shell=document.querySelector('.app-shell');
if(!nav||!shell)return;
shell.classList.add('app-shell-sidebar');
const icons={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 program:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4m8-4v4M3 9h18m-12 5 2 2 4-4"/>',
 routine:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 directions:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
 challenges:'<path d="M12 3 14.5 8.5 21 9l-4.8 4.2 1.4 6.3L12 16.3l-5.6 3.2 1.4-6.3L3 9l6.5-.5z"/>',
 goals:'<path d="M5 21V4m0 1h12l-2 4 2 4H5"/><path d="M9 21h10"/>',
 culture:'<path d="M4 5h16v14H4z"/><path d="M8 9h8m-8 4h5m-5 3h7"/>',
 health:'<path d="M3 12h4l2.5-7 4 14 2.5-7H21"/>',
 'daughter-time':'<path d="M20.8 8.6c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 2.6Z"/><path d="M8 12h8m-4-4v8"/>',
 budget:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M7 5V3h10v2m-3 9h3"/>',
 'release-practice':'<path d="M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16Z"/><path d="M5 20c2-4 5-7 10-10"/>',
 'inner-work':'<path d="M9 4a3 3 0 0 0-5 2 3 3 0 0 0 0 5 3 3 0 0 0 2 5 3 3 0 0 0 5 3 3 3 0 0 0 5-3 3 3 0 0 0 2-5 3 3 0 0 0 0-5 3 3 0 0 0-5-2 3 3 0 0 0-4 0Z"/><path d="M12 4v16m-4-11 4 2 4-2m-8 6 4-2 4 2"/>',
 'ai-assistant':'<path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><path d="m7 7 2 2m6 6 2 2m0-10-2 2m-6 6-2 2"/><circle cx="12" cy="12" r="4"/>',
 results:'<path d="M4 19V5m0 14h17"/><rect x="7" y="11" width="3" height="5" rx=".5"/><rect x="12" y="8" width="3" height="8" rx=".5"/><rect x="17" y="4" width="3" height="12" rx=".5"/>',
 'route-90':'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z"/>',
 'home-vision':'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/><path d="M7 11h10"/>',
 'balance-wheel':'<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9M12 12l-6.4 6.4M12 12l6.4 6.4"/>',
 'advent-calendar':'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4m8-4v4M3 9h18m-10 4h2m-2 4h2"/>',
 'wish-map':'<path d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z"/><path d="M12 7v7m-3.5-3.5h7"/>',
 print:'<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>'
};
function icon(path){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.65');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.innerHTML=path;return svg}
nav.querySelectorAll('.nav-btn').forEach(item=>{const key=item.dataset.view||'print';const label=(item.dataset.navLabel||item.textContent||'').replace(/[\u2197\u2192\u2190\u21BB]/g,'').trim();item.dataset.navLabel=label;item.classList.add('premium-nav-item');item.replaceChildren(icon(icons[key]||icons.results));const span=document.createElement('span');span.textContent=label;item.append(span);item.setAttribute('aria-label',label);if(item.classList.contains('active'))item.setAttribute('aria-current','page');else item.removeAttribute('aria-current')});
const syncCurrent=()=>nav.querySelectorAll('.nav-btn').forEach(item=>{if(item.classList.contains('active'))item.setAttribute('aria-current','page');else item.removeAttribute('aria-current')});
new MutationObserver(syncCurrent).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});
syncCurrent();
})();