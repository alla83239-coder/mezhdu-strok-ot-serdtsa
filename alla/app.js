const $=selector=>document.querySelector(selector);
const $$=selector=>[...document.querySelectorAll(selector)];
const serviceList=window.SITE_SERVICES||[];
const REQUESTS_KEY="msos_alla_requests_v1";
const USERS_KEY="msos_alla_demo_users_v1";
const SESSION_KEY="msos_alla_demo_session_v1";

function esc(value){
 return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function readJSON(key,fallback){
 try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback}catch{return fallback}
}
function getRequests(){return readJSON(REQUESTS_KEY,[])}
function saveRequests(items){localStorage.setItem(REQUESTS_KEY,JSON.stringify(items))}
function getUsers(){return readJSON(USERS_KEY,[])}
function saveUsers(items){localStorage.setItem(USERS_KEY,JSON.stringify(items))}
function currentUsername(){return sessionStorage.getItem(SESSION_KEY)||""}
function localDateValue(date=new Date()){
 const local=new Date(date.getTime()-date.getTimezoneOffset()*60000);
 return local.toISOString().slice(0,10);
}
function normaliseLogin(value){return String(value||"").trim().toLocaleLowerCase("ru-RU")}
function base64(bytes){return btoa(String.fromCharCode(...new Uint8Array(bytes)))}
function unbase64(value){return Uint8Array.from(atob(value),char=>char.charCodeAt(0))}
async function passwordHash(password,saltText){
 if(!window.crypto?.subtle)throw new Error("Браузер не поддерживает безопасное создание демо-пароля. Откройте сайт по HTTPS в современном браузере.");
 const salt=saltText?unbase64(saltText):crypto.getRandomValues(new Uint8Array(16));
 const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
 const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:120000,hash:"SHA-256"},key,256);
 return {salt:base64(salt),hash:base64(bits)};
}

const menuButton=$("#menuButton"),mainNav=$("#mainNav");
if(menuButton&&mainNav){
 menuButton.addEventListener("click",()=>{
  const isOpen=mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(isOpen));
 });
 $$(".main-nav a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");
 }));
}
const currentPage=location.pathname.split("/").pop()||"index.html";
const navPageMap={"index.html":"index","about.html":"about","tarot.html":"tarot","stories.html":"stories","matrices.html":"matrices","mak.html":"mak","library.html":"library"};
$$(".main-nav a").forEach(link=>{if(link.dataset.page===navPageMap[currentPage])link.classList.add("active")});

function renderCatalog(){
 $(".service-grid[data-category]").forEach(grid=>{
  const category=grid.dataset.category;
  const list=serviceList.filter(service=>service.category===category);
  grid.innerHTML=list.map((service,index)=>{
   const kind=category==="matrix"?"matrix-card":category==="mak"?"mak-card":"";
   const featured=service.id==="tarot-story"?"featured-story":"";
   return '<a class="service-card '+kind+" "+featured+'" href="service.html?id='+encodeURIComponent(service.id)+'">'+
    '<div class="service-number"><span>'+String(index+1).padStart(2,"0")+' / '+esc(service.type)+'</span><span class="service-symbol">✧</span></div>'+
    '<h3>'+esc(service.title)+'</h3><p>'+esc(service.short)+'</p>'+
    '<span class="service-open">Подробнее об услуге <b>↗</b></span></a>';
  }).join("");
 });
}
renderCatalog();

function renderService(){
 const host=$("#serviceTitle");if(!host)return;
 const id=new URLSearchParams(location.search).get("id");
 const service=serviceList.find(item=>item.id===id);
 if(!service){
  host.textContent="Услуга не найдена";
  $("#serviceIntro").textContent="Вернитесь в каталог и выберите интересующее направление.";
  return;
 }
 $("#serviceType").textContent=service.type;
 host.textContent=service.title;
 $("#serviceBreadcrumb").textContent=service.title;
 $("#serviceIntro").textContent=service.intro;
 document.title=service.title+" · Услуга · Между строк";
 const description=document.querySelector("meta[name=description]");
 if(description)description.content=service.short||service.intro;
 $("#serviceIncludes").innerHTML=service.includes.map(item=>"<li>"+esc(item)+"</li>").join("");
 $("#serviceFormat").textContent=service.format;
 $("#serviceDuration").textContent="Длительность: "+service.duration;
 $("#serviceAuthor").textContent=service.author;
 $("#servicePrice").textContent=service.price;
 const priceLink=$("#servicePriceLink");
 if(service.priceUrl){priceLink.href=service.priceUrl;priceLink.hidden=false}
 $("#serviceCategoryLink").href=service.categoryUrl;
 $("#serviceCategoryLink").textContent=service.categoryTitle;
 $("#serviceBack").href=service.categoryUrl;
 $("#serviceBook").href="booking.html?service="+encodeURIComponent(service.id);
}
renderService();

function setupBooking(){
 const form=$("#bookingForm");if(!form)return;
 const select=$("#bookingService");
 const category=$("#spreadCategory"),spread=$("#spreadName");
 const groups=window.BOOKING_SPREAD_GROUPS||[];
 const moneyText=(name,price)=>name+" · "+price;
 if(category){
  category.innerHTML='<option value="">Выберите категорию</option>'+groups.map((g,i)=>'<option value="'+i+'">'+esc(g.label)+'</option>').join("");
 }
 function fillSpreads(){
  const group=groups[Number(category?.value)];
  spread.innerHTML='<option value="">Выберите расклад</option>';
  if(group)group.items.forEach((item,i)=>spread.add(new Option(moneyText(item.name,item.price),String(i))));
  spread.disabled=!group;
  updateSummary();
 }
 category?.addEventListener("change",fillSpreads);
 spread?.addEventListener("change",updateSummary);
 const params=new URLSearchParams(location.search);
 const requested=params.get("service");
 if(requested==="matrix-full")select.value="matrix";
 else if(requested==="tarot-oracle")select.value="spread";
 const panels={matrix:$("#matrixFields"),spread:$("#spreadFields"),"custom-spread":$("#spreadFields"),book:$("#bookFields"),diary:$("#diaryFields"),tale:$("#taleFields")};
 function chosenSpread(){const g=groups[Number(category?.value)];return g?.items[Number(spread?.value)]||null}
 function updateSummary(){
  const value=select.value;
  const texts={
   matrix:"Матрица души: аудиоразбор — 2 500 ₽; интерактивная книга с текстом, аудио, скачиванием и печатной версией — 3 500 ₽.",
   spread:"Выберите категорию и готовый расклад из прайс-листа.",
   "custom-spread":"Сформулируйте собственный вопрос. Стоимость зависит от количества вопросов: 1 — 300 ₽; 2 — 500 ₽; 3 — 800 ₽; 4 — 1 100 ₽; 5 — 1 400 ₽; далее +200 ₽ за вопрос.",
   book:"Интерактивная книга: до 10 вопросов — 2 500 ₽; до 20 — 4 000 ₽; более 20 — 6 000 ₽.",
   diary:"Индивидуальный дневник «Перезагрузка за 41 день» — 2 000 ₽. Включает 8 сфер жизни, задания, планы, практики самоанализа и трекеры.",
   tale:"Психологическая сказка создаётся на основе расклада Таро, который выполняется по вашему запросу. Карты и их позиции становятся смысловой основой индивидуального сюжета. Стоимость: до 10 вопросов — 2 500 ₽; до 20 — 4 000 ₽; более 20 — 6 000 ₽."
  };
  const selected=chosenSpread();
  $("#bookingServiceInfo").textContent=value==="spread"&&selected?moneyText(selected.name,selected.price):texts[value]||"Выберите направление, чтобы увидеть условия и стоимость.";
 }
 function showConditional(){
  Object.entries(panels).forEach(([key,node])=>{if(node)node.hidden=key!==select.value});
  if($("#spreadPicker"))$("#spreadPicker").hidden=select.value!=="spread";
  updateSummary();
 }
 select.addEventListener("change",showConditional);showConditional();
 let step=1;
 function showStep(next){
  step=next;
  $$(".booking-step").forEach(node=>node.classList.toggle("active",Number(node.dataset.step)===step));
  $$("[data-step-indicator]").forEach(node=>node.classList.toggle("active",Number(node.dataset.stepIndicator)<=step));
  const top=$(".booking-shell");if(top)top.scrollIntoView({behavior:"smooth",block:"start"});
 }
 $$("[data-next]").forEach(button=>button.addEventListener("click",()=>{
  if(step===1){
   if(!select.value){select.reportValidity();return}
   if(select.value==="spread"&&!chosenSpread()){spread?.setCustomValidity("Выберите расклад из списка.");spread?.reportValidity();return}
   spread?.setCustomValidity("");
  }
  if(step===2&&select.value==="matrix"&&!$("#birthDate").value){$("#birthDate").setCustomValidity("Укажите дату рождения для расчёта матрицы души.");$("#birthDate").reportValidity();return}
  $("#birthDate")?.setCustomValidity("");
  showStep(Math.min(3,step+1));
 }));
 $$("[data-prev]").forEach(button=>button.addEventListener("click",()=>showStep(Math.max(1,step-1))));
 form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!select.value||!$("#bookingName").value.trim()||!$("#bookingContact").value.trim())return;
  const types={matrix:"Матрица души",spread:"Готовый расклад", "custom-spread":"Свой вопрос / индивидуальный расклад",book:"Интерактивная книга",diary:"Индивидуальный дневник «Перезагрузка за 41 день»",tale:"Психологическая сказка"};
  const selected=chosenSpread();
  const lines=[
   "ЗАЯВКА · МЕЖДУ СТРОК",
   "Услуга: "+types[select.value],
   ...(selected?["Расклад: "+selected.name,"Стоимость по прайсу: "+selected.price]:[]),
   ...(select.value==="matrix"?["Дата рождения: "+$("#birthDate").value,"Формат: "+$("#matrixFormat").value,"Комментарий: "+($("#matrixComment").value.trim()||"не указан")]:[]),
   ...(select.value==="spread"||select.value==="custom-spread"?["Вопрос / ситуация: "+($("#spreadQuestions").value.trim()||"не указано")]:[]),
   ...(select.value==="book"?["Тема книги: "+($("#bookRequest").value.trim()||"не указана"),"Объём: "+($("#bookCount").value||"обсудить")]:[]),
   ...(select.value==="diary"?["Личный запрос: "+($("#diaryRequest").value.trim()||"не указан"),"Стоимость: 2 000 ₽"]:[]),
   ...(select.value==="tale"?["Основа сказки: расклад Таро, выполненный по запросу заказчика","Запрос и тема сказки: "+($("#taleRequest").value.trim()||"не указаны"),"Объём: "+($("#taleCount").value||"обсудить")]:[]),
   "Имя заказчика: "+$("#bookingName").value.trim(),
   "Контактная информация: "+$("#bookingContact").value.trim(),
   "Дополнительно: "+($("#bookingExtra").value.trim()||"нет")
  ];
  const url="https://t.me/allalina_16?text="+encodeURIComponent(lines.join("\n"));
  const link=$("#telegramOpen");link.href=url;
  form.hidden=true;$("#bookingSuccess").hidden=false;
  window.open(url,"_blank","noopener");
 });
}

setupBooking();

function setupAccount(){
 const auth=$("#accountAuth"),loginForm=$("#loginForm"),registerForm=$("#registerForm");
 const dashboard=$("#accountDashboard");
 if(!auth||!loginForm||!registerForm||!dashboard)return;
 const loginPane=$("#loginPane"),registerPane=$("#registerPane");
 const message=$("#authMessage");
 const setMessage=(text,error=false)=>{message.textContent=text;message.classList.toggle("error",error)};
 function setAuthTab(which){
  const login=which==="login";
  loginPane.hidden=!login;registerPane.hidden=login;
  $("#showLogin").classList.toggle("active",login);
  $("#showRegister").classList.toggle("active",!login);
  $("#showLogin").setAttribute("aria-selected",String(login));
  $("#showRegister").setAttribute("aria-selected",String(!login));
  setMessage("");
 }
 $("#showLogin").addEventListener("click",()=>setAuthTab("login"));
 $("#showRegister").addEventListener("click",()=>setAuthTab("register"));
 function displayAccount(username){
  const user=getUsers().find(item=>item.loginKey===normaliseLogin(username));
  if(!user){sessionStorage.removeItem(SESSION_KEY);return false}
  auth.hidden=true;dashboard.hidden=false;
  $("#accountUserName").textContent=user.username;
  $("#accountUserEmail").textContent=user.email||"Локальный профиль";
  const requests=getRequests().filter(item=>
   item.ownerUsername===user.loginKey||
   (!item.ownerUsername&&normaliseLogin(item.name)===user.loginKey)
  );
  $("#accountRequests").innerHTML=requests.length?requests.map(item=>
   '<div class="request-card"><b>'+esc(item.service)+'</b><span>'+esc(item.author)+' · '+esc(item.date||"дата не указана")+' '+esc(item.time||"")+'</span><br><span>Статус: '+esc(item.status)+'</span></div>'
  ).join(""):'<div class="selection-summary">Пока нет заявок, привязанных к этому аккаунту. При создании следующей заявки в этом браузере она появится здесь.</div>';
  return true;
 }
 registerForm.addEventListener("submit",async event=>{
  event.preventDefault();setMessage("");
  const username=$("#registerUsername").value.trim();
  const key=normaliseLogin(username);
  const email=$("#registerEmail").value.trim();
  const password=$("#registerPassword").value;
  const repeated=$("#registerPasswordRepeat").value;
  if(username.length<3){setMessage("Логин должен содержать не менее 3 символов.",true);return}
  if(password.length<8){setMessage("Пароль должен содержать не менее 8 символов.",true);return}
  if(password!==repeated){setMessage("Пароли не совпадают. Проверьте оба поля.",true);return}
  const users=getUsers();
  if(users.some(user=>user.loginKey===key)){setMessage("Этот логин уже занят. Выберите другой.",true);return}
  const submit=registerForm.querySelector('button[type="submit"],button:not([type])');
  if(submit){submit.disabled=true;submit.textContent="Создаём аккаунт…"}
  try{
   const credentials=await passwordHash(password);
   users.push({username,loginKey:key,email,salt:credentials.salt,passwordHash:credentials.hash,createdAt:new Date().toISOString()});
   saveUsers(users);sessionStorage.setItem(SESSION_KEY,key);displayAccount(key);
  }catch(error){setMessage(error.message||"Не удалось создать аккаунт.",true)}
  finally{if(submit){submit.disabled=false;submit.innerHTML='Зарегистрироваться <span>↗</span>'}}
 });
 loginForm.addEventListener("submit",async event=>{
  event.preventDefault();setMessage("");
  const key=normaliseLogin($("#loginUsername").value);
  const password=$("#loginPassword").value;
  const user=getUsers().find(item=>item.loginKey===key);
  if(!user){setMessage("Аккаунт с таким логином не найден. Проверьте логин или зарегистрируйтесь.",true);return}
  const submit=loginForm.querySelector("button");
  if(submit){submit.disabled=true;submit.textContent="Проверяем…"}
  try{
   const credentials=await passwordHash(password,user.salt);
   if(credentials.hash!==user.passwordHash){setMessage("Неверный логин или пароль.",true);return}
   sessionStorage.setItem(SESSION_KEY,key);displayAccount(key);
  }catch(error){setMessage(error.message||"Не удалось выполнить вход.",true)}
  finally{if(submit){submit.disabled=false;submit.innerHTML='Войти <span>↗</span>'}}
 });
 $("#accountLogout").addEventListener("click",()=>{
  sessionStorage.removeItem(SESSION_KEY);dashboard.hidden=true;auth.hidden=false;
  loginForm.reset();registerForm.reset();setAuthTab("login");
 });
 const existing=currentUsername();
 if(existing)displayAccount(existing);
}
setupAccount();

/* Every internal HTML link opens a separate screen with a short fade transition. */
document.addEventListener("click",event=>{
 const link=event.target.closest("a[href]");
 if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 if(link.target&&link.target!=="_self")return;
 const href=link.getAttribute("href");
 if(!href||href.startsWith("#")||href.startsWith("mailto:")||href.startsWith("tel:"))return;
 let target;try{target=new URL(href,window.location.href)}catch{return}
 if(target.origin!==window.location.origin||!target.pathname.toLowerCase().endsWith(".html"))return;
 event.preventDefault();
 document.body.classList.add("screen-leaving");
 window.setTimeout(()=>{window.location.href=target.href},150);
});
