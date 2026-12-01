(()=>{'use strict';
const KEY='diary_relationship_calendar_v2';
const plans={
nikolay:{title:'Николай',intro:'14 дней спокойной смены формата. Фокус — уважительное родительское общение и личные границы.',conditional:false,days:[
['Честная точка отсчёта','Записать, почему прежний интимно-неопределённый формат больше не подходит. Без обвинений и поиска виноватого.'],
['Мои новые границы','Определить, какой формат общения я сохраняю: уважительный контакт и вопросы дочери — отдельно от интимной близости.'],
['Не поддерживать прежний сценарий','Не инициировать интимные встречи и не создавать поводы для прежней близости. Не отменять свои планы ради внезапных предложений.'],
['Спокойная доступность','Отвечать доброжелательно, но в удобное для себя время. Не поддерживать двусмысленность, если она возвращает прежний формат.'],
['Внутренняя опора','Подготовить спокойную фразу: «Я хочу оставить уважительное общение, но прежний формат близости мне больше не подходит».'],
['Театр и наблюдение за собой','Если совместный поход остаётся желанным — воспринимать его как культурное событие, а не обещание интимного продолжения.'],
['Без тяжёлого разговора','Не устраивать конфронтацию по расписанию. Если тема возникнет естественно — спокойно обозначить границу.'],
['Разделить роли','Поддерживать общение по вопросам дочери отдельно от личной и интимной темы. Не использовать дочь как посредника.'],
['Не возвращаться из чувства вины','Если хочется уступить ради спокойствия — сделать паузу и вспомнить собственное решение.'],
['Устойчивый формат','Сохранять нейтральный, уважительный тон. Не провоцировать ревность и не демонстрировать холодность специально.'],
['Проверить границы на практике','Отследить ситуации, возвращающие неопределённость. Подготовить короткий ответ и придерживаться выбранного формата.'],
['Вернуть внимание себе','Запланировать личное дело, отдых или встречу, не оставляя свободное время в ожидании его инициативы.'],
['Оценить изменения','Что стало спокойнее? Где границы ещё размываются? Что стоит скорректировать без резких шагов?'],
['Закрепить новый формат','Записать, какой контакт я выбираю дальше: уважительный, предсказуемый и без прежней интимной неопределённости.']]},
vova:{title:'Вова',intro:'Маршрут включается только при его собственном выходе из дистанции. Шаг навстречу возможен при встречном движении.',conditional:true,days:[
['Ответить тепло и спокойно','Если Вова сам пишет или звонит — ответить открыто, без упрёков и без необходимости сразу выяснять всё.'],
['Восстановить естественный диалог','Поддержать разговор, спросить о том, что ему важно сейчас. Не компенсировать за один вечер всё время тишины.'],
['Узнать друг друга заново','Обратить внимание на его нынешнюю жизнь, привычки и потребности, а не только на прошлое представление.'],
['Проверить встречное движение','Есть ли инициатива с его стороны? Возвращается ли он к разговору, предлагает ли созвониться или увидеться?'],
['Небольшой шаг навстречу','Если контакт тёплый и взаимный, можно отправить одно уместное сообщение или предложить короткий созвон.'],
['Обсудить комфортный ритм','Когда общение восстановится, выяснить, какой формат и частота контакта комфортны каждому.'],
['Договориться о встрече','Если оба этого хотят, договориться о конкретном времени. После отметить, совпадают ли слова, ощущения и поступки.'],
['Подготовить серьёзный разговор','Сформулировать свои позиции, желания и ожидания. Выбрать спокойный момент, когда оба готовы говорить.'],
['Сказать о важном и услышать его','Обозначить потребности во взаимности, ясности и контакте. Спросить, чего хочет он и что готов вкладывать.'],
['Сверить ожидания','Обсудить статус, границы, верность, частоту общения и способы говорить о сложностях.'],
['Смотреть на поступки','Проверить, появляются ли после разговора последовательность, инициатива и согласованные шаги.'],
['Поддерживать естественный контакт','Если общение продолжается взаимно, сохранять живой интерес без проверок и искусственных поводов.'],
['Найти общее время','Если оба проявляют желание, предложить или принять совместное занятие, прогулку либо встречу.'],
['Обсудить сложные моменты','Спокойно проговорить, как каждый предпочитает решать недопонимания и что помогает сохранять доверие.'],
 ]},
slava:{title:'Слава',intro:'Ничего не инициирую сама. Маршрут используется только если Слава сам возобновляет общение.',conditional:true,days:[
['Спокойно ответить','Если он сам пишет или звонит, ответить тогда, когда удобно. Не изображать безразличие и не бросаться восстанавливать всю близость.'],
['Узнать сегодняшнего человека','Поддержать естественный разговор и интересоваться его нынешней жизнью, не сводя всё к прошлому.'],
['Не заполнять паузы за него','Оставить пространство для его инициативы. Не отправлять дополнительные сообщения из тревоги.'],
['Наблюдать за взаимностью','Замечать, задаёт ли он вопросы, поддерживает ли разговор и предлагает ли продолжить общение.'],
['Уважать его свободу и свою','Не требовать немедленных определений, но не соглашаться на формат постоянной неопределённости.'],
['Постепенно говорить о желаниях','Когда контакт устойчивее, спокойно обозначить интерес узнавать друг друга и понять, совпадают ли желания.'],
['Договориться о следующем шаге','Если желание взаимно, выбрать конкретный шаг — звонок, встречу или продолжение общения. Если нет — не тянуть контакт одной.'],
['Проверить устойчивость контакта','Есть ли продолжение общения не только в ответ на твои реплики? Сохраняется ли инициатива с его стороны?'],
['Обозначить комфортные границы','Определить, какой ритм общения тебе подходит и какие паузы или неопределённость для тебя уже некомфортны.'],
['Обсудить возможность встречи','Если оба готовы, спокойно обсудить встречу и выбрать конкретный вариант без давления.'],
['Подвести итог двух недель','Отметить реальные действия, взаимность и собственные ощущения. Решить, какой формат общения поддерживать дальше, не форсируя события.'],
['Сохранить лёгкость','Не превращать каждое сообщение в проверку отношений. Оставить место для юмора, интереса и обычных разговоров.'],
['Не торопить определённость','Если ясность ещё не появилась, признать это честно и решить, сколько неопределённости для меня приемлемо.'],
['Выбрать дальнейший формат','На основании реальных поступков решить, продолжать ли сближение, оставить дружеский контакт или отойти.']]}
};
let state={person:'nikolay',selected:{nikolay:0,vova:0,slava:0},entries:{},outcome:''};
try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved)state={...state,...saved,selected:{...state.selected,...saved.selected},entries:saved.entries||{}}}catch(e){}
const $=id=>document.getElementById(id);
function entry(person,index){const key=person+':'+index;return state.entries[key]||(state.entries[key]={done:false,note:''})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){alert('Не удалось сохранить изменения. Скачай резервную копию JSON.')}renderProgress()}
function renderProgress(){const person=state.person,p=plans[person],done=p.days.filter((_,i)=>entry(person,i).done).length;$('trackerDone').textContent=done;$('trackerTotal').textContent='/ '+p.days.length+' выполнено';$('trackerBar').style.width=(done/p.days.length*100)+'%'}
function choosePerson(person){state.person=person;document.querySelectorAll('.person-tab').forEach(b=>b.classList.toggle('active',b.dataset.person===person));document.querySelectorAll('.person-screen').forEach(s=>s.classList.toggle('active',s.id==='screen-'+person));$('trackerTitle').textContent='Мой маршрут: '+plans[person].title;$('trackerIntro').textContent=plans[person].intro;$('conditionalReminder').hidden=!plans[person].conditional;renderTracker();save()}
function renderTracker(){const person=state.person,p=plans[person],selected=Math.min(state.selected[person]||0,p.days.length-1),cal=$('trackerCalendar');cal.innerHTML='';for(let i=0;i<p.days.length;i++){const e=entry(person,i),b=document.createElement('button');b.type='button';b.className='tracker-date'+(e.done?' done':'')+(i===selected?' selected':'');b.textContent=String(i+1).padStart(2,'0');b.title=p.days[i][0];b.setAttribute('aria-pressed',String(i===selected));b.addEventListener('click',()=>{state.selected[person]=i;renderTracker()});cal.append(b)}const e=entry(person,selected),day=p.days[selected];$('selectedDayLabel').textContent='ДЕКАБРЬ '+String(selected+1).padStart(2,'0')+' · 2026';$('selectedDayIndex').textContent='ШАГ '+(selected+1)+' ИЗ '+p.days.length;$('selectedDayTitle').textContent=day[0];$('selectedDayAction').textContent=day[1];$('selectedDayDone').checked=!!e.done;$('selectedDayNote').value=e.note||'';$('prevTrackerDay').disabled=selected===0;$('nextTrackerDay').disabled=selected===p.days.length-1;renderProgress()}
$('selectedDayDone').addEventListener('change',e=>{entry(state.person,state.selected[state.person]).done=e.target.checked;save();renderTracker()});
$('selectedDayNote').addEventListener('input',e=>{entry(state.person,state.selected[state.person]).note=e.target.value;save()});
$('prevTrackerDay').addEventListener('click',()=>{state.selected[state.person]=Math.max(0,state.selected[state.person]-1);renderTracker()});
$('nextTrackerDay').addEventListener('click',()=>{state.selected[state.person]=Math.min(plans[state.person].days.length-1,state.selected[state.person]+1);renderTracker()});
document.querySelectorAll('.person-tab').forEach(b=>b.addEventListener('click',()=>choosePerson(b.dataset.person)));
function esc(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function exportWord(people){let rows='';people.forEach(person=>{const p=plans[person];p.days.forEach((d,i)=>{const e=entry(person,i);rows+='<tr><td>'+esc(p.title)+'</td><td>'+(i+1)+'</td><td>'+esc(d[0])+'</td><td>'+esc(d[1])+'</td><td>'+(e.done?'Выполнено':'Не отмечено')+'</td><td>'+esc(e.note).replace(/\n/g,'<br>')+'</td></tr>'})});const doc='<html><head><meta charset="utf-8"><style>body{font-family:Arial}h1{color:#594234}table{border-collapse:collapse;width:100%}th,td{border:1px solid #b9aa98;padding:7px;vertical-align:top;font-size:10pt}th{background:#eee5d9}</style></head><body><h1>Мои отношения — календарь действий</h1><p>Экспортировано: '+new Date().toLocaleDateString('ru-RU')+'</p><table><tr><th>Маршрут</th><th>День</th><th>Действие</th><th>Предлагаемый шаг</th><th>Статус</th><th>Мои заметки</th></tr>'+rows+'</table></body></html>';const blob=new Blob(['\ufeff',doc],{type:'application/msword'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=people.length===1?'Маршрут_'+people[0]+'_отношения.doc':'Все_маршруты_отношений.doc';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('exportPersonWord').addEventListener('click',()=>exportWord([state.person]));$('exportAllWord').addEventListener('click',()=>exportWord(['nikolay','vova','slava']));
$('exportJson').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='relationship-calendar-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
renderTracker();})();