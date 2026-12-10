(()=>{'use strict';
const PRACTICES=[
{id:'home',area:'ДОМ И ПРОСТРАНСТВО',title:'Организация дома',duration:'15 минут',intro:'Одна небольшая зона вместо попытки разобрать всю квартиру за раз.',steps:['Выбери одну полку, ящик или небольшой участок комнаты.','Подготовь три места: оставить здесь, перенести в другое место, отдать или утилизировать.','Убери мусор и вещи с истёкшим сроком использования.','Верни нужные вещи так, чтобы часто используемое было доступно.','Запиши один следующий участок, но не начинай его сегодня, если уже устала.']},
{id:'move1',area:'ЗДОРОВЬЕ И ТЕЛО · 1',title:'Мягкая зарядка: пробуждение',duration:'6 минут',intro:'Спокойная разминка без прыжков и резких движений. Выполняй в удобной амплитуде.',steps:['1 минута — спокойная ходьба на месте или попеременные шаги сидя.','1 минута — круговые движения плечами назад и мягкое сведение лопаток.','1 минута — попеременные подъёмы коленей в комфортном темпе.','1 минута — подъёмы на носки, держась за устойчивую опору.','1 минута — плавные повороты корпуса в небольшую амплитуду.','1 минута — спокойное дыхание и расслабление плеч.']},
{id:'move2',area:'ЗДОРОВЬЕ И ТЕЛО · 2',title:'Зарядка: сила и устойчивость',duration:'7 минут',intro:'Короткий комплекс с опорой на устойчивый стул или стену. Не работай через боль.',steps:['1 минута — шаги на месте в комфортном темпе.','1 минута — 6–8 вставаний со стула; при необходимости помогай себе руками.','1 минута — 6–10 отжиманий от стены, корпус сохраняй прямым.','1 минута — 8–10 подъёмов на носки, держась за опору.','1 минута — по 5–6 отведений каждой ноги в сторону с опорой.','1 минута — мягкие движения плечами и руками.','1 минута — восстанови дыхание, оцени самочувствие.']},
{id:'move3',area:'ЗДОРОВЬЕ И ТЕЛО · 3',title:'Зарядка: расслабление и растяжка',duration:'6 минут',intro:'Мягкое завершение дня или разминки. Растяжение должно ощущаться легко, без боли и пружинящих движений.',steps:['1 минута — спокойное дыхание, расслабь челюсть и плечи.','1 минута — мягко потянись руками вверх, затем опусти их.','1 минута — растяжение грудных мышц у стены, без усилия.','1 минута — поочерёдно отведи ногу назад и мягко потяни икроножную мышцу, держась за опору.','1 минута — мягко округли и выпрями спину в комфортной амплитуде.','1 минута — спокойное дыхание и короткая оценка самочувствия.']}
];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function init(){
 const main=document.querySelector('main'),nav=document.querySelector('.main-nav');
 if(!main||!nav||document.getElementById('view-video-library'))return;
 const state=window.diaryState;if(!state)return;
 state.videoPracticeProgress=state.videoPracticeProgress||{};
 const view=document.createElement('section');view.className='view';view.id='view-video-library';
 view.innerHTML='<div class="view-heading"><span class="eyebrow">МОЯ МЕДИАТЕКА</span><h2>Видео и практики</h2><p>Четыре самостоятельных материала: организация пространства и три короткие практики движения.</p></div>'+
 '<section class="video-source-note"><strong>О видеофайлах</strong><p>Четыре исходных MP4 сохранены в библиотеке проекта, но пока не включены в опубликованную сборку сайта. Практические инструкции доступны уже сейчас. После переноса исходных файлов сюда появится воспроизведение именно твоих видео — без подмены сторонними роликами.</p></section>'+
 '<div class="video-library-grid">'+PRACTICES.map(p=>'<article class="health-card practice-card" data-practice="'+p.id+'"><span class="eyebrow">'+esc(p.area)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.intro)+'</p><div class="practice-meta">'+esc(p.duration)+'</div><details class="practice-details"><summary>Открыть практику и отметить шаги</summary><ol class="practice-steps">'+p.steps.map((step,i)=>'<li><label><input type="checkbox" data-practice-step="'+p.id+'" data-step="'+i+'"><span>'+esc(step)+'</span></label></li>').join('')+'</ol><div class="practice-footer"><span class="practice-progress" data-practice-count="'+p.id+'">0 из '+p.steps.length+'</span><button type="button" class="text-button" data-practice-reset="'+p.id+'">Сбросить отметки этой практики</button></div></details></article>').join('')+'</div>'+
 '<p class="health-privacy practice-safety">Важно: выбирай комфортный темп и амплитуду. Используй устойчивую опору. При боли, головокружении, необычной одышке или ухудшении самочувствия остановись. Если физическая активность тебе ограничена врачом, согласуй упражнения с ним.</p>';
 main.append(view);
 const style=document.createElement('style');style.textContent=`
 #view-video-library .video-library-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin:18px 0}
 #view-video-library .video-source-note{padding:16px 18px;border:1px solid #d5bd98;border-radius:14px;background:#f7eddd;color:#594331}
 #view-video-library .video-source-note p{margin:6px 0 0;line-height:1.6}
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
 @media(max-width:600px){#view-video-library .practice-footer{align-items:flex-start;flex-direction:column}}
 `;document.head.append(style);
 const b=document.createElement('button');b.type='button';b.className='nav-btn';b.dataset.view='video-library';b.dataset.navCategory='leisure';b.dataset.navLabel='Видео и практики';b.textContent='Видео и практики';
 b.addEventListener('click',()=>window.diaryShowView?.('video-library'));
 const group=nav.querySelector('.nav-group[data-group="leisure"] .nav-group-items');(group||nav).append(b);
 function sync(){PRACTICES.forEach(p=>{const done=Array.isArray(state.videoPracticeProgress[p.id])?state.videoPracticeProgress[p.id]:[];view.querySelectorAll('[data-practice-step="'+p.id+'"]').forEach((input,i)=>input.checked=done.includes(i));const count=view.querySelector('[data-practice-count="'+p.id+'"]');if(count)count.textContent=done.length+' из '+p.steps.length;});}
 view.addEventListener('change',e=>{const input=e.target.closest('[data-practice-step]');if(!input)return;const id=input.dataset.practiceStep,index=Number(input.dataset.step),done=new Set(state.videoPracticeProgress[id]||[]);if(input.checked)done.add(index);else done.delete(index);state.videoPracticeProgress[id]=[...done].sort((a,b)=>a-b);const saved=window.diarySaveNow?.();if(saved===false){if(input.checked)input.checked=false;else input.checked=true;return;}sync();});
 view.addEventListener('click',e=>{const button=e.target.closest('[data-practice-reset]');if(!button)return;const id=button.dataset.practiceReset;if(!confirm('Сбросить отметки только этой практики?'))return;state.videoPracticeProgress[id]=[];if(window.diarySaveNow?.()===false)return;sync();});
 window.addEventListener('diary:restored',()=>{if(window.diaryState){state=window.diaryState;state.videoPracticeProgress=state.videoPracticeProgress||{};sync();}});
 sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();