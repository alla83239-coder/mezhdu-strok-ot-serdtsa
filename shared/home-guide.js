/* Daily command center shared by the personal and universal diaries. */
(()=>{'use strict';
const mode=document.documentElement.dataset.diaryMode==='public'?'public':'personal';
const state=window.diaryState;if(!state)return;
const KEY='ms_home_onboarding_v2_'+mode;
const areas=[
{id:'body',name:'Здоровье и тело',route:'body'},
{id:'agency',name:'Внутренняя опора',route:'self'},
{id:'work',name:'Работа и реализация',route:'career'},
{id:'children',name:'Семья и дети',route:mode==='public'?'family':'daughter'},
{id:'family',name:'Семейные отношения',route:mode==='public'?'social':'parents'},
{id:'finance',name:'Финансы',route:'finance'},
{id:'relationships',name:'Отношения и общение',route:'relationships'},
{id:'home',name:'Дом и пространство',route:'home'}
];
const affirmations=['Мне не нужно менять всё сразу. Достаточно одного бережного шага.','Я могу двигаться в своём темпе и пересматривать маршрут.','Мои маленькие действия тоже имеют значение.','Сегодня я выбираю то, что действительно поддержит меня.','Я могу начать с малого и постепенно менять то, что зависит от меня.'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const shift=(date,n)=>{const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const fmt=date=>new Date(date+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
let cfg={name:'',moodByDate:{},energyByDate:{},affirmationByDate:{},manualPriority:'',routeStarted:false};
try{cfg={...cfg,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
cfg.moodByDate=cfg.moodByDate||{};cfg.energyByDate=cfg.energyByDate||{};cfg.affirmationByDate=cfg.affirmationByDate||{};cfg.reviewByDate=cfg.reviewByDate||{};
// One-time migration of the earlier home-guide preferences; never touches diary records.
try{const legacy=JSON.parse(localStorage.getItem('ms_home_onboarding_v1_'+mode)||'null');if(legacy){if(!cfg.moodByDate[today()]&&legacy.mood)cfg.moodByDate[today()]=legacy.mood;if(cfg.affirmationByDate[today()]===undefined&&Number.isFinite(Number(legacy.affirmation)))cfg.affirmationByDate[today()]=Number(legacy.affirmation);if(!cfg.manualPriority&&legacy.manualPriority)cfg.manualPriority=legacy.manualPriority;if(!cfg.routeStarted&&legacy.routeStarted)cfg.routeStarted=true;localStorage.setItem(KEY,JSON.stringify(cfg))}}catch(e){}
const style=document.createElement('style');style.textContent='.home-guide{margin:18px 0 28px;display:grid;gap:14px}.home-guide-card{padding:clamp(18px,3vw,26px);border:1px solid var(--line,#e6dbcf);border-radius:20px;background:linear-gradient(135deg,#fffdf9,#f4eadf);box-shadow:0 10px 28px rgba(48,35,25,.05)}.home-guide-kicker{font-size:9px;letter-spacing:.14em;font-weight:800;color:#a98452}.home-guide h2{margin:8px 0;font-size:clamp(20px,3vw,27px);color:var(--coffee,#342820)}.home-guide p{line-height:1.55;color:var(--muted,#75665d)}.home-guide-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.home-guide button{border:1px solid #d9c8b4;border-radius:12px;padding:10px 14px;background:#fff;color:#554333;font:600 12px Montserrat,sans-serif;cursor:pointer}.home-guide button.primary{background:#4b382d;color:white;border-color:#4b382d}.home-guide button.selected{background:#eadbc9;border-color:#a98452}.home-guide input[type=text]{width:min(100%,360px);padding:11px 13px;border:1px solid #d9c8b4;border-radius:11px;font:inherit;background:#fff}.home-guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px}.home-guide-route-order{margin:16px 0;padding:14px 16px;border:1px solid #e6dbcf;border-radius:14px;background:#fff}.home-guide-route-order ol{margin:10px 0 0;padding-left:22px;display:grid;gap:7px}.home-guide-route-order li{display:flex;justify-content:space-between;gap:12px;font-size:12px}.home-guide-route-order li b{white-space:nowrap;color:#8a6547}.home-guide-task{padding:13px;border:1px solid var(--line,#e6dbcf);border-radius:13px;background:#fff;display:flex;flex-direction:column;gap:6px}.home-guide-task small{color:#9a7958;font-size:9px;font-weight:700;letter-spacing:.08em}.home-guide-task strong{font-size:13px}.home-guide-muted{font-size:12px}.home-guide-task footer{display:flex;flex-wrap:wrap;gap:7px;margin-top:auto;padding-top:5px}.home-guide-debt{border-left:3px solid #b98b61;padding:10px 12px;background:#fff;border-radius:0 11px 11px 0;display:grid;gap:5px}.home-guide-debt small{color:#92785f}.home-guide-count{font-weight:700;color:#8a6547}.home-guide input[type=range]{accent-color:#9c7554;width:min(100%,340px)}@media(max-width:600px){.home-guide-actions button{flex:1 1 100%}.home-guide-grid{grid-template-columns:1fr}}';document.head.append(style);
function save(){try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}}
function open(view){const b=document.querySelector('.nav-btn[data-view="'+view+'"]');if(b)b.click();else window.diaryShowView?.(view)}
function wheel(){try{return JSON.parse(localStorage.getItem('mezhdu_strok_balance_wheel_v1_'+mode)||'null')}catch(e){return null}}
function assessment(){try{return JSON.parse(localStorage.getItem('ms_adaptive_all_v2_'+mode)||'{}').assessments||{}}catch(e){return {}}}
function ranked(){const ratings=wheel()?.ratings||{};const scores=areas.map(a=>Number(ratings[a.id]||0));if(scores.some(x=>!Number.isFinite(x)||x<=0))return [];return areas.map(a=>({...a,score:Number(ratings[a.id])})).sort((a,b)=>a.score-b.score||areas.findIndex(x=>x.id===a.id)-areas.findIndex(x=>x.id===b.id))}
function lowest(){const ordered=ranked();if(!ordered.length)return null;const min=ordered[0].score;return {min,items:ordered.filter(a=>a.score===min),ordered}}
function firstStep(){const ratings=wheel()?.ratings||{};if(areas.some(x=>!(Number(ratings[x.id])>0)))return 'wheel';const a=assessment();if(areas.some(x=>!a[x.id]))return 'assessment';return 'route'}
function sourcePlan(date){try{return window.DIARY_41DAY_API?.getPlan?.(date)||null}catch(e){return null}}
function routePlan(date){try{return window.DIARY_ROUTES_API?.getPlan?.(date)||null}catch(e){return null}}
function routeForPriority(){const low=lowest(),chosen=low?.items?.find(x=>x.id===cfg.manualPriority)||low?.items?.[0];return chosen||null}
function addTask(list,task){if(!task||!task.id||list.some(x=>x.id===task.id))return;list.push(task)}
function buildToday(){
 const date=today(),p=sourcePlan(date),r=routePlan(date),tasks=[];
 if(p?.day&&!p.day.done)addTask(tasks,{id:'41-day-'+p.index,source:'ПЕРЕЗАГРУЗКА · 41 ДЕНЬ',title:p.day.title||'Шаг программы',text:p.day.task||'',view:'program',date,kind:'program-day',index:p.index,priority:1});
 const selected=routeForPriority(),directionMap={body:0,agency:1,work:2,children:3,family:4,finance:5,relationships:6,home:7};
 const wanted=directionMap[selected?.id];
 const actions=(p?.actions||[]).filter(x=>!x.done);
 const action=actions.find(x=>x.direction===wanted)||actions[0];
 if(action)addTask(tasks,{id:'41-action-'+p.index+'-'+action.direction,source:'ШАГ ПО СФЕРЕ',title:action.title||'Небольшой шаг',text:action.action||'',view:'program',date,kind:'program-action',index:p.index,direction:action.direction,priority:0});
 if(r?.active?.[0]&&!r.active[0].done){const x=r.active[0];addTask(tasks,{id:'90-'+x.id+'-'+x.day,source:'90-ДНЕВНЫЙ МАРШРУТ',title:x.title||'Шаг маршрута',text:x.action||'',view:'route-90',date,kind:'route',routeId:x.id,day:x.day,priority:0})}
 (p?.routine||[]).filter(x=>!x.done).slice(0,2).forEach(x=>addTask(tasks,{id:'routine-'+date+'-'+x.id,source:'РЕЖИМ ДНЯ',title:x.title||'Блок распорядка',text:x.time||'',view:'routine',date,kind:'routine',itemId:x.id,priority:2}));
 (p?.habits||[]).filter(x=>!x.done).slice(0,2).forEach(x=>addTask(tasks,{id:'habit-'+date+'-'+x.id,source:'ПРИВЫЧКА',title:x.title||'Ежедневная привычка',text:'Отметь выполнение в режиме дня.',view:'routine',date,kind:'habit',itemId:x.id,priority:3}));
 (p?.events||[]).filter(x=>!x.done).forEach(x=>addTask(tasks,{id:'event-'+x.id,source:'КУЛЬТУРНАЯ ПРОГРАММА',title:x.title||'Мероприятие',text:x.place||'',view:'culture',date,kind:'event',itemId:x.id,priority:2}));
 tasks.sort((a,b)=>a.priority-b.priority);
 const energy=cfg.energyByDate[date]||'medium',energyLimit=energy==='low'?1:energy==='high'?3:2;
 return {tasks:tasks.slice(0,energyLimit),all:tasks,route:r,program:p,energyLimit};
}
function buildDebts(){
 const date=today(),debts=[];
 // Only tasks that have an explicit dated source record or a generated daily step are surfaced as overdue.
 for(let n=1;n<=41;n++){const d=shift(date,-n),p=sourcePlan(d);if(p?.day&&!p.day.done)addTask(debts,{id:'debt-41-day-'+p.index,source:'Перезагрузка · 41 день',title:p.day.title||'Шаг программы',text:p.day.task||'',date:d,kind:'program-day',index:p.index,view:'program'});}
 const r=routePlan(date);(r?.overdue||[]).forEach(x=>addTask(debts,{id:'debt-90-'+x.id+'-'+x.day,source:'90-дневный маршрут',title:(x.title||'Шаг маршрута')+' · день '+x.day,text:x.action||'',date:shift(r.date||date,-Math.max(1,(r.offset||1)-x.day)),kind:'route',routeId:x.id,day:x.day,view:'route-90'}));
 // Check recent dated routine entries without treating absent entries as missed obligations.
 for(let n=1;n<=14;n++){const d=shift(date,-n),p=sourcePlan(d);if(!p)continue;
 (p.routine||[]).filter(x=>!x.done).forEach(x=>addTask(debts,{id:'debt-routine-'+d+'-'+x.id,source:'Режим дня',title:x.title||'Блок распорядка',text:x.time||'',date:d,kind:'routine',itemId:x.id,view:'routine'}));
 (p.habits||[]).filter(x=>!x.done).forEach(x=>addTask(debts,{id:'debt-habit-'+d+'-'+x.id,source:'Привычки',title:x.title||'Привычка',text:'Не отмечено за этот день',date:d,kind:'habit',itemId:x.id,view:'routine'}));
 (p.events||[]).filter(x=>!x.done).forEach(x=>addTask(debts,{id:'debt-event-'+x.id,source:'Культурная программа',title:x.title||'Мероприятие',text:x.place||'',date:d,kind:'event',itemId:x.id,view:'culture'}));
 }
 return debts.sort((a,b)=>a.date.localeCompare(b.date));
}
function markTask(t){
 let ok=false;
 try{
 if(t.kind==='program-day')ok=window.DIARY_41DAY_API?.markDay?.(t.index,true);
 else if(t.kind==='program-action')ok=window.DIARY_41DAY_API?.markAction?.(t.index,t.direction,true);
 else if(t.kind==='route')ok=window.DIARY_ROUTES_API?.mark?.(t.routeId,t.day,true);
 else if(t.kind==='routine')ok=window.DIARY_41DAY_API?.markRoutine?.(t.date,t.itemId,true);
 else if(t.kind==='habit')ok=window.DIARY_41DAY_API?.markHabit?.(t.date,t.itemId,true);
 else if(t.kind==='event')ok=window.DIARY_41DAY_API?.markEvent?.(t.itemId,true);
 }catch(e){console.error('Unable to mark daily task',e)}
 if(ok){window.dispatchEvent(new Event('diary:saved'));render()}
}
function openTask(t){if(t.kind==='route')window.DIARY_ROUTES_API?.open?.(t.routeId,t.day);else if(t.kind==='program-day'||t.kind==='program-action')window.DIARY_41DAY_API?.openDay?.(t.index);else if(t.kind==='routine')window.DIARY_41DAY_API?.openRoutine?.(t.date);else if(t.kind==='event')window.DIARY_41DAY_API?.openCulture?.(t.date);else open(t.view)}
function render(){
 const home=document.getElementById('view-home');if(!home)return;
 let host=home.querySelector('.home-guide');if(!host){host=document.createElement('section');host.className='home-guide';const anchor=home.querySelector('.welcome-grid')||home.querySelector('.home-command,.home-dashboard,.home-content')||home.firstElementChild;if(anchor)anchor.insertAdjacentElement('afterend',host);else home.append(host)}
 const date=today(),stage=firstStep(),low=lowest(),greeting=new Date().getHours()<12?'Доброе утро':new Date().getHours()<18?'Добрый день':'Добрый вечер';
 const mood=cfg.moodByDate[date]||'',energy=cfg.energyByDate[date]||'',affirmationIndex=Number(cfg.affirmationByDate[date]||0)%affirmations.length;
 const {tasks,all,energyLimit}=buildToday(),debts=buildDebts(),review=cfg.reviewByDate[date]||{done:'',missed:'',carry:'',tomorrow:''};
 let onboarding='';
 if(stage==='wheel')onboarding='<article class="home-guide-card"><span class="home-guide-kicker">ПЕРВЫЙ ШАГ · ТОЧКА ОТСЧЁТА</span><h2>Начнём с колеса баланса</h2><p>Оцени восемь сфер так, как ощущаешь их сейчас. Это исходная точка, а не экзамен. После оценки дневник предложит диагностику и поможет выбрать направление для начала.</p><div class="home-guide-actions"><button class="primary" data-go="route-start">Оценить сферы</button></div></article>';
 else if(stage==='assessment')onboarding='<article class="home-guide-card"><span class="home-guide-kicker">ВТОРОЙ ШАГ · УТОЧНЯЕМ КАРТИНУ</span><h2>Теперь — диагностика сфер</h2><p>Ответь на вопросы с вариантами выбора. Можно проходить диагностику постепенно. После неё дневник поможет выстроить маршрут.</p><div class="home-guide-actions"><button class="primary" data-go="assessment">Продолжить диагностику</button></div></article>';
 else if(stage==='route'){const a=low?.items||[],chosen=a.find(x=>x.id===cfg.manualPriority)||a[0];onboarding='<article class="home-guide-card"><span class="home-guide-kicker">ТРЕТИЙ ШАГ · ТВОЯ ТРАЕКТОРИЯ</span><h2>С чего начнём</h2><p>Сейчас ниже всего оценена сфера: <strong>'+esc(chosen?.name||'—')+'</strong> ('+(chosen?.score??'—')+'/10). Последовательность построена от меньшей оценки к большей.</p><div class="home-guide-route-order"><strong>Последовательность маршрута</strong><ol>'+((low?.ordered)||[]).map(x=>'<li><span>'+esc(x.name)+'</span><b>'+x.score+'/10</b></li>').join('')+'</ol></div>'+(a.length>1?'<p>У нескольких сфер одинаковая минимальная оценка. Выбери начальную:</p><div class="home-guide-actions">'+a.map(x=>'<button class="'+(chosen?.id===x.id?'selected':'')+'" data-low="'+x.id+'">'+esc(x.name)+'</button>').join('')+'</div>':'')+'<div class="home-guide-actions"><button class="primary" data-start-route="'+chosen?.id+'">Начать маршрут</button><button data-go="assessment">Посмотреть диагностику</button></div></article>'}
 const name=cfg.name.trim();
 const taskCards=tasks.length?'<div class="home-guide-grid">'+tasks.map(t=>'<article class="home-guide-task"><small>'+esc(t.source)+'</small><strong>'+esc(t.title)+'</strong><p class="home-guide-muted">'+esc(t.text)+'</p><footer><button data-open-task="'+esc(t.id)+'">Открыть источник</button>'+(t.kind==='program-action'?'':'<button class="primary" data-mark-task="'+esc(t.id)+'">Отметить</button>')+'</footer></article>').join('')+'</div>':'<p class="home-guide-muted">На сегодня нет обязательных задач из подключённых разделов. Можно оставить день свободным или выбрать небольшой шаг самостоятельно.</p>';
 const debtCards=debts.length?'<p class="home-guide-count">Незавершённых пунктов: '+debts.length+'</p><div class="home-guide-grid">'+debts.slice(0,8).map(t=>'<article class="home-guide-debt"><small>'+esc(t.source)+' · '+fmt(t.date)+'</small><strong>'+esc(t.title)+'</strong><p class="home-guide-muted">'+esc(t.text)+'</p><footer><button data-open-task="'+esc(t.id)+'">К исходной записи</button><button data-mark-task="'+esc(t.id)+'">Закрыть</button></footer></article>').join('')+'</div>'+(debts.length>8?'<p class="home-guide-muted">Показаны первые 8 пунктов. Остальные остаются в исходных разделах.</p>':''):'<p class="home-guide-muted">Незавершённых задач за предыдущие дни не найдено.</p>';
 host.innerHTML='<article class="home-guide-card"><span class="home-guide-kicker">МОЯ ТОЧКА СЕГОДНЯ · '+date.split('-').reverse().join('.')+'</span><h2>'+greeting+(name?', '+esc(name):'!')+'</h2><p>Сначала отметим состояние, затем выберем посильный объём дел.</p><label style="display:block;font-size:12px;font-weight:600;margin:12px 0 6px">Как к тебе обращаться?</label><input type="text" data-name placeholder="Твоё имя" value="'+esc(cfg.name)+'" maxlength="48"><p style="margin-top:14px;font-weight:600;font-size:12px">Как ты себя чувствуешь?</p><div class="home-guide-actions">'+['Спокойно','Хорошо','Усталость','Тревожно','Мало сил'].map(x=>'<button class="'+(mood===x?'selected':'')+'" data-mood="'+x+'">'+x+'</button>').join('')+'</div><p style="margin-top:14px;font-weight:600;font-size:12px">Сколько сегодня сил?</p><div class="home-guide-actions">'+[['low','Мало сил'],['medium','Средне'],['high','Достаточно сил']].map(x=>'<button class="'+(energy===x[0]?'selected':'')+'" data-energy="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div style="margin-top:16px"><span class="home-guide-kicker">АФФИРМАЦИЯ ДНЯ</span><p><strong>'+affirmations[affirmationIndex]+'</strong></p><button data-new-affirmation>Другая аффирмация</button></div></article>'+onboarding+'<article class="home-guide-card"><span class="home-guide-kicker">ПЛАН НА СЕГОДНЯ</span><h2>Главное — не всё сразу</h2><p>План собран из подключённых разделов. Основные задачи показаны первыми; остальные не исчезают и остаются в своих разделах.</p>'+taskCards+'<p class="home-guide-muted">Объём на сегодня: до '+energyLimit+' '+(energyLimit===1?'главной задачи':energyLimit===2?'задач':'задач')+' с учётом выбранного ресурса.</p></article><article class="home-guide-card"><span class="home-guide-kicker">ИТОГ ДНЯ</span><h2>Что важно заметить сегодня?</h2><p>Это личная запись, она не меняет исходные задачи и не отмечает их автоматически.</p><label>Что удалось сделать или что поддержало меня?<textarea data-review="done" rows="2" style="width:100%;margin-top:6px">'+esc(review.done||'')+'</textarea></label><label>Что осталось невыполненным и почему?<textarea data-review="missed" rows="2" style="width:100%;margin-top:6px">'+esc(review.missed||'')+'</textarea></label><label>Что действительно нужно перенести на завтра?<textarea data-review="carry" rows="2" style="width:100%;margin-top:6px">'+esc(review.carry||'')+'</textarea></label><label>Главный приоритет на завтра<input type="text" data-review="tomorrow" maxlength="180" style="display:block;width:100%;margin-top:6px" value="'+esc(review.tomorrow||'')+'"></label><p class="home-guide-muted" data-review-status>'+(review.closed?'Итог сохранён':'Изменения сохраняются автоматически')+'</p><div class="home-guide-actions"><button class="primary" data-close-day>'+(review.closed?'Обновить итог дня':'Сохранить итог дня')+'</button></div></article><article class="home-guide-card"><span class="home-guide-kicker">ТРЕБУЮТ ВНИМАНИЯ</span><h2>Незавершённые дела</h2>'+debtCards+'</article>';
 host.querySelector('[data-name]')?.addEventListener('change',e=>{cfg.name=e.target.value.trim();save();render()});
 host.querySelectorAll('[data-review]').forEach(field=>field.addEventListener('input',()=>{cfg.reviewByDate[date]=cfg.reviewByDate[date]||{};cfg.reviewByDate[date][field.dataset.review]=field.value;cfg.reviewByDate[date].closed=false;save();const status=host.querySelector('[data-review-status]');if(status)status.textContent='Изменения сохранены'}));
 host.querySelector('[data-close-day]')?.addEventListener('click',()=>{cfg.reviewByDate[date]=cfg.reviewByDate[date]||{};cfg.reviewByDate[date].closed=true;cfg.reviewByDate[date].closedAt=new Date().toISOString();save();const status=host.querySelector('[data-review-status]');if(status)status.textContent='Итог дня сохранён · '+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});const button=host.querySelector('[data-close-day]');if(button)button.textContent='Обновить итог дня'});
 host.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>{cfg.moodByDate[date]=b.dataset.mood;save();render()}));
 host.querySelectorAll('[data-energy]').forEach(b=>b.addEventListener('click',()=>{cfg.energyByDate[date]=b.dataset.energy;save();render()}));
 host.querySelector('[data-new-affirmation]')?.addEventListener('click',()=>{cfg.affirmationByDate[date]=(affirmationIndex+1)%affirmations.length;save();render()});
 host.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.go)));
 host.querySelectorAll('[data-low]').forEach(b=>b.addEventListener('click',()=>{cfg.manualPriority=b.dataset.low;save();render()}));
 host.querySelector('[data-start-route]')?.addEventListener('click',()=>{const a=areas.find(x=>x.id===cfg.manualPriority)||low?.items?.[0];if(!a)return;window.DIARY_ROUTES_API?.select?.(a.route);cfg.routeOrder=(low?.ordered||[]).map(x=>x.id);cfg.routeIndex=0;cfg.routeStarted=true;save();open('route-90')});
 host.querySelectorAll('[data-open-task]').forEach(b=>b.addEventListener('click',()=>{const t=all.concat(debts).find(x=>x.id===b.dataset.openTask);if(t)openTask(t);else{const t2=debts.find(x=>x.id===b.dataset.openTask);if(t2)openTask(t2)}}));
 host.querySelectorAll('[data-mark-task]').forEach(b=>b.addEventListener('click',()=>{const t=all.concat(debts).find(x=>x.id===b.dataset.markTask)||debts.find(x=>x.id===b.dataset.markTask);if(t)markTask(t)}));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
document.addEventListener('click',e=>{if(e.target.closest('[data-view="home"]'))setTimeout(render,0)});
window.addEventListener('diary:state-ready',render);window.addEventListener('diary:wheel-saved',render);window.addEventListener('diary:assessment-saved',render);window.addEventListener('diary:saved',()=>{if(document.getElementById('view-home')?.classList.contains('active'))render()});
})();