
const checks=[...document.querySelectorAll('input[type="checkbox"]')];
const progressText=document.getElementById('progressText');
const progressBar=document.getElementById('progressBar');
function updateProgress(){
  const dayChecks=[...document.querySelectorAll('.day input[type="checkbox"]')];
  const done=dayChecks.filter(x=>x.checked).length;
  progressText.textContent=`${done} из ${dayChecks.length} отметок`;
  progressBar.style.width=(done/dayChecks.length*100)+'%';
}
checks.forEach(c=>c.addEventListener('change',()=>{updateProgress();saveLocal();}));
function resetChecks(){
  if(!confirm('Сбросить все отметки? Текст заметок останется на странице.'))return;
  checks.forEach(c=>c.checked=false);updateProgress();saveLocal();
}
function collectJournal(){
  const data={calendar:[],ritual:[],answers:{},relationships:{fields:{},checks:{}},goalTracker:{goal:document.getElementById('mainGoal')?.value||'',steps:[...document.querySelectorAll('#goalSteps .goal-step textarea')].map(t=>t.value),days:[...document.querySelectorAll('.hundred-day')].map(d=>({done:d.querySelector('input').checked,action:d.querySelector('textarea').value}))},action:document.getElementById('actionNote')?.value||'',gratitude:document.getElementById('gratitudeNote')?.value||''};
  document.querySelectorAll('.day').forEach(day=>data.calendar.push({date:day.querySelector('.date')?.textContent||'',title:day.querySelector('h3')?.textContent||'',checks:[...day.querySelectorAll('input[type=checkbox]')].map(c=>c.checked),note:day.querySelector('textarea')?.value||''}));
  document.querySelectorAll('.reflection-journal textarea[data-journal]').forEach(t=>data.answers[t.dataset.journal]=t.value);
  document.querySelectorAll('[data-relationship]').forEach(t=>data.relationships.fields[t.dataset.relationship]=t.value);
  document.querySelectorAll('[data-relationship-check]').forEach(t=>data.relationships.checks[t.dataset.relationshipCheck]=t.checked);
  document.querySelectorAll('.ritual-list input[type=checkbox]').forEach((c,i)=>data.ritual[i]=c.checked);
  return data;
}
function saveLocal(){try{localStorage.setItem('alla_personal_14day_journal_v1',JSON.stringify(collectJournal()));}catch(e){}}
function restoreLocal(){try{const d=JSON.parse(localStorage.getItem('alla_personal_14day_journal_v1')||'null');if(!d)return;
  (d.calendar||[]).forEach((x,i)=>{const day=document.querySelectorAll('.day')[i];if(!day)return;(x.checks||[]).forEach((v,j)=>{const c=day.querySelectorAll('input[type=checkbox]')[j];if(c)c.checked=v;});const n=day.querySelector('textarea');if(n)n.value=x.note||'';});
  Object.entries(d.answers||{}).forEach(([id,v])=>{const el=document.getElementById(id);if(el)el.value=v;});
  Object.entries(d.relationships?.fields||{}).forEach(([key,v])=>{const el=document.querySelector('[data-relationship="'+key+'"]');if(el)el.value=v;});
  Object.entries(d.relationships?.checks||{}).forEach(([key,v])=>{const el=document.querySelector('[data-relationship-check="'+key+'"]');if(el)el.checked=!!v;});
  (d.ritual||[]).forEach((v,i)=>{const c=document.querySelectorAll('.ritual-list input[type=checkbox]')[i];if(c)c.checked=v;});
  if(document.getElementById('actionNote'))document.getElementById('actionNote').value=d.action||'';
  if(document.getElementById('gratitudeNote'))document.getElementById('gratitudeNote').value=d.gratitude||'';
  if(d.goalTracker){const goal=document.getElementById('mainGoal');if(goal)goal.value=d.goalTracker.goal||'';if(Array.isArray(d.goalTracker.steps))setGoalSteps(d.goalTracker.steps);if(Array.isArray(d.goalTracker.days))d.goalTracker.days.forEach((v,i)=>{const day=document.querySelectorAll('.hundred-day')[i];if(day){day.querySelector('input').checked=!!v.done;day.querySelector('textarea').value=v.action||'';day.classList.toggle('done',!!v.done);}});updateHundredProgress();}
}catch(e){}}
function exportJournal(){
  const data=collectJournal();
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lichnyy-dnevnik-otvety.json';a.click();URL.revokeObjectURL(a.href);
}
function exportNotes(){exportJournal();}
function clearJournal(){if(!confirm('Удалить все сохранённые ответы, заметки и отметки в этом браузере?'))return;localStorage.removeItem('alla_personal_14day_journal_v1');document.querySelectorAll('.day input[type=checkbox],.ritual-list input[type=checkbox]').forEach(c=>c.checked=false);document.querySelectorAll('textarea').forEach(t=>t.value='');setGoalSteps(['','','']);document.querySelectorAll('.hundred-day input').forEach(c=>c.checked=false);document.querySelectorAll('.hundred-day textarea').forEach(t=>t.value='');document.querySelectorAll('.hundred-day').forEach(d=>d.classList.remove('done'));updateHundredProgress();updateProgress();}
document.addEventListener('input',e=>{if(e.target.matches('textarea'))saveLocal();});
document.addEventListener('change',e=>{if(e.target.matches('input[type=checkbox]'))saveLocal();});
buildHundredCalendar();
restoreLocal();
updateProgress();

// Guided one-question-at-a-time navigation
(function(){
 const journal=document.getElementById('selfReflection'); if(!journal)return;
 const groups=[...journal.querySelectorAll('.question-group')];
 const questions=groups.flatMap((g,gi)=>[...g.querySelectorAll('.question-item')].map((q)=>({group:g,groupIndex:gi,el:q})));
 if(!questions.length)return;
 journal.classList.add('wizard-mode');
 const head=document.createElement('div'); head.className='wizard-head';
 head.innerHTML='<div class="wizard-kicker">Твой личный маршрут</div><div class="wizard-question-count"><span id="wizardSection"></span><strong id="wizardCount"></strong></div><div class="wizard-track"><span id="wizardBar"></span></div>';
 const nav=document.createElement('div'); nav.className='wizard-nav';
 nav.innerHTML='<button type="button" id="wizardPrev">← Назад</button><div class="right"><button type="button" id="wizardNext" class="primary">Следующий вопрос →</button></div>';
 const tip=document.createElement('div'); tip.className='wizard-tip'; tip.textContent='Ответ сохраняется автоматически. Можно вернуться к предыдущему вопросу в любой момент.';
 const tools=journal.querySelector('.reflection-tools'); tools.after(head);
 const lastGroup=groups[groups.length-1]; lastGroup.after(nav); nav.after(tip);
 let current=0;
 function show(i){current=Math.max(0,Math.min(i,questions.length-1)); const item=questions[current]; groups.forEach(g=>g.classList.toggle('active-group',g===item.group)); questions.forEach((q,j)=>q.el.classList.toggle('active-question',j===current));
  const title=item.group.querySelector('summary')?.textContent||'';
  document.getElementById('wizardSection').textContent=title;
  document.getElementById('wizardCount').textContent=`Вопрос ${current+1} из ${questions.length}`;
  document.getElementById('wizardBar').style.width=((current+1)/questions.length*100)+'%';
  document.getElementById('wizardPrev').disabled=current===0;
  document.getElementById('wizardNext').textContent=current===questions.length-1?'Завершить ✓':'Следующий вопрос →';
  if(current===questions.length-1)document.getElementById('wizardNext').title='Завершить и перейти к итогам';

 }
 document.getElementById('wizardPrev').addEventListener('click',()=>show(current-1));
 document.getElementById('wizardNext').addEventListener('click',()=>{if(current<questions.length-1)show(current+1);else{document.getElementById('wizardSection').textContent='ВСЕ ГЛАВЫ ПРОЙДЕНЫ';document.getElementById('wizardCount').textContent='Ответы сохранены';document.getElementById('wizardBar').style.width='100%';document.getElementById('wizardNext').textContent='Вернуться к первой главе';document.getElementById('wizardNext').onclick=()=>show(0);document.getElementById('wizardNext').removeEventListener('click',arguments.callee);}});
 show(0);
})();


// 100-day goal tracker
function renumberGoalSteps(){document.querySelectorAll('#goalSteps .goal-step').forEach((row,i)=>{row.querySelector('.step-number').textContent=String(i+1).padStart(2,'0');row.querySelector('textarea').placeholder=`Шаг ${i+1} — мой следующий конкретный шаг`;});}
function addGoalStep(value=''){const row=document.createElement('div');row.className='goal-step';row.innerHTML='<span class="step-number"></span><textarea></textarea><button type="button" class="remove-step" aria-label="Удалить шаг" title="Удалить шаг">×</button>';row.querySelector('textarea').value=value;document.getElementById('goalSteps').appendChild(row);renumberGoalSteps();}
function setGoalSteps(values){const wrap=document.getElementById('goalSteps');if(!wrap)return;wrap.innerHTML='';(values.length?values:['','','']).forEach(v=>addGoalStep(v));renumberGoalSteps();}
function updateHundredProgress(){const days=[...document.querySelectorAll('.hundred-day input')];const done=days.filter(c=>c.checked).length;document.getElementById('hundredDone').textContent=done;document.getElementById('hundredBar').style.width=(done/100*100)+'%';}
function buildHundredCalendar(){const wrap=document.getElementById('hundredCalendar');if(!wrap||wrap.children.length)return;const start=new Date();start.setHours(0,0,0,0);for(let i=0;i<100;i++){const date=new Date(start);date.setDate(start.getDate()+i);const day=document.createElement('div');day.className='hundred-day';day.innerHTML=`<div class="hundred-day-top"><strong>День ${i+1}</strong><input type="checkbox" aria-label="Отметить день ${i+1}"></div><small>${date.toLocaleDateString('ru-RU',{day:'2-digit',month:'short'})}</small><textarea placeholder="Моё действие…"></textarea>`;wrap.appendChild(day);}}
document.getElementById('addGoalStep')?.addEventListener('click',()=>addGoalStep());
document.getElementById('goalSteps')?.addEventListener('click',e=>{const btn=e.target.closest('.remove-step');if(!btn)return;const rows=document.querySelectorAll('#goalSteps .goal-step');if(rows.length<=1)return;btn.closest('.goal-step').remove();renumberGoalSteps();saveLocal();});
document.getElementById('goalTracker')?.addEventListener('input',e=>{if(e.target.matches('textarea'))saveLocal();});
document.getElementById('goalTracker')?.addEventListener('change',e=>{if(e.target.matches('input[type=checkbox]')){e.target.closest('.hundred-day')?.classList.toggle('done',e.target.checked);updateHundredProgress();saveLocal();}});

