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
 const videoMaterials=[
 {id:'face-puffiness',view:'health-video-puffiness',title:'Отёчность лица: возможные причины',eyebrow:'ЛИЦО И САМОЧУВСТВИЕ',file:'hormones-wellbeing.mp4',intro:'Посмотри материал, затем отдели факты и наблюдения автора от того, что подходит именно к твоей ситуации.',prompts:[
  ['before','Что я хочу понять до просмотра?','Например: какие причины отёчности стоит обсудить со специалистом?'],
  ['takeaways','Какие мысли я вынесла из видео?','Запиши своими словами только то, что действительно прозвучало.'],
  ['verify','Что мне хочется проверить?','Какие утверждения требуют уточнения? Где можно найти надёжное подтверждение?'],
  ['personal','Мои наблюдения','Когда я замечаю отёчность? Что ещё происходит в эти дни? Не ставь себе диагноз по ролику.'],
  ['doctor','Вопросы врачу','Что хочу спросить на консультации или уточнить по результатам обследования?']
 ]},
 {id:'hormones-wellbeing',view:'health-video-hormones',title:'Гормоны и женское самочувствие',eyebrow:'ЖЕНСКОЕ САМОЧУВСТВИЕ',file:'face-puffiness.mp4',intro:'Разбери содержание ролика критически: что является объяснением автора, что — предположением, а что требует медицинской проверки.',prompts:[
  ['before','Что я хочу понять до просмотра?','Какие вопросы о самочувствии или гормонах у меня уже есть?'],
  ['takeaways','Какие мысли я вынесла из видео?','Запиши основные тезисы автора, не превращая их автоматически в рекомендации.'],
  ['verify','Что требует проверки?','Какие утверждения о гормонах, питании или добавках нужно подтвердить у врача?'],
  ['personal','Мои наблюдения','Какие изменения самочувствия я действительно замечаю и как давно?'],
  ['doctor','Вопросы врачу','Что хочу обсудить со специалистом? Какие обследования он сочтёт уместными?']
 ]}
 ];
 state.healthVideoNotes=state.healthVideoNotes||{};
 const videoCss=document.createElement('style');
 videoCss.textContent='.health-video-challenge{margin-top:24px;padding:22px;border:1px solid #e8dfd2;border-radius:18px;background:#fbf8f3}.health-video-challenge-head{display:flex;justify-content:space-between;align-items:end;gap:14px;flex-wrap:wrap}.health-video-challenge-start{display:flex;align-items:end;gap:8px;flex-wrap:wrap}.health-video-challenge-start label{display:grid;gap:5px;font-size:12px}.health-video-challenge-bar{height:7px;background:#e9e1d6;border-radius:9px;overflow:hidden;margin:16px 0 8px}.health-video-challenge-bar i{display:block;width:0;height:100%;background:#8c9b78}.health-video-challenge-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:7px;margin:14px 0}.health-video-day{min-height:38px;border:1px solid #dfd4c6;border-radius:9px;background:#fff;color:#5d4b3b;font-weight:700;cursor:pointer}.health-video-day.done{background:#e2ecdf;border-color:#a6b99e}.health-video-day.selected{outline:2px solid #987b57;outline-offset:1px}.health-video-day:disabled{opacity:.45}.health-video-day-work{margin-top:16px;padding-top:16px;border-top:1px solid #e8dfd2}.health-video-check{display:flex;gap:8px;align-items:center;margin-top:12px;font-size:13px;font-weight:600}.health-video-note{font-size:12px;color:#75695e;line-height:1.55}@media(max-width:600px){.health-video-challenge{padding:14px}.health-video-challenge-days{gap:5px}.health-video-day{min-height:34px}}.health-video-view{max-width:1120px;margin:0 auto}.health-video-top{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:22px;align-items:start}.health-video-player{background:#211d19;border-radius:18px;padding:12px;box-shadow:0 12px 32px rgba(48,35,23,.12)}.health-video-player video{display:block;width:100%;max-height:640px;aspect-ratio:9/16;object-fit:contain;background:#151311;border-radius:12px}.health-video-aside{background:#f8f4ed;border:1px solid #e8dfd2;border-radius:18px;padding:22px}.health-video-aside h3{margin:0 0 10px}.health-video-aside p{line-height:1.65}.health-video-badge{display:inline-flex;padding:6px 10px;border-radius:99px;background:#eee6d9;color:#725c43;font-size:11px;font-weight:700;letter-spacing:.08em}.health-video-work{margin-top:24px;padding:22px;background:#fff;border:1px solid #e8dfd2;border-radius:18px}.health-video-work-head{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}.health-video-work-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:16px}.health-video-field{display:grid;gap:7px;min-width:0;color:#594b3d;font-weight:600;font-size:13px}.health-video-field textarea{width:100%;min-height:94px;resize:vertical;box-sizing:border-box;border:1px solid #ded4c6;border-radius:10px;padding:12px;font:400 14px/1.55 Montserrat,sans-serif;color:#3e342b;background:#fff}.health-video-field textarea:focus{outline:2px solid #b69a75;outline-offset:1px}.health-video-watch{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:18px;padding-top:16px;border-top:1px solid #eee6dc}.health-video-watch label{display:flex;align-items:center;gap:9px;font-weight:600}.health-video-status{font-size:12px;color:#7a6d60;margin-left:auto}.health-video-safety{margin-top:18px;padding:14px 16px;border-left:3px solid #a68b66;background:#f8f5ef;color:#64584c;font-size:13px;line-height:1.6}.health-video-back{margin-bottom:18px}@media(max-width:760px){.health-video-top{grid-template-columns:minmax(0,1fr)}.health-video-work-grid{grid-template-columns:minmax(0,1fr)}.health-video-aside,.health-video-work{padding:16px}.health-video-player video{max-height:520px}}';
 document.head.append(videoCss);
 const main=document.querySelector('main'),nav=document.querySelector('.main-nav');
 videoMaterials.forEach(item=>{
  if(document.getElementById('view-'+item.view))return;
  const section=document.createElement('section');section.className='view health-video-view';section.id='view-'+item.view;
  const fields=item.prompts.map(([key,label,placeholder])=>'<label class="health-video-field">'+label+'<textarea data-health-video-field="'+key+'" rows="3" placeholder="'+esc(placeholder)+'"></textarea></label>').join('');
  section.innerHTML='<button type="button" class="text-button health-video-back" data-view="health">← Вернуться к разделу «Здоровье»</button><div class="view-heading"><span class="eyebrow">'+item.eyebrow+'</span><h2>'+item.title+'</h2><p>'+item.intro+'</p></div><div class="health-video-top"><div class="health-video-player"><video controls playsinline preload="metadata"><source src="assets/videos/'+item.file+'" type="video/mp4">Видео не поддерживается браузером.</video></div><aside class="health-video-aside"><span class="health-video-badge">ПОСМОТРИ · ОСМЫСЛИ · ЗАПИШИ</span><h3>Работа с материалом</h3><p>Необязательно соглашаться со всем услышанным. Твоя задача — выделить полезные вопросы, отметить сомнительные утверждения и понять, что действительно относится к твоему опыту.</p><p><b>Как работать:</b> сначала посмотри видео, затем заполни заметки ниже. Можно вернуться к ним в любое время — записи сохраняются в личном дневнике.</p></aside></div><section class="health-video-work"><div class="health-video-work-head"><div><span class="eyebrow">ЛИЧНЫЕ ЗАМЕТКИ</span><h3>Моя работа с видео</h3></div><span class="health-video-badge" data-health-video-progress>Ещё не просмотрено</span></div><div class="health-video-work-grid">'+fields+'</div><div class="health-video-watch"><label><input type="checkbox" data-health-video-watched> Я посмотрела это видео</label><span class="health-video-status" data-health-video-status>Записи сохраняются автоматически.</span></div></section><div class="health-video-safety">'+(item.id==='hormones-wellbeing'?'Важно: видео не является назначением. Не начинай приём гормонов или добавок и не меняй лечение на основании ролика. Обсуди вопросы о симптомах, анализах и препаратах с врачом.':'Важно: видео не заменяет диагностику. Если отёчность сохраняется, усиливается или сопровождается другими симптомами, обратись к врачу. Не используй ролик для самостоятельной постановки диагноза.')+'</div>';

  section.insertAdjacentHTML('beforeend','<section class="health-video-challenge"><div class="health-video-challenge-head"><div><span class="eyebrow">21 ДЕНЬ · НАБЛЮДЕНИЕ</span><h3>Мой 21-дневный дневник</h3><p>Небольшие ежедневные записи помогут замечать динамику, не делая поспешных выводов.</p></div><div class="health-video-challenge-start"><label>Дата начала <input type="date" data-hvc-start></label><button type="button" class="outline-button" data-hvc-today>Начать сегодня</button></div></div><div class="health-video-challenge-bar"><i data-hvc-bar></i></div><strong data-hvc-count>0 / 21 дней</strong><div class="health-video-challenge-days" data-hvc-days></div><div class="health-video-day-work"><h4 data-hvc-day-title>Выбери день</h4><label class="health-video-field">Мои наблюдения за сегодня<textarea data-hvc-note rows="3" placeholder="Что я заметила? Как себя чувствовала? Что могло повлиять?"></textarea></label><label class="health-video-check"><input type="checkbox" data-hvc-done> День заполнен</label><p class="health-video-note">Записывай факты и самочувствие. Не меняй питание, препараты или лечение только ради эксперимента.</p></div></section>');
  const challenge=section.querySelector('.health-video-challenge');
  const getChallenge=()=>{state.healthVideoChallenges=state.healthVideoChallenges||{};return state.healthVideoChallenges[item.id]||(state.healthVideoChallenges[item.id]={startDate:'',completed:[],notes:{}})};
  let selectedDay=0;
  const renderChallenge=()=>{
   const r=getChallenge(),start=r.startDate||'',done=Array.isArray(r.completed)?r.completed:[];
   challenge.querySelector('[data-hvc-start]').value=start;
   challenge.querySelector('[data-hvc-count]').textContent=done.length+' / 21 дней';
   challenge.querySelector('[data-hvc-bar]').style.width=(done.length/21*100)+'%';
   challenge.querySelector('[data-hvc-days]').innerHTML=Array.from({length:21},(_,i)=>'<button type="button" class="health-video-day '+(done.includes(i)?'done ':'')+(i===selectedDay?'selected':'')+'" data-hvc-day="'+i+'" '+(start?'':'disabled')+'>'+(i+1)+'</button>').join('');
   challenge.querySelector('[data-hvc-day-title]').textContent=start?'День '+(selectedDay+1)+' · '+fmt(add(start,selectedDay)):'Сначала выбери дату начала';
   challenge.querySelector('[data-hvc-note]').value=(r.notes&&r.notes[selectedDay])||'';
   challenge.querySelector('[data-hvc-done]').checked=done.includes(selectedDay);
  };
  const saveChallenge=()=>{const r=getChallenge();r.notes=r.notes||{};r.notes[selectedDay]=challenge.querySelector('[data-hvc-note]').value;const d=new Set(r.completed||[]);challenge.querySelector('[data-hvc-done]').checked?d.add(selectedDay):d.delete(selectedDay);r.completed=[...d].sort((a,b)=>a-b);window.diarySaveNow?.();renderChallenge()};
  challenge.addEventListener('click',e=>{
   const day=e.target.closest('[data-hvc-day]');if(day){selectedDay=Number(day.dataset.hvcDay);renderChallenge();return}
   if(e.target.closest('[data-hvc-today]')){const r=getChallenge();r.startDate=today();selectedDay=0;window.diarySaveNow?.();renderChallenge()}
  });
  challenge.querySelector('[data-hvc-start]').addEventListener('change',e=>{getChallenge().startDate=e.target.value;selectedDay=0;window.diarySaveNow?.();renderChallenge()});
  challenge.querySelector('[data-hvc-note]').addEventListener('change',saveChallenge);
  challenge.querySelector('[data-hvc-done]').addEventListener('change',saveChallenge);
  renderChallenge();
  main.append(section);
  if(nav&&!nav.querySelector('[data-health-video-nav="'+item.id+'"]')){
   const button=document.createElement('button');button.type='button';button.className='nav-btn';button.dataset.view=item.view;button.dataset.navCategory='health';button.dataset.navLabel=item.title;button.dataset.healthVideoNav=item.id;nav.append(button);
  }
 });
 const readNote=item=>state.healthVideoNotes[item.id]||{};
 const renderNotes=()=>{videoMaterials.forEach(item=>{
  const section=document.getElementById('view-'+item.view);if(!section)return;
  const record=readNote(item);
  section.querySelectorAll('[data-health-video-field]').forEach(field=>{if(document.activeElement!==field)field.value=record[field.dataset.healthVideoField]||''});
  const watched=section.querySelector('[data-health-video-watched]');if(watched)watched.checked=!!record.watched;
  const badge=section.querySelector('[data-health-video-progress]');if(badge)badge.textContent=record.watched?'Просмотрено':'Ещё не просмотрено';
  const status=section.querySelector('[data-health-video-status]');if(status)status.textContent=record.updatedAt?'Последнее сохранение: '+record.updatedAt:'Записи сохраняются автоматически.';
 })};
 const persist=(item,section)=>{
  const record=readNote(item);
  section.querySelectorAll('[data-health-video-field]').forEach(field=>record[field.dataset.healthVideoField]=field.value);
  record.watched=!!section.querySelector('[data-health-video-watched]')?.checked;
  record.updatedAt=new Date().toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  state.healthVideoNotes[item.id]=record;window.diarySaveNow?.();renderNotes();
 };
 videoMaterials.forEach(item=>{
  const section=document.getElementById('view-'+item.view);if(!section)return;
  section.addEventListener('input',e=>{if(e.target.matches('[data-health-video-field]'))persist(item,section)});
  section.addEventListener('change',e=>{if(e.target.matches('[data-health-video-watched]'))persist(item,section)});
 });
 window.addEventListener('diary:restored',renderNotes);renderNotes();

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
