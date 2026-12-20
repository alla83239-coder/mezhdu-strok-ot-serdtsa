(()=>{'use strict';
const rituals=[
['Билет в хорошее','На маленьком листке напиши название приятного события, которое хочешь впустить в день. Положи билет в ежедневник и выбери один реальный шаг навстречу.','Что сегодня может стать моим маленьким хорошим событием?'],
['Волшебная кнопка','Придумай жест-кнопку: коснуться запястья, улыбнуться или расправить плечи. Используй его как напоминание остановиться и выбрать следующий спокойный шаг.','В какой ситуации мне особенно нужна пауза?'],
['Переименование забот','Дай одной неприятной бытовой задаче смешное и доброжелательное название. Выполни её в течение 10 минут, не требуя от себя идеала.','Что я могу упростить вместо того, чтобы ругать себя?'],
['Корона достоинства','На минуту выпрями спину и представь, что надеваешь невидимую корону. Выбери одно действие сегодня из уважения к себе.','Где сегодня я могу отнестись к себе с уважением?'],
['Письмо удаче','Напиши короткую записку удаче: за что благодаришь и какой возможности открыта. Затем назови один практический шаг, который зависит от тебя.','Какую возможность я могу заметить или создать сама?'],
['Танец освобождения','Включи одну песню и подвигайся так, как хочется, без оценки результата. После выбери одно дело, которое станет легче сделать.','Что изменилось в моём настроении после движения?'],
['Сумка ненужного','На бумаге перечисли три мысли, которые сегодня не хочешь носить с собой. Сложи лист и убери его в конверт или корзину для бумаги.','Какую мысль я готова отпустить хотя бы на сегодня?'],
['Комплимент зеркалу','Посмотри на себя в зеркало и назови три качества или усилия, которые ценишь. Не оценивай внешность — отметь то, что поддерживает тебя.','За что я могу поблагодарить себя сегодня?'],
['Маршрут радости','Нарисуй на листе смешную карту из трёх точек: «сейчас», «маленькая радость», «мой следующий шаг». Пройди этот маршрут в реальности.','Какую небольшую радость я могу себе организовать?'],
['Праздник обычного','Выбери обычное действие — чай, душ, прогулку — и преврати его в маленький ритуал с приятной деталью.','Что в обычном дне оказалось хорошим?'],
['Слово-пароль','Выбери слово дня: «легче», «ясность», «смелость» или своё. Запиши его и возвращайся к нему перед важным решением.','Какое слово лучше всего описывает мой сегодняшний ориентир?'],
['Коробочка возможностей','Запиши три идеи, которые давно откладывала. Выбери самую маленькую и удели ей 10 минут — без обязательства закончить.','Какую идею я могу сдвинуть с места на один сантиметр?'],
['Доброжелательный указатель','Поставь заметку там, где часто торопишься: «Не обязательно всё сразу». Когда увидишь её, выбери только один приоритет.','Что сегодня действительно важно, а что может подождать?'],
['Погода внутри','Нарисуй символ своей внутренней погоды. Не исправляй её — подбери подходящую заботу: отдых, разговор, движение или тишину.','Какая поддержка мне сейчас нужна?'],
['Талисман смелости','Выбери небольшой предмет как символ смелости. Пусть он напоминает не о чуде, а о твоём праве действовать постепенно.','Какой разговор или шаг я откладываю и почему?'],
['Секретное добро','Сделай одно небольшое доброе дело — для себя или другого человека — без ожидания благодарности.','Как я чувствовала себя после этого поступка?'],
['Чемодан ресурсов','Запиши пять вещей, людей или навыков, на которые можешь опереться. Отметь один ресурс, который используешь сегодня.','Что уже есть в моей жизни и помогает мне справляться?'],
['Переводчик критика','Поймай одну самокритичную фразу и перепиши её как спокойную, конкретную подсказку.','Как бы я сказала это близкому человеку?'],
['Пять минут будущего','Представь обычный хороший день через год. Опиши не фантазию о чуде, а детали жизни, которые хотела бы постепенно создать.','Какой шаг сегодня приблизит меня к этому дню?'],
['Ритуал завершения','Запиши три дела, которые сегодня можно считать достаточными. Сознательно разреши себе закончить день без бесконечного списка.','Что сегодня получилось, даже если было не идеально?'],
['Печать нового шага','Поставь на листе символическую печать — точку, звёздочку или рисунок — и назови одно намерение на следующий цикл. Выбери конкретный первый шаг.','Что я хочу продолжить и что беру с собой дальше?']
];
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const add=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fmt=s=>new Date(s+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function init(){
 const main=document.querySelector('main'),nav=document.querySelector('.main-nav');
 if(!main||!nav||document.getElementById('view-daily-practices'))return;
 const state=window.diaryState;if(!state)return;
 state.dailyRitualJourney=state.dailyRitualJourney||{startDate:'',completed:[],entries:{}};
 const section=document.createElement('section');section.className='view daily-practices-view';section.id='view-daily-practices';
 section.innerHTML='<div class="view-heading"><span class="eyebrow">САМОРАЗВИТИЕ · 21 ДЕНЬ</span><h2>Ежедневные практики</h2><p>Небольшой ежедневный ритуал, осмысленная пауза и несколько честных вопросов к себе.</p></div><div class="daily-practices-intro"><b>Как устроен этот раздел</b><p>Каждый день предлагает лёгкую символическую практику в духе симоронского подхода и короткую саморефлексию. Это творческая игра и способ переключить внимание, а не обещание магического результата. Важные решения и реальные действия остаются за тобой.</p><div class="daily-practices-start"><label>Начало 21-дневного цикла<input type="date" data-dp-start></label><button type="button" class="outline-button" data-dp-today>Начать сегодня</button><span data-dp-overall>Цикл ещё не начат</span></div></div><div class="daily-practices-layout"><aside class="daily-practices-days"><div class="daily-practices-progress"><div><strong data-dp-count>0 / 21</strong><span>дней с практикой</span></div><div class="daily-practices-track"><i data-dp-bar></i></div></div><div class="daily-practices-calendar" data-dp-calendar></div></aside><article class="daily-practices-card"><div class="daily-practices-card-top"><span class="eyebrow" data-dp-day-label>ДЕНЬ 1</span><span class="daily-practices-chip" data-dp-status>Практика дня</span></div><h3 data-dp-title></h3><p data-dp-ritual></p><div class="daily-practices-reflection"><h4>Саморефлексия</h4><p data-dp-question></p><label>Мои мысли и наблюдения<textarea data-dp-reflection rows="4" placeholder="Пиши свободно, без правильных и неправильных ответов."></textarea></label><label>Мой маленький шаг<textarea data-dp-step rows="2" placeholder="Что я реально могу сделать сегодня?"></textarea></label><label class="daily-practices-done"><input type="checkbox" data-dp-done> Я выполнила практику или адаптировала её под себя</label></div><p class="daily-practices-save" data-dp-save>Записи сохраняются в личном дневнике.</p></article></div>';
 main.append(section);
 const css=document.createElement('style');css.textContent='.daily-practices-view{max-width:1180px;margin:0 auto}.daily-practices-intro{padding:20px 22px;background:#f8f4ed;border:1px solid #e8dfd2;border-radius:16px;line-height:1.6}.daily-practices-intro p{margin:8px 0 16px}.daily-practices-start{display:flex;align-items:end;gap:12px;flex-wrap:wrap}.daily-practices-start label{display:grid;gap:5px;font-size:12px;font-weight:600}.daily-practices-start span{font-size:12px;color:#75695e;padding-bottom:8px}.daily-practices-layout{display:grid;grid-template-columns:minmax(230px,.7fr) minmax(0,1.7fr);gap:18px;margin-top:18px}.daily-practices-days,.daily-practices-card{padding:20px;border:1px solid #e8dfd2;border-radius:16px;background:#fff;min-width:0}.daily-practices-progress>div:first-child{display:flex;align-items:baseline;gap:8px}.daily-practices-progress span{font-size:12px;color:#75695e}.daily-practices-track{height:7px;background:#eee7dd;border-radius:8px;overflow:hidden;margin:10px 0 16px}.daily-practices-track i{display:block;width:0;height:100%;background:#8c9b78}.daily-practices-calendar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.daily-practices-day{min-height:44px;border:1px solid #e4d8c8;border-radius:9px;background:#faf7f2;color:#65513d;font-weight:700;cursor:pointer}.daily-practices-day.done{background:#e2ecdf;border-color:#a6b99e}.daily-practices-day.selected{outline:2px solid #987b57;outline-offset:1px}.daily-practices-day:disabled{opacity:.45}.daily-practices-card-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.daily-practices-chip{padding:5px 9px;border-radius:30px;background:#f0e9de;color:#725c43;font-size:11px}.daily-practices-card h3{margin:14px 0 8px}.daily-practices-card>p{line-height:1.7}.daily-practices-reflection{margin-top:20px;padding-top:18px;border-top:1px solid #eee6dc}.daily-practices-reflection>p{color:#705c47;font-weight:600}.daily-practices-reflection label:not(.daily-practices-done){display:grid;gap:7px;margin:14px 0;font-size:13px;font-weight:600;color:#594b3d}.daily-practices-reflection textarea{width:100%;box-sizing:border-box;min-height:70px;padding:12px;border:1px solid #ded4c6;border-radius:10px;font:400 14px/1.55 Montserrat,sans-serif;color:#3e342b}.daily-practices-done{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:600}.daily-practices-save{font-size:12px;color:#75695e}.daily-practices-day:focus-visible{outline:2px solid #987b57}@media(max-width:760px){.daily-practices-layout{grid-template-columns:minmax(0,1fr)}.daily-practices-days,.daily-practices-card{padding:15px}.daily-practices-calendar{grid-template-columns:repeat(7,minmax(0,1fr))}.daily-practices-day{min-height:36px}}';document.head.append(css);
 let selected=0;
 const get=()=>state.dailyRitualJourney;
 const save=()=>{window.diarySaveNow?.();render()};
 function render(){
  const r=get(),done=Array.isArray(r.completed)?r.completed:[];
  section.querySelector('[data-dp-start]').value=r.startDate||'';
  section.querySelector('[data-dp-count]').textContent=done.length+' / 21';
  section.querySelector('[data-dp-bar]').style.width=(done.length/21*100)+'%';
  section.querySelector('[data-dp-overall]').textContent=r.startDate?'Старт: '+fmt(r.startDate):'Цикл ещё не начат';
  section.querySelector('[data-dp-calendar]').innerHTML=rituals.map((_,i)=>'<button type="button" class="daily-practices-day '+(done.includes(i)?'done ':'')+(selected===i?'selected':'')+'" data-dp-day="'+i+'" '+(r.startDate?'':'disabled')+' title="День '+(i+1)+'">'+(i+1)+'</button>').join('');
  const [title,ritual,question]=rituals[selected],entry=(r.entries||{})[selected]||{};
  section.querySelector('[data-dp-day-label]').textContent='ДЕНЬ '+(selected+1)+(r.startDate?' · '+fmt(add(r.startDate,selected)):'');
  section.querySelector('[data-dp-title]').textContent=title;
  section.querySelector('[data-dp-ritual]').textContent=ritual;
  section.querySelector('[data-dp-question]').textContent=question;
  section.querySelector('[data-dp-reflection]').value=entry.reflection||'';
  section.querySelector('[data-dp-step]').value=entry.step||'';
  section.querySelector('[data-dp-done]').checked=done.includes(selected);
  section.querySelector('[data-dp-status]').textContent=done.includes(selected)?'Выполнено':'Практика дня';
 }
 function saveEntry(){const r=get();r.entries=r.entries||{};r.entries[selected]={reflection:section.querySelector('[data-dp-reflection]').value,step:section.querySelector('[data-dp-step]').value};const done=new Set(r.completed||[]);section.querySelector('[data-dp-done]').checked?done.add(selected):done.delete(selected);r.completed=[...done].sort((a,b)=>a-b);save()}
 section.addEventListener('click',e=>{const b=e.target.closest('[data-dp-day]');if(b){selected=Number(b.dataset.dpDay);render()}else if(e.target.closest('[data-dp-today]')){get().startDate=today();selected=0;save()}});
 section.querySelector('[data-dp-start]').addEventListener('change',e=>{get().startDate=e.target.value;selected=0;save()});
 section.querySelector('[data-dp-reflection]').addEventListener('change',saveEntry);
 section.querySelector('[data-dp-step]').addEventListener('change',saveEntry);
 section.querySelector('[data-dp-done]').addEventListener('change',saveEntry);
 const button=document.createElement('button');button.type='button';button.className='nav-btn';button.dataset.view='daily-practices';button.dataset.navCategory='growth';button.dataset.navLabel='Ежедневные практики';nav.append(button);
 window.addEventListener('diary:restored',render);render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();