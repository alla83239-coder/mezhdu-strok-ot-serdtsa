(()=>{'use strict';
const $=id=>document.getElementById(id);
const book=$('extendedPages')||$('printbook');
const days=window.DIARY_DAYS||[];
const stages=window.DIARY_STAGES||[];
const diaryState=(()=>{try{return window.diaryState||JSON.parse(localStorage.getItem('public_41day_diary_v1')||'null')||{}}catch(e){return {}}})();
const personal=false;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lines=(n,cls)=>'<div class="lines '+(cls||'')+'">'+Array.from({length:n||3},()=>'<i></i>').join('')+'</div>';
const prompt=(label,n)=>'<div class="prompt"><strong>'+esc(label)+'</strong>'+lines(n||3)+'</div>';
const table=(heads,rows,cls)=>'<table class="'+(cls||'')+'"><thead><tr>'+heads.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const page=(eyebrow,title,body,extra)=>'<section class="page '+(extra||'')+'"><div class="eyebrow">'+esc(eyebrow)+'</div><h2>'+esc(title)+'</h2>'+body+'</section>';
const add=(eyebrow,title,body,extra)=>book.insertAdjacentHTML('beforeend',page(eyebrow,title,body,extra));
const dateAt=i=>{const d=diaryState.startDate?new Date(diaryState.startDate+'T12:00:00'):new Date();d.setDate(d.getDate()+i);return d};
const dateLabel=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
const shortDate=d=>d.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'});
const publicDirections=[
{title:'Внешность и тело',chapters:[['Моё сегодняшнее состояние','Как я сейчас ощущаю своё тело и уровень энергии?','Что в заботе о себе я давно откладываю?'],['Образ, в котором я себя узнаю','Как я хочу выглядеть и чувствовать себя?','Какие детали моего образа уже отражают меня сегодняшнюю?'],['Забота о теле и здоровье','Какие простые привычки поддерживают моё самочувствие?','Что я могу добавить в ежедневный уход без перегрузки?'],['Движение и энергия','Какая физическая активность мне приятна и посильна?','Как я могу постепенно сделать движение частью жизни?'],['Мой новый стиль и привычки','Какие три изменения дадут мне ощущение обновления?','Как я буду поддерживать результат?']]},
{title:'Внутренняя опора и самостоятельность',chapters:[['Где я сейчас завишу от чужого участия?','В каких ситуациях мне трудно действовать одной?','Какая поддержка мне действительно нужна, а где я могу попробовать сама?'],['Мои решения и ответственность','Какие решения я обычно перекладываю на других?','Какое небольшое решение я готова принять самостоятельно?'],['Уверенность в собственных силах','Какие ситуации я уже преодолела?','На какие свои качества я могу опереться?'],['Повседневная самостоятельность','Какие повседневные задачи хочется выполнять увереннее?','Какой безопасный и посильный шаг поможет расширить самостоятельность?'],['Мои новые возможности','Что станет доступно мне при большей самостоятельности?','Какой следующий шаг я выберу?']]},
{title:'Профессиональная реализация',chapters:[['Мой профессиональный капитал','Какие задачи я умею решать особенно хорошо?','Какие результаты подтверждают мой опыт?'],['Мои проекты и результаты','Какие проекты или задачи лучше всего показывают мои сильные стороны?','Какую пользу моя работа приносит людям, команде или клиентам?'],['Портфолио и демонстрация результатов','Какие три проекта войдут в портфолио?','Как я представлю один проект так, чтобы была видна моя роль?'],['Моя роль и профессиональное признание','Какую роль и ответственность я хочу получить?','Какие аргументы подтверждают мою готовность?'],['Следующий карьерный уровень','Какие компетенции мне нужно усилить?','Какие три результата я хочу получить за следующие 90 дней?']]},
{title:'Семейное время',chapters:[['Семья сегодня','Какие отношения и формы общения для нас важны?','Что помогает каждому чувствовать себя услышанным?'],['Общение и внимание','Как находить время для разговоров и совместных занятий?','Как слушать друг друга без спешки и давления?'],['Поддержка близких','Какая поддержка может быть важна близким людям в разных жизненных обстоятельствах?','Как учитывать самостоятельность и мнение участник?'],['Семейные традиции','Какие традиции хочется сохранить или создать?','Как сделать совместное время комфортным для всех?'],['Общие планы','Какие семейные цели или планы хочется реализовать?','Как распределить участие и договориться о первом шаге?']]},
{title:'Семейные отношения',chapters:[['Семейная история','Какие семейные правила и ожидания повлияли на меня?','Что из семейного опыта я хочу сохранить, а что изменить?'],['Общение и взаимопонимание','В каких ситуациях возникает непонимание?','Как можно говорить о сложном уважительно?'],['Личные границы','Какие границы помогают мне сохранять спокойствие?','Как обозначить их без обвинений?'],['Моя роль в семье','За что я отвечаю, а за что не отвечаю?','Как поддерживать близких, не забывая о себе?'],['Отношения в будущем','Какие условия общения для меня важны?','Какой небольшой шаг я могу выбрать?']]},
{title:'Финансовая самостоятельность',chapters:[['Моя финансовая реальность','Какие у меня источники дохода и обязательные платежи?','Каких данных мне пока не хватает?'],['Доходы и расходы','На что фактически уходят деньги?','Какие расходы регулярные, а какие случайные?'],['Финансовые утечки','Какие траты можно сократить без ущерба необходимому?','Какие покупки чаще всего оказываются импульсивными?'],['Финансовые цели','Какие важные цели я хочу поддержать с помощью накоплений?','Какой резерв мне нужен и какой регулярный взнос реалистичен?'],['Планирование крупных целей','Какие расходы и сроки нужно оценить в первую очередь?','Какие шаги можно выполнить самостоятельно, а где потребуется помощь специалиста?'],['Мой финансовый резерв','Какой резерв будет для меня значимым?','Какой регулярный взнос реалистичен при текущем бюджете?']]},
{title:'Отношения и общение',short:'Близость, уважение и личные границы',intro:'Исследуем разные формы отношений и общения: семейные, дружеские, рабочие и партнёрские. Каждый участник выбирает актуальную для себя тему.',chapters:[['Что для меня важно в отношениях','Какие качества общения помогают мне чувствовать уважение и безопасность?','Что я ценю в отношениях с людьми?'],['Потребности и ожидания','Какие мои потребности сейчас особенно важны?','Как отличить собственную потребность от ожиданий окружающих?'],['Общение и взаимопонимание','В каких ситуациях нам бывает трудно услышать друг друга?','Что помогает обсуждать сложные темы спокойно?'],['Личные границы','Какие границы помогают мне сохранять комфорт?','Как я могу обозначить их уважительно и ясно?'],['Взаимность и поддержка','Как я понимаю, что общение строится на взаимности?','Какие действия с моей стороны поддерживают здоровый контакт?'],['Мой следующий шаг','Какие отношения или навыки общения я хочу развивать?','Какое небольшое действие я могу выбрать уже сейчас?']]},
{title:'Пространство, порядок и режим',chapters:[['Моя территория и точка отсчёта','Каким я хочу видеть свой дом и своё повседневное пространство?','Какие зоны квартиры больше всего требуют внимания и почему?'],['Зоны пространства','Какие зоны дома или рабочего пространства требуют внимания?','Что мешает использовать их удобно и что можно изменить?'],['Кухня и запасы','Каким я хочу видеть удобство и порядок на кухне?','Какие запасы, продукты и предметы стоит пересмотреть?'],['Ванная, туалет и кладовка','Что должно быть под рукой, а что занимает место без пользы?','Как организовать хранение безопасно и удобно?'],['Сезонные вещи и хранение','Какие вещи действительно нужны в ближайшие месяцы?','Как организовать хранение удобно и безопасно?'],['Контакты и цифровая среда','Какие контакты и информационные потоки поддерживают меня?','Какие уведомления, чаты и подписки отнимают лишнее внимание?'],['Окружение и личные границы','С кем мне спокойно и взаимно?','Какие границы доступности и общения помогут мне беречь силы?'],['Мой режим дня','Какой ритм сна, работы, питания, движения и отдыха мне подходит?','Какие утренние и вечерние привычки помогут поддерживать этот ритм?'],['Поддержание порядка','Какие короткие ежедневные и еженедельные действия сохранят результат?','Как не допустить возвращения хаоса и не превратить порядок в перфекционизм?']]}
];
const directions=publicDirections;

const dayHost=$('dayPages'),dirHost=$('directionPages'),finHost=$('financePages'),plannerHost=$('plannerPages');
if(dayHost)dayHost.innerHTML='';
if(dirHost)dirHost.innerHTML='';
if(finHost)finHost.innerHTML='';
if(plannerHost)plannerHost.innerHTML='';
days.forEach((d,i)=>{
 const dt=dateAt(i),stage=stages[i<7?0:i<14?1:i<21?2:i<28?3:i<35?4:5]||'';
 const names=['Тело и уход','Внутренняя опора','Профессия','Семейное время','Семейные отношения','Финансы','Отношения','Дом и режим'];
 const rows=names.map((n,j)=>[esc(n),'□','']);
 dayHost.insertAdjacentHTML('beforeend','<section class="page day-page"><div class="page-top"><span>ДЕНЬ '+String(i+1).padStart(2,'0')+' / 41</span><span>'+dateLabel(dt)+'</span></div><div class="eyebrow">'+esc(stage)+' · '+esc(d[3]||'МОЙ МАРШРУТ')+'</div><h2>'+esc(d[0])+'</h2><div class="task-box"><strong>Основное действие дня</strong><p>'+esc(d[1])+'</p></div><blockquote>'+esc(d[2])+'</blockquote>'+prompt('Что я сделала сегодня?',3)+prompt('Что я заметила / почувствовала?',3)+prompt('Что хочу перенести или изменить?',2)+'<h3>Мои восемь направлений</h3>'+table(['Направление','Готово','Короткий результат'],rows,'compact-table')+'<div class="check-row">□ Выполнено полностью　 □ Частично　 □ Переношу на другой день</div><div class="day-footer">Маленький шаг тоже считается.</div></section>');
});
directions.forEach((direction,di)=>{
 dirHost.insertAdjacentHTML('beforeend',page('НАПРАВЛЕНИЕ '+String(di+1).padStart(2,'0'),direction.title,'<p class="small">'+esc(direction.intro||'')+'</p>'+prompt('Моя исходная точка: что происходит сейчас?',4)+prompt('Какого результата я хочу достичь?',4)+prompt('Что уже помогает и на что я могу опереться?',3)));
 direction.chapters.forEach((ch,ci)=>{
  const body='<div class="chapter-meta">Глава '+(ci+1)+' из '+direction.chapters.length+' · '+esc(direction.title)+'</div>'+prompt(ch[1],4)+prompt(ch[2],4)+prompt('Мои выводы и наблюдения',3)+prompt('Одно действие до следующего возвращения к этой главе',2)+'<div class="check-row">□ Начала　 □ Вернулась к теме　 □ Зафиксировала следующий шаг</div>';
  dirHost.insertAdjacentHTML('beforeend',page('ГЛАВА '+(ci+1)+' · '+direction.title,ch[0],body));
 });
 dirHost.insertAdjacentHTML('beforeend',page('ТРЕКЕР НАПРАВЛЕНИЯ',direction.title,'<p>Возвращайся к этой странице раз в неделю и отмечай реальные изменения.</p>'+table(['Неделя','Что сделано','Что изменилось','Следующий шаг'],Array.from({length:6},(_,i)=>['Неделя '+(i+1),'','','']),'compact-table')+prompt('Итог по направлению',4)));
});
/* Daily routine and weekly planning */
for(let w=0;w<6;w++){
 const rows=Array.from({length:7},(_,i)=>['День '+(w*7+i+1),'','','','','']);
 add('РЕЖИМ И ПЛАНИРОВЩИК · НЕДЕЛЯ '+(w+1),'Мой ритм недели', '<p class="small">Планируй с запасом времени. Сон, питание, работа, движение и отдых должны поддерживать жизнь, а не превращаться в соревнование.</p>'+table(['День','Подъём / сон','Основные дела','Питание / вода','Движение','Отдых'],rows,'compact-table')+prompt('Что помогло сохранить ритм?',3)+prompt('Что стоит упростить на следующей неделе?',3));
}
add('РЕЖИМ И ПЛАНИРОВЩИК','Мои ежедневные опоры','<p>Отметь привычки, которые действительно поддерживают тебя. Не нужно заполнять всё каждый день.</p>'+table(['Привычка / действие','Моя частота','Что помогает выполнять','Моя заметка'],Array.from({length:12},()=>['','','','']),'compact-table')+prompt('Мой утренний ритуал',3)+prompt('Мой вечерний ритуал',3));
add('РЕЖИМ И ПЛАНИРОВЩИК','Моё питание и вода по дням','<p>Планируй питание гибко: этот лист нужен для наблюдений и удобства, а не для жёстких ограничений.</p>'+table(['День','Завтрак','Перекус','Обед','Перекус','Ужин','Вода / заметки'],Array.from({length:7},(_,i)=>['День '+(i+1),'','','','','','']),'compact-table')+prompt('Что помогает мне поддерживать комфортный режим питания?',3));

/* Life challenges: daily, weekly and monthly review sheets */
for(let i=0;i<41;i++){
 const dt=dateAt(i);
 add('ЧЕЛЛЕНДЖИ · ДЕНЬ '+(i+1),dateLabel(dt),' <p>Выбери посильный фокус и отметь шаги. Челлендж не требует идеального выполнения.</p>'+table(['Шаг','План / действие','Отметка','Результат'],[['1','','□',''],['2','','□',''],['3','','□','']],'compact-table')+prompt('Что я заметила?',2));
}
for(let w=0;w<6;w++){
 add('ЧЕЛЛЕНДЖИ · НЕДЕЛЯ '+(w+1),'Практический фокус недели','<p>Фокус недели выбирается из восьми направлений и уточняется под реальные обстоятельства.</p>'+prompt('Главная тема недели',2)+prompt('Проверяемый результат',3)+table(['Шаг','План','Сделано','Что получилось'],Array.from({length:5},()=>['','','□','']),'compact-table')+prompt('Итог и следующий шаг',3));
}
add('ЧЕЛЛЕНДЖИ · МЕСЯЧНЫЙ ЦИКЛ','Большая цель и критерии результата',prompt('Цель месяца',3)+prompt('Почему это важно?',3)+prompt('Критерии, по которым я пойму, что продвинулась',3)+table(['Неделя','Промежуточный результат','Статус'],Array.from({length:5},(_,i)=>[''+(i+1),'','□']),'compact-table'));
/* Goal setting and complete 100-day tracker */
add('МОИ ЦЕЛИ','Главная цель и маршрут','<p>Запиши цель так, чтобы было понятно, что именно должно измениться и почему тебе этого хочется.</p>'+prompt('Моя главная цель',4)+prompt('Почему эта цель важна именно сейчас?',3)+table(['Этап','Результат','Срок','Ресурсы'],Array.from({length:6},(_,i)=>[''+(i+1),'','','']),'compact-table')+prompt('Первое действие в ближайшие 24 часа',2)+prompt('Что может помешать и как я подготовлюсь?',3));
for(let start=0;start<100;start+=10){
 const rows=Array.from({length:10},(_,i)=>['День '+(start+i+1),'□','','']);
 add('100-ДНЕВНЫЙ ТРЕКЕР · '+(start+1)+'–'+Math.min(100,start+10),'Маленькие действия, которые складываются в результат',table(['День','Готово','Действие / заметка','Факт / результат'],rows,'compact-table')+prompt('Итог этих десяти дней',3));
}
/* Culture and experiences */
const savedCultureEvents=(diaryState.culture?.events||[]).slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
const culturePrintLabels={family:'С семьёй',mother:'С близкими',friends:'С друзьями',art:'Творчество',dance:'Движение',film:'Кино',books:'Книги',culture:'Театр / выставка / концерт',personal:'Личное время',volunteer:'Помощь другим',other:'Другое'};
add('КУЛЬТУРНАЯ ПРОГРАММА','Мои впечатления и события','<p>Планы, встречи и впечатления из электронного календаря. Отметки «Состоялось» помогают сохранить историю, а не только список будущих дел.</p>'+table(['Дата','Событие / занятие','Категория','Место / с кем','Статус'],savedCultureEvents.length?savedCultureEvents.map(e=>[esc(e.date||''),esc(e.title||''),esc(culturePrintLabels[e.type]||e.type||''),esc(e.place||''),e.done?'✓ Состоялось':'□ Запланировано']):Array.from({length:18},()=>['','','','','']),'compact-table')+prompt('Что я хочу попробовать в ближайший месяц?',3)+prompt('Какие впечатления хочу сохранить?',3));
for(let m=0;m<2;m++){
 const month=m===0?'Декабрь 2026':'Январь 2027';
 const prefix=m===0?'2026-12':'2027-01';
 const rows=savedCultureEvents.filter(e=>String(e.date||'').startsWith(prefix)).map(e=>[esc(String(e.date).slice(-2)),esc(e.title||''),esc(culturePrintLabels[e.type]||e.type||''),e.done?'✓':'□']);
 add('КУЛЬТУРНАЯ ПРОГРАММА · '+month.toUpperCase(),'Календарь впечатлений',table(['Дата','Событие','Категория','Состоялось'],rows.length?rows:Array.from({length:m===0?31:10},(_,i)=>[String(i+1),'','','□']),'compact-table')+prompt('Итоги месяца: что запомнилось?',3));
}
/* Walk tracker */
add('ПРОГУЛКИ И ДВИЖЕНИЕ','Мои ориентиры и цели','<p>Отмечай прогулки, длительность и шаги. Цель должна учитывать самочувствие, погоду, безопасность и доступное время.</p>'+prompt('Моя комфортная цель прогулок на неделю',2)+prompt('Маршруты, которые я хочу освоить',3)+prompt('Что помогает выходить на прогулку?',2));
for(let m=0;m<2;m++){
 const month=m===0?'Декабрь 2026':'Январь 2027',count=m===0?31:10;
 add('ПРОГУЛКИ · '+month.toUpperCase(),'Ежедневный трекер прогулок',table(['Дата','Была прогулка','Минуты','Шаги','Маршрут / самочувствие'],Array.from({length:count},(_,i)=>[String(i+1),'□','','','']),'compact-table')+prompt('Итог месяца: количество прогулок, время, наблюдения',3));
}
/* Health profile, measurements and habit tracker */
add('ЗДОРОВЬЕ · ПРОФИЛЬ','Мои исходные ориентиры','<p class="small">Заполняй только те показатели, которые хочешь отслеживать. Справочные расчёты не являются диагнозом и не заменяют консультацию специалиста.</p>'+table(['Показатель','Моё значение','Дата / комментарий'],[['Возраст','',''],['Пол (если используется в расчётах)','',''],['Рост','',''],['Вес на старте','',''],['Обычное давление: верхнее / нижнее','',''],['Цель по шагам','',''],['Уровень активности','',''],['Ориентир по воде','',''],['Ориентир по белкам / жирам / углеводам','','']],'compact-table')+prompt('Что я хочу отслеживать и зачем?',3));
for(let p=0;p<3;p++){
 add('ЗДОРОВЬЕ · ИСТОРИЯ ИЗМЕРЕНИЙ','Записи показателей · лист '+(p+1),table(['Дата','Вес','Верхнее давление','Нижнее давление','Пульс','Глюкоза, ммоль/л','Когда измерено','Самочувствие / заметка'],Array.from({length:14},()=>['','','','','','','','']),'compact-table')+'<p class="small">Записывай измерения в сопоставимых условиях и не делай выводов по одной записи.</p>');
}
add('ЗДОРОВЬЕ · ПИТАНИЕ','Наблюдения за питанием и макронутриентами','<p class="small">Записывай белки, жиры, углеводы и воду, если этот учёт тебе нужен. Целевые значения должны быть обоснованными и подходить твоей ситуации.</p>'+table(['Дата','Белки, г','Жиры, г','Углеводы, г','Вода','Комментарий'],Array.from({length:41},(_,i)=>[shortDate(dateAt(i)),'','','','','']),'compact-table')+prompt('Мои ориентиры и комментарии',3));
add('ПРИВЫЧКИ И САМОЧУВСТВИЕ','Трекер ежедневных наблюдений','<p>Внеси свои привычки или показатели и отмечай их без самокритики. Количество — только наблюдение, не оценка личности.</p>'+table(['Дата','Сигареты','Сладкое','Кофе','Вода','Алкоголь: порции','Напиток / объём','Комментарий'],Array.from({length:41},(_,i)=>[shortDate(dateAt(i)),'','','','','','','']),'compact-table')+prompt('Какая привычка поддерживает меня больше всего?',3));
add('СЕМЬЯ И БЛИЗКИЕ','Совместное время и семейные впечатления','<p>Записывай совместные занятия, разговоры и семейные традиции, уважая интересы и границы каждого.</p>'+table(['Дата','С кем / занятие','Минуты','Что запомнилось','Идея на будущее'],Array.from({length:18},()=>['','','','','']),'compact-table')+prompt('Какую традицию хочется создать?',3));
/* Finance system: categories, monthly plan, daily ledger */
const financeGroups=[['Обязательные расходы','Жильё / аренда / ипотека','Коммунальные платежи','Кредиты и обязательные платежи','Связь и интернет','Регулярные семейные платежи','Другие обязательные расходы'],['Повседневные расходы','Продукты и питание','Транспорт','Кофе / перекусы','Гигиена и бытовые товары','Одежда и покупки'],['Личные расходы и досуг','Уход и красота','Развлечения и кафе','Хобби и личные проекты','Подарки и мероприятия','Непредвиденные расходы']];
add('ФИНАНСЫ · ПЛАН БЮДЖЕТА','Моя финансовая система','<p>Сначала учитывай доход и обязательные платежи. Переменные лимиты распределяй только из доступного остатка.</p>'+prompt('Месяц и плановый доход',2)+prompt('Начальный остаток / резерв',2)+table(['Категория','Тип: постоянная / переменная','План','Факт','Разница'],financeGroups.flatMap(g=>g.slice(1).map(x=>[esc(x),'','','',''])),'compact-table')+prompt('Свободно после обязательных расходов',2)+prompt('Резерв и накопления',2)+prompt('Что скорректирую в следующем месяце?',3));
financeGroups.forEach((g,gi)=>add('ФИНАНСЫ · КАТЕГОРИИ','Планирование: '+g[0],table(['Статья','Лимит','Факт','Остаток'],g.slice(1).map(x=>[esc(x),'','','']),'compact-table')+prompt('Что можно скорректировать?',2)+prompt('Что важно не сокращать?',2)));
for(let m=0;m<2;m++){
 const month=m===0?'Декабрь 2026':'Январь 2027';
 add('ФИНАНСЫ · '+month.toUpperCase(),'Ежедневный учёт доходов и расходов',table(['Дата','Доход','Расходы: категория / сумма','Итого / остаток','Комментарий'],Array.from({length:m===0?31:10},(_,i)=>[String(i+1),'','','','']),'compact-table')+prompt('Итог месяца: доходы, расходы, остаток',3));
}

/* Final review, blank forms and notes */
add('РЕЗУЛЬТАТЫ','Мои итоги за 41 день',prompt('Три изменения, которые я замечаю',4)+prompt('Что оказалось самым полезным?',3)+prompt('Что было сложным и чему это меня научило?',3)+prompt('Что я хочу продолжить?',3)+prompt('Мои три приоритета на следующие 90 дней',4));
add('ИТОГИ И ПЛАНИРОВАНИЕ','Еженедельные и месячные итоги',table(['Период','Что получилось','Что не сработало','Что меняю'],Array.from({length:8},(_,i)=>['Неделя / месяц '+(i+1),'','','']),'compact-table')+prompt('Мой главный вывод',3));
// Two free notes pages are already included in print.html; do not duplicate them here.
 const wordButton=$('downloadWord');
 async function downloadWorkbookWord(){
  const content=$('printbook');
  if(!content)return;
  let css='';
  try{const response=await fetch('css/print.css');if(response.ok)css=await response.text()}catch(e){}
  const title='Освободить место для нового — рабочая тетрадь';
  const html='<!doctype html><html><head><meta charset="utf-8"><title>'+title+'</title><style>'+css+'\n@page{size:A4;margin:16mm 15mm 17mm}.page{break-after:page;page-break-after:always;min-height:0;margin:0;padding:12mm;background:#fffdf9}.page:last-child{break-after:auto;page-break-after:auto}.print-toolbar{display:none!important}</style></head><body><main>'+content.innerHTML+'</main></body></html>';
  const blob=new Blob(['\\ufeff',html],{type:'application/msword;charset=utf-8'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download='Osvobodit_mesto_dlya_novogo_workbook.doc';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
 }
 if(wordButton)wordButton.addEventListener('click',downloadWorkbookWord);
 const params=new URLSearchParams(location.search);
 if(params.get('download')==='word')setTimeout(downloadWorkbookWord,350);
 if(params.has('print'))setTimeout(()=>window.print(),500);
  const printButton=$('printNow'),pdfButton=$('savePdf');
 if(printButton)printButton.addEventListener('click',()=>window.print());
 async function saveWorkbookPdf(){
  const content=$('printbook');
  if(!content)return;
  if(typeof window.html2pdf!=='function'){
   alert('Не удалось загрузить модуль создания PDF. Проверь подключение к интернету и обнови страницу.');
   return;
  }
  const oldText=pdfButton?pdfButton.textContent:'';
  if(pdfButton){pdfButton.disabled=true;pdfButton.textContent='Создаю PDF…';}
  try{
   if(document.fonts&&document.fonts.ready)await document.fonts.ready;
   const options={
    margin:[10,10,12,10],
    filename:'Osvobodit_mesto_dlya_novogo_workbook.pdf',
    image:{type:'jpeg',quality:0.94},
    html2canvas:{scale:1.35,useCORS:true,backgroundColor:'#fffdf9',logging:false,windowWidth:document.documentElement.scrollWidth},
    jsPDF:{unit:'mm',format:'a4',orientation:'portrait',compress:true},
    pagebreak:{mode:['css','legacy'],avoid:['.prompt','.task-box','blockquote','tr']}
   };
   await window.html2pdf().set(options).from(content).save();
  }catch(error){
   console.error('PDF export failed:',error);
   alert('Не удалось сформировать PDF. Попробуй обновить страницу и повторить скачивание.');
  }finally{
   if(pdfButton){pdfButton.disabled=false;pdfButton.textContent=oldText;}
  }
 }
 if(pdfButton)pdfButton.addEventListener('click',saveWorkbookPdf);
 

 // Printable worksheet: Отпустить. Сохранить. Продолжить.
 add('ПРАКТИКА · ЛИЧНАЯ РЕФЛЕКСИЯ','Отпустить. Сохранить. Продолжить.',
  '<p class="release-lead">Не нужно забывать прошлое или обесценивать пережитое. Можно признать свои чувства, выбрать, что больше не хочется нести с собой, сохранить важное и постепенно освободить место для нового.</p>'+
  '<div class="prompt"><strong>Сфера жизни</strong><p>С какой областью жизни или ситуацией я сейчас работаю?</p>'+lines(2)+'</div>'+
  '<div class="prompt"><strong>Что я хочу отпустить?</strong><p>Ситуации, чувства, ожидания, обиды, страхи или привычки, которые больше не хочется нести с собой.</p>'+lines(4,'tall')+'</div>'+
  '<div class="prompt"><strong>Что я хочу сохранить?</strong><p>Хорошие воспоминания, важный опыт, выводы, достижения и качества.</p>'+lines(4,'tall')+'</div>'+
  '<div class="prompt"><strong>Что я хочу впустить в свою жизнь?</strong>'+lines(3,'tall')+'</div>'+
  (personal?'<div class="prompt"><strong>Если я хочу отдельно поработать с одной историей отношений, с кем или с чем она связана?</strong>'+lines(2)+'</div>':'')+
  '<p class="closing">Я не обязана / не обязан отпускать всё сразу. Я могу вернуться к этой записи позже.</p>','release-worksheet release-main');
 add('ПРАКТИКА · НЕОТПРАВЛЕННОЕ ПИСЬМО','Слова, которым не обязательно искать адресата',
  '<p class="release-lead">Это письмо не нужно отправлять. Здесь можно честно выразить то, что осталось невысказанным: чувства, вопросы, благодарность, обиду или прощание.</p>'+
  '<div class="prompt"><strong>Я хочу сказать…</strong>'+lines(13,'full')+'</div>'+
  '<div class="prompt"><strong>После этого письма я хочу напомнить себе…</strong>'+lines(3)+'</div>','release-worksheet release-letter');
 add('ПРАКТИКА · МОЯ ОПОРА','Что я беру с собой дальше',
  '<div class="prompt"><strong>Что я поняла / понял благодаря этому опыту?</strong>'+lines(4,'tall')+'</div>'+
  '<div class="prompt"><strong>Что я больше не обязана / не обязан делать?</strong>'+lines(4,'tall')+'</div>'+
  '<div class="prompt"><strong>Я хочу оставить с собой…</strong>'+lines(4,'tall')+'</div>'+
  '<div class="prompt"><strong>Мой следующий небольшой шаг</strong>'+lines(3,'tall')+'</div>'+
  '<p class="closing">Я могу двигаться дальше в своём темпе. Не всё нужно решать сегодня.</p>','release-worksheet release-next');

 /* Shared tools: print the saved state rather than blank mock-up pages. */
 const adventYear=new Date().getFullYear();
 const adventRows=Array.from({length:31},(_,i)=>{const day=i+1,key=adventYear+'-12-'+String(day).padStart(2,'0'),entry=diaryState.adventCalendar?.days?.[key];return [String(day)+' декабря',entry?esc(entry.sphere):'—',entry?esc(entry.task):'Задание ещё не открыто',entry?.done?'Выполнено':'□']});
 add('АДВЕНТ-КАЛЕНДАРЬ · 1–31 ДЕКАБРЯ','Маленькие действия каждый день','<p>Задания распределяются по восьми жизненным сферам. Здесь отображаются сохранённые задания и отметки выполнения.</p>'+table(['День','Сфера','Задание','Статус'],adventRows,'advent-print'),'advent-print');
 const mt=diaryState.menstrualTracker||{},mtCycles=Array.isArray(mt.cycles)?mt.cycles.slice().sort((a,b)=>String(a.start).localeCompare(String(b.start))):[],mtDaily=mt.daily&&typeof mt.daily==='object'?mt.daily:{};
 const cyclePrintRows=mtCycles.map((x,i)=>{const next=mtCycles[i+1]?.start,cycleLen=next?Math.round((new Date(next+'T00:00:00')-new Date(x.start+'T00:00:00'))/86400000):'—',periodLen=x.end?Math.round((new Date(x.end+'T00:00:00')-new Date(x.start+'T00:00:00'))/86400000)+1:'—';return [esc(x.start||'—'),esc(x.end||'Не указано'),esc(periodLen),esc(cycleLen)]});
 const dailyPrintRows=Object.entries(mtDaily).sort((a,b)=>a[0].localeCompare(b[0])).map(([date,x])=>[esc(date),esc(x.flow||'—'),esc((Array.isArray(x.symptoms)?x.symptoms:[]).concat(Array.isArray(x.otherSymptoms)?x.otherSymptoms:[]).join(', ')),esc(x.mood||'—'),esc(x.note||'')]);
 const cycleCalendarHtml=Array.from({length:3},(_,m)=>{const now=new Date(),first=new Date(now.getFullYear(),now.getMonth()+m,1),monthName=first.toLocaleDateString('ru-RU',{month:'long',year:'numeric'}),offset=(first.getDay()+6)%7,total=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),rows=[];let cells=Array(offset).fill('');for(let day=1;day<=total;day++){const key=[first.getFullYear(),String(first.getMonth()+1).padStart(2,'0'),String(day).padStart(2,'0')].join('-'),period=mtCycles.some(x=>key>=x.start&&key<=(x.end||x.start));cells.push((period?'<b style="display:inline-block;padding:3px 6px;border-radius:12px;background:#f4dfe2;color:#8f4e5a">':'<b>')+day+'</b>')}while(cells.length%7)cells.push('');for(let i=0;i<cells.length;i+=7)rows.push(cells.slice(i,i+7));return '<h3>'+esc(monthName)+'</h3>'+table(['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],rows,'compact-table')}).join('');
 const blankCycleRows=Array.from({length:4},()=>['','','','']);
 const blankDailyRows=Array.from({length:15},()=>['','','','','']);
 add('ЗДОРОВЬЕ · МОЙ МЕНСТРУАЛЬНЫЙ ЦИКЛ','Календарь цикла и наблюдение за самочувствием','<p>Календарь на ближайшие три месяца. Отмеченные дни менструации выделены. Средняя длина цикла и прогноз рассчитываются только по внесённым датам и являются ориентировочными. Наблюдения не заменяют медицинскую консультацию.</p>'+cycleCalendarHtml+'<h3>История менструаций</h3>'+table(['Первый день','Последний день','Длительность менструации','Длина цикла до следующего начала'],cyclePrintRows.length?cyclePrintRows:blankCycleRows,'compact-table')+'<h3>Ежедневные наблюдения</h3>'+table(['Дата','Интенсивность','Симптомы','Настроение','Заметки'],dailyPrintRows.length?dailyPrintRows:blankDailyRows,'compact-table')+'<p>Для ежедневного наблюдения можно дополнительно отмечать боль, головную боль, усталость, отёчность, чувствительность груди, аппетит, сон и другие ощущения.</p>','menstrual-cycle-print');
 const wishSpheres=[['health','Здоровье и энергия'],['love','Отношения и близость'],['family','Семья и дети'],['work','Работа и самореализация'],['finance','Финансы'],['home','Дом и окружение'],['growth','Развитие и творчество'],['rest','Отдых и радость']];
 const wishItems=diaryState.wishBoard?.items||[];
 const wishTiles=wishSpheres.map(([id,label])=>{const items=wishItems.filter(it=>it.sphere===id);const content=items.length?items.map(it=>'<article class="wish-print-item">'+(it.type==='image'&&it.src?'<img src="'+esc(it.src)+'" alt="Образ или идея">':'')+'<strong>'+esc(it.text||'Без подписи')+'</strong>'+(it.type==='wish'||it.type==='image'?'<small>'+esc(({wish:'Желание',plan:'В планах',step:'Первый шаг сделан',done:'Исполнено'})[it.status||'wish'])+'</small>':'')+(it.step?'<p>Первый шаг: '+esc(it.step)+'</p>':'')+'</article>').join(''):'<div class="wish-print-empty">'+lines(3)+'</div>';return '<div class="wish-print-tile"><b>'+esc(label)+'</b>'+content+'</div>'}).join('');
 add('КАРТА ЖЕЛАНИЙ · ВОСЕМЬ СФЕР','Образы, смыслы и первые шаги','<p>Сохранённые карточки карты желаний, их статусы и первые шаги.</p><div class="wish-formulation-guide"><h3>Как сформулировать желание и запрос во Вселенную</h3><p>Это личная практика осмысления намерения, а не гарантия результата. Опиши то, к чему хочешь прийти, и определи действия, которые зависят от тебя.</p><ol><li><b>Позитивно и ясно:</b> пиши о желаемом, а не только о том, чего не хочешь.</li><li><b>От первого лица:</b> говори о своей жизни и выборе, не о контроле над другим человеком.</li><li><b>Конкретно:</b> назови сферу, результат и признаки движения к нему.</li><li><b>Через ценности:</b> добавь, почему это важно и что хочешь чувствовать.</li><li><b>Экологично:</b> уважай свои границы и чужую свободу.</li><li><b>С действием:</b> запиши первый реальный шаг на ближайшие 24–72 часа.</li></ol><p><b>Формула:</b> «Я выбираю двигаться к … . Для меня важно … . Я хочу привнести в свою жизнь … . Я открыта / открыт подходящим возможностям. Мой первый шаг — … .»</p><p><b>Важно:</b> не обязательно писать так, будто желание уже сбылось, или назначать точную дату. Формулируй намерение честно и оставляй пространство для реальности.</p></div><div class="wish-print-grid">'+wishTiles+'</div>','wishboard-print');
 const lt=diaryState.lifeTools||{},room=lt.roomPlan||{},roomItems=Array.isArray(room.items)?room.items:[],roomNames={sofa:'Диван',bed:'Кровать',table:'Стол',chair:'Стул',plant:'Растение',wardrobe:'Шкаф',desk:'Рабочий стол',bookshelf:'Стеллаж',tv:'Телевизор',rug:'Ковёр',lamp:'Торшер'};
 const roomBody='<p>Размер комнаты: '+esc(room.widthM||4)+' × '+esc(room.depthM||5)+' м. Отделка: стены '+esc(room.wall||'по умолчанию')+', пол '+esc(room.floor||'по умолчанию')+'.</p>'+(roomItems.length?table(['Предмет','Положение','Поворот','Масштаб'],roomItems.map(it=>[esc(roomNames[it.type]||it.type||'Предмет'),esc(Math.round(Number(it.x)||0)+'% / '+Math.round(Number(it.y)||0)+'%'),esc((Number(it.rotation)||0)+'°'),esc((Number(it.scale)||100)+'%')]),'compact-table'):'<p>Пока нет расставленных предметов. В электронной версии можно добавить мебель и переместить её по плану.</p>');
 const inspirations=Array.isArray(lt.apartment)?lt.apartment:[];
 const inspirationBody=inspirations.length?'<div class="wish-print-grid">'+inspirations.map(it=>'<div class="wish-print-tile">'+(it.src?'<img src="'+esc(it.src)+'" alt="Вдохновение для интерьера">':'')+'<b>'+esc(it.title||'Идея интерьера')+'</b><p>'+esc(it.note||'')+'</p></div>').join('')+'</div>':'';
 add('ПЛАНИРОВЩИК КВАРТИРЫ','Идеи интерьера и расстановка мебели',roomBody+inspirationBody,'apartment-print');
 const wheelNames=['Здоровье и энергия','Отношения и близость','Семья и дети','Работа и самореализация','Финансы','Дом и окружение','Развитие и творчество','Отдых и радость'],balance=lt.balance||{},scores=Array.isArray(balance.scores)?balance.scores:[];
 const wheelRows=wheelNames.map((name,i)=>[esc(name),scores[i]===undefined?'—':esc(scores[i])+'/10']);
 const wheelHistory=(balance.history||[]).slice(-8).reverse().map(x=>[esc(x.date?dateLabel(new Date(x.date)):'Без даты'),esc(Number(x.avg||0).toFixed(1))+'/10']);
 add('КОЛЕСО БАЛАНСА','Оценка восьми сфер жизни','<p>Средняя оценка: '+(scores.length===8?(scores.reduce((a,b)=>a+(Number(b)||0),0)/8).toFixed(1)+'/10':'замер ещё не сохранён')+'. Это субъективная точка наблюдения, а не тест.</p>'+table(['Сфера','Оценка'],wheelRows,'compact-table')+(balance.notes?'<p><strong>Наблюдения:</strong> '+esc(balance.notes)+'</p>':'')+(wheelHistory.length?'<h3>История замеров</h3>'+table(['Дата','Средняя оценка'],wheelHistory,'compact-table'):''));



/* Universal 90-day routes printout */
if(location.hash==='#routes90'){
 let routeState={};try{routeState=JSON.parse(localStorage.getItem('diary_public_routes_90_v1')||'{}')||{}}catch(e){}
 const names={body:'Внешность и тело',self:'Внутренняя опора и самостоятельность',career:'Профессиональная реализация',family:'семейный участник и отношения с участник',parents:'Семья и отношения с близкими',finance:'Финансовая самостоятельность',relationships:'Партнёрство и личные отношения',home:'Пространство, порядок и режим'};
 Object.keys(names).forEach(id=>{
  const m=routeState.maps?.[id]||{days:{},weeks:{},months:{},notes:{}};
  const completed=Object.values(m.days||{}).filter(x=>x&&x.done).length;
  const rows=Array.from({length:13},(_,i)=>{const w=m.weeks?.[i+1]||{};return ['Неделя '+(i+1),w.done?'✓ Выполнена':'□',esc(w.note||'')]});
  add('МАРШРУТ 90 ДНЕЙ · '+names[id].toUpperCase(),names[id],'<p>Дата начала: '+esc(routeState.startDate||'не указана')+'. Выполнено дней: '+completed+' из 90.</p>'+table(['Этап','Статус','Заметки'],rows,'compact-table')+(m.notes?.general?'<p><b>Общие выводы:</b> '+esc(m.notes.general)+'</p>':'')+prompt('Следующий шаг',2));
 });
}

})();