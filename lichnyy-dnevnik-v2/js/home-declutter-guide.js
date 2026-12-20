(()=>{'use strict';
function mount(){
 const section=document.getElementById('lt-cleaning');
 if(!section||section.querySelector('[data-home-declutter-guide]'))return;
 const card=document.createElement('article');
 card.className='home-declutter-guide';
 card.dataset.homeDeclutterGuide='true';
 card.innerHTML='<div class="home-declutter-copy"><span class="eyebrow">ДОМ · ПОРЯДОК · ОБНОВЛЕНИЕ</span><h3>Что можно пересмотреть при расхламлении</h3><p>Небольшая визуальная памятка для разбора вещей и освобождения пространства.</p><p class="home-declutter-note">Подсказки на изображении основаны на народных приметах, а не на доказанных причинно-следственных связях. Не нужно выбрасывать нужные или любимые вещи из страха перед «плохими знаками». Используй памятку как повод проверить, чем ты действительно пользуешься и что хочется оставить.</p></div><details class="home-declutter-details"><summary>Открыть памятку</summary><figure><img src="assets/home-declutter-guide.jpg" alt="Памятка о предметах, которые можно пересмотреть при расхламлении дома" loading="lazy"><figcaption>Выбирай осознанно: порядок в доме должен помогать тебе, а не становиться источником тревоги.</figcaption></figure></details>';
 const style=document.createElement('style');
 style.textContent='.home-declutter-guide{margin:0 0 16px;padding:17px;border:1px solid #e8dfd2;border-radius:15px;background:#fbf8f3}.home-declutter-copy h3{margin:7px 0}.home-declutter-copy p{font-size:12px;line-height:1.6;color:#695c50;margin:7px 0}.home-declutter-copy .home-declutter-note{padding:10px 12px;border-left:3px solid #b39a78;background:#f3ede4;border-radius:0 8px 8px 0}.home-declutter-details{margin-top:12px}.home-declutter-details summary{cursor:pointer;font-size:12px;font-weight:700;color:#70583f}.home-declutter-details figure{margin:14px auto 0;max-width:660px;text-align:center}.home-declutter-details img{display:block;width:100%;height:auto;max-height:820px;object-fit:contain;border-radius:10px}.home-declutter-details figcaption{font-size:11px;line-height:1.5;color:#81766b;margin-top:8px}';
 document.head.append(style);
 section.insertBefore(card,section.firstElementChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
