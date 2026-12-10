(()=>{'use strict';
const mode=document.documentElement.dataset.diaryMode==='public'?'public':'personal';
const KEY='mezhdu_strok_daily_hub_v1_'+mode;
const today=()=>{const d=new Date(),y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return y+'-'+m+'-'+day};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const moods=[['😊','Спокойно и хорошо'],['🙂','В целом нормально'],['😐','Нейтрально'],['😔','Грустно или тревожно'],['😣','Тяжело']];
const affirmations=[
'Я имею право двигаться в своём темпе. Даже маленький шаг имеет значение.',
'Мне не нужно решать всё сразу. Я могу выбрать главное.',
'Я замечаю свои потребности и отношусь к себе с уважением.',
'Я могу менять планы, если обстоятельства или мои силы изменились.',
'Сегодня я выбираю не идеальность, а посильное движение вперёд.',
'Мои решения могут быть небольшими, но они принадлежат мне.',
'Я могу попросить о поддержке и при этом сохранять самостоятельность.',
'Я заслуживаю отдыха так же, как заслуживаю результатов.'
];
let store={name:'',days:{}};try{store={...store,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}store.days=store.days||{};
const date=today();
const shell=document.querySelector('.app-shell'),main=document.querySelector('main'),nav=document.querySelector('.main-nav');
if(!shell||!main)return;
const section=document.createElement('section');section.className='view daily-hub-view';section.id='view-daily-plan';section.innerHTML='<div id="dailyHubContent"></div>';main.insertBefore(section,main.firstChild);
const navButton=document.createElement('button');navButton.type='button';navButton.className='nav-btn daily-hub-nav active';navButton.dataset.view='daily-plan';navButton.innerHTML='<span class="daily-hub-nav-icon">✦</span><span>Мой день</span>';nav?.prepend(navButton);
function persist(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){alert('Не удалось сохранить ежедневные отметки. Проверьте свободное место в браузере.')}}
function showPlan(){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v===section));document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b===navButton));window.scrollTo({top:0,behavior:'smooth'});renderPlan()}
navButton.addEventListener('click',showPlan);
function overlay(){
 const existing=document.getElementById('dailyWelcome');if(existing)existing.remove();
 const first=!String(store.name||'').trim(),currentLog=store.days[date]||{};
 const selectedMood=currentLog.mood||'',selectedAff=currentLog.affirmation||affirmations[0];
 const layer=document.createElement('div');layer.id='dailyWelcome';layer.className='daily-welcome-backdrop';
 layer.innerHTML='<section class="daily-welcome-card" role="dialog" aria-modal="true" aria-labelledby="dailyWelcomeTitle"><div class="daily-welcome-kicker">ПРОСТРАНСТВО ДЛЯ ТВОЕГО ДНЯ</div><div class="daily-welcome-mark">✧</div><h1 id="dailyWelcomeTitle">'+(first?'Добро пожаловать!':'Хорошего дня!')+'</h1><p class="daily-welcome-date">'+new Date(date+'T12:00:00').toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p>'+(first?'<label class="daily-field-label" for="dailyName">Как к тебе обращаться?</label><input id="dailyName" class="daily-name-input" maxlength="40" autocomplete="given-name" placeholder="Твоё имя" required>':'<p class="daily-known-name">Рада видеть тебя, <strong>'+esc(store.name)+'</strong>.</p>')+'<div class="daily-welcome-section"><div class="daily-field-label">Как ты себя сегодня чувствуешь?</div><div class="daily-moods">'+moods.map(m=>'<button type="button" class="daily-mood '+(selectedMood===m[1]?'selected':'')+'" data-mood="'+esc(m[1])+'" aria-pressed="'+(selectedMood===m[1]?'true':'false')+'"><span>'+m[0]+'</span><small>'+m[1]+'</small></button>').join('')+'</div></div><div class="daily-welcome-section"><label class="daily-field-label" for="dailyAffirmation">Выбери аффирмацию на сегодня</label><select id="dailyAffirmation" class="daily-affirmation-select">'+affirmations.map(a=>'<option '+(selectedAff===a?'selected':'')+'>'+esc(a)+'</option>').join('')+'</select><button type="button" class="daily-random-aff" id="dailyRandomAff">Подобрать другую ✧</button></div><button type="button" class="daily-start-button" id="dailyStart">Начать мой день</button><p class="daily-welcome-note">Настроение и аффирмация сохраняются с датой. Их можно будет изменить в течение дня.</p></section>';
 document.body.append(layer);let mood=selectedMood;
 layer.querySelectorAll('[data-mood]').forEach(b=>b.addEventListener('click',()=>{mood=b.dataset.mood;layer.querySelectorAll('[data-mood]').forEach(x=>{const on=x===b;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',String(on))})}));
 layer.querySelector('#dailyRandomAff').addEventListener('click',()=>{const select=layer.querySelector('#dailyAffirmation');let n=Math.floor(Math.random()*affirmations.length);if(select.value===affirmations[n])n=(n+1)%affirmations.length;select.value=affirmations[n]});
 layer.querySelector('#dailyStart').addEventListener('click',()=>{const name=first?layer.querySelector('#dailyName').value.trim():store.name;if(!name){layer.querySelector('#dailyName')?.focus();return}if(!mood){layer.querySelector('.daily-welcome-section').classList.add('needs-choice');return}store.name=name;store.days[date]={mood,affirmation:layer.querySelector('#dailyAffirmation').value,updatedAt:new Date().toISOString()};persist();layer.remove();showPlan()});
}
function routeData(){try{return window.DIARY_ROUTES_API?.getPlan(date)||{active:[],overdue:[]}}catch(e){console.error('Daily plan load failed',e);return {active:[],overdue:[]}}}
function taskCard(task,isDebt){return '<article class="daily-task '+(task.done?'is-done':'')+'"><label class="daily-task-check"><input type="checkbox" data-task-check data-domain="'+esc(task.id)+'" data-day="'+task.day+'" '+(task.done?'checked':'')+'><span class="daily-checkmark"></span></label><div class="daily-task-copy"><div class="daily-task-meta">'+esc(task.title)+' · день '+task.day+(isDebt?' · прошлый день':'')+'</div><p>'+esc(task.action)+'</p></div><button type="button" class="daily-open-task" data-open-domain="'+esc(task.id)+'" data-open-day="'+task.day+'" aria-label="Открыть задачу">↗</button></article>'}
function renderPlan(){
 const host=document.getElementById('dailyHubContent');if(!host)return;
 const data=routeData(),active=data.active||[],overdue=data.overdue||[],done=active.filter(x=>x.done).length;
 const currentLog=store.days[date]||{},mood=currentLog.mood||'Не отмечено',aff=currentLog.affirmation||'';
 host.innerHTML='<div class="daily-plan-head"><div><div class="daily-hub-eyebrow">МОЙ ДЕНЬ · МОИ ПРИОРИТЕТЫ</div><h1>План на сегодня</h1><p>'+new Date(date+'T12:00:00').toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</p></div><button type="button" class="daily-edit-checkin" id="dailyEditCheckin">Настроение и аффирмация</button></div><div class="daily-focus-card"><div><span class="daily-hub-eyebrow">МОЯ АФФИРМАЦИЯ</span><blockquote>«'+esc(aff||'Сегодня я выбираю посильное движение вперёд.')+'»</blockquote><small>Настроение: '+esc(mood)+'</small></div></div><div class="daily-summary-grid"><div class="daily-summary-card"><strong>'+done+' / '+active.length+'</strong><span>задач на сегодня выполнено</span></div><div class="daily-summary-card"><strong>'+overdue.length+'</strong><span>незавершённых шагов за прошлые дни</span></div></div><section class="daily-plan-section"><div class="daily-section-heading"><div><span class="daily-hub-eyebrow">АКТУАЛЬНЫЕ ДЕЙСТВИЯ</span><h2>Приоритетный маршрут</h2><p>На каждый день выбирается один основной маршрут. Остальные направления доступны отдельно и не превращаются в обязательства.</p></div><button type="button" class="daily-edit-checkin" id="dailyChooseRoute">Выбрать маршрут</button></div>'+(active.length?active.map(t=>taskCard(t,false)).join(''):'<div class="daily-empty">На эту дату нет активных заданий 90-дневных маршрутов. Можно выбрать направление и запланировать следующий шаг.</div>')+'</section><section class="daily-plan-section daily-debts-section"><div class="daily-section-heading"><div><span class="daily-hub-eyebrow">БЕЗ САМООБВИНЕНИЙ</span><h2>Незавершённое с прошлых дней</h2><p>Это задачи, выполнение которых пока не отмечено. Они не считаются автоматически невыполненными.</p></div></div>'+(overdue.length?'<details class="daily-debts" open><summary>Показать незавершённые шаги · '+overdue.length+'</summary>'+overdue.map(t=>taskCard(t,true)).join('')+'</details>':'<div class="daily-empty">Незавершённых шагов за предыдущие дни нет. Так держать!</div>')+'</section><div class="daily-plan-footer"><button type="button" class="daily-secondary-button" id="dailyRefresh">Обновить план</button><span>Отметки сохраняются в соответствующих 90-дневных маршрутах.</span></div>';
 host.querySelectorAll('[data-task-check]').forEach(input=>input.addEventListener('change',()=>{window.DIARY_ROUTES_API?.mark(input.dataset.domain,Number(input.dataset.day),input.checked);renderPlan()}));
 host.querySelectorAll('[data-open-domain]').forEach(button=>button.addEventListener('click',()=>window.DIARY_ROUTES_API?.open(button.dataset.openDomain,Number(button.dataset.openDay))));
 host.querySelector('#dailyRefresh').addEventListener('click',renderPlan);host.querySelector('#dailyChooseRoute')?.addEventListener('click',()=>document.querySelector('[data-view=route-90]')?.click());
 host.querySelector('#dailyEditCheckin').addEventListener('click',overlay);
}
document.addEventListener('diary:routes-saved',()=>{if(section.classList.contains('active'))renderPlan()});
document.addEventListener('diary:saved',()=>{if(section.classList.contains('active'))renderPlan()});
if(store.days[date]?.mood&&store.days[date]?.affirmation){showPlan()}else{overlay();showPlan()}
})();