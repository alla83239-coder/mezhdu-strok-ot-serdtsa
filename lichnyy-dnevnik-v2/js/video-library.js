(()=>{'use strict';
const P=[
{id:'home',area:'ДОМ И ПРОСТРАНСТВО',title:'Организация дома',file:'home-organization',intro:'Небольшие шаги к удобному пространству.'},
{id:'move1',area:'ЗДОРОВЬЕ И ТЕЛО',title:'Зарядка на 21 день',file:'21-day-challenge',intro:'Видео-комплекс и последовательный 21-дневный календарь.'},
{id:'move2',area:'ЗДОРОВЬЕ И ТЕЛО',title:'Комплекс: пять упражнений',file:'five-exercises',intro:'Пять упражнений для короткой ежедневной практики.'},
{id:'move3',area:'ЗДОРОВЬЕ И ТЕЛО',title:'Ежедневная зарядка',file:'daily-movement',intro:'Короткая зарядка для регулярной комфортной активности.'}
];
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const add=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function init(){
 const health=document.getElementById('view-health');
 const home=document.getElementById('view-home-vision');
 if(!health||!home||health.dataset.challenge21)return;
 const state=window.diaryState;if(!state)return;
 health.dataset.challenge21='1';
 state.videoPracticeProgress=state.videoPracticeProgress||{};
 const css=document.createElement('style');
 css.textContent='.challenge21-wrap{display:block;width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow:hidden;margin:22px 0}.challenge21-wrap .view-heading{margin-bottom:16px}.challenge21-grid{display:grid;width:100%;max-width:100%;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px;margin:18px 0;box-sizing:border-box}.challenge21-card{width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow:hidden;background:#fff;border:1px solid #e8ddce;border-radius:16px;padding:16px}.challenge21-card h3{overflow-wrap:anywhere}.challenge21-card video{display:block;width:100%;max-height:420px;aspect-ratio:9/16;object-fit:contain;background:#171411;border-radius:12px;margin:10px 0}.challenge21-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:12px 0}.challenge21-day{min-width:0;min-height:38px;border:1px solid #e4d8c8;border-radius:8px;background:#faf7f2;color:#65513d;font-weight:700;cursor:pointer}.challenge21-day.done{background:#dce9dc;border-color:#94b394}.challenge21-progress{height:7px;background:#eee7dd;border-radius:8px;overflow:hidden;margin:10px 0}.challenge21-progress i{display:block;height:100%;background:#8b9b78}.challenge21-controls{display:flex;gap:8px;align-items:end;flex-wrap:wrap}.challenge21-controls label{display:grid;gap:4px;font-size:13px}.challenge21-note{font-size:13px;color:#75695e}.challenge21-day:disabled{opacity:.5;cursor:not-allowed}@media(max-width:600px){.challenge21-grid{grid-template-columns:minmax(0,1fr)}.challenge21-card{padding:12px}}';
 document.head.append(css);
 function card(p){
  const r=state.videoPracticeProgress[p.id]||{},done=Array.isArray(r.completed)?r.completed:[],start=r.startDate||'';
  return '<article class="challenge21-card" data-c21="'+p.id+'"><span class="eyebrow">'+p.area+'</span><h3>'+p.title+'</h3><video controls playsinline preload="metadata" poster="assets/videos/'+p.file+'.jpg"><source src="assets/videos/'+p.file+'.mp4" type="video/mp4">Видео не поддерживается браузером.</video><p>'+p.intro+'</p><div class="challenge21-controls"><label>Дата начала<input type="date" data-c21-start value="'+esc(start)+'"></label><button class="outline-button" type="button" data-c21-today>Начать сегодня</button></div><div class="challenge21-progress"><i data-c21-bar style="width:'+(done.length/21*100)+'%"></i></div><strong data-c21-count>'+done.length+' / 21 дней</strong><div class="challenge21-calendar"></div><p class="challenge21-note"></p><button class="text-button" type="button" data-c21-reset>Сбросить челлендж</button></article>';
 }
 const hs=document.createElement('section');hs.className='challenge21-wrap';hs.innerHTML='<div class="view-heading"><span class="eyebrow">21 ДЕНЬ · ДВИЖЕНИЕ</span><h2>Зарядка и активность</h2><p>Три самостоятельные видеопрограммы с отдельными календарями и прогрессом.</p></div><div class="challenge21-grid">'+P.slice(1).map(card).join('')+'</div><p class="health-privacy">Выбирай комфортную нагрузку. При боли, головокружении или необычной одышке остановись. При медицинских ограничениях согласуй упражнения с врачом.</p>';
 const info=document.createElement('section');info.className='challenge21-wrap health-useful-materials';info.innerHTML='<div class="view-heading"><span class="eyebrow">ЗДОРОВЬЕ · ВИДЕОБИБЛИОТЕКА</span><h2>Полезные материалы</h2><p>Информационные видео для самостоятельного ознакомления.</p></div><div class="challenge21-grid"><article class="challenge21-card"><span class="eyebrow">ЛИЦО И САМОЧУВСТВИЕ</span><h3>Отёчность лица: возможные причины</h3><video controls playsinline preload="metadata"><source src="assets/videos/face-puffiness.mp4" type="video/mp4">Видео не поддерживается браузером.</video><p>Материал о видах отёчности, возможных причинах и способах оценки состояния. Видео не заменяет диагностику и консультацию врача.</p></article><article class="challenge21-card"><span class="eyebrow">ЖЕНСКОЕ САМОЧУВСТВИЕ</span><h3>Гормоны и женское самочувствие</h3><video controls playsinline preload="metadata"><source src="assets/videos/hormones-wellbeing.mp4" type="video/mp4">Видео не поддерживается браузером.</video><p>Информационный ролик об упомянутых в нём гормонах, питании и добавках. Утверждения из видео не следует считать медицинскими рекомендациями.</p></article></div><p class="health-privacy">Важно: не начинай приём гормональных препаратов или добавок и не меняй лечение на основании роликов. При стойких отёках, новых симптомах или вопросах о гормонах обсуди их с врачом.</p>';
 health.append(info);
 const healthAnchor=health.querySelector('.tracker-tabs');if(healthAnchor)health.insertBefore(hs,healthAnchor);else health.append(hs);
 const ds=document.createElement('section');ds.className='challenge21-wrap';ds.innerHTML='<div class="view-heading"><span class="eyebrow">21 ДЕНЬ · ПРОСТРАНСТВО</span><h2>Челлендж «Дом в порядке»</h2><p>Один небольшой участок за раз — без генеральной уборки и перегрузки.</p></div><div class="challenge21-grid">'+card(P[0])+'</div>';
 const homeAnchor=home.querySelector('.lt-view');if(homeAnchor)home.insertBefore(ds,homeAnchor);else home.append(ds);
 function render(){
  P.forEach(p=>{
   const el=document.querySelector('[data-c21="'+p.id+'"]');if(!el)return;
   const r=state.videoPracticeProgress[p.id]||{},done=Array.isArray(r.completed)?r.completed:[],start=r.startDate||'';
   el.querySelector('.challenge21-calendar').innerHTML=Array.from({length:21},(_,i)=>'<button type="button" class="challenge21-day '+(done.includes(i)?'done':'')+'" data-c21-day="'+i+'" '+(start?'':'disabled')+' title="'+(start?'День '+(i+1)+' · '+fmt(add(start,i)):'Выбери дату начала')+'">'+(i+1)+'</button>').join('');
   el.querySelector('[data-c21-start]').value=start;
   el.querySelector('[data-c21-count]').textContent=done.length+' / 21 дней';
   el.querySelector('[data-c21-bar]').style.width=(done.length/21*100)+'%';
   el.querySelector('.challenge21-note').textContent=start?'Старт: '+fmt(start)+'. Пропуск не обнуляет прогресс.':'Выбери дату начала, чтобы открыть календарь.';
  });
 }
 function save(){window.diarySaveNow?.();render()}
 document.addEventListener('change',e=>{
  const el=e.target.closest('[data-c21-start]');if(!el)return;
  const id=el.closest('[data-c21]').dataset.c21,r=state.videoPracticeProgress[id]||{};
  state.videoPracticeProgress[id]={startDate:el.value,completed:Array.isArray(r.completed)?r.completed:[]};save();
 });
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-c21-today],[data-c21-day],[data-c21-reset]');if(!el)return;
  const c=el.closest('[data-c21]'),id=c.dataset.c21,r=state.videoPracticeProgress[id]||{};
  if(el.hasAttribute('data-c21-today'))state.videoPracticeProgress[id]={startDate:today(),completed:Array.isArray(r.completed)?r.completed:[]};
  else if(el.hasAttribute('data-c21-reset')){if(!confirm('Сбросить только этот челлендж?'))return;state.videoPracticeProgress[id]={startDate:'',completed:[]}}
  else{const i=Number(el.dataset.c21Day),d=new Set(Array.isArray(r.completed)?r.completed:[]);d.has(i)?d.delete(i):d.add(i);state.videoPracticeProgress[id]={startDate:r.startDate||'',completed:[...d].sort((a,b)=>a-b)}}
  save();
 });
 window.addEventListener('diary:restored',()=>{render()});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
