(()=>{'use strict';
const KEY='alla_personal_14day_journal_v1';
let data={calendar:[],ritual:[],answers:{},relationships:{fields:{},checks:{}},goalTracker:{goal:'',steps:[],days:[]},action:'',gratitude:''};
try{data={...data,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
function buildHundredCalendar(){const wrap=$('#hundredCalendar');if(!wrap||wrap.children.length)return;const start=new Date();start.setHours(0,0,0,0);for(let i=0;i<100;i++){const date=new Date(start);date.setDate(start.getDate()+i);const day=document.createElement('div');day.className='hundred-day';day.innerHTML='<div class="hundred-day-top"><strong>День '+(i+1)+'</strong><input type="checkbox" aria-label="Отметить день '+(i+1)+'"></div><small>'+date.toLocaleDateString('ru-RU',{day:'2-digit',month:'short'})+'</small><textarea placeholder="Моё действие…"></textarea>';wrap.appendChild(day)}}
function updateHundredProgress(){const days=all('.hundred-day'),done=days.filter(d=>d.querySelector('input[type="checkbox"]')?.checked).length;const n=$('#hundredDone'),bar=$('#hundredBar');if(n)n.textContent=done;if(bar)bar.style.width=(done/100*100)+'%'}
function restore(){
 all('[data-journal]').forEach(t=>{if(data.answers?.[t.dataset.journal]!==undefined)t.value=data.answers[t.dataset.journal]});
 all('[data-relationship]').forEach(t=>{if(data.relationships?.fields?.[t.dataset.relationship]!==undefined)t.value=data.relationships.fields[t.dataset.relationship]});
 all('[data-relationship-check]').forEach(t=>{t.checked=!!data.relationships?.checks?.[t.dataset.relationshipCheck]});
 (data.calendar||[]).forEach((x,i)=>{const day=all('.day')[i];if(!day)return;(x.checks||[]).forEach((v,j)=>{const c=day.querySelectorAll('input[type="checkbox"]')[j];if(c)c.checked=!!v});const n=day.querySelector('textarea');if(n)n.value=x.note||''});
 (data.ritual||[]).forEach((v,i)=>{const c=all('.ritual-list input[type="checkbox"]')[i];if(c)c.checked=!!v});
 const goal=$('#mainGoal');if(goal)goal.value=data.goalTracker?.goal||'';
 (data.goalTracker?.steps||[]).forEach((v,i)=>{const t=all('#goalSteps textarea')[i];if(t)t.value=v||''});
 (data.goalTracker?.days||[]).forEach((v,i)=>{const day=all('.hundred-day')[i];if(!day)return;const c=day.querySelector('input[type="checkbox"]'),t=day.querySelector('textarea');if(c)c.checked=!!v.done;if(t)t.value=v.action||'';day.classList.toggle('done',!!v.done)});
 if($('#actionNote'))$('#actionNote').value=data.action||'';
 if($('#gratitudeNote'))$('#gratitudeNote').value=data.gratitude||'';
}
function persist(){
 data.answers={};all('[data-journal]').forEach(t=>data.answers[t.dataset.journal]=t.value);
 data.relationships={fields:{},checks:{}};
 all('[data-relationship]').forEach(t=>data.relationships.fields[t.dataset.relationship]=t.value);
 all('[data-relationship-check]').forEach(t=>data.relationships.checks[t.dataset.relationshipCheck]=t.checked);
 data.calendar=all('.day').map(day=>({date:day.querySelector('.date')?.textContent||'',title:day.querySelector('h3')?.textContent||'',checks:[...day.querySelectorAll('input[type="checkbox"]')].map(c=>c.checked),note:day.querySelector('textarea')?.value||''}));
 data.ritual=all('.ritual-list input[type="checkbox"]').map(c=>c.checked);
 data.goalTracker=data.goalTracker||{};
 data.goalTracker.goal=$('#mainGoal')?.value||'';
 data.goalTracker.steps=all('#goalSteps textarea').map(t=>t.value);
 data.goalTracker.days=all('.hundred-day').map(day=>({done:!!day.querySelector('input[type="checkbox"]')?.checked,action:day.querySelector('textarea')?.value||''}));
 data.action=$('#actionNote')?.value||'';
 data.gratitude=$('#gratitudeNote')?.value||'';
 try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){console.error('Archive save failed',e)}
}
buildHundredCalendar();
restore();
updateHundredProgress();
document.addEventListener('input',e=>{if(e.target.matches('textarea,input'))persist()});
document.addEventListener('change',e=>{if(e.target.matches('input[type="checkbox"]')){e.target.closest('.hundred-day')?.classList.toggle('done',e.target.checked);updateHundredProgress();persist()}});
})();