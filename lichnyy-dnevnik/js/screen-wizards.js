document.addEventListener('DOMContentLoaded',()=>{
const makeWizard=(root,items)=>{
 if(!root||!items.length)return;
 let index=0;
 const nav=document.createElement('div');nav.className='section-wizard-nav';
 nav.innerHTML='<button type="button" data-prev>← Назад</button><span data-count></span><button type="button" class="primary" data-next>Далее →</button>';
 const bar=document.createElement('div');bar.className='section-wizard-track';bar.innerHTML='<i></i>';
 root.append(bar,nav);
 const render=()=>{
  items.forEach((el,i)=>{el.hidden=i!==index;el.classList.toggle('wizard-current',i===index)});
  nav.querySelector('[data-prev]').disabled=index===0;
  nav.querySelector('[data-next]').textContent=index===items.length-1?'Завершить раздел ✓':'Далее →';
  nav.querySelector('[data-count]').textContent=(index+1)+' / '+items.length;
  bar.querySelector('i').style.width=((index+1)/items.length*100)+'%';
 };
 nav.querySelector('[data-prev]').addEventListener('click',()=>{if(index>0){index--;render()}});
 nav.querySelector('[data-next]').addEventListener('click',()=>{index=index<items.length-1?index+1:0;render()});
 render();
};
const rel=document.querySelector('#screen-relationships .relationships-page');
if(rel){
 const parts=[rel.querySelector('.relationship-banner'),...rel.querySelectorAll('.relationship-card'),rel.querySelector('.relationship-practice')].filter(Boolean);
 makeWizard(rel,parts);
}
const goal=document.querySelector('#screen-goal .goal-tracker');
if(goal){
 const intro=document.createElement('section');intro.className='goal-wizard-step';
 ['.section-kicker','h2','.goal-intro'].forEach(sel=>{const el=goal.querySelector(sel);if(el)intro.append(el)});
 const goalInput=document.createElement('section');goalInput.className='goal-wizard-step';
 goalInput.append(goal.querySelector('.goal-label'),goal.querySelector('#mainGoal'));
 const steps=document.createElement('section');steps.className='goal-wizard-step';
 steps.append(goal.querySelector('.goal-steps-head'),goal.querySelector('#goalSteps'));
 const calendar=document.createElement('section');calendar.className='goal-wizard-step';
 calendar.append(goal.querySelector('.hundred-head'));
 const grid=goal.querySelector('#hundredCalendar');grid.hidden=true;
 const dayPanel=document.createElement('div');dayPanel.className='legacy-day-panel';
 dayPanel.innerHTML='<div><strong data-day>День 1 из 100</strong><span data-date></span></div><label><input type="checkbox" data-done> Отметить действие</label><textarea data-action placeholder="Какое действие я сегодня сделала для своей цели?"></textarea><div><button type="button" data-back>← День назад</button><button type="button" data-forward class="primary">Следующий день →</button></div>';
 calendar.append(dayPanel,goal.querySelector('.goal-privacy'));
 const oldDays=[...grid.querySelectorAll('.hundred-day')];let dayIndex=0;
 const loadDay=()=>{const d=oldDays[dayIndex];dayPanel.querySelector('[data-day]').textContent='День '+(dayIndex+1)+' из 100';dayPanel.querySelector('[data-date]').textContent=d?.querySelector('small')?.textContent||'';dayPanel.querySelector('[data-done]').checked=!!d?.querySelector('input').checked;dayPanel.querySelector('[data-action]').value=d?.querySelector('textarea').value||'';dayPanel.querySelector('[data-back]').disabled=dayIndex===0;dayPanel.querySelector('[data-forward]').disabled=dayIndex===99};
 const saveDay=()=>{const d=oldDays[dayIndex];if(!d)return;d.querySelector('input').checked=dayPanel.querySelector('[data-done]').checked;d.querySelector('textarea').value=dayPanel.querySelector('[data-action]').value;d.classList.toggle('done',d.querySelector('input').checked);d.querySelector('input').dispatchEvent(new Event('change',{bubbles:true}))};
 dayPanel.querySelector('[data-done]').addEventListener('change',saveDay);dayPanel.querySelector('[data-action]').addEventListener('input',saveDay);
 dayPanel.querySelector('[data-back]').addEventListener('click',()=>{saveDay();dayIndex=Math.max(0,dayIndex-1);loadDay()});
 dayPanel.querySelector('[data-forward]').addEventListener('click',()=>{saveDay();dayIndex=Math.min(99,dayIndex+1);loadDay()});
 makeWizard(goal,[intro,goalInput,steps,calendar]);loadDay();
}
});