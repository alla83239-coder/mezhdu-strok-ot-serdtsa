(()=>{'use strict';
const PRACTICES=[
{id:'home',area:'ДОМ И ПРОСТРАНСТВО',title:'Организация дома',duration:'2 мин. 32 сек.',video:'assets/videos/home-organization.mp4',poster:'assets/videos/home-organization.jpg',intro:'Посмотри видео, затем выбери одну небольшую зону и разбери её без спешки.',steps:['Выбери одну полку, ящик или небольшой участок комнаты.','Подготовь три места: оставить здесь, перенести, отдать или утилизировать.','Убери ненужное и верни нужные вещи на удобные места.','Запиши следующий маленький шаг.']},
{id:'move1',area:'ЗДОРОВЬЕ И ТЕЛО · 1',title:'Челлендж на 21 день',duration:'8 сек.',video:'assets/videos/21-day-challenge.mp4',poster:'assets/videos/21-day-challenge.jpg',intro:'Календарь постепенного движения. Используй его как ориентир, а не обязательную норму: нагрузку можно адаптировать.',steps:['Посмотри календарь и выбери посильный старт.','Отмечай только реально выполненные дни.','Планируй отдых и восстановление.','При дискомфорте уменьши нагрузку или пропусти день.']},
{id:'move2',area:'ЗДОРОВЬЕ И ТЕЛО · 2',title:'Пять упражнений',duration:'1 мин. 11 сек.',video:'assets/videos/five-exercises.mp4',poster:'assets/videos/five-exercises.jpg',intro:'Короткая демонстрация упражнений. Сначала посмотри видео целиком, затем повторяй только подходящие движения.',steps:['Посмотри технику каждого упражнения.','Подготовь безопасное свободное пространство.','Начни с комфортного количества повторений.','Зафиксируй самочувствие после выполнения.']},
{id:'move3',area:'ЗДОРОВЬЕ И ТЕЛО · 3',title:'Ежедневное движение',duration:'39 сек.',video:'assets/videos/daily-movement.mp4',poster:'assets/videos/daily-movement.jpg',intro:'Короткий комплекс движений. Выбирай комфортную амплитуду и не стремись повторить всё через силу.',steps:['Посмотри видео и оцени, подходит ли тебе комплекс.','Подготовь устойчивую опору, если она нужна.','Выполняй движения без боли и задержки дыхания.','Заверши спокойным восстановлением дыхания.']}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function init(){
 const main=document.querySelector('main'),nav=document.querySelector('.main-nav');if(!main||!nav||document.getElementById('view-video-library'))return;
 let state=window.diaryState;if(!state)return;state.videoPracticeProgress=state.videoPracticeProgress||{};
 const view=document.createElement('section');view.className='view';view.id='view-video-library';
 view.innerHTML='<div class="view-heading"><span class="eyebrow">МОЯ МЕДИАТЕКА</span><h2>Видео и практики</h2><p>Четыре исходных видео и персональные отметки выполнения.</p></div><div class="video-library-grid">'+PRACTICES.map(p=>'<article class="health-card practice-card" data-practice="'+p.id+'"><span class="eyebrow">'+esc(p.area)+'</span><h3>'+esc(p.title)+'</h3><video class="practice-video" controls playsinline preload="metadata" poster="'+esc(p.poster)+'"><source src="'+esc(p.video)+'" type="video/mp4">Твой браузер не поддерживает воспроизведение видео.</video><div class="practice-meta">'+esc(p.duration)+'</div><p>'+esc(p.intro)+'</p><details class="practice-details"><summary>Практика и отметки выполнения</summary><ol class="practice-steps">'+p.steps.map((s,i)=>'<li><label><input type="checkbox" data-practice-step="'+p.id+'" data-step="'+i+'"><span>'+esc(s)+'</span></label></li>').join('')+'</ol><div class="practice-footer"><span class="practice-progress" data-practice-count="'+p.id+'">0 из '+p.steps.length+'</span><button type="button" class="text-button" data-practice-reset="'+p.id+'">Сбросить отметки</button></div></details></article>').join('')+'</div><p class="health-privacy practice-safety">Важно: выбирай комфортный темп. Используй устойчивую опору. При боли, головокружении, необычной одышке или ухудшении самочувствия остановись. Если физическая активность ограничена врачом, согласуй упражнения с ним.</p>';
 main.append(view);
 const style=document.createElement('style');style.textContent=`
 #view-video-library .video-library-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin:18px 0}
 #view-video-library .practice-video{display:block;width:100%;max-height:520px;aspect-ratio:9/16;object-fit:contain;background:#171411;border-radius:12px;margin:12px 0}
 #view-video-library .practice-meta{display:inline-flex;margin:5px 0 12px;padding:5px 10px;border-radius:20px;background:#eee3d1;color:#75572f;font-size:12px;font-weight:700}
 #view-video-library .practice-details{border-top:1px solid #e8ddce;padding-top:10px}
 #view-video-library .practice-details summary{cursor:pointer;font-weight:700;color:#5a4432}
 #view-video-library .practice-steps{padding-left:22px}
 #view-video-library .practice-steps li{padding:7px 0;color:#6b6259;line-height:1.5}
 #view-video-library .practice-steps label{display:flex;gap:9px;align-items:flex-start;cursor:pointer}
 #view-video-library .practice-steps input{margin-top:4px;accent-color:#8b7654}
 #view-video-library .practice-steps input:checked+span{text-decoration:line-through;opacity:.65}
 #view-video-library .practice-footer{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-top:1px solid #e8ddce;padding-top:10px}
 #view-video-library .practice-progress{font-size:12px;color:#806342;font-weight:700}
 #view-video-library .practice-safety{line-height:1.6}
 @media(max-width:600px){#view-video-library .video-library-grid{grid-template-columns:1fr}#view-video-library .practice-video{max-height:65vh}}
 `;document.head.append(style);
 const b=document.createElement('button');b.type='button';b.className='nav-btn';b.dataset.view='video-library';b.dataset.navCategory='leisure';b.dataset.navLabel='Видео и практики';b.textContent='Видео и практики';b.addEventListener('click',()=>window.diaryShowView?.('video-library'));
 const group=nav.querySelector('.nav-group[data-group="leisure"] .nav-group-items');(group||nav).append(b);
 function sync(){PRACTICES.forEach(p=>{const done=Array.isArray(state.videoPracticeProgress[p.id])?state.videoPracticeProgress[p.id]:[];view.querySelectorAll('[data-practice-step="'+p.id+'"]').forEach((el,i)=>el.checked=done.includes(i));const count=view.querySelector('[data-practice-count="'+p.id+'"]');if(count)count.textContent=done.length+' из '+p.steps.length;});}
 view.addEventListener('change',e=>{const el=e.target.closest('[data-practice-step]');if(!el)return;const id=el.dataset.practiceStep,i=Number(el.dataset.step),done=new Set(state.videoPracticeProgress[id]||[]);if(el.checked)done.add(i);else done.delete(i);state.videoPracticeProgress[id]=[...done].sort((a,b)=>a-b);window.diarySaveNow?.();sync();});
 view.addEventListener('click',e=>{const btn=e.target.closest('[data-practice-reset]');if(!btn)return;const id=btn.dataset.practiceReset;if(!confirm('Сбросить отметки только этой практики?'))return;state.videoPracticeProgress[id]=[];window.diarySaveNow?.();sync();});
 window.addEventListener('diary:restored',()=>{if(window.diaryState){state=window.diaryState;state.videoPracticeProgress=state.videoPracticeProgress||{};sync();}});
 sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();