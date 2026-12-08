(()=>{'use strict';
const KEY='diary_relationship_14day_v2';
const FAMILY_KEY='diary_family_model_reflection_v1';
const plans={
 nikolay:{title:'Коля · нормальное общение и границы',conditional:false,steps:[
 ['Зафиксировать своё решение','Честно записать, какой формат общения подходит: уважение, спокойствие и взаимодействие по вопросам дочери — без романтических ожиданий и попыток сближения.'],
 ['Разделить прошлое и настоящее','Разделить обычное человеческое общение и романтическое сближение. Сохранять нормальный контакт, не создавая обещаний и ожиданий, которых нет.'],
 ['Определить личные границы','Сформулировать для себя, какой контакт комфортен, а какой уже нет. Не нужно превращать это в список претензий.'],
 ['Не поддерживать старый сценарий','Не создавать поводов для романтического сближения и не поддерживать двусмысленность, если хочется сохранить только нормальные отношения.'],
 ['Сохранить спокойный тон','Общаться доброжелательно и по делу. Не провоцировать конфликт, не демонстрировать холодность и не использовать молчание как наказание.'],
 ['Театр — если это по-прежнему комфортно','Если совместный поход в театр 6 декабря остаётся желанным, воспринимать его как отдельное культурное событие, а не обещание возвращения прежнего формата.'],
 ['Не устраивать обязательный разговор','7 декабря не превращать в назначенную конфронтацию. Если тема возникнет естественно — спокойно сказать о своих границах; если нет — продолжать подтверждать решение поступками.'],
 ['Разделить родительское и личное','Сохранять нормальное взаимодействие по вопросам дочери, не вовлекая её в личные отношения взрослых.'],
 ['Не объясняться бесконечно','Не доказывать, что имеешь право изменить формат. Короткого спокойного объяснения достаточно, если оно вообще потребуется.'],
 ['Поддерживать предсказуемость','Не менять решение под влиянием внезапного предложения, одиночества или эмоционального момента. Давать себе время на ответ.'],
 ['Замечать собственные реакции','Записать, что помогает сохранять спокойствие, а что возвращает в прежнюю неопределённость. Выбрать один практический способ поддержки себя.'],
 ['Вернуть время себе','Запланировать личное занятие, отдых или встречу, не оставляя свободное время в ожидании его инициативы.'],
 ['Проверить новый формат','Оценить, стало ли общение спокойнее и понятнее. При необходимости уточнить границы без обвинений.'],
 ['Закрепить уважительные отношения','Зафиксировать подходящий формат общения с Колей: нормальный, уважительный, спокойный, без романтического сближения.']
 ]},
 slava:{title:'Слава · душевная связь и естественное восстановление контакта',conditional:true,steps:[
 ['Оставить пространство для его инициативы','Не писать первой ради проверки, не подталкивать и не создавать искусственных поводов. Этот маршрут начинается только если Слава сам выходит на связь.'],
 ['Ответить естественно','Если он позвонил или написал, ответить в удобное время — тепло и спокойно, без демонстративного безразличия и без спешки.'],
 ['Услышать сегодняшнего человека','Поддержать разговор о том, как он живёт сейчас. Не пытаться сразу восстановить всю историю за один разговор.'],
 ['Сохранить душевную открытость','Не отрицать значимость вашей связи, но и не требовать немедленных определений или обещаний.'],
 ['Не заполнять паузы за двоих','Если после разговора наступила тишина, не отправлять дополнительные сообщения из тревоги. Оставить пространство для его собственного шага.'],
 ['Замечать взаимный интерес','Обратить внимание, задаёт ли он вопросы, помнит ли детали, возвращается ли к разговору и проявляет ли инициативу.'],
 ['Говорить о важном без давления','Если общение становится устойчивым, можно спокойно поделиться тем, что эта душевная связь для тебя значима.'],
 ['Узнавать друг друга заново','Обсуждать нынешние интересы, планы и обстоятельства, не строя отношения только на воспоминаниях о прошлом.'],
 ['Обозначить комфортный ритм','Если контакт развивается, обсудить, какой формат общения удобен обоим. Не требовать постоянной доступности.'],
 ['Дать место живой встрече','Если оба этого хотят, обсудить конкретный звонок или встречу. Не превращать предложение в проверку чувств.'],
 ['Сверить ожидания','Мягко понять, одинаково ли вы воспринимаете эту связь и чего каждый ждёт от дальнейшего общения.'],
 ['Сохранить собственную жизнь','Продолжать свои планы, работу, творчество и общение независимо от частоты его сообщений.'],
 ['Оценить поступки и ощущения','Отметить, приносит ли контакт тепло и ясность, есть ли взаимность и уважение к границам.'],
 ['Выбрать дальнейший формат','Оставить в жизни тот формат душевной связи, который действительно складывается между вами, без попыток удерживать его одной.']
 ]},
 vova:{title:'Вова · взаимные отношения и совместный выбор',conditional:true,steps:[
 ['Открыться контакту, если он проявился','Маршрут начинается, если Вова сам выходит из дистанции. Ответить тепло и спокойно, не скрывая радости, но не пытаясь за один разговор решить всё.'],
 ['Восстановить естественный диалог','Поддержать разговор о настоящем: самочувствии, делах, поездках и том, что важно каждому сейчас.'],
 ['Не торопить развитие','Дать общению развиваться постепенно. Не требовать немедленных объяснений за всё время тишины.'],
 ['Узнавать друг друга сегодняшних','Интересоваться нынешними обстоятельствами и взглядами, а не только опираться на прошлые представления.'],
 ['Замечать встречную инициативу','Отмечать, возвращается ли Вова к разговору, звонит ли сам, интересуется ли тобой и предлагает ли продолжить общение.'],
 ['Позволить себе тепло','Не изображать равнодушие. Если хочется, можно искренне показать, что разговор был приятен и контакт важен.'],
 ['Дать место конкретной встрече','Если общение взаимное, обсудить удобное время для звонка или встречи. Не отменять ради этого собственные обязательства.'],
 ['Говорить о чувствах постепенно','Когда появится спокойный контакт, поделиться тем, что чувствуешь, без требования немедленного ответа.'],
 ['Обсудить желания каждого','Выяснить, чего каждый хочет от общения и насколько совпадают ваши ожидания.'],
 ['Обозначить основу отношений','Обсудить взаимность, уважение, доверие, личную свободу и возможность говорить о сложном, не уходя в молчание.'],
 ['Согласовать комфортный ритм','Договориться о понятном обоим формате связи и не превращать частоту сообщений в контроль.'],
 ['Подтвердить слова поступками','Посмотреть, становятся ли договорённости реальными: есть ли последовательность, забота и участие с обеих сторон.'],
 ['Создавать общие моменты','Если оба выбирают продолжение отношений, постепенно находить место совместным планам, встречам и тёплым повседневным моментам.'],
 ['Зафиксировать взаимный выбор','Записать, что уже складывается между вами и какие следующие шаги вы выбираете вместе. Не подменять взаимность односторонним ожиданием.']
 ]}
};
let state={people:{},outcome:''};
try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');state={...state,...saved};}catch(e){}
try{const old=JSON.parse(localStorage.getItem('diary_relationship_14day_v1')||'{}');if(old.done){['nikolay','slava','vova'].forEach(person=>{state.people[person] ||= {done:{},notes:{}};Object.keys(old.done).forEach(k=>{if(k.startsWith(person+':'))state.people[person].done[k.split(':')[1]]=!!old.done[k]})});if(old.outcome&&!state.outcome)state.outcome=old.outcome}}catch(e){}
const $=id=>document.getElementById(id);
function personState(person){if(!state.people[person])state.people[person]={done:{},notes:{},reflection:{},startDate:person==='nikolay'?'2026-12-01':''};state.people[person].reflection=state.people[person].reflection||{};if(!state.people[person].startDate&&person==='nikolay')state.people[person].startDate='2026-12-01';return state.people[person]}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));renderProgress();return true}catch(e){console.error('Relationship plan save failed:',e);alert('Не удалось сохранить маршруты отношений: хранилище браузера переполнено или недоступно. Скачай общую резервную копию дневника.');renderProgress();return false}}
function renderProgress(){let total=0,done=0;Object.keys(plans).forEach(person=>{const p=personState(person);const n=plans[person].steps.length;const d=Object.values(p.done).filter(Boolean).length;total+=n;done+=d;const count=$('count-'+person),bar=$('bar-'+person);if(count)count.textContent=d+' / '+n;if(bar)bar.style.width=(d/n*100)+'%'});$('planDone').textContent=done;$('planTotal').textContent=total;$('planBar').style.width=(done/total*100)+'%'}
const activeRouteStep={nikolay:0,slava:0,vova:0};
function build(person,containerId){
 const root=$(containerId);root.innerHTML='';const p=personState(person),items=plans[person].steps,index=Math.max(0,Math.min(items.length-1,activeRouteStep[person]||0)),item=items[index],key=String(index);
 const card=document.createElement('article');card.className='plan-day plan-day-screen';
 const top=document.createElement('div');top.className='route-step-top';const no=document.createElement('span');no.className='day-no';no.textContent='ДЕНЬ '+String(index+1).padStart(2,'0')+' / 14';
 const date=document.createElement('small');date.className='plan-date';date.textContent=p.startDate?(()=>{const d=new Date(p.startDate+'T12:00:00');d.setDate(d.getDate()+index);return d.toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'})})():'Дата не назначена';top.append(no,date);
 const body=document.createElement('div');body.className='plan-day-content';const h=document.createElement('h3');h.textContent=item[0];const desc=document.createElement('p');desc.textContent=item[1];const label=document.createElement('label');label.className='plan-note-label';label.textContent='Мои наблюдения и результат дня';const note=document.createElement('textarea');note.rows=4;note.placeholder='Что произошло? Что я заметила? Как я себя чувствую?';note.value=p.notes[key]||'';note.addEventListener('input',()=>{p.notes[key]=note.value;save()});label.append(note);body.append(h,desc,label);
 const doneLabel=document.createElement('label');doneLabel.className='plan-done-label';const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!p.done[key];cb.addEventListener('change',()=>{p.done[key]=cb.checked;save();build(person,containerId)});doneLabel.append(cb,document.createTextNode(' Отметить день выполненным'));
 const controls=document.createElement('div');controls.className='route-day-controls';const prev=document.createElement('button');prev.type='button';prev.className='outline-button';prev.textContent='← Предыдущий день';prev.disabled=index===0;prev.addEventListener('click',()=>{activeRouteStep[person]=Math.max(0,index-1);build(person,containerId);root.scrollIntoView({behavior:'smooth',block:'start'})});
 const counter=document.createElement('span');counter.className='route-day-counter';counter.textContent=(index+1)+' из 14';
 const next=document.createElement('button');next.type='button';next.className='primary-button';next.textContent=index===13?'Завершить маршрут':'Следующий день →';next.addEventListener('click',()=>{activeRouteStep[person]=index===13?0:index+1;build(person,containerId);root.scrollIntoView({behavior:'smooth',block:'start'})});
 controls.append(prev,counter,next);card.append(top,body,doneLabel,controls);root.append(card);
}
document.querySelectorAll('[data-relationship-field]').forEach(el=>{const person=el.closest('[data-route-page]')?.dataset.routePage;if(!['nikolay','slava','vova'].includes(person))return;const p=personState(person);el.value=p.reflection[el.dataset.relationshipField]||'';el.addEventListener('input',()=>{p.reflection[el.dataset.relationshipField]=el.value;save()})});
build('nikolay','nikolayDays');build('slava','slavaSteps');build('vova','vovaSteps');
[['nikolay','nikolayDays'],['slava','slavaSteps'],['vova','vovaSteps']].forEach(([person,container])=>{const input=$('start-'+person),p=personState(person);if(input){input.value=p.startDate||'';input.addEventListener('change',()=>{p.startDate=input.value;save();build(person,container)})}});
$('myOutcome').value=state.outcome||'';$('myOutcome').addEventListener('input',e=>{state.outcome=e.target.value;save()});
$('exportPlan').addEventListener('click',()=>{const rows=[['Маршрут','Шаг','Действие','Отметка','Заметка']];Object.entries(plans).forEach(([person,plan])=>{const p=personState(person);Object.entries({pros:'Плюсы отношений',cons:'Минусы отношений',holds:'Что меня держит',pushes:'Что меня отталкивает'}).forEach(([key,label])=>{if(p.reflection[key])rows.push([plan.title,'Рефлексия',label,'',p.reflection[key]])});plan.steps.forEach((s,i)=>rows.push([plan.title,String(i+1),s[0],p.done[i]?'Выполнено':'',p.notes[i]||'']))});const esc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');const table='<html><head><meta charset="utf-8"><style>body{font-family:Arial}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:7px;vertical-align:top}th{background:#eee}</style></head><body><h1>Мои маршруты отношений — 14 дней</h1><table><tr>'+rows[0].map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr>'+rows.slice(1).map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</table></body></html>';const blob=new Blob(['\\ufeff',table],{type:'application/msword'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Маршруты-отношений-14-дней.doc';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)});
$('resetPlan').addEventListener('click',()=>{if(confirm('Сбросить отметки и заметки всех трёх маршрутов?')){state={people:{},outcome:''};save();$('myOutcome').value='';build('nikolay','nikolayDays');build('slava','slavaSteps');build('vova','vovaSteps');['nikolay','slava','vova'].forEach(person=>{const input=$('start-'+person);if(input)input.value=personState(person).startDate||''})}});
try{const savedFamily=JSON.parse(localStorage.getItem(FAMILY_KEY)||'{}');document.querySelectorAll('[data-family-question]').forEach(el=>{el.value=savedFamily[el.dataset.familyQuestion]||'';el.addEventListener('input',()=>{const all={};document.querySelectorAll('[data-family-question]').forEach(x=>all[x.dataset.familyQuestion]=x.value);localStorage.setItem(FAMILY_KEY,JSON.stringify(all))})})}catch(e){console.warn('Не удалось загрузить записи семейной модели',e)}
renderProgress();

function showRouteScreen(name,updateHash=false){
 if(['nikolay','slava','vova'].includes(name)){const target={nikolay:'nikolayDays',slava:'slavaSteps',vova:'vovaSteps'}[name];build(name,target);}
 const overview=name==='overview';
 const overviewEl=$('relationshipOverview'),intro=document.querySelector('.plan-intro');
 if(overviewEl)overviewEl.hidden=!overview;
 if(intro)intro.hidden=!overview;
 document.querySelectorAll('[data-route-page]').forEach(el=>{el.hidden=el.dataset.routePage!==name});
 document.querySelectorAll('[data-route-screen]').forEach(el=>el.classList.toggle('active',el.dataset.routeScreen===name));
 if(updateHash){const next=overview?'':('#'+name);if(location.hash!==next)history.replaceState(null,'',location.pathname+location.search+next)}
 window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-route-screen]').forEach(btn=>btn.addEventListener('click',()=>showRouteScreen(btn.dataset.routeScreen,true)));
document.querySelectorAll('.relationship-choice').forEach(card=>card.addEventListener('click',()=>{const name=(card.getAttribute('href')||'').slice(1);showRouteScreen(name)}));
function routeFromHash(){const name=location.hash.slice(1);showRouteScreen(['nikolay','slava','vova','family','outcome'].includes(name)?name:'overview')}
window.addEventListener('hashchange',routeFromHash);
routeFromHash();
document.querySelector('[data-route-save]')?.addEventListener('click',()=>{if(save()){const b=document.querySelector('[data-route-save]');b.textContent='Сохранено ✓';setTimeout(()=>b.textContent='Сохранить',1600)}});
document.querySelector('[data-route-word]')?.addEventListener('click',()=>$('exportPlan').click());
document.querySelector('[data-route-print]')?.addEventListener('click',()=>window.print());


// Previous/next navigation between all relationship screens
(function(){
 const order=['overview','nikolay','slava','vova','family','outcome'];
 const nav=document.createElement('nav');nav.className='route-screen-nav';nav.setAttribute('aria-label','Переход между экранами отношений');
 nav.innerHTML='<button type="button" data-route-prev>← Предыдущий экран</button><span data-route-count></span><button type="button" data-route-next>Следующий экран →</button>';
 document.body.append(nav);
 const prev=nav.querySelector('[data-route-prev]'),next=nav.querySelector('[data-route-next]'),count=nav.querySelector('[data-route-count]');
 function index(){const hash=location.hash.slice(1);const active=document.querySelector('[data-route-screen].active')?.dataset.routeScreen;return Math.max(0,order.indexOf(active||hash||'overview'))}
 function sync(){const i=index();count.textContent=(i+1)+' / '+order.length+' · '+({overview:'Обзор',nikolay:'Коля',slava:'Слава',vova:'Вова',family:'Семейная модель',outcome:'Мой ориентир'}[order[i]]);prev.disabled=i===0;next.disabled=i===order.length-1}
 prev.addEventListener('click',()=>{const i=index();if(i>0){showRouteScreen(order[i-1],true);sync()}});
 next.addEventListener('click',()=>{const i=index();if(i<order.length-1){showRouteScreen(order[i+1],true);sync()}});
 document.querySelectorAll('[data-route-screen],.relationship-choice').forEach(el=>el.addEventListener('click',()=>requestAnimationFrame(sync)));
 window.addEventListener('hashchange',()=>requestAnimationFrame(sync));
 sync();
})();

})();
