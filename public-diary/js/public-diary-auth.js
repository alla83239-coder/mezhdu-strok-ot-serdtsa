(()=>{'use strict';
// Desktop edition is single-device and local-only: skip cloud account UI entirely.
if(new URLSearchParams(location.search).get('source')==='desktop'){
 document.body.classList.remove('auth-locked');
 window.publicDiaryCloudSave=null;
 return;
}
const LOCAL_MODE_KEY='public_diary_local_mode_v1';
if(localStorage.getItem(LOCAL_MODE_KEY)==='1')document.body.classList.remove('auth-locked');
const SUPABASE_URL='https://zdxmgwnkibmigaplvlbk.supabase.co';
const SUPABASE_KEY='sb_publishable_tHOlKnfi5KJjXRQJCX8Lwg_Ws7cxSHt';
const APP_CODE='public-diary',DATA_KEY='state',LOCAL_KEY='public_41day_diary_v1';
const supabase=window.supabase?.createClient?.(SUPABASE_URL,SUPABASE_KEY);
if(!supabase){console.error('Supabase SDK не загрузился');return;}
let user=null,saveTimer=null,saving=false,lastCloudUpdate=null;
const shell=document.querySelector('.app-shell');
const panel=document.createElement('section');panel.className='account-panel';panel.innerHTML=`
 <div class="account-head"><div><span class="eyebrow">ЛИЧНОЕ ПРОСТРАНСТВО</span><h2>Синхронизация дневника</h2><p>Войди или создай аккаунт, чтобы записи сохранялись в облаке и открывались на других устройствах.</p></div><span class="account-status" id="cloudStatus">Локально</span></div>
 <div class="account-forms" id="accountForms">
  <label>Email<input id="accountEmail" type="email" autocomplete="email" placeholder="name@example.com"></label>
  <label>Пароль<input id="accountPassword" type="password" autocomplete="current-password" placeholder="Не менее 6 символов"></label>
  <label class="account-name-field" id="accountNameWrap">Имя<input id="accountName" type="text" autocomplete="name" placeholder="Как к тебе обращаться"></label>
  <div class="account-actions"><button type="button" class="primary-button" id="accountLogin">Войти</button><button type="button" class="outline-button" id="accountRegister">Создать аккаунт</button></div>
  <button type="button" class="text-button" id="accountRecover">Забыли пароль?</button>\n  <button type="button" class="outline-button account-local-mode" id="accountLocalMode">Продолжить без аккаунта →</button>
 </div>
 <div class="account-user" id="accountUser" hidden><div><strong id="accountUserEmail"></strong><small id="accountSyncInfo">Данные синхронизируются между устройствами.</small></div><button type="button" class="outline-button" id="accountSync">Синхронизировать сейчас</button><button type="button" class="text-button" id="accountLogout">Выйти</button></div>
 <p class="account-message" id="accountMessage" role="status" aria-live="polite">Без входа дневник продолжает работать на этом устройстве. После входа локальные записи будут перенесены в облако, если облачная копия ещё не создана.</p>`;
const main=shell?.querySelector('main');if(main)main.insertBefore(panel,main.firstChild);else{const footer=shell?.querySelector('footer');if(footer)shell.insertBefore(panel,footer);else shell?.append(panel);}
const $=id=>document.getElementById(id),status=(msg,bad=false)=>{$('accountMessage').textContent=msg;$('accountMessage').classList.toggle('error',bad)},cloudStatus=(v)=>$('cloudStatus').textContent=v;
function setBusy(on){['accountLogin','accountRegister','accountRecover','accountSync'].forEach(id=>{const el=$(id);if(el)el.disabled=on})}
async function loadCloud(){if(!user)return false;cloudStatus('Загружаем…');const {data,error}=await supabase.from('user_app_data').select('id,payload,updated_at').eq('owner_id',user.id).eq('app_code',APP_CODE).eq('data_key',DATA_KEY).eq('access_level','private').order('updated_at',{ascending:false}).limit(1);if(error)throw error;
 if(data?.length){const remote=data[0].payload;if(remote&&typeof remote==='object'){const remoteText=JSON.stringify(remote),localText=localStorage.getItem(LOCAL_KEY);lastCloudUpdate=data[0].updated_at||null;if(localText!==remoteText){localStorage.setItem(LOCAL_KEY,remoteText);status('Облачная копия загружена.');cloudStatus('Синхронизировано');location.reload();return true;}status('Облачная копия загружена. Дневник готов к работе.');cloudStatus('Синхронизировано');return false;}}
 const local=JSON.parse(localStorage.getItem(LOCAL_KEY)||'null');if(local){await writeCloud(local);status('Локальные записи перенесены в облако.');cloudStatus('Синхронизировано')}else{status('Аккаунт готов. Записи будут сохраняться в облаке автоматически.');cloudStatus('Подключено')}return false;}
async function writeCloud(state){if(!user||saving)return;saving=true;try{const payload=JSON.parse(JSON.stringify(state));const {data,error}=await supabase.from('user_app_data').select('id').eq('owner_id',user.id).eq('app_code',APP_CODE).eq('data_key',DATA_KEY).eq('access_level','private').limit(1);if(error)throw error;const record={owner_id:user.id,app_code:APP_CODE,data_key:DATA_KEY,payload,access_level:'private',updated_at:new Date().toISOString()};const result=data?.length?await supabase.from('user_app_data').update(record).eq('id',data[0].id):await supabase.from('user_app_data').insert(record);if(result.error)throw result.error;lastCloudUpdate=record.updated_at;cloudStatus('Синхронизировано');$('accountSyncInfo').textContent='Последняя синхронизация: '+new Date(lastCloudUpdate).toLocaleString('ru-RU');}catch(e){console.error(e);cloudStatus('Ошибка синхронизации');status('Не удалось сохранить облачную копию: '+(e.message||'ошибка доступа')+'. Локальная копия на этом устройстве сохранена.',true)}finally{saving=false}}
window.publicDiaryCloudSave=(state)=>{if(!user)return;clearTimeout(saveTimer);cloudStatus('Есть изменения…');saveTimer=setTimeout(()=>writeCloud(state),900)};
function lockApp(){document.body.classList.add('auth-locked')}
function unlockApp(){document.body.classList.remove('auth-locked')}
$('accountLocalMode').addEventListener('click',()=>{localStorage.setItem(LOCAL_MODE_KEY,'1');unlockApp();cloudStatus('Локально');status('Открыт локальный режим. Записи сохраняются только в этом браузере и не отправляются в облако.')});
async function acceptSession(session){user=session?.user||null;if(!user){lockApp();$('accountForms').hidden=false;$('accountUser').hidden=true;cloudStatus('Локально');return;}$('accountForms').hidden=true;$('accountUser').hidden=false;$('accountUserEmail').textContent=user.email||'Аккаунт';cloudStatus('Подключение…');try{const redirected=await loadCloud();if(!redirected){localStorage.removeItem(LOCAL_MODE_KEY);$('accountSyncInfo').textContent='Аккаунт подключён. Изменения сохраняются автоматически.';unlockApp()}}catch(e){console.error(e);lockApp();$('accountForms').hidden=false;$('accountUser').hidden=true;cloudStatus('Ошибка');status('Не удалось загрузить данные. Вход выполнен, но дневник пока закрыт: '+(e.message||'ошибка доступа к хранилищу')+'.',true)}}
$('accountLogin').addEventListener('click',async()=>{setBusy(true);try{const {data,error}=await supabase.auth.signInWithPassword({email:$('accountEmail').value.trim(),password:$('accountPassword').value});if(error)throw error;await acceptSession(data.session)}catch(e){status(e.message||'Не удалось войти.',true)}finally{setBusy(false)}});
$('accountRegister').addEventListener('click',async()=>{const email=$('accountEmail').value.trim(),password=$('accountPassword').value,name=$('accountName').value.trim();if(password.length<6){status('Пароль должен содержать не менее 6 символов.',true);return}setBusy(true);try{const {data,error}=await supabase.auth.signUp({email,password,options:{data:{display_name:name}}});if(error)throw error;if(data.session)await acceptSession(data.session);else status('Аккаунт создан. Проверь почту и подтверди адрес, затем войди в дневник.')}catch(e){status(e.message||'Не удалось создать аккаунт.',true)}finally{setBusy(false)}});
$('accountRecover').addEventListener('click',async()=>{const email=$('accountEmail').value.trim();if(!email){status('Сначала укажи email в поле выше.',true);return}setBusy(true);try{const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.href.split('#')[0]});if(error)throw error;status('Если для этого адреса есть аккаунт, на почту отправлена ссылка для восстановления пароля.')}catch(e){status(e.message||'Не удалось отправить письмо.',true)}finally{setBusy(false)}});
$('accountSync').addEventListener('click',async()=>{setBusy(true);try{await writeCloud(window.diaryState);status('Синхронизация завершена.')}finally{setBusy(false)}});
$('accountLogout').addEventListener('click',async()=>{const {error}=await supabase.auth.signOut();if(error){status(error.message,true);return}user=null;window.publicDiaryCloudSave=null;localStorage.removeItem(LOCAL_MODE_KEY);lockApp();$('accountForms').hidden=false;$('accountUser').hidden=true;cloudStatus('Локально');status('Ты вышла из аккаунта. Локальная копия осталась на этом устройстве.')});
supabase.auth.onAuthStateChange((_event,session)=>{if(session?.user&&session.user.id!==user?.id){setTimeout(()=>acceptSession(session),0)}else if(!session){user=null;lockApp();$('accountForms').hidden=false;$('accountUser').hidden=true;cloudStatus('Локально')}});
supabase.auth.getSession().then(({data,error})=>{if(error){status(error.message,true);return}if(data.session)acceptSession(data.session)});
})();