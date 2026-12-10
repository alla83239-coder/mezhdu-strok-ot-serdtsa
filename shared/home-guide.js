/* First-screen onboarding and gentle daily plan. Keeps the existing diary views and storage intact. */
(()=>{'use strict';
const mode=document.documentElement.dataset.diaryMode==='public'?'public':'personal';
const state=window.diaryState;if(!state)return;
const KEY='ms_home_onboarding_v1_'+mode;
const areas=[
 {id:'body',name:'Здоровье и тело',view:'route-90',route:'body'},
 {id:'agency',name:'Внутренняя опора',view:'route-90',route:'self'},
 {id:'work',name:'Работа и реализация',view:'route-90',route:'career'},
 {id:'children',name:'Семья и дети',view:'route-90',route:mode==='public'?'family':'daughter'},
 {id:'family',name:'Семейные отношения',view:'route-90',route:mode==='public'?'social':'parents'},
 {id:'finance',name:'Финансы',view:'route-90',route:'finance'},
 {id:'relationships',name:'Отношения и общение',view:'route-90',route:'relationships'},
 {id:'home',name:'Дом и пространство',view:'route-90',route:'home'}
];
const affirmations=['Мне не нужно менять всё сразу. Достаточно одного бережного шага.','Я могу двигаться в своём темпе и пересматривать маршрут.','Мои маленькие действия тоже имеют значение.','Сегодня я выбираю то, что действительно поддержит меня.'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
let cfg={mood:'',affirmation:0,manualPriority:'',routeStarted:false};try{cfg={...cfg,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const style=document.createElement('style');style.textContent='.home-guide{margin:18px 0 28px;display:grid;gap:14px}.home-guide-card{padding:clamp(18px,3vw,26px);border:1px solid var(--line,#e6dbcf);border-radius:20px;background:linear-gradient(135deg,#fffdf9,#f4eadf);box-shadow:0 10px 28px rgba(48,35,25,.05)}.home-guide-kicker{font-size:9px;letter-spacing:.16em;font-weight:800;color:#a98452}.home-guide h2{margin:8px 0;font-size:clamp(20px,3vw,27px);color:var(--coffee,#342820)}.home-guide p{line-height:1.55;color:var(--muted,#75665d)}.home-guide-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.home-guide button{border:1px solid #d9c8b4;border-radius:12px;padding:10px 14px;background:#fff;color:#554333;font:600 12px Montserrat;cursor:pointer}.home-guide button.primary{background:#4b382d;color:white;border-color:#4b382d}.home-guide button.selected{background:#eadbc9;border-color:#a98452}.home-guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:9px}.home-guide-task{padding:12px;border:1px solid var(--line,#e6dbcf);border-radius:13px;background:#fff}.home-guide-task small{display:block;color:#9a7958;font-size:9px;font-weight:700;letter-spacing:.08em}.home-guide-task strong{display:block;margin:5px 0;font-size:13px}.home-guide-muted{font-size:12px}.home-guide-progress{height:6px;border-radius:9px;background:#eee7e1;overflow:hidden}.home-guide-progress i{display:block;height:100%;background:#a77b54}@media(max-width:600px){.home-guide-actions button{flex:1 1 100%}}';document.head.append(style);
function save(){try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}}
function open(view){const b=document.querySelector('.nav-btn[data-view="'+view+'"]');if(b)b.click();else if(window.diaryShowView)window.diaryShowView(view)}
function wheel(){try{return JSON.parse(localStorage.getItem('mezhdu_strok_balance_wheel_v1_'+mode)||'null')}catch(e){return null}}
function assessment(){try{return JSON.parse(localStorage.getItem('ms_adaptive_all_v2_'+mode)||'{}').assessments||{}}catch(e){return {}}}
function lowest(){const ratings=wheel()?.ratings||{};const scores=areas.map(a=>Number(ratings[a.id]||0));if(scores.some(x=>!Number.isFinite(x)||x<=0))return null;const min=Math.min(...scores);return {min,items:areas.map(a=>({...a,score:Number(ratings[a.id])})).filter(a=>a.score===min)}}
function firstStep(){const ratings=wheel()?.ratings||{};if(areas.some(x=>!(Number(ratings[x.id])>0)))return 'wheel';const a=assessment();if(areas.some(x=>!a[x.id]))return 'assessment';return 'route'}
function dayTasks(){const tasks=[];let plan=null;try{plan=window.DIARY_41DAY_API?.getPlan?.(today())||null;if(plan?.day&&!plan.day.done)tasks.push({tag:'41 ДЕНЬ',title:plan.day.title||'Шаг программы',text:plan.day.task||'',view:'program'});(plan?.actions||[]).forEach(x=>tasks.push({tag:'СФЕРА ЖИЗНИ',title:x.title||'Небольшой шаг',text:x.action||'',view:'program'}))}catch(e){}
try{const route=window.DIARY_ROUTES_API?.getPlan?.(today());if(route?.active?.[0])tasks.push({tag:'90-ДНЕВНЫЙ МАРШРУТ',title:route.active[0].title||'Шаг маршрута',text:route.active[0].action||'',view:'route-90'})}catch(e){}
(plan?.routine||[]).filter(x=>!x.done).forEach(x=>tasks.push({tag:'РАСПОРЯДОК',title:x.title||'Блок распорядка',text:x.time||'',view:'routine'}));
(plan?.habits||[]).filter(x=>!x.done).forEach(x=>tasks.push({tag:'ПРИВЫЧКА',title:x.title||'Ежедневная привычка',text:'Отметь выполнение в режиме дня.',view:'routine'}));
(plan?.events||[]).filter(x=>!x.done).forEach(x=>tasks.push({tag:'КУЛЬТУРНАЯ ПРОГРАММА',title:x.title||'Мероприятие',text:x.place||'',view:'culture'}));
return tasks}

function render(){const home=document.getElementById('view-home');if(!home)return;let host=home.querySelector('.home-guide');if(!host){host=document.createElement('section');host.className='home-guide';const anchor=home.querySelector('.home-command,.home-dashboard,.home-content')||home.firstElementChild;if(anchor)anchor.insertAdjacentElement('afterend',host);else home.append(host)}
const stage=firstStep(),low=lowest(),tasks=dayTasks(),greeting=new Date().getHours()<12?'Доброе утро':new Date().getHours()<18?'Добрый день':'Добрый вечер';
let onboarding='';
if(stage==='wheel')onboarding='<article class="home-guide-card"><span class="home-guide-kicker">ПЕРВЫЙ ШАГ · ТОЧКА ОТСЧЁТА</span><h2>Начнём с колеса баланса</h2><p>Оцени восемь сфер так, как ощущаешь их сейчас. Это исходная точка, а не экзамен и не оценка твоей успешности. После неё дневник предложит диагностику и поможет выбрать одну сферу для начала.</p><div class="home-guide-actions"><button class="primary" data-go="route-start">Оценить сферы</button></div></article>';
else if(stage==='assessment')onboarding='<article class="home-guide-card"><span class="home-guide-kicker">ВТОРОЙ ШАГ · УТОЧНЯЕМ КАРТИНУ</span><h2>Теперь — короткая диагностика сфер</h2><p>Ответь на вопросы с вариантами выбора. Необязательно проходить всё за один раз: можно вернуться позже. Когда появятся результаты, выберем одну сферу с самой низкой оценкой.</p><div class="home-guide-actions"><button class="primary" data-go="assessment">Продолжить диагностику</button></div></article>';
else if(stage==='route'){const a=low?.items||[];const chosen=a.find(x=>x.id===cfg.manualPriority)||a[0];onboarding='<article class="home-guide-card"><span class="home-guide-kicker">ТРЕТИЙ ШАГ · ТВОЯ ТРАЕКТОРИЯ</span><h2>С чего начнём</h2><p>Сейчас ниже всего оценена сфера: <strong>'+esc(chosen?.name||'—')+'</strong> ('+(chosen?.score??'—')+'/10). Маршрут будет двигаться постепенно — от наиболее нуждающейся в поддержке сферы к более устойчивым.</p>'+(a.length>1?'<p>Несколько сфер получили одинаковую оценку. Можно выбрать, с какой начать:</p><div class="home-guide-actions">'+a.map(x=>'<button class="'+(chosen?.id===x.id?'selected':'')+'" data-low="'+x.id+'">'+esc(x.name)+'</button>').join('')+'</div>':'')+'<div class="home-guide-actions"><button class="primary" data-start-route="'+chosen?.id+'">Начать с этой сферы</button><button data-go="assessment">Уточнить ответы</button></div></article>'}
const mood=['Спокойно','Хорошо','Усталость','Тревожно','Мало сил'];
host.innerHTML='<article class="home-guide-card"><span class="home-guide-kicker">МОЯ ТОЧКА СЕГОДНЯ · '+today().split('-').reverse().join('.')+'</span><h2>'+greeting+'!</h2><p>Как ты себя чувствуешь? Сегодняшний план должен поддерживать тебя, а не перегружать.</p><div class="home-guide-actions">'+mood.map(x=>'<button class="'+(cfg.mood===x?'selected':'')+'" data-mood="'+x+'">'+x+'</button>').join('')+'</div><div style="margin-top:16px"><span class="home-guide-kicker">АФФИРМАЦИЯ ДНЯ</span><p><strong>'+affirmations[cfg.affirmation%affirmations.length]+'</strong></p><button data-new-affirmation>Другая аффирмация</button></div></article>'+onboarding+'<article class="home-guide-card"><span class="home-guide-kicker">ПЛАН НА ДЕНЬ · ИЗ ВСЕХ РАЗДЕЛОВ</span><h2>Сегодня достаточно вот этого</h2><p>План собирается из программы 41 дня, активного 90-дневного маршрута, режима, привычек и календаря событий. Отмеченные и завершённые дела не дублируются. Если сил мало, выбери только один пункт — остальные могут подождать.</p>'+(tasks.length?'<div class="home-guide-grid">'+tasks.map(x=>'<div class="home-guide-task"><small>'+esc(x.tag)+'</small><strong>'+esc(x.title)+'</strong><p class="home-guide-muted">'+esc(x.text)+'</p><button data-go="'+x.view+'">Открыть</button></div>').join('')+'</div>':'<p class="home-guide-muted">На сегодня нет автоматически найденных заданий. Можно выбрать один небольшой шаг самостоятельно или просто оставить день свободным.</p>')+'</article>';
host.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>open(b.dataset.go)));
host.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>{cfg.mood=b.dataset.mood;save();render()}));
host.querySelector('[data-new-affirmation]')?.addEventListener('click',()=>{cfg.affirmation=(cfg.affirmation+1)%affirmations.length;save();render()});
host.querySelectorAll('[data-low]').forEach(b=>b.addEventListener('click',()=>{cfg.manualPriority=b.dataset.low;save();render()}));
host.querySelector('[data-start-route]')?.addEventListener('click',()=>{const a=areas.find(x=>x.id===cfg.manualPriority)||low?.items?.[0];if(!a)return;window.DIARY_ROUTES_API?.select?.(a.route);cfg.routeStarted=true;save();open(a.view)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
document.addEventListener('click',e=>{if(e.target.closest('[data-view="home"]'))setTimeout(render,0)});
window.addEventListener('diary:state-ready',render);
window.addEventListener('diary:wheel-saved',render);
window.addEventListener('diary:assessment-saved',render);
})();