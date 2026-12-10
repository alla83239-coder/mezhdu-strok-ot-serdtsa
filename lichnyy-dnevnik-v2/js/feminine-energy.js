(()=>{'use strict';
const init=()=>{
 const main=document.querySelector('main'),nav=document.querySelector('.main-nav');
 if(!main||!nav||document.getElementById('view-feminine-energy'))return;
 const view=document.createElement('section');view.className='view';view.id='view-feminine-energy';
 view.innerHTML=`
 <div class="view-heading"><span class="eyebrow">ЛИЧНАЯ ТРАЕКТОРИЯ · 90 ДНЕЙ</span><h2>Женская энергия и самореализация</h2><p>Не про соответствие чужим ожиданиям, а про контакт с собой, телом, желаниями, границами и собственным способом проявляться.</p></div>
 <div class="fem-intro"><p><b>Это отдельный маршрут развития.</b> Он не является девятой осью колеса баланса и не заменяет медицинскую, психологическую или иную профессиональную помощь.</p></div>
 <div class="fem-grid">
 <article class="health-card"><span class="eyebrow">01 · ТЕЛО И САМОЧУВСТВИЕ</span><h3>Контакт с телом</h3><p>Слышать сигналы тела, замечать потребности, выбирать бережный уход и восстановление.</p></article>
 <article class="health-card"><span class="eyebrow">02 · ПРИНЯТИЕ СЕБЯ</span><h3>Образ и самоотношение</h3><p>Отделять собственные предпочтения от давления стандартов; формировать комфортный образ.</p></article>
 <article class="health-card"><span class="eyebrow">03 · ЭМОЦИОНАЛЬНЫЙ РЕСУРС</span><h3>Чувства и устойчивость</h3><p>Распознавать эмоции, замечать истощение и находить способы восстановления.</p></article>
 <article class="health-card"><span class="eyebrow">04 · ЖЕЛАНИЯ И ГРАНИЦЫ</span><h3>Право выбирать</h3><p>Различать «хочу», «надо» и «от меня ждут»; выражать согласие, отказ и просьбы.</p></article>
 <article class="health-card"><span class="eyebrow">05 · САМООЦЕННОСТЬ</span><h3>Внутренняя опора</h3><p>Определять личные критерии ценности, замечать достижения и поддерживать себя.</p></article>
 <article class="health-card"><span class="eyebrow">06 · ТВОРЧЕСТВО И РЕАЛИЗАЦИЯ</span><h3>Проявленность</h3><p>Возвращать интересы, творчество, удовольствие от процесса и собственные проекты.</p></article>
 </div>
 <article class="health-card fem-diagnostic"><span class="eyebrow">СТАРТОВАЯ ДИАГНОСТИКА</span><h3>Где сейчас больше всего нужна моя поддержка?</h3><p>Оцени каждую область от 0 до 10. Это самооценка, не тест и не диагноз.</p><div id="femRatings"></div><label class="field-label" for="femReflection">Что я хочу вернуть или раскрыть в себе?</label><textarea id="femReflection" rows="4" placeholder="Мои желания, ощущения, наблюдения…"></textarea><button class="primary-button" id="femSave">Сохранить диагностику</button><span id="femSaved" role="status"></span></article>
 <article class="health-card"><span class="eyebrow">МОЙ МАРШРУТ · 13 НЕДЕЛЬ</span><h3>Три этапа возвращения к себе</h3><div class="fem-stages"><div><b>Дни 1–30 · Осознание</b><p>Наблюдать состояние, потребности, привычные роли и источники истощения. Не торопиться с изменениями.</p></div><div><b>Дни 31–60 · Выбор и практика</b><p>Пробовать новые способы заботы о себе, обозначать границы, возвращать приятные занятия и личное время.</p></div><div><b>Дни 61–90 · Проявление и закрепление</b><p>Продвигать личный проект, выражать себя, закреплять то, что действительно подходит.</p></div></div><label class="field-label" for="femWeekNote">Мой следующий шаг</label><textarea id="femWeekNote" rows="3" placeholder="Одно конкретное действие на ближайшую неделю"></textarea><button class="outline-button" id="femSaveStep">Сохранить следующий шаг</button></article>`;
 main.append(view);
 const style=document.createElement('style');style.textContent=`#view-feminine-energy .fem-intro{padding:18px 22px;margin:18px 0;border:1px solid #e6d8c8;border-radius:16px;background:#faf5ee;color:#5a4739}#view-feminine-energy .fem-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin:18px 0}#view-feminine-energy .fem-grid .health-card{margin:0}#view-feminine-energy .fem-diagnostic{margin:18px 0}#view-feminine-energy .fem-rating{display:grid;grid-template-columns:minmax(150px,1fr) minmax(120px,2fr) 32px;gap:12px;align-items:center;margin:12px 0}#view-feminine-energy .fem-rating input{width:100%}#view-feminine-energy .fem-stages{display:grid;gap:14px;margin:16px 0}#view-feminine-energy .fem-stages>div{padding:14px 16px;border-left:3px solid #b8956c;background:#faf6f0;border-radius:0 12px 12px 0}#view-feminine-energy #femSaved{display:block;margin:10px 0;color:#55734d}@media(max-width:600px){#view-feminine-energy .fem-rating{grid-template-columns:1fr 32px}#view-feminine-energy .fem-rating input{grid-column:1/3}}`;
 document.head.append(style);
 const areas=['Тело и самочувствие','Принятие себя и образ','Эмоциональный ресурс','Желания и границы','Самооценность и внутренняя опора','Творчество и реализация'];
 const key='mezhdu_strok_feminine_energy_v1';let data={ratings:{},reflection:'',step:''};try{data={...data,...JSON.parse(localStorage.getItem(key)||'{}')}}catch(e){}
 const host=view.querySelector('#femRatings');
 host.innerHTML=areas.map((a,i)=>'<label class="fem-rating"><span>'+a+'</span><input type="range" min="0" max="10" step="1" data-fem="'+i+'"><b data-score="'+i+'">0</b></label>').join('');
 const sync=()=>{host.querySelectorAll('[data-fem]').forEach(el=>{el.value=data.ratings[el.dataset.fem]??5;host.querySelector('[data-score="'+el.dataset.fem+'"]').textContent=el.value});view.querySelector('#femReflection').value=data.reflection||'';view.querySelector('#femWeekNote').value=data.step||''};
 host.addEventListener('input',e=>{if(e.target.matches('[data-fem]'))host.querySelector('[data-score="'+e.target.dataset.fem+'"]').textContent=e.target.value});
 view.querySelector('#femSave').addEventListener('click',()=>{host.querySelectorAll('[data-fem]').forEach(el=>data.ratings[el.dataset.fem]=Number(el.value));data.reflection=view.querySelector('#femReflection').value;localStorage.setItem(key,JSON.stringify(data));view.querySelector('#femSaved').textContent='Диагностика сохранена на этом устройстве.'});
 view.querySelector('#femSaveStep').addEventListener('click',()=>{data.step=view.querySelector('#femWeekNote').value;localStorage.setItem(key,JSON.stringify(data));view.querySelector('#femSaved').textContent='Следующий шаг сохранён.'});
 sync();
 const b=document.createElement('button');b.type='button';b.className='nav-btn';b.dataset.view='feminine-energy';b.dataset.navCategory='growth';b.dataset.navLabel='Женская энергия';b.textContent='Женская энергия';b.addEventListener('click',()=>window.diaryShowView?.('feminine-energy'));
 const group=nav.querySelector('.nav-group[data-group="growth"] .nav-group-items');(group||nav).append(b);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();