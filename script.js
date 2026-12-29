function detectBrowserLanguage(){
 const languages=navigator.languages?.length?navigator.languages:[navigator.language||"en"];
 for(const language of languages){const code=language.toLowerCase().split("-")[0];if(["zh","ja","en"].includes(code))return code;}
 return "en";
}
const UI_LANG_KEY="myPlannerLanguage";
let languagePreference=localStorage.getItem(UI_LANG_KEY)||"auto";
if(!["auto","zh","ja","en"].includes(languagePreference))languagePreference="auto";
let uiLanguage=languagePreference==="auto"?detectBrowserLanguage():languagePreference;
const uiEnglish={
"やりたいことを、一つずつ。":"Plan one thing at a time.",
"今日に戻る":"Today","クラウド同期":"Cloud Sync","ログインすると、PCとiPhoneでタスクを同期できます。":"Sign in to sync tasks across devices.",
"ログイン・同期":"Sign in & Sync","新規登録":"Sign Up","ログアウト":"Sign Out",
"通知を有効にする":"Enable Notifications","通知を再登録":"Reset Notifications",
"今日":"Today","予定":"Plans","今日のタスク":"Today's Tasks","完了":"Completed","今日の進捗":"Today's Progress",
"カレンダー":"Calendar","長期タスク":"Long-term Tasks","＋ 追加":"+ Add",
"すべて":"All","未完了":"Active","タスクはまだありません":"No tasks yet",
"タスクを追加して、今日の予定を立てましょう。":"Add a task to plan your day.",
"タスクを編集":"Edit Task","日付":"Date","通知日時":"Reminder Time",
"繰り返し通知":"Repeat Reminder","優先度":"Priority","キャンセル":"Cancel","変更を保存":"Save Changes",
"編集":"Edit","削除":"Delete","毎日":"Daily","毎週":"Weekly","毎月":"Monthly",
"タスクを追加してみましょう":"Add a task to get started",
"該当するタスクはありません":"No matching tasks","フィルターを変更してください":"Try another filter",
"同期済み":"Synced","タスクを同期中…":"Syncing tasks…","クラウドから読み込み中…":"Loading cloud tasks…",
"通知を再登録しました。":"Notifications re-registered.","通知が有効になりました。":"Notifications enabled.",
"長期タスク":"Long-term Tasks"
};
function tr(ja,zh,en){return uiLanguage==="zh"?zh:uiLanguage==="en"?(en||uiEnglish[ja]||ja):ja;}
function applyLanguage(){
 document.documentElement.lang=uiLanguage==="zh"?"zh-CN":uiLanguage;
 const picker=$("languageSelect");if(picker)picker.value=languagePreference;
 updateCloudSyncSummary();
 const auth=$("authStatus");if(auth&&currentUser&&(auth.dataset.statusKey==="synced"||/^(同期済み|已同步|Synced)\s*[·・]/.test(auth.textContent||""))){auth.dataset.statusKey="synced";auth.textContent=tr("同期済み","已同步","Synced")+" · "+currentUser.email;}
 document.querySelectorAll(".bilingual").forEach(el=>{
  if(!el.dataset.ja)return;
  el.textContent=tr(el.dataset.ja,el.dataset.zh);
 });
 const fieldLabels={
  ".task-field-reminder .task-field-label":["通知時刻","提醒时间","Reminder Time"],
  ".task-field-repeat .task-field-label":["繰り返し","重复频率","Repeat"],
  ".task-field-priority .task-field-label":["優先度","优先级","Priority"]
 };
 for(const [selector,values] of Object.entries(fieldLabels)){
  const el=document.querySelector(selector);if(el)el.textContent=values[uiLanguage==="ja"?0:uiLanguage==="zh"?1:2];
 }
 const placeholders={
 authEmail:["メールアドレス","邮箱地址","Email address"],
 authPassword:["パスワード（6文字以上）","密码（至少6位）","Password (6+ characters)"],
 taskInput:["タスクを入力…","添加一件要做的事…","Add a task…"]
 };
 for(const [id,values] of Object.entries(placeholders))$(id).placeholder=values[uiLanguage==="ja"?0:uiLanguage==="zh"?1:2];
 const repeat={none:["繰り返さない","不重复","Never"],daily:["毎日","每天","Daily"],weekly:["毎週","每周","Weekly"],monthly:["毎月","每月","Monthly"]};
 for(const id of ["repeatInput","editRepeat"])for(const option of $(id).options)option.textContent=repeat[option.value][uiLanguage==="ja"?0:uiLanguage==="zh"?1:2];
 const priorities={high:["優先度：高","高优先级","High priority"],medium:["優先度：中","中优先级","Medium priority"],low:["優先度：低","低优先级","Low priority"]};
 for(const option of $("priorityInput").options)option.textContent=priorities[option.value][uiLanguage==="ja"?0:uiLanguage==="zh"?1:2];
 for(const option of $("editPriority").options)option.textContent=({high:["高","高","High"],medium:["中","中","Medium"],low:["低","低","Low"]})[option.value][uiLanguage==="ja"?0:uiLanguage==="zh"?1:2];
 $("calendarWeekdaysFix")?.remove();
 const days=uiLanguage==="zh"?["日","一","二","三","四","五","六"]:uiLanguage==="en"?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:["日","月","火","水","木","金","土"];
 document.querySelectorAll(".calendar-weekdays span").forEach((el,i)=>el.textContent=days[i]);
 const hint=document.querySelector(".calendar-hint");if(hint)hint.lastChild.textContent=" "+tr("タスクがある日","有任务的日期","Days with tasks");
 const note=document.querySelector(".storage-note");if(note)note.textContent=tr("データはこの端末にも保存されます。端末を変更する前に同期を確認してください。","数据也保存在本设备。更换设备前请确认已同步。","Data is also stored on this device. Check sync before switching devices.");
 if(!currentUser)setAuthStatus(tr("未ログインです。タスクはこの端末に保存されます。","尚未登录。当前任务保存在本设备；登录后可同步。","Not signed in. Tasks are saved on this device; sign in to sync."));
 render();
 const staticLabels={
  appearanceTitle:["外観 / テーマ","外观 / 主题","Appearance"],
  appearanceDescription:["表示モードを選択してください。設定はこの端末に保存されます。","选择显示模式，设置将保存在本设备。","Choose a display mode. Your preference is saved on this device."],
  notificationSettingsLabel:["通知設定","通知设置","Notification settings"],
  chatSearchUsername:["ユーザー名で友達を検索","搜索好友用户名","Search friends by username"],
  chatGroupName:["グループ名","群名称","Group name"],
  chatGroupJoinCode:["グループ招待コード","群邀请码","Group invite code"]
 };
 const idx=uiLanguage==="ja"?0:uiLanguage==="zh"?1:2;
 for(const [id,values] of Object.entries(staticLabels)){
  const el=$(id);if(!el)continue;
  if(["chatSearchUsername","chatGroupName","chatGroupJoinCode"].includes(id))el.placeholder=values[idx];
  else if(id==="notificationSettingsLabel"){const label=el.querySelector(".bilingual");if(label)label.textContent=values[idx];}
  else el.textContent=values[idx];
 }
 document.querySelectorAll("[data-appearance]").forEach(btn=>{
  const labels={auto:["システムに合わせる","跟随系统","System"],light:["ライト","浅色","Light"],dark:["ダーク","深色","Dark"]};
  const key=btn.dataset.appearance;if(labels[key])btn.textContent=labels[key][idx];
 });
 const novaCopy={
  novaHeaderCaption:["MY DAILY SPACE","我的私人空间","YOUR PERSONAL SPACE"],
  novaHeroCaption:["今日のダッシュボード","今天的计划","YOUR DAY, YOUR WAY"],
  novaChatCaption:["メッセージ · つながる","消息 · 随时联系","MESSAGES · CONNECT"],
  novaSettingsCaption:["自分らしくカスタマイズ","打造你的专属空间","MAKE IT YOURS"]
 };
 for(const [id,values] of Object.entries(novaCopy)){
  const el=$(id);if(el)el.textContent=values[idx];
 }
 updateWelcomeLanguage();
 // applyLanguage also runs during startup before the chat module initializes.
 if(window.myPlannerChatReady)updateChatLanguage();
 window.chatRefreshLocalizedViews?.();
}
const STORAGE_KEY = "myPlannerTasks";
const TASK_LEGACY_OWNER_KEY="myPlannerTasksLegacyOwner";
let activeTaskOwnerId=null;
function taskCacheKey(base,id=activeTaskOwnerId){
 if(id)return base+":user:"+id;
 return localStorage.getItem(TASK_LEGACY_OWNER_KEY)?base+":guest":base;
}
function activateTaskOwner(id){
 if(activeTaskOwnerId===id)return;
 if(id&&localStorage.getItem(taskCacheKey(STORAGE_KEY,id))===null){
  // Backwards-compatible, non-destructive one-time migration. Keep original keys.
  // Legacy local data is assigned to the FIRST signed-in user only.
  const claimed=localStorage.getItem(TASK_LEGACY_OWNER_KEY);
  if(!claimed){
   for(const key of [STORAGE_KEY,"myPlannerDeletedTaskIds","myPlannerCloudInitialized"]){
    const saved=localStorage.getItem(key);
    if(saved!==null)localStorage.setItem(taskCacheKey(key,id),saved);
   }
   localStorage.setItem(TASK_LEGACY_OWNER_KEY,id);
  }
 }
 if(typeof editDialog!=="undefined"&&editDialog.open)closeEdit();
 activeTaskOwnerId=id;
 cloudReady=false;
 tasks=loadTasks();
 render();
}
const $ = (id) => document.getElementById(id);
const taskForm = $("taskForm"), taskInput = $("taskInput"), priorityInput = $("priorityInput");
const taskList = $("taskList"), emptyState = $("emptyState"), calendarGrid = $("calendarGrid");
const monthLabel = $("monthLabel"), selectedDateTitle = $("selectedDateTitle"), editDialog = $("editDialog");
let today = new Date();
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
let todayKey = dateKey(today);
let selectedDate = todayKey, viewMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let filter = "all", showLongTerm = false, editingId = null, tasks = loadTasks();

// Supabase Project URL + Publishable key（可安全放在前端；不要使用 Secret key）
const SUPABASE_URL = "https://nushjnpeftksloyzojgd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_bDN-tQp_ZUu77LxcAVpjgQ_fM9f3-c9";
const VAPID_PUBLIC_KEY = "BBCa_k5YKCe72B2hn3oioo90yiDHQi1L6dcfH11Vxwuffyk7l7VwAVtX73UnvCZklb9fNfoMkQ3pTp6xYUZzh60";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
let currentUser = null, cloudReady = false, syncQueue = Promise.resolve();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(taskCacheKey(STORAGE_KEY)) || "[]");
    return Array.isArray(saved) ? saved.map(t => ({id:String(t.id ?? Date.now()+Math.random()),text:String(t.text ?? ""),date:t.date || null,completed:Boolean(t.completed),priority:["high","medium","low"].includes(t.priority)?t.priority:"medium",reminderAt:t.reminderAt||null,repeat:t.repeat||"none"})).filter(t=>t.text.trim()) : [];
  } catch { return []; }
}
const DELETED_TASKS_KEY="myPlannerDeletedTaskIds";
function deletedTaskIds(){try{return new Set(JSON.parse(localStorage.getItem(taskCacheKey(DELETED_TASKS_KEY))||"[]").map(String))}catch{return new Set()}}
function markTaskDeleted(id){const ids=deletedTaskIds();ids.add(String(id));localStorage.setItem(taskCacheKey(DELETED_TASKS_KEY),JSON.stringify([...ids]));}
// v268: per-record durable outbox and conditional writes, no whole-list upserts.
const taskOutboxKey="myPlannerTaskOutbox-v268",taskMigrationKey="myPlannerTaskMigration-v268";
const taskFields="id,text,date,completed,priority,reminder_at,repeat_rule";
function taskReadPending(){try{return JSON.parse(localStorage.getItem(taskCacheKey(taskOutboxKey))||"{}")||{}}catch{return {}}}
function taskWritePending(value){localStorage.setItem(taskCacheKey(taskOutboxKey),JSON.stringify(value))}
function taskRow(t,uid){return t?{id:String(t.id),user_id:uid,text:t.text,date:t.date||null,completed:!!t.completed,priority:t.priority||"medium",reminder_at:t.reminderAt||null,repeat_rule:t.repeat||"none"}:null}
function taskLocal(t){return t?{id:String(t.id),text:t.text,date:t.date||null,completed:!!t.completed,priority:t.priority||"medium",reminderAt:t.reminder_at||null,repeat:t.repeat_rule||"none"}:null}
function taskSame(a,b){if(!a||!b)return !a&&!b;return a.id===b.id&&a.text===b.text&&a.date===b.date&&a.completed===b.completed&&a.priority===b.priority&&a.repeat===b.repeat&&(a.reminderAt===b.reminderAt||Date.parse(a.reminderAt)===Date.parse(b.reminderAt))}
let taskEditBase=null;
function saveTasks(baseOverride=null){
 const original=loadTasks(),before=new Map(original.map(t=>[t.id,t])),after=new Map(tasks.map(t=>[t.id,t]));
 const key=taskCacheKey(STORAGE_KEY),pendingKey=taskCacheKey(taskOutboxKey);let oldRaw=null,oldPending=null,read=false,wrotePending=false;
 try{oldRaw=localStorage.getItem(key);oldPending=localStorage.getItem(pendingKey);read=true;
 if(oldRaw!==null&&!Array.isArray(JSON.parse(oldRaw)))throw Error("Invalid task cache");
 if(oldPending!==null){const parsed=JSON.parse(oldPending);if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw Error("Invalid task outbox")}
 if(activeTaskOwnerId){
  const pending=taskReadPending();
  for(const id of new Set([...before.keys(),...after.keys()])){
   const old=before.get(id)||null,next=after.get(id)||null;
   if(!taskSame(old,next)){pending[id]={base:Object.hasOwn(pending,id)?pending[id].base:(baseOverride?.id===id?baseOverride:old),next,token:crypto.randomUUID?.()||String(Date.now()+Math.random())};}
  }
  taskWritePending(pending);wrotePending=true;
 }
 localStorage.setItem(key,JSON.stringify(tasks));
 }catch(error){
  if(read&&wrotePending){try{if(oldPending===null)localStorage.removeItem(pendingKey);else localStorage.setItem(pendingKey,oldPending)}catch(e){console.warn("Task rollback failed",e)}}
  tasks=original;taskList.dataset.renderSignature="";render();alert(tr("端末に保存できませんでした。空き容量を確認してください。","任务保存失败，已恢复之前的记录，请检查存储空间。","Task save failed; previous records restored. Check device storage."));return false;
 }
 if(currentUser)queueCloudUpsert();return true;
}
function queueCloudUpsert(){return loadCloudTasks()}
function queuePendingTaskDeletes(){return loadCloudTasks()}
function loadCloudTasks(){
 const uid=currentUser?.id;
 if(!uid||activeTaskOwnerId!==uid)return Promise.resolve();
 const active=()=>currentUser?.id===uid&&activeTaskOwnerId===uid;
 const run=async()=>{
  if(!active()||navigator.onLine===false)return;
  setAuthStatus(tr("タスクを同期中…","正在同步任务…","Syncing tasks…"));
  const cloudRows=[];
  for(let offset=0;;offset+=500){
   const {data,error}=await supabaseClient.from("tasks").select(taskFields).eq("user_id",uid).order("id").range(offset,offset+499);
   if(error)throw error;if(!active())return;
   cloudRows.push(...(data||[]));if(!data||data.length<500)break;
  }
  const remote=new Map(cloudRows.map(t=>[String(t.id),taskLocal(t)]));
  const rawRemote=new Map(cloudRows.map(t=>[String(t.id),t]));
  let pending=taskReadPending();
  if(!localStorage.getItem(taskCacheKey(taskMigrationKey))){
   const local=loadTasks(),previouslySynced=localStorage.getItem(taskCacheKey("myPlannerCloudInitialized"))==="true";
   localStorage.setItem(taskCacheKey(taskMigrationKey)+":backup",JSON.stringify({local,remote:[...remote.values()],legacyDeletes:[...deletedTaskIds()]}));
   for(const t of local)if(!pending[t.id]&&!taskSame(t,remote.get(t.id))){
    if(!previouslySynced&&!remote.has(t.id))pending[t.id]={base:null,next:t,token:String(Date.now()+Math.random())};
    else if(confirm(tr("端末とクラウドの予定が異なります。端末版を採用しますか？","本机与云端任务不同，使用本机版本？（取消保留云端；本机已备份）","Task differs from cloud. Keep local version? Cancel keeps cloud; local is backed up.")+"\n"+t.text))pending[t.id]={base:remote.get(t.id)||null,next:t,token:String(Date.now()+Math.random())};
   }
   for(const id of deletedTaskIds())if(!pending[id]&&remote.has(id)){
    const item=remote.get(id);
    if(confirm(tr("以前削除した予定をクラウドからも削除しますか？","是否同步此前删除的任务？","Sync a previously deleted task?")+"\n"+item.text))pending[id]={base:item,next:null,token:String(Date.now()+Math.random())};
   }
   taskWritePending(pending);localStorage.setItem(taskCacheKey(taskMigrationKey),"1");
  }
  let conflicts=0;
  for(const [id,item] of Object.entries(pending)){
   if(!active())return;
   const current=remote.get(id)||null;
   if(!taskSame(item.next,current)){
    if(!taskSame(item.base,current)){
     localStorage.setItem(taskCacheKey(taskOutboxKey)+":conflict:"+id,JSON.stringify({local:item.next,remote:current}));
     if(!confirm(tr("別の端末で変更されました。端末版を採用しますか？","另一台设备修改了此任务。使用本机版本？（取消保留云端；本机已备份）","Task changed on another device. Keep local version? Cancel keeps cloud; local is backed up.")+"\n"+(item.next?.text||current?.text||id))){
      const latest=taskReadPending();if(latest[id]?.token===item.token){delete latest[id];taskWritePending(latest)}continue;
     }
    }
    let result;
    if(!current){
     if(item.next)result=await supabaseClient.from("tasks").insert(taskRow(item.next,uid)).select("id");
     else result={data:[{id}]};
    }else{
     const raw=rawRemote.get(id);
     let q=item.next?supabaseClient.from("tasks").update(taskRow(item.next,uid)):supabaseClient.from("tasks").delete();
     q=q.eq("user_id",uid).eq("id",id);
     for(const k of ["text","date","completed","priority","reminder_at","repeat_rule"])q=raw[k]==null?q.is(k,null):q.eq(k,raw[k]);
     result=await q.select("id");
    }
    if(!active())return;
    if(result.error||!result.data?.length){conflicts++;continue}
    if(item.next)remote.set(id,item.next);else remote.delete(id);
   }
   const latest=taskReadPending();
   if(latest[id]?.token===item.token)delete latest[id];
   else if(latest[id])latest[id].base=item.next;
   taskWritePending(latest);
  }
  if(!active())return;
  for(const [id,item] of Object.entries(taskReadPending())){if(item.next)remote.set(id,item.next);else remote.delete(id)}
  tasks=[...remote.values()];localStorage.setItem(taskCacheKey(STORAGE_KEY),JSON.stringify(tasks));
  cloudReady=true;localStorage.setItem(taskCacheKey("myPlannerCloudInitialized"),"true");render();
  if(conflicts||Object.keys(taskReadPending()).length)setAuthStatus(tr("未同期の変更を端末に保存済み","待同步变更已保存在本机","Pending changes saved on device"));
  else setAuthStatus(tr("同期済み","已同步","Synced"),"synced");
 };
 syncQueue=syncQueue.catch(()=>{}).then(run).catch(error=>{if(active())setAuthStatus(tr("同期失敗：","同步失败：","Sync failed: ")+error.message);console.warn("Task sync",error)});
 return syncQueue;
}
function bilingual(ja,zh){return tr(ja,zh);}
function setAuthStatus(message,statusKey=""){
 const el=$("authStatus");if(!el)return;
 el.dataset.statusKey=statusKey;
 el.textContent=statusKey==="synced"&&currentUser?tr("同期済み","已同步","Synced")+" · "+currentUser.email:message;
 updateCloudSyncSummary();
}
function updateCloudSyncSummary(){
 const heading=$("cloudSyncHeading"),summary=$("cloudSyncSummary"),details=$("cloudSyncDetails"),status=$("authStatus");
 if(!heading||!summary||!details||!status)return;
 heading.textContent=tr("クラウド同期","云端同步","Cloud sync");
 const message=status.textContent||"";
 const failed=/失敗|失败|failed|error/i.test(message);
 details.classList.toggle("sync-error",failed);
 summary.textContent=failed?tr("同期エラー","同步异常","Sync error"):!currentUser?tr("未ログイン","未登录","Not signed in"):status.dataset.statusKey==="synced"?tr("同期済み","已同步","Synced"):tr("自動同期","自动同步","Auto sync");
}
let authUiRefreshSequence=0;
async function refreshAuthUI(){
  const sequence=++authUiRefreshSequence;
  const {data:{session}}=await supabaseClient.auth.getSession();
  if(sequence!==authUiRefreshSequence)return;
  // The auth callback/sign-out handler may already have cleared currentUser.
  // Use the last active local owner to guarantee prior chat data is purged.
  const previousUserId=activeTaskOwnerId||currentUser?.id;
  currentUser=session?.user||null;
  activateTaskOwner(currentUser?.id||null);
  if(previousUserId!==currentUser?.id){
   delivery.closePhotos();const preview=$("chatPhotoPreview");if(preview){preview.hidden=true;preview.querySelector("img")?.removeAttribute("src")};delivery.bindDraft(false,null);delivery.bindDraft(true,null);chatConfirmedCache=[];chatPending.clear();chatLastSignature="";
   chatRevokeImageBlobUrls();chatImageUrlCache.clear();chatImageUrlRequests.clear();chatClearMediaWarmup();
   groupListSignature="";groupListLastLoaded=0;groupLastSignature="";
   if(chatActiveGroup)groupClose();
   if(chatPeer)chatShowList();
  }
  $("authEmail").hidden=!!currentUser; $("authPassword").hidden=!!currentUser;
  $("signInBtn").hidden=!!currentUser; $("signUpBtn").hidden=!!currentUser; $("signOutBtn").hidden=!currentUser;
  $("authForm").classList.toggle("signed-in",!!currentUser);
  $("authPanel").classList.toggle("is-signed-in",!!currentUser);
  $("accountUsernameSection").hidden=!currentUser;
  if(currentUser&&document.body.dataset.activePage==="settings")chatLoadMyUsername();
  $("enableNotificationsBtn").hidden = !currentUser;
  $("resetNotificationsBtn").hidden = !currentUser;
  showWelcomeAuth();
  updateCloudSyncSummary();
  if(currentUser){if(document.body.dataset.activePage==="chat"){if(chatMode==="group"){groupShowCachedList();groupLoadList(true).catch(console.error)}else{chatShowCachedFriends();loadChatFriends().catch(console.error)}}try{await loadCloudTasks();}catch(e){console.error(e);setAuthStatus(tr("読み込み失敗：","云端读取失败：","Cloud load failed: ")+e.message);}}
  else{cloudReady=false;setAuthStatus(tr("未ログインです。タスクはこの端末に保存されます。","尚未登录。当前任务保存在本设备；登录后可同步。","Not signed in. Tasks are saved on this device; sign in to sync."))}
}
const welcomeTranslations={
 zh:{subtitlePrimary:"私人资本",subtitleSecondary:"你的个人财富管理中心",login:"登录",register:"注册",username:"用户名",usernameHint:"3–20位英文字母、数字或下划线",email:"邮箱",emailHint:"邮箱地址",password:"密码",passwordHint:"至少6位密码",submitRegister:"注册账号",footnote:"注册后可能需要先通过邮箱验证账号",invalid:"用户名需要3–20位小写字母、数字或下划线",registering:"正在注册…",signingIn:"正在登录…",nameFailed:"账号已创建，但用户名保存失败，请在聊天页面设置：",checkEmail:"注册申请已提交，请检查邮箱中的验证邮件，然后返回登录。",registerFailed:"注册失败：",loginFailed:"登录失败："},
 ja:{subtitlePrimary:"プライベート・キャピタル",subtitleSecondary:"あなた専用のプライベート・ウェルスオフィス",login:"ログイン",register:"新規登録",username:"ユーザー名",usernameHint:"英小文字・数字・_（3〜20文字）",email:"メールアドレス",emailHint:"メールアドレス",password:"パスワード",passwordHint:"6文字以上",submitRegister:"アカウント登録",footnote:"登録後、メール認証が必要な場合があります",invalid:"ユーザー名は英小文字・数字・_ の3〜20文字にしてください",registering:"登録中…",signingIn:"ログイン中…",nameFailed:"アカウントは作成されましたが、ユーザー名を保存できませんでした：",checkEmail:"登録を受け付けました。確認メールを開いてからログインしてください。",registerFailed:"登録失敗：",loginFailed:"ログイン失敗："},
 en:{subtitlePrimary:"PRIVATE CAPITAL",subtitleSecondary:"Your Personal Wealth Office",login:"Sign in",register:"Sign up",username:"Username",usernameHint:"3–20 lowercase letters, numbers or underscores",email:"Email",emailHint:"Email address",password:"Password",passwordHint:"At least 6 characters",submitRegister:"Create account",footnote:"You may need to verify your email after signing up",invalid:"Use 3–20 lowercase letters, numbers or underscores",registering:"Creating account…",signingIn:"Signing in…",nameFailed:"Account created, but username could not be saved: ",checkEmail:"Registration submitted. Check your email to verify your account, then sign in.",registerFailed:"Sign-up failed: ",loginFailed:"Sign-in failed: "}
};
function welcomeBrowserLanguage(){return uiLanguage;}
function welcomeText(key){return (welcomeTranslations[welcomeBrowserLanguage()]||welcomeTranslations.en)[key]}
function updateWelcomeLanguage(){
 const t=welcomeText;
 document.querySelector(".welcome-subtitle-primary").textContent=t("subtitlePrimary");
  document.querySelector(".welcome-subtitle-secondary").textContent=t("subtitleSecondary");
 $("welcomeLoginMode").textContent=t("login");$("welcomeRegisterMode").textContent=t("register");
 $("welcomeUsernameWrap").firstChild.textContent=t("username");
 $("welcomeUsername").placeholder=t("usernameHint");
 $("welcomeAuthForm").querySelector('label:has(#welcomeEmail)').firstChild.textContent=t("email");
 $("welcomeEmail").placeholder=t("emailHint");
 $("welcomeAuthForm").querySelector('label:has(#welcomePassword)').firstChild.textContent=t("password");
 $("welcomePassword").placeholder=t("passwordHint");
 document.querySelector(".welcome-footnote").textContent=t("footnote");
 $("welcomeSubmit").textContent=welcomeMode==="register"?t("submitRegister"):t("login");
}
let welcomeMode="login";
function showWelcomeAuth(){
 const visible=!currentUser;
 $("welcomeAuth").hidden=!visible;
 if(visible)updateWelcomeLanguage();
 document.body.classList.toggle("auth-required",visible);
}
function setWelcomeMode(mode){
 welcomeMode=mode;
 const register=mode==="register";
 $("welcomeUsernameWrap").hidden=!register;
 $("welcomeUsername").required=register;
 $("welcomePassword").autocomplete=register?"new-password":"current-password";
 $("welcomeLoginMode").classList.toggle("active",!register);
 $("welcomeRegisterMode").classList.toggle("active",register);
 $("welcomeSubmit").textContent=register?welcomeText("submitRegister"):welcomeText("login");
 $("welcomeStatus").textContent="";
}
$("welcomeLoginMode").addEventListener("click",()=>setWelcomeMode("login"));
$("welcomeRegisterMode").addEventListener("click",()=>setWelcomeMode("register"));
$("welcomeAuthForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const email=$("welcomeEmail").value.trim(),password=$("welcomePassword").value;
 const username=$("welcomeUsername").value.trim().toLowerCase();
 if(welcomeMode==="register"&&!/^[a-z0-9_]{3,20}$/.test(username)){$("welcomeStatus").textContent=welcomeText("invalid");return}
 const btn=$("welcomeSubmit");btn.disabled=true;
 $("welcomeStatus").textContent=welcomeMode==="register"?welcomeText("registering"):welcomeText("signingIn");
 try{
  if(welcomeMode==="register"){
   const {data,error}=await supabaseClient.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname,data:{username}}});
   if(error)throw error;
   if(data.session){
    currentUser=data.session.user;
    const {error:nameError}=await supabaseClient.rpc("chat_set_username",{new_username:username});
    if(nameError)$("welcomeStatus").textContent=welcomeText("nameFailed")+nameError.message;
    await refreshAuthUI();
   }else $("welcomeStatus").textContent=welcomeText("checkEmail");
  }else{
   const {error}=await supabaseClient.auth.signInWithPassword({email,password});
   if(error)throw error;
   await refreshAuthUI();
  }
 }catch(error){$("welcomeStatus").textContent=(welcomeMode==="register"?welcomeText("registerFailed"):welcomeText("loginFailed"))+error.message}
 finally{btn.disabled=false}
});
$("authForm").addEventListener("submit",async e=>{
  e.preventDefault(); const email=$("authEmail").value.trim(),password=$("authPassword").value;
  $("signInBtn").disabled=true;setAuthStatus(tr("ログイン中…","正在登录…","Signing in…"));
  try{const {error}=await supabaseClient.auth.signInWithPassword({email,password});if(error)throw error;await refreshAuthUI();}
  catch(err){setAuthStatus(tr("ログイン失敗：","登录失败：","Sign in failed: ")+err.message)}finally{$("signInBtn").disabled=false}
});
$("signUpBtn").addEventListener("click",async()=>{
  const email=$("authEmail").value.trim(),password=$("authPassword").value;
  if(!email||password.length<6){setAuthStatus(tr("メールアドレスと6文字以上のパスワードを入力してください。","请填写邮箱，并设置至少 6 位密码。","Enter an email and password of at least 6 characters."));return}
  $("signUpBtn").disabled=true;setAuthStatus(tr("アカウント作成中…","正在创建账号…","Creating account…"));
  try{const {data,error}=await supabaseClient.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;if(data.session)await refreshAuthUI();else setAuthStatus(tr("登録しました。メールの確認リンクを開いてください。","注册成功！请到邮箱点击确认链接，再回来登录。","Account created. Check your email to confirm."));}
  catch(err){setAuthStatus(tr("登録失敗：","注册失败：","Sign up failed: ")+err.message)}finally{$("signUpBtn").disabled=false}
});
$("signOutBtn").addEventListener("click",async()=>{try{if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.getRegistration();const sub=await reg?.pushManager?.getSubscription();if(sub){const {error}=await supabaseClient.from("push_subscriptions").delete().eq("endpoint",sub.endpoint).eq("user_id",currentUser.id);if(error)throw error;await sub.unsubscribe()}}}catch(error){setAuthStatus(tr("通知登録の解除に失敗：","解除推送订阅失败：","Unable to remove push subscription: ")+error.message);return}const {error}=await supabaseClient.auth.signOut();if(error)setAuthStatus(tr("ログアウト失敗：","退出失败：","Sign out failed: ")+error.message);else{currentUser=null;cloudReady=false;await refreshAuthUI()}});
supabaseClient.auth.onAuthStateChange((_event,session)=>{
 const uid=session?.user?.id||null;
 // Never mutate currentUser before refreshAuthUI can isolate the old cache.
 // Defer Supabase reads outside the synchronous auth callback.
 if(uid!==activeTaskOwnerId)setTimeout(()=>void refreshAuthUI().catch(console.error),0);
});


function urlBase64ToUint8Array(base64String){
  const padding="=".repeat((4-base64String.length%4)%4);
  const base64=(base64String+padding).replace(/-/g,"+").replace(/_/g,"/");
  const raw=atob(base64),output=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)output[i]=raw.charCodeAt(i);
  return output;
}
let pushRegistrationBusy=false;
async function registerDeviceNotifications(forceReset = false){
  const status=$("notificationStatus");
  if(pushRegistrationBusy)return;
  if(!currentUser){status.textContent=tr("先にログインしてください。","请先登录账号。","Please sign in first.");return}
  if(!("Notification" in window)||!("serviceWorker" in navigator)||!("PushManager" in window)){updatePushSupportHint();return}
  pushRegistrationBusy=true;
  const registrationUser=currentUser.id;
  const buttons=[$("enableNotificationsBtn"),$("resetNotificationsBtn")];
  buttons.forEach(button=>button.disabled=true);
  try{
    status.textContent=tr("通知の許可を確認しています…","正在检查通知权限…","Checking notification permission…");
    const permission=await Notification.requestPermission();
    if(permission!=="granted"){status.textContent=tr("通知が許可されていません。端末の設定をご確認ください。","通知未获授权，请检查设备通知设置。","Notifications are not allowed. Check device settings.");return}
    const registration=await navigator.serviceWorker.ready;
    let subscription=await registration.pushManager.getSubscription();
    const targetKey=urlBase64ToUint8Array(VAPID_PUBLIC_KEY);
    if(subscription){
      const currentKey=subscription.options?.applicationServerKey;
      const existing=currentKey?new Uint8Array(currentKey):null;
      const matches=existing&&existing.length===targetKey.length&&existing.every((byte,i)=>byte===targetKey[i]);
      if(forceReset || !matches){
        const oldEndpoint=subscription.endpoint;
        await subscription.unsubscribe();
        subscription=null;
        const {error:deleteError}=await supabaseClient.from("push_subscriptions").delete().eq("endpoint",oldEndpoint).eq("user_id",registrationUser);
        if(deleteError)console.warn("旧设备订阅记录清理失败",deleteError);
      }
    }
    if(!subscription){
      subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:urlBase64ToUint8Array(VAPID_PUBLIC_KEY)});
    }
    if(currentUser?.id!==registrationUser){await subscription.unsubscribe();return}
    const data=subscription.toJSON();
    const {error}=await supabaseClient.from("push_subscriptions").upsert({
      user_id:registrationUser,
      endpoint:data.endpoint,
      p256dh:data.keys.p256dh,
      auth:data.keys.auth
    },{onConflict:"endpoint"});
    if(error)throw error;
    status.textContent=forceReset?tr("通知を再登録しました。","通知已重新订阅。","Notifications re-registered."):tr("この端末の通知を有効にしました。","本设备通知已启用。","Notifications enabled on this device.");
  }catch(error){console.error(error);status.textContent=tr("通知の設定に失敗：","通知设置失败：","Notification setup failed: ")+error.message}
  finally{pushRegistrationBusy=false;buttons.forEach(button=>button.disabled=false)}
}
$("enableNotificationsBtn").addEventListener("click",()=>registerDeviceNotifications(false));
$("resetNotificationsBtn").addEventListener("click",()=>registerDeviceNotifications(true));
function updatePushSupportHint(){
 const status=$("notificationStatus");if(!status)return;
 if(!("Notification" in window)||!("PushManager" in window)||!("serviceWorker" in navigator)){
  status.textContent=chatText("此浏览器不支持后台推送。iPhone 请使用 Safari 添加到主屏幕后打开。","バックグラウンド通知にはホーム画面に追加したアプリが必要です。","Background push requires a supported browser; on iPhone, add the app to Home Screen.");
 }else if(Notification.permission==="denied"){
  status.textContent=chatText("通知已被系统拒绝，请在设备设置中允许通知。","通知が拒否されています。端末の設定で許可してください。","Notifications are blocked. Enable them in device settings.");
 }else if(Notification.permission==="granted"){
  status.textContent=tr("通知は許可されています。端末の登録状況を確認できます。","通知权限已开启，可检查设备订阅状态。","Notification permission granted. You can check this device subscription.");
  navigator.serviceWorker.ready.then(reg=>reg.pushManager.getSubscription()).then(sub=>{if(sub&&Notification.permission==="granted"&&status.textContent.includes(tr("通知は許可されています。","通知权限已开启","Notification permission granted").slice(0,6)))status.textContent=tr("この端末はプッシュ通知を登録済みです。","本设备已订阅推送通知。","Push notifications subscribed on this device.");}).catch(()=>{});
 }
}
navigator.serviceWorker?.addEventListener("message",event=>{
 if(event.data?.type!=="MYPLANNER_PUSH_RECEIVED")return;
 if(document.body.dataset.activePage!=="chat"||!currentUser)return;
 if(chatActiveGroup)groupScheduleRefresh();
 else if(chatPeer)loadChatMessages();
 else if(chatMode==="group")groupLoadList(true);
 else loadChatFriends();
});
window.addEventListener("pageshow",()=>{
 if(location.hash==="#chat"){
  switchPlannerPage("tasks");
  if(currentUser)chatRefreshAfterReconnect();
 }
 updatePushSupportHint();
});


function toLocalDateTimeInput(value){const d=new Date(value);if(Number.isNaN(d.getTime()))return "";const local=new Date(d.getTime()-d.getTimezoneOffset()*60000);return local.toISOString().slice(0,16)}
function repeatName(rule){return ({daily:tr("毎日","每天","Daily"),weekly:tr("毎週","每周","Weekly"),monthly:tr("毎月","每月","Monthly")})[rule]||""}
function priorityName(p){return ({high:tr("高","高","High"),medium:tr("中","中","Medium"),low:tr("低","低","Low")})[p]||"Medium"}
/* v182: Avoid rebuilding large hidden views and repeated date formatter creation. */
const uiDateFormatters=new Map();
function uiDateFormatter(locale,options){
 const key=String(locale)+"|"+JSON.stringify(options);
 let formatter=uiDateFormatters.get(key);
 if(!formatter){formatter=new Intl.DateTimeFormat(locale,options);uiDateFormatters.set(key,formatter)}
 return formatter;
}
function formatChatClock(date){
 return uiDateFormatter(undefined,{hour:"2-digit",minute:"2-digit"}).format(new Date(date));
}
function refreshPlannerDay(){const next=new Date(),key=dateKey(next);if(key===todayKey)return false;const old=todayKey;today=next;todayKey=key;if(selectedDate===old){selectedDate=key;viewMonth=new Date(next.getFullYear(),next.getMonth(),1)}return true;}
function render(){
 refreshPlannerDay();
 renderOverview();
 const page=document.body.dataset.activePage;
 if(page==="calendar")renderCalendar();
 if(page==="tasks"||page==="longterm")renderTasks();
 if(page==="longterm")renderLongTermCountdowns();
}
function renderOverview(){let count=0,done=0;for(const task of tasks){if(task.date===todayKey){count++;if(task.completed)done++}}const percent=count?Math.round(done/count*100):0;$ ("todayDate").textContent=uiDateFormatter(uiLanguage==="en"?"en-US":uiLanguage==="zh"?"zh-CN":"ja-JP",{year:"numeric",month:"long",day:"numeric",weekday:"long"}).format(today);$("totalCount").textContent=count;$("doneCount").textContent=done;$("progressText").textContent=percent+"%";$("progressBar").style.width=percent+"%"}
function renderCalendar(){const y=viewMonth.getFullYear(),m=viewMonth.getMonth();monthLabel.textContent=uiLanguage==="en"?uiDateFormatter("en-US",{month:"long",year:"numeric"}).format(new Date(y,m,1)):`${y}年${m+1}月`;const markedDates=new Set();for(const task of tasks){if(task.date)markedDates.add(task.date)}const fragment=document.createDocumentFragment();const first=new Date(y,m,1),start=new Date(y,m,1-first.getDay());const weeks=Math.ceil((first.getDay()+new Date(y,m+1,0).getDate())/7);for(let i=0;i<weeks*7;i++){const d=new Date(start);d.setDate(start.getDate()+i);const key=dateKey(d),btn=document.createElement("button");btn.type="button";btn.className="calendar-day";if(d.getMonth()!==m)btn.classList.add("muted-day");if(key===todayKey)btn.classList.add("today");if(key===selectedDate&&!showLongTerm)btn.classList.add("selected");if(markedDates.has(key))btn.classList.add("has-tasks");btn.textContent=d.getDate();btn.setAttribute("aria-label",key);btn.addEventListener("click",()=>{selectedDate=key;showLongTerm=false;render();switchPlannerPage("tasks")});fragment.appendChild(btn)}calendarGrid.replaceChildren(fragment)}
function longTermCountdown(reminderAt,completed){
 const target=new Date(reminderAt);if(Number.isNaN(target.getTime()))return "";
 const now=new Date();const startToday=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const targetDay=new Date(target.getFullYear(),target.getMonth(),target.getDate());
 const days=Math.round((Date.UTC(targetDay.getFullYear(),targetDay.getMonth(),targetDay.getDate())-Date.UTC(startToday.getFullYear(),startToday.getMonth(),startToday.getDate()))/86400000);
 if(completed)return tr("完了","已完成","Completed");
 if(days>0)return tr(`予定まであと${days}日`,`距离预定还有 ${days} 天`,`${days} day${days===1?"":"s"} until plan`);
 if(days===0)return tr("予定は今日","预定就在今天","Plan is today");
 return tr(`予定日から${-days}日経過`,`已超过预定 ${-days} 天`,`${-days} day${days===-1?"":"s"} past planned date`);
}
function longTermMidnight(value){if(!value)return null;const day=value.slice(0,10);return new Date(day+"T00:00:00").toISOString()}
function updateLongTermFormMode(){
 const isLong=showLongTerm;
 const panel=document.querySelector(".tasks-panel");if(panel)panel.classList.toggle("longterm-mode",isLong);
 const input=$("reminderInput");if(input){input.type=isLong?"date":"datetime-local";input.setAttribute("aria-label",isLong?tr("予定日","预定日期","Plan date"):tr("通知時刻","提醒时间","Reminder time"));}
 const repeat=$("repeatInput");if(repeat&&isLong)repeat.value="none";
 const field=document.querySelector(".task-field-reminder .task-field-label");if(field)field.textContent=isLong?tr("予定日（当日0時に通知）","预定日期（当天0点提醒）","Plan date (notify at midnight)"):tr("通知時刻","提醒时间","Reminder time");
 const name=taskInput;if(name)name.placeholder=isLong?tr("長期予定を入力…","添加长期预定…","Add a long-term plan..."):tr("タスクを入力…","添加一件要做的事…","Add a task...");
 if(typeof refreshReminderDisplay==="function")refreshReminderDisplay();
}
function renderLongTermCountdowns(){
 const root=$("countdownRows");if(!root)return;
 const all=tasks.filter(t=>t.date===null&&!t.completed).sort((a,b)=>(a.reminderAt?new Date(a.reminderAt).getTime():Infinity)-(b.reminderAt?new Date(b.reminderAt).getTime():Infinity));
 const displayed=all.slice(0,5);root.replaceChildren();
 $("countdownCapacity").textContent=`${Math.min(all.length,5)} / 5`;
 for(let i=0;i<5;i++){
  const task=displayed[i],row=document.createElement("div");row.className="countdown-row"+(task?"":" countdown-empty");
  const number=document.createElement("span");number.className="countdown-index";number.textContent=String(i+1).padStart(2,"0");row.append(number);
  if(task){const details=document.createElement("div");details.className="countdown-details";const name=document.createElement("strong");name.textContent=task.text;details.append(name);const sub=document.createElement("small");sub.textContent=task.reminderAt?uiDateFormatter(uiLanguage==="en"?"en-US":uiLanguage==="ja"?"ja-JP":"zh-CN",{year:"numeric",month:"short",day:"numeric"}).format(new Date(task.reminderAt)):tr("日時未設定","未设置日期","No date set");details.append(sub);row.append(details);const remaining=document.createElement("span");remaining.className="countdown-remaining";remaining.textContent=task.reminderAt?longTermCountdown(task.reminderAt,false):tr("未設定","未设日期","No date");row.append(remaining);row.addEventListener("click",()=>openEdit(task.id));row.setAttribute("role","button");row.tabIndex=0;row.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openEdit(task.id)}});}
  else{const empty=document.createElement("span");empty.className="countdown-placeholder";empty.textContent=tr("予定を追加","添加长期预定","Add a long-term plan");row.append(empty);const plus=document.createElement("span");plus.className="countdown-plus";plus.textContent="+";row.append(plus);row.setAttribute("role","button");row.tabIndex=0;const go=()=>{document.querySelector("#pageLongTerm .tasks-panel")?.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>taskInput.focus({preventScroll:true}),350)};row.addEventListener("click",go);row.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}});}
  root.append(row);
 }
 const hint=$("longTermHint");if(hint)hint.textContent=all.length>5?tr(`近い予定を5件表示中（全${all.length}件）`,`按时间显示最近5项（共${all.length}项）`,`Showing the nearest 5 of ${all.length} plans`):tr("予定をタップして編集できます。","点击倒计时项目即可编辑。","Tap a countdown to edit its plan.");
}
function renderTasks(){const source=tasks.filter(t=>showLongTerm?t.date===null:t.date===selectedDate),visible=source.filter(t=>filter==="all"||(filter==="active"?!t.completed:t.completed));selectedDateTitle.textContent=showLongTerm?tr("長期予定","长期预定","Long-term Plans"):tr("予定","预定","Plans");$("taskCountLabel").textContent=tr(`${visible.length} 件`,`${visible.length} 项`,`${visible.length} tasks`);const taskFragment=document.createDocumentFragment();emptyState.hidden=visible.length>0;if(!visible.length){emptyState.querySelector("strong").textContent=filter==="all"?tr("タスクはまだありません","这里还很空","No tasks yet"):tr("該当するタスクはありません","没有符合条件的任务","No matching tasks");emptyState.querySelector("p").textContent=filter==="all"?tr("タスクを追加してみましょう","添加一项任务，开始安排吧。","Add a task to get started"):tr("フィルターを変更してください","试试切换筛选条件。","Try another filter")}const rank={high:0,medium:1,low:2};visible.sort((a,b)=>Number(a.completed)-Number(b.completed)||rank[a.priority]-rank[b.priority]);
const signature=JSON.stringify([showLongTerm,selectedDate,filter,uiLanguage,todayKey,visible.map(t=>[t.id,t.text,t.date,t.completed,t.priority,t.reminderAt,t.repeat])]);
if(taskList.dataset.renderSignature===signature&&taskList.children.length===visible.length)return;
taskList.dataset.renderSignature=signature;
visible.forEach(task=>{const li=document.createElement("li");li.dataset.taskId=String(task.id);li.className="task-item"+(task.completed?" completed":"");const check=document.createElement("input");check.type="checkbox";check.className="task-check";check.checked=task.completed;check.setAttribute("aria-label",tr("完了にする","标记完成","Mark complete"));/* Task actions are delegated once on #taskList instead of per row. */const text=document.createElement("span");text.className="task-text";text.textContent=task.text;const badge=document.createElement("span");badge.className=`priority priority-${task.priority}`;badge.textContent=priorityName(task.priority);const reminder=document.createElement("span");reminder.className="task-reminder";reminder.textContent=task.reminderAt?"⏰ "+uiDateFormatter(uiLanguage==="en"?"en-US":uiLanguage==="ja"?"ja-JP":"zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(task.reminderAt))+(task.repeat&&task.repeat!=="none"?" · "+repeatName(task.repeat):""):"";const actions=document.createElement("div");actions.className="task-actions";const edit=document.createElement("button");edit.type="button";edit.className="task-action";edit.textContent=tr("編集","编辑","Edit");/* Delegated once, no per-item closure. */const del=document.createElement("button");del.type="button";del.className="task-action";del.textContent=tr("削除","删除","Delete");/* Delegated once, no per-item closure. */actions.append(edit,del);li.append(check,text,badge);if(showLongTerm&&task.reminderAt){const countdown=document.createElement("span");countdown.className="task-countdown";countdown.textContent=longTermCountdown(task.reminderAt,task.completed);li.append(countdown)}if(task.reminderAt)li.append(reminder);li.append(actions);taskFragment.appendChild(li)});taskList.replaceChildren(taskFragment)}
taskList.addEventListener("change",event=>{
 const check=event.target.closest(".task-check");
 if(!check)return;
 const id=check.closest(".task-item")?.dataset.taskId;
 const task=tasks.find(t=>String(t.id)===id);
 if(!task)return;
 task.completed=check.checked;if(!saveTasks())return;renderOverview();renderTasks();
 if(showLongTerm)renderLongTermCountdowns();
});
taskList.addEventListener("click",event=>{
 const button=event.target.closest(".task-action");
 if(!button)return;
 const row=button.closest(".task-item");
 if(!row)return;
 const id=row.dataset.taskId;
 if(button===row.querySelector(".task-action"))openEdit(id);
 else deleteTask(id);
});
taskForm.addEventListener("submit",e=>{e.preventDefault();refreshPlannerDay();const text=taskInput.value.trim();if(!text)return;if(showLongTerm&&!$("reminderInput").value){alert(tr("予定日を選択してください。","请选择预定日期。","Choose a plan date."));return;}if($("repeatInput").value!=="none"&&!$("reminderInput").value){alert(tr("繰り返し通知には日時が必要です。","重复提醒必须设置提醒时间","Choose a reminder time for recurring tasks."));return;}tasks.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),text,date:showLongTerm?null:selectedDate,completed:false,priority:priorityInput.value,reminderAt:$("reminderInput").value?(showLongTerm?longTermMidnight($("reminderInput").value):new Date($("reminderInput").value).toISOString()):null,repeat:$("repeatInput").value});if(!saveTasks())return;taskInput.value="";priorityInput.value="medium";$("reminderInput").value="";$("repeatInput").value="none";taskInput.focus();render();updateLongTermFormMode()});
function confirmDeleteDialog(){
 return new Promise(resolve=>{
  const dialog=$("deleteDialog");
  $("deleteDialogTitle").textContent=tr("このタスクを削除しますか？","确定删除这项任务吗？","Delete this task?");
  $("cancelDelete").textContent=tr("キャンセル","取消","Cancel");
  $("confirmDelete").textContent=tr("削除","删除","Delete");
  const finish=answer=>{dialog.close();resolve(answer)};
  $("cancelDelete").onclick=()=>finish(false);
  $("confirmDelete").onclick=()=>finish(true);
  dialog.oncancel=e=>{e.preventDefault();finish(false)};
  dialog.showModal();
 });
}
async function deleteTask(id){const uid=activeTaskOwnerId;if(!await confirmDeleteDialog()||uid!==activeTaskOwnerId)return;tasks=tasks.filter(t=>String(t.id)!==String(id));if(saveTasks())render()}
function refreshEditDateDisplays(){
  const date=$("editDate").value;
  const reminder=$("editReminder").value;
  $("editDateDisplay").textContent=date?date.replace(/-/g,"/"):"—";
  $("editReminderDisplay").textContent=reminder?reminder.slice(0,16).replace(/-/g,"/").replace("T"," "):"—";
}
$("editDate").addEventListener("input",refreshEditDateDisplays);
$("editDate").addEventListener("change",refreshEditDateDisplays);
$("editReminder").addEventListener("input",refreshEditDateDisplays);
$("editReminder").addEventListener("change",refreshEditDateDisplays);
function openEdit(id){const task=tasks.find(t=>String(t.id)===String(id));if(!task)return;editingId=task.id;taskEditBase={...task};const isLong=task.date===null;editDialog.classList.toggle("longterm-edit",isLong);$("editReminder").type=isLong?"date":"datetime-local";$("editText").value=task.text;$("editDate").value=task.date||"";$("editPriority").value=task.priority;$("editReminder").value=task.reminderAt?(isLong?toLocalDateTimeInput(task.reminderAt).slice(0,10):toLocalDateTimeInput(task.reminderAt)):"";$("editRepeat").value=task.repeat||"none";refreshEditDateDisplays();const lbl=document.querySelector('label:has(#editReminder) > span:first-child');if(lbl)lbl.textContent=isLong?tr("予定日（当日0時に通知）","预定日期（当天0点提醒）","Plan date (midnight notification)"):tr("通知日時","提醒时间","Reminder date & time");editDialog.showModal()}
$("editForm").addEventListener("submit",e=>{e.preventDefault();const task=tasks.find(t=>t.id===editingId);if(!task)return;if($("editRepeat").value!=="none"&&!$("editReminder").value){alert(tr("繰り返し通知には日時が必要です。","重复提醒必须设置提醒时间","Choose a reminder time for recurring tasks."));return;}if(!$("editText").value.trim()||(!$("editDate").value&&!$("editReminder").value)){alert(tr("内容と予定日を確認してください。","请填写内容和长期预定日期。","Enter a title and a date for long-term plans."));return;}task.text=$("editText").value.trim();task.date=$("editDate").value||null;task.priority=$("editPriority").value;task.reminderAt=$("editReminder").value?(task.date===null?longTermMidnight($("editReminder").value):new Date($("editReminder").value).toISOString()):null;task.repeat=$("editRepeat").value;if(!saveTasks(taskEditBase))return;taskEditBase=null;editDialog.close();showLongTerm=task.date===null;if(task.date)selectedDate=task.date;render();updateLongTermFormMode()});
function closeEdit(){editDialog.close();editingId=null;taskEditBase=null}$("closeDialog").addEventListener("click",closeEdit);$("cancelEdit").addEventListener("click",closeEdit);
$("prevMonth").addEventListener("click",()=>{viewMonth.setMonth(viewMonth.getMonth()-1);renderCalendar()});$("nextMonth").addEventListener("click",()=>{viewMonth.setMonth(viewMonth.getMonth()+1);renderCalendar()});$("taskTabs").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;filter=btn.dataset.filter;updateTabs();renderTasks()});function updateTabs(){document.querySelectorAll("#taskTabs [data-filter]").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter))}
if("serviceWorker"in navigator&&location.protocol!=="file:")window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js?v=454",{updateViaCache:"none"}).catch(console.error));

$("languageSelect").addEventListener("change",e=>{
 languagePreference=e.target.value;
 localStorage.setItem(UI_LANG_KEY,languagePreference);
 uiLanguage=languagePreference==="auto"?detectBrowserLanguage():languagePreference;
 applyLanguage();
});
document.querySelectorAll(".bilingual").forEach(el=>{const small=el.querySelector("small");if(small){el.dataset.ja=el.firstChild?.textContent||"";el.dataset.zh=small.textContent;}});
applyLanguage();refreshAuthUI();

/* v21: multi-page shell. Existing task/auth nodes are moved, never recreated. */
function switchPlannerPage(page){
 if(refreshPlannerDay())render();
 if(document.body.dataset.activePage===page)return;
 if(!["tasks","finance","settings"].includes(page))page="finance";
 document.querySelectorAll(".app-page").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
 document.querySelectorAll(".bottom-tabs .tab").forEach(el=>el.classList.toggle("active",el.dataset.finPane ? page==="finance" && el.dataset.finPane==="overview" : el.dataset.target===page));
 document.body.dataset.activePage=page;
 document.body.classList.toggle("chat-open",page==="chat"&&!!(chatPeer||chatActiveGroup));
 if(page==="longterm"||page==="tasks"){
  showLongTerm=page==="longterm";
  const panel=document.querySelector(".tasks-panel");
  const destination=$(page==="longterm"?"pageLongTerm":"pageTasks");
  if(panel&&destination){if(page==="longterm"){const countdown=destination.querySelector(".countdown-panel");if(countdown)destination.insertBefore(panel,countdown);else destination.append(panel);}else destination.append(panel);}
  filter="all";updateTabs();renderTasks();if(page==="longterm")renderLongTermCountdowns();
  updateLongTermFormMode();
 }
 if(page==="calendar")renderCalendar();
 if(page==="finance"){
  const financeRoot=$("financeRoot"),destination=$("pageFinance");
  if(financeRoot&&destination&&financeRoot.parentElement!==destination)destination.append(financeRoot);
  window.MyPlannerFinance?.render();
 }

 if(page==="chat"){if(!chatPeer&&!chatActiveGroup){if(chatMode==="group")groupShowCachedList();else chatShowCachedFriends()}if(chatActiveGroup){if(Date.now()-groupMessageLastFetched>2500)groupLoadMessages()}else if(chatPeer){loadChatMessages();chatMarkRead()}else if(chatMode==="group")groupLoadList();else if(Date.now()-chatFriendsLastLoaded>9500)loadChatFriends();}
 window.scrollTo({top:0,behavior:"instant"});
}
function updatePlannerTabLanguage(){
  const labels={zh:["总览","账户","投资","现金流"],ja:["概要","口座","投資","収支"],en:["Overview","Accounts","Invest","Cash flow"]}[uiLanguage];
  ["tabOverviewLabel","tabAccountsLabel","tabInvestLabel","tabCashflowLabel"].forEach((id,i)=>{const el=$(id);if(el)el.textContent=labels[i]});
 const title=$("settingsTitle");if(title)title.textContent=({zh:"设置",ja:"設定",en:"Settings"}[uiLanguage]);
 window.MyPlannerFinance?.setLanguage(uiLanguage);
 updateChatLanguage();
}
function initPlannerPages(){
 const main=$("appMain"),overview=main.querySelector(".overview"),grid=main.querySelector(".main-grid");
 const calendar=grid?.querySelector(".calendar-panel"),taskPanel=grid?.querySelector(".tasks-panel");
 if(!overview||!calendar||!taskPanel)return;
 $("pageTasks").append(overview,taskPanel);
 $("pageCalendar").append(calendar);
 $("pageSettings").append($("authPanel"));
 grid.remove();
 document.querySelectorAll(".bottom-tabs .tab").forEach(btn=>btn.addEventListener("click",()=>switchPlannerPage(btn.dataset.target)));
 const picker=$("languageSelect");if(picker)picker.addEventListener("change",()=>queueMicrotask(updatePlannerTabLanguage));
 updatePlannerTabLanguage();
 document.addEventListener("click",event=>{
  if(event.target.closest("[data-open-settings]")){event.preventDefault();switchPlannerPage("settings");}
  if(event.target.closest("#backToWealth")){event.preventDefault();switchPlannerPage("finance");}
 });
 switchPlannerPage("finance");
}
// Initialize the page shell after chat state and event handlers have been declared.

/* v23: keep native iOS date picker functional, render centered text ourselves */
function refreshReminderDisplay(){
 const input=$("reminderInput"),label=$("reminderDisplay");if(!input||!label)return;
 if(!input.value){label.textContent=showLongTerm?tr("予定日を選択","选择预定日期","Select plan date"):tr("日時を選択","选择提醒时间","Select date & time");return}
 const d=new Date(input.type==="date"?input.value+"T00:00:00":input.value);
 if(Number.isNaN(d.getTime())){label.textContent=input.value;return}
 const locale=uiLanguage==="ja"?"ja-JP":uiLanguage==="zh"?"zh-CN":"en-US";
 label.textContent=new Intl.DateTimeFormat(locale,showLongTerm?{year:"numeric",month:"numeric",day:"numeric"}:{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}).format(d);
}
$("reminderInput")?.addEventListener("input",refreshReminderDisplay);
$("reminderInput")?.addEventListener("change",refreshReminderDisplay);
$("languageSelect")?.addEventListener("change",()=>queueMicrotask(refreshReminderDisplay));
document.querySelector("#taskForm")?.addEventListener("submit",()=>queueMicrotask(refreshReminderDisplay));
refreshReminderDisplay();

/* SOVEREIGN Chat V1. Requires the chat database SQL before use. */
let chatPeer=null,chatSubscription=null,chatRefreshBusy=false,chatLastSignature="",chatReloadQueued=false;
let chatConfirmedCache=[],chatCachePeer=null;
let chatReadBusy=false,chatReadLastId=null;
let chatAutoScrollUntil=0;
function chatSessionKey(peer){return "myplanner-chat-cache-"+currentUser.id+"-"+peer}
const PRIVATE_CHAT_CACHE_TTL=24*60*60*1000;
function chatRestoreSnapshot(peer){
 try{
  const key=chatSessionKey(peer);
  let saved=JSON.parse(sessionStorage.getItem(key)||"null");
  if(!Array.isArray(saved)){
   const disk=JSON.parse(localStorage.getItem(key)||"null");
   saved=Array.isArray(disk?.items)&&Date.now()-Number(disk.savedAt||0)<PRIVATE_CHAT_CACHE_TTL?disk.items:[];
  }
  return saved.filter(m=>m&&typeof m.id!=="undefined"&&typeof m.body==="string").slice(-80);
 }catch{return []}
}
function chatSaveSnapshot(peer,items){
 if(!currentUser||!peer)return;
 const key=chatSessionKey(peer);
 const safe=items.slice(-80).filter(m=>m&&typeof m.id!=="undefined"&&typeof m.body==="string").map(m=>{
  const {photoUrl,...record}=m;
  return record;
 });
 try{sessionStorage.setItem(key,JSON.stringify(safe))}catch{}
 try{localStorage.setItem(key,JSON.stringify({savedAt:Date.now(),items:safe.slice(-50)}))}catch{}
}

function chatScrollToLatest(){const root=$("chatMessages");if(!root)return;root.scrollTop=root.scrollHeight;requestAnimationFrame(()=>{if(root.isConnected)root.scrollTop=root.scrollHeight})}
let chatLastFetchAt=0;
const chatPending=new Map();
function chatText(zh,ja,en){return tr(ja,zh,en)}
function updateChatLanguage(){
 // Translate controls already rendered inside an open group panel without reloading its data.
 const translateExisting=(rootId,pairs)=>{
  const root=$(rootId);if(!root)return;
  root.querySelectorAll("button,small,label").forEach(el=>{
   if(el.children.length)return;
   const value=(el.textContent||"").trim();
   const pair=pairs.find(p=>p.includes(value));
   if(pair)el.textContent=pair[uiLanguage==="zh"?0:uiLanguage==="ja"?1:2];
  });
 };
 translateExisting("chatGroupMembersPanel",[
  ["修改群名称","グループ名を変更","Rename group"],
  ["备注","メモ","Remark"],["移除","削除","Remove"],
  ["关闭","閉じる","Close"],["退出群聊","グループを退出","Leave group"],
  ["解散群聊","グループを解散","Disband group"]
 ]);
 translateExisting("chatGroupInvitePanel",[
  ["复制","コピー","Copy"],["分享邀请码","招待コードを共有","Share invite code"],
  ["关闭","閉じる","Close"],["已在群里","参加済み","Already joined"],
  ["添加","追加","Add"],["正在加载好友…","友達を読み込み中…","Loading friends..."]
 ]);

 const status=$("chatStatus");
 if(status?.dataset?.friendsSyncedCount!==undefined&&status.dataset.friendsSyncedCount!==""){
  const n=status.dataset.friendsSyncedCount;
  status.textContent=chatText("好友列表已同步（"+n+"）","友達一覧を同期しました（"+n+"）","Friends synced ("+n+")");
 }
 if(chatMode==="group"){
  const list=$("chatGroups");
  if(list?.children.length){
   list.querySelectorAll(".chat-friend").forEach(btn=>{
    const hint=btn.querySelector(".chat-friend-info small");
    if(hint&&["暂无消息","メッセージなし","No messages yet","点击进入群聊","タップしてグループを開く","Open group chat"].includes(hint.textContent.trim()))hint.textContent=chatText("暂无消息","メッセージなし","No messages yet");
    const avatar=btn.querySelector(".chat-list-avatar");
    if(avatar)avatar.textContent=chatText("群","グ","G");
   });
   const empty=list.querySelector(".chat-group-empty");
   if(empty)empty.textContent=chatText("还没有群聊，创建或加入一个吧","グループはまだありません。作成または参加してください","No groups yet. Create or join one.");
  }
 }
 const labels={chatTitle:["チャット","聊天","Chats"],chatAddFriend:["友達を追加","添加好友","Add Friend"]};
 for(const [id,values] of Object.entries(labels)){const el=$(id);if(el)el.textContent=values[uiLanguage==="ja"?0:uiLanguage==="zh"?1:2]}
 $("chatFriendCode").placeholder=chatText("粘贴好友的邀请码","友達のコードを貼り付け","Paste friend code");
 $("accountUsernameHeading").textContent=chatText("账号","アカウント","Account");
 $("accountUsernameHint").textContent=chatText("设置或修改用户名","ユーザー名を設定・変更","Set or change your username");
 $("accountUsernameLabel").textContent=chatText("用户名","ユーザー名","Username");
 $("accountMyUsername").placeholder=chatText("例如 planner123","例: planner123","e.g. planner123");
 $("accountSaveUsername").textContent=chatText("保存","保存","Save");
 $("chatSearchUsername").placeholder=chatText("输入好友用户名","友達のユーザー名","Friend username");
 $("chatSearchUser").textContent=chatText("搜索","検索","Search");
 $("chatCopyCode").textContent=chatText("复制我的邀请码","自分のコードをコピー","Copy my code");
 $("chatShareCode").textContent=chatText("分享","共有","Share");
 $("chatPasteCode").textContent=chatText("粘贴","貼り付け","Paste");
 $("chatInviteSection").querySelector(".chat-invite-heading").textContent=chatText("添加好友","友達を追加","Add friend");
 const invite=$("chatInviteSection");
 const searchLabel=invite.querySelector('label[for="chatSearchUsername"]');
 if(searchLabel)searchLabel.textContent=chatText("搜索好友用户名","友達のユーザー名を検索","Search friend username");
 $("chatAddFriend").textContent=chatText("添加好友","友達を追加","Add friend");
 $("chatToggleAdd").setAttribute("aria-label",chatMode==="group"?chatText("创建或加入群聊","グループを作成・参加","Create or join a group"):chatText("添加好友","友達を追加","Add friend"));
 $("chatGroupBack").setAttribute("aria-label",chatText("返回","戻る","Back"));
 $("chatBack").setAttribute("aria-label",chatText("返回","戻る","Back"));
 const groupToolsTitle=$("chatGroupToolsTitle");
 if(groupToolsTitle)groupToolsTitle.textContent=chatText("新建或加入群聊","グループの作成・参加","Create or join a group");

 const listSearch=$("chatListSearchInput");
 if(listSearch){listSearch.placeholder=chatText("搜索好友或群聊","友達やグループを検索","Search friends or groups");listSearch.setAttribute("aria-label",listSearch.placeholder)}
 const listClear=$("chatListSearchClear");
 if(listClear)listClear.setAttribute("aria-label",chatText("清除搜索","検索をクリア","Clear search"));
 const listEmpty=$("chatListSearchEmpty");
 if(listEmpty)listEmpty.textContent=chatText("没有匹配的聊天","一致するチャットはありません","No matching chats");
 $("chatPrivateMode").textContent=chatText("好友","友だち","Friends");
 $("chatGroupMode").textContent=chatText("群聊","グループ","Groups");
 $("chatGroupName").placeholder=chatText("群名称","グループ名","Group name");
 $("chatCreateGroup").textContent=chatText("创建群聊","グループを作成","Create group");
 $("chatGroupJoinCode").placeholder=chatText("群邀请码","グループ招待コード","Group invite code");
 $("chatJoinGroup").textContent=chatText("加入群聊","グループに参加","Join group");
 $("chatGroupInvite").textContent=chatText("邀请","招待","Invite");
 $("chatGroupInviteHeading").textContent=chatText("邀请成员","メンバーを招待","Invite members");
 $("chatGroupInviteHint").textContent=chatText("复制邀请码发送给好友，好友可用邀请码加入群聊。","招待コードを共有してください","Share the code so friends can join.");
 $("chatGroupCopyInvite").textContent=chatText("复制","コピー","Copy");
 $("chatGroupShareInvite").textContent=chatText("分享邀请码","招待コードを共有","Share invite code");
 $("chatGroupInviteClose").textContent=chatText("关闭","閉じる","Close");
 $("chatGroupFriendInviteTitle").textContent=chatText("从我的好友中添加","友達から追加","Add from my friends");
 $("chatGroupManage").textContent=chatText("成员","メンバー","Members");
 $("chatGroupMembersTitle").textContent=chatText("群成员","グループメンバー","Group members");
 $("chatGroupAddUsername").placeholder=chatText("输入用户名","ユーザー名を入力","Enter username");
 $("chatGroupAddByUsername").textContent=chatText("添加成员","メンバーを追加","Add member");
 $("chatGroupLeave").textContent=chatText("退出群聊","グループを退出","Leave group");
 $("chatGroupDisband").textContent=chatText("解散群聊","グループを解散","Disband group");
 $("chatGroupMessageInput").placeholder=chatText("输入群消息…","グループメッセージ…","Group message...");
 $("chatGroupSendForm").querySelector("button").textContent=chatText("发送","送信","Send");
 $("chatTitle").textContent=chatText("聊天","チャット","Chats");
 $("chatMessageInput").placeholder=chatText("输入消息…","メッセージを入力…","Type a message...");
 $("chatSendForm").querySelector("button").textContent=chatText("发送","送信","Send");
 window.chatRefreshListHeader?.();window.refreshLineChatNavigation?.();
}
function chatStatus(message){const status=$("chatStatus");if(status.textContent!==message)status.textContent=message;if(!/^(好友列表已同步|友達一覧を同期しました|Friends synced)/.test(message))delete status.dataset.friendsSyncedCount}
function chatError(error){chatStatus(error?.message||String(error))}
function chatShowList(){delivery.closePhotos();delivery.bindDraft(false,null);chatReplyTarget=null;chatUpdateReplyPreview();if(chatActiveGroup)groupClose();const leaving=chatPeer;document.body.classList.remove("chat-open");chatConfirmedCache=[];chatCachePeer=null;chatReadLastId=null;chatLastSignature="";chatPeer=null;$("chatConversation").hidden=true;$("chatFriends").hidden=false;chatStopRealtime();if(leaving){chatFriendsLastLoaded=0;queueMicrotask(()=>void loadChatFriends())}}
let chatRecallChannel=null;
function chatRecallTopic(a,b){return "chat-recall-"+[a,b].sort().join("-")}
function chatStopRealtime(){
 if(chatSubscription){supabaseClient.removeChannel(chatSubscription);chatSubscription=null}
 if(chatRecallChannel){supabaseClient.removeChannel(chatRecallChannel);chatRecallChannel=null}
}
async function chatBroadcastRecall(peer,id){
 if(!currentUser)return;
 const topic=chatRecallTopic(currentUser.id,peer);
 const channel=chatRecallChannel?.topic===topic?chatRecallChannel:supabaseClient.channel(topic);
 try{
  if(channel!==chatRecallChannel)await new Promise(resolve=>{channel.subscribe(status=>{if(status==="SUBSCRIBED"||status==="CHANNEL_ERROR"||status==="TIMED_OUT")resolve()})});
  await channel.send({type:"broadcast",event:"message-recalled",payload:{id:String(id),sender:currentUser.id,recipient:peer}});
 }catch(error){console.warn("Recall broadcast unavailable; fallback sync remains active",error)}
 finally{if(channel!==chatRecallChannel)supabaseClient.removeChannel(channel)}
}
let chatFriendsRequestId=0;
let chatFriendsLoading=false;
let chatFriendsLastLoaded=0;
const CHAT_FRIEND_CACHE_KEY="myplanner-friends-v1";
const CHAT_PIN_KEY="myplanner-chat-pins-v1";
function chatPinnedPeers(){
 try{const saved=JSON.parse(localStorage.getItem(CHAT_PIN_KEY)||"{}");return Array.isArray(saved[currentUser?.id])?saved[currentUser.id]:[]}catch{return []}
}
function chatTogglePin(id){
 if(!currentUser)return;
 let saved={};try{saved=JSON.parse(localStorage.getItem(CHAT_PIN_KEY)||"{}")||{}}catch{}
 const pinned=new Set(chatPinnedPeers());
 if(pinned.has(id))pinned.delete(id);else pinned.add(id);
 saved[currentUser.id]=[...pinned];
 try{localStorage.setItem(CHAT_PIN_KEY,JSON.stringify(saved))}catch(error){console.warn("Chat pin preference could not be saved",error)}
 const root=$("chatFriends");
 if(root&&!chatPeer){
  const rows=[...root.querySelectorAll(".chat-friend[data-peer-id]")];
  rows.sort((a,b)=>Number(pinned.has(b.dataset.peerId))-Number(pinned.has(a.dataset.peerId))||Number(a.dataset.originalOrder)-Number(b.dataset.originalOrder));
  rows.forEach(row=>{root.append(row);const pin=row.querySelector(".chat-pin-button");if(pin){const isPinned=pinned.has(row.dataset.peerId);pin.textContent=isPinned?"★":"☆";pin.setAttribute("aria-pressed",String(isPinned));pin.title=isPinned?chatText("取消置顶","ピン留めを解除","Unpin chat"):chatText("置顶聊天","チャットをピン留め","Pin chat");}});
 }
}
function chatAddPinControl(row,id,order){
 row.dataset.peerId=id;row.dataset.originalOrder=String(order);
 const pinned=chatPinnedPeers().includes(id);
 const pin=document.createElement("span");pin.className="chat-pin-button";pin.textContent=pinned?"★":"☆";
 pin.setAttribute("role","button");pin.setAttribute("tabindex","0");pin.setAttribute("aria-pressed",String(pinned));
 pin.title=pinned?chatText("取消置顶","ピン留めを解除","Unpin chat"):chatText("置顶聊天","チャットをピン留め","Pin chat");
 pin.setAttribute("aria-label",pin.title);
 const toggle=e=>{e.preventDefault();e.stopPropagation();chatTogglePin(id)};
 pin.addEventListener("click",toggle);
 pin.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){toggle(e)}});
 row.append(pin);
}

/* v191: language-neutral cached preview migration. */
function chatLocalizedFriendPreview(value,mine){
 let raw=String(value||"");
 const pattern=/^(?:Me:\s*|我：|私：)/;
 const hadOwn=pattern.test(raw);
 raw=raw.replace(pattern,"");
 if(/^📷 (?:照片|写真|Photo)$/.test(raw))raw=chatText("📷 照片","📷 写真","📷 Photo");
 return (mine===true||(mine===undefined&&hadOwn)?chatText("我：","私：","Me: "):"")+raw;
}
function chatShowCachedFriends(){
 if(!currentUser||chatPeer)return;
 try{
  const raw=localStorage.getItem(CHAT_FRIEND_CACHE_KEY);
  if(!raw)return;
  const saved=JSON.parse(raw);
  if(saved.userId!==currentUser.id||!Array.isArray(saved.friends))return;
  const root=$("chatFriends");
  if(root.children.length)return;
  const fragment=document.createDocumentFragment();
  const pinnedFriends=new Set(chatPinnedPeers());
  const orderedFriends=[...saved.friends].sort((a,b)=>Number(pinnedFriends.has(b.id))-Number(pinnedFriends.has(a.id)));
  for(const [order,friend] of orderedFriends.entries()){
   if(typeof friend.id!=="string"||typeof friend.name!=="string")continue;
   const btn=document.createElement("button");btn.type="button";btn.className="chat-friend";btn.dataset.peerId=friend.id;
   const avatar=document.createElement("span");avatar.className="chat-list-avatar";avatar.textContent=((chatRemarkFor(friend.id)||friend.name).trim()[0]||"?").toUpperCase();
   const content=document.createElement("span");content.className="chat-friend-info";
   const title=document.createElement("strong");title.textContent=chatRemarkFor(friend.id)||friend.name;
   const subtitle=document.createElement("small");subtitle.textContent=chatLocalizedFriendPreview(friend.preview||chatText("开始聊天","チャットを始める","Start chatting"),friend.previewMine);if(friend.previewMine!==undefined)subtitle.dataset.previewMine=friend.previewMine?"true":"false";
   content.append(title,subtitle);
   const meta=document.createElement("span");meta.className="chat-friend-meta";
   if(friend.time){const when=document.createElement("small");when.textContent=friend.time;meta.append(when)}
   btn.append(avatar,content,meta);chatAddPinControl(btn,friend.id,order);btn.addEventListener("click",()=>openChat(friend.id,friend.name));fragment.append(btn);
  }
  if(!chatPeer)root.replaceChildren(fragment);
 }catch(error){console.warn("Cached friends unavailable",error)}
}
async function loadChatFriends(){
 if(chatPeer||chatMode==="group"||chatActiveGroup||chatFriendsLoading||!currentUser)return;
 chatFriendsLoading=true;
 const requestId=++chatFriendsRequestId;
 try{
 // Reuse the authenticated session already loaded by the app; avoid an extra network request on every chat visit.
 const verifiedUser=currentUser;
 updateChatLanguage();
 if(verifiedUser)chatShowCachedFriends();
 if(!currentUser){$("chatIdentity").textContent=chatText("请先到设置登录账号。","設定からログインしてください。","Sign in from Settings first.");$("chatFriends").replaceChildren();$("chatAddFriend").disabled=true;return}
 $("chatAddFriend").disabled=false;
 $("chatIdentity").textContent=chatText("我的邀请码：","自分の招待コード：","My invite code: ")+currentUser.id;
 const {data,error}=await supabaseClient.from("chat_friends").select("user_a,user_b,created_at").or("user_a.eq."+currentUser.id+",user_b.eq."+currentUser.id).order("created_at",{ascending:false});
 if(error){chatError(chatText("好友列表读取失败：","友達一覧の読み込みに失敗：","Failed to load friends: ")+error.message);return}
 const ids=[...new Set((data||[]).map(f=>f.user_a===currentUser.id?f.user_b:f.user_a))];
 $("chatStatus").dataset.friendsSyncedCount=String(ids.length);
 chatStatus(chatText("好友列表已同步（"+ids.length+"）","友達一覧を同期しました（"+ids.length+"）","Friends synced ("+ids.length+")"));
 const root=$("chatFriends");const fragment=document.createDocumentFragment();
 if(!ids.length){const empty=document.createElement("p");empty.className="chat-hint";empty.textContent=chatText("暂无好友。把邀请码发给朋友，或输入朋友的邀请码。","友達はまだいません。招待コードで追加できます。","No friends yet. Share or enter an invite code.");fragment.append(empty);if(requestId===chatFriendsRequestId&&!chatPeer){root.replaceChildren(fragment);root.dataset.renderSignature="empty-"+currentUser.id+"-"+uiLanguage;}try{localStorage.setItem(CHAT_FRIEND_CACHE_KEY,JSON.stringify({userId:currentUser.id,friends:[]}))}catch(error){}return}
 const {data:profiles}=await supabaseClient.from("chat_profiles").select("id,display_name").in("id",ids);
 const names=new Map((profiles||[]).map(p=>[p.id,p.display_name]));
 const {data:recent}=await supabaseClient.from("chat_messages").select("sender_id,recipient_id,body,created_at,read_at").or("sender_id.eq."+currentUser.id+",recipient_id.eq."+currentUser.id).order("created_at",{ascending:false}).limit(200);
 if(currentUser?.id!==verifiedUser.id||requestId!==chatFriendsRequestId)return;
 chatWarmRecentPrivate((recent||[]).filter(m=>ids.includes(m.sender_id===verifiedUser.id?m.recipient_id:m.sender_id)));
 const last=new Map(),unread=new Map(),idSet=new Set(ids);
 for(const m of recent||[]){
  const other=m.sender_id===currentUser.id?m.recipient_id:m.sender_id;
  if(!idSet.has(other))continue;
  if(!last.has(other))last.set(other,m);
  if(m.recipient_id===currentUser.id&&!m.read_at)unread.set(other,(unread.get(other)||0)+1);
 }
 const sorted=[...ids].sort((a,b)=>(last.get(b)?.created_at||"").localeCompare(last.get(a)?.created_at||""));
 const cachedFriends=[];
 const pinnedIds=new Set(chatPinnedPeers());
 sorted.sort((a,b)=>Number(pinnedIds.has(b))-Number(pinnedIds.has(a)));
 for(const [order,id] of sorted.entries()){
  const btn=document.createElement("button");btn.type="button";btn.className="chat-friend";btn.dataset.peerId=id;
  const name=names.get(id)||id.slice(0,8);
  const avatar=document.createElement("span");avatar.className="chat-list-avatar";avatar.textContent=((chatRemarkFor(id)||name).trim()[0]||"?").toUpperCase();
  const content=document.createElement("span");content.className="chat-friend-info";
  const title=document.createElement("strong");title.textContent=chatRemarkFor(id)||name;
  const subtitle=document.createElement("small");const m=last.get(id);
  const previewMine=!!m&&m.sender_id===currentUser.id;
  subtitle.textContent=m?(previewMine?chatText("我：","私：","Me: "):"")+(m.body.startsWith(CHAT_IMAGE_PREFIX)?chatText("📷 照片","📷 写真","📷 Photo"):chatPlainBody(m.body)):chatText("开始聊天","チャットを始める","Start chatting");
  subtitle.dataset.previewMine=previewMine?"true":"false";
  content.append(title,subtitle);
  const meta=document.createElement("span");meta.className="chat-friend-meta";
  if(m){const when=document.createElement("small");when.textContent=formatChatClock(m.created_at);meta.append(when)}
  if(unread.get(id)){const count=document.createElement("b");count.className="chat-unread";count.textContent=unread.get(id)>99?"99+":String(unread.get(id));meta.append(count)}
  btn.append(avatar,content,meta);chatAddPinControl(btn,id,order);btn.addEventListener("click",()=>openChat(id,name));fragment.append(btn);
  cachedFriends.push({id,name,preview:subtitle.textContent,previewMine,time:m?formatChatClock(m.created_at):""});
 }
 // Keep existing DOM nodes and click handlers when the refreshed list is identical.
 const signature=uiLanguage+"|"+currentUser.id+"|"+JSON.stringify(sorted.map(id=>[
  id,names.get(id)||"",chatRemarkFor(id)||"",last.get(id)?.body||"",
  last.get(id)?.created_at||"",unread.get(id)||0,pinnedIds.has(id)
 ]));
 if(requestId===chatFriendsRequestId&&!chatPeer&&root.dataset.renderSignature!==signature){
  root.replaceChildren(fragment);root.dataset.renderSignature=signature;
 }
 try{localStorage.setItem(CHAT_FRIEND_CACHE_KEY,JSON.stringify({userId:currentUser.id,friends:cachedFriends}))}catch(error){console.warn("Friend cache write failed",error)}
 }finally{chatFriendsLoading=false;chatFriendsLastLoaded=Date.now()}
}
function chatAppendRealtime(item){
 if(!currentUser||!chatPeer||!item||!(item.sender_id===chatPeer&&item.recipient_id===currentUser.id||item.sender_id===currentUser.id&&item.recipient_id===chatPeer))return;
 if(chatCachePeer!==chatPeer){chatCachePeer=chatPeer;chatConfirmedCache=[]}
 const rows=new Map(chatConfirmedCache.map(m=>[String(m.id),m]));rows.set(String(item.id),item);
 chatConfirmedCache=orderedChatRows([...rows.values()]);
 chatLastSignature="";chatRenderMessages();
}
function chatUpdatePeerHeader(id,name){
 const title=$("chatPeerName"),subtitle=$("chatPeerSub");
 const original=String(name||title?.dataset.originalName||"").trim();
 const remark=chatRemarkFor(id);
 const display=remark||original||id.slice(0,8);
 title.dataset.originalName=original;
 title.textContent=display;
 if(subtitle){subtitle.textContent=remark&&original&&remark!==original?original:"";subtitle.hidden=!subtitle.textContent;}
 const avatar=$("chatConversation")?.querySelector(".chat-peer-avatar");
 if(avatar)avatar.textContent=display.trim().slice(0,1)||"?";
}
// v268: expandable history window, fetched in server-sized pages.
// v269: fetch only the recent window on polling; older pages are fetched on demand.
let olderPrivate=[],olderGroup=[],groupConfirmedItems=[],privateHistoryMore=false,groupHistoryMore=false,historyBusy=false,privateHistoryExpanded=false,groupHistoryExpanded=false;
function compareChatId(a,b){const x=String(a),y=String(b);if(/^\d+$/.test(x)&&/^\d+$/.test(y)){const i=BigInt(x),j=BigInt(y);return i<j?-1:i>j?1:0}return x.localeCompare(y)}
function compareChatTime(a,b){const x=Date.parse(a),y=Date.parse(b);if(x!==y)return x-y;const part=s=>(String(s).match(/\.(\d+)/)?.[1]||"").padEnd(6,"0").slice(0,6);return part(a).localeCompare(part(b))}
function orderedChatRows(rows){return [...new Map(rows.map(m=>[String(m.id),m])).values()].sort((a,b)=>compareChatTime(a.created_at,b.created_at)||compareChatId(a.id,b.id))}
function messageQuery(group,uid,peer){
 const q=supabaseClient.from(group?"chat_group_messages":"chat_messages").select(group?"id,sender_id,body,created_at":"id,sender_id,recipient_id,body,created_at,read_at");
 return group?q.eq("group_id",peer):q.or("and(sender_id.eq."+uid+",recipient_id.eq."+peer+"),and(sender_id.eq."+peer+",recipient_id.eq."+uid+")");
}
async function fetchMessageWindow(makeQuery,count){
 const {data,error}=await makeQuery().order("created_at",{ascending:false}).order("id",{ascending:false}).limit(count+1);
 if(error)throw error;return {data:(data||[]).slice(0,count),more:(data||[]).length>count};
}
function historyButton(group){
 const id=group?"chatGroupOlder":"chatOlder",root=$(group?"chatGroupMessages":"chatMessages");
 let b=$(id);
 if(!b){b=document.createElement("button");b.id=id;b.type="button";b.className="button button-ghost chat-history-older";b.style.cssText="flex:0 0 auto;align-self:center;min-height:28px;padding:3px 12px;font-size:12px;margin:3px 0";root.before(b);b.addEventListener("click",()=>void loadOlderMessages(group))}
 b.textContent=tr("以前のメッセージを読み込む","加载更早的消息","Load earlier messages");return b;
}
async function loadOlderMessages(group){
 if(historyBusy)return;const uid=currentUser?.id,peer=group?chatActiveGroup?.id:chatPeer;
 const items=group?groupConfirmedItems:chatConfirmedCache,first=items[0],root=$(group?"chatGroupMessages":"chatMessages"),b=historyButton(group);
 if(!uid||!peer||!first)return;
 const generation=delivery.epoch(),valid=()=>uid===currentUser?.id&&generation===delivery.epoch()&&(group?chatActiveGroup?.id:chatPeer)===peer;
 if(group?groupPolling:chatRefreshBusy)return;
 historyBusy=true;b.disabled=true;
 try{
  // Keyset pagination, including rows sharing the same creation timestamp.
  const n=group?150:200;
  const q=messageQuery(group,uid,peer).or("created_at.lt."+first.created_at+",and(created_at.eq."+first.created_at+",id.lt."+first.id+")");
  const {data,more}=await fetchMessageWindow(()=>q,n);if(!valid())return;
  const top=root.scrollTop,height=root.scrollHeight;
  if(group){groupHistoryExpanded=true;groupHistoryMore=more;olderGroup=orderedChatRows([...olderGroup,...data]);groupScrollFollow.followLatest=false;groupLastSignature="";groupRenderMessages(orderedChatRows([...data,...groupConfirmedItems]))}
  else{privateHistoryExpanded=true;privateHistoryMore=more;olderPrivate=orderedChatRows([...olderPrivate,...data]);chatAutoScrollUntil=0;chatLastSignature="";chatConfirmedCache=orderedChatRows([...data,...chatConfirmedCache]);chatRenderMessages()}
  b.hidden=!more;root.scrollTop=top+Math.max(0,root.scrollHeight-height);
 }catch(error){if(valid())(group?groupError:chatError)(error)}
 finally{historyBusy=false;b.disabled=false}
}
function mergeRecent(group,data,more){
 const recent=orderedChatRows(data||[]),first=recent[0],expanded=group?groupHistoryExpanded:privateHistoryExpanded;
 if(!expanded){if(group){olderGroup=[];groupHistoryMore=more}else{olderPrivate=[];privateHistoryMore=more}return recent}
 const previous=group?groupConfirmedItems:chatConfirmedCache,old=group?olderGroup:olderPrivate;
 const before=first?orderedChatRows([...old,...previous]).filter(m=>compareChatTime(m.created_at,first.created_at)<0||(compareChatTime(m.created_at,first.created_at)===0&&compareChatId(m.id,first.id)<0)):[];
 if(group)olderGroup=before;else olderPrivate=before;
 return orderedChatRows([...before,...recent]);
}
function removeHistoryId(group,id){
 const key=String(id||"");if(!key)return;
 if(group){olderGroup=olderGroup.filter(m=>String(m.id)!==key);groupConfirmedItems=groupConfirmedItems.filter(m=>String(m.id)!==key)}
 else{olderPrivate=olderPrivate.filter(m=>String(m.id)!==key);chatConfirmedCache=chatConfirmedCache.filter(m=>String(m.id)!==key)}
}
async function openChat(id,name){
 olderPrivate=[];privateHistoryExpanded=false;privateHistoryMore=false;historyButton(false).hidden=true;
 chatStopRealtime();
 chatReplyTarget=null;chatUpdateReplyPreview();chatShowBuildVersion();chatLastSignature="";chatConfirmedCache=chatRestoreSnapshot(id);chatCachePeer=id;chatReadLastId=null;chatPeer=id;delivery.bindDraft(false,id);void delivery.activate(currentUser.id).catch(console.warn);chatAutoScrollUntil=Date.now()+8000;document.body.classList.add("chat-open");
 $("chatInviteSection").hidden=true;$("chatToggleAdd").setAttribute("aria-expanded","false");
 chatUpdatePeerHeader(id,name);$("chatFriends").hidden=true;$("chatConversation").hidden=false;
 chatRenderMessages();chatScrollToLatest();
 const userId=currentUser.id;
 chatRecallChannel=supabaseClient.channel(chatRecallTopic(userId,id))
 .on("broadcast",{event:"message-recalled"},({payload})=>{
  if(chatPeer!==id||currentUser?.id!==userId||!payload)return;
  if(!((payload.sender===id&&payload.recipient===userId)||(payload.sender===userId&&payload.recipient===id)))return;
  const recalledId=String(payload.id||"");
  if(!recalledId)return;
  removeHistoryId(false,recalledId);
  chatSaveSnapshot(id,chatConfirmedCache);
  chatLastSignature="";chatRenderMessages();loadChatMessages();
 }).subscribe();
 chatSubscription=supabaseClient.channel("private-chat-"+userId+"-"+id)
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_messages",filter:"recipient_id=eq."+userId},payload=>{if(currentUser?.id===userId&&chatPeer===payload.new.sender_id){chatAppendRealtime(payload.new);loadChatMessages()}})
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_messages",filter:"sender_id=eq."+userId},payload=>{if(currentUser?.id===userId&&chatPeer===payload.new.recipient_id){chatAppendRealtime(payload.new);loadChatMessages()}})
 .on("postgres_changes",{event:"UPDATE",schema:"public",table:"chat_messages",filter:"sender_id=eq."+userId},payload=>{if(chatPeer===payload.new.recipient_id)loadChatMessages()})
 .on("postgres_changes",{event:"DELETE",schema:"public",table:"chat_messages"},payload=>{if(chatPeer===id&&currentUser?.id===userId){removeHistoryId(false,payload.old?.id);chatLastSignature="";chatRenderMessages();loadChatMessages()}})
 .subscribe(status=>{
  if(chatPeer!==id)return;
  if(status==="CHANNEL_ERROR"||status==="TIMED_OUT")chatStatus(chatText("实时连接中断，正在使用备用同步","リアルタイム接続が中断しました","Realtime unavailable; using backup sync"));
 });
 await loadChatMessages();
 chatScrollToLatest();
 setTimeout(()=>{if(chatPeer===id&&Date.now()<chatAutoScrollUntil)chatScrollToLatest()},600);
}
const CHAT_IMAGE_PREFIX="[myplanner-image]:";
const chatImageUrlCache=new Map();
const chatImageUrlRequests=new Map();
const chatImageBlobUrls=new Set();
const CHAT_PHOTO_TTL=10*60*1000,CHAT_PHOTO_LIMIT=48*1024*1024;
let chatPhotoCacheBytes=0,chatPhotoRunning=0;
const chatPhotoQueue=[];
const chatWarmedPhotos=new Map(),chatPhotoWarmTasks=new Map();
const chatPhotoPathValid=path=>/^[0-9a-f-]{36}\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp|gif)$/i.test(path);
function chatForgetPhoto(path){
 const old=chatImageUrlCache.get(path);if(!old)return;
 chatPhotoCacheBytes-=old.bytes||0;
 if(old.url.startsWith("blob:")){URL.revokeObjectURL(old.url);chatImageBlobUrls.delete(old.url)}
 chatImageUrlCache.delete(path);chatWarmedPhotos.delete(path);
}
function chatRevokeImageBlobUrls(){
 for(const url of chatImageBlobUrls)URL.revokeObjectURL(url);
 chatImageBlobUrls.clear();chatImageUrlCache.clear();chatPhotoCacheBytes=0;
}
function chatCachedPhoto(path){
 const hit=chatImageUrlCache.get(path);
 if(!hit||hit.uid!==currentUser?.id||hit.epoch!==delivery.epoch()||hit.expires<=Date.now())return null;
 // Move recently used entries to the end for bounded LRU eviction.
 chatImageUrlCache.delete(path);chatImageUrlCache.set(path,hit);
 return hit.url;
}
function chatRememberPhotoUrl(path,url,ttl,bytes=0){
 if(!currentUser)return url;
 const old=chatImageUrlCache.get(path);
 if(old?.url===url)return url;
 chatForgetPhoto(path);
 chatImageUrlCache.set(path,{url,expires:Date.now()+ttl,bytes,uid:currentUser.id,epoch:delivery.epoch()});
 chatPhotoCacheBytes+=bytes;
 if(url.startsWith("blob:"))chatImageBlobUrls.add(url);
 while(chatPhotoCacheBytes>CHAT_PHOTO_LIMIT||chatImageUrlCache.size>80){
  const key=chatImageUrlCache.keys().next().value;if(key===path)break;chatForgetPhoto(key)
 }
 return url;
}
function chatCacheSentPhoto(path,bytes,mime,uid){
 if(!chatPhotoPathValid(path)||uid!==currentUser?.id||!(bytes instanceof ArrayBuffer)||!bytes.byteLength||!mime?.startsWith("image/"))return;
 if(chatCachedPhoto(path))return;
 const blob=new Blob([bytes],{type:mime});
 chatRememberPhotoUrl(path,URL.createObjectURL(blob),CHAT_PHOTO_TTL,blob.size);
}
function chatPumpPhotos(){
 while(chatPhotoRunning<3&&chatPhotoQueue.length){
  chatPhotoQueue.sort((a,b)=>b.priority-a.priority);
  const job=chatPhotoQueue.shift();chatPhotoRunning++;
  Promise.resolve().then(job.run).then(job.resolve,job.reject).finally(()=>{chatPhotoRunning--;chatPumpPhotos()});
 }
}
function chatSchedulePhoto(run,priority){
 return new Promise((resolve,reject)=>{chatPhotoQueue.push({run,priority,resolve,reject});chatPumpPhotos()});
}
async function chatDownloadImageUrl(path){
 const uid=currentUser?.id,generation=delivery.epoch();
 const active=()=>uid&&currentUser?.id===uid&&generation===delivery.epoch();
 if(!active()||!chatPhotoPathValid(path))throw Error("Invalid photo session or path");
 const cached=chatCachedPhoto(path);if(cached?.startsWith("blob:"))return cached;
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);let authTimer;
 try{
  const {data,error}=await Promise.race([supabaseClient.auth.getSession(),new Promise((_,reject)=>{authTimer=setTimeout(()=>reject(Error("Photo authentication timeout")),8000)})]);
  const session=data?.session;
  if(error||!active()||session?.user?.id!==uid||!session.access_token)throw error||Error("Photo session changed");
  const endpoint=SUPABASE_URL.replace(/\/$/,"")+"/storage/v1/object/authenticated/chat-photos/"+path.split("/").map(encodeURIComponent).join("/");
  const response=await fetch(endpoint,{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+session.access_token},signal:controller.signal,cache:"no-store"});
  if(!response.ok)throw Error("Photo download HTTP "+response.status);
  const blob=await response.blob();
  if(!active()||!blob.size)throw Error("Photo session changed or empty response");
  return chatRememberPhotoUrl(path,URL.createObjectURL(blob),CHAT_PHOTO_TTL,blob.size);
 }finally{clearTimeout(timer);clearTimeout(authTimer)}
}
function chatClearMediaWarmup(){
 chatWarmedPhotos.clear();chatPhotoWarmTasks.clear();
 for(const job of chatPhotoQueue.splice(0))job.reject(Error("Photo session changed"));
 groupPrefetchedMessages.clear();groupMessagePreloadTasks.clear();groupPrefetchScheduled.clear();
}
function chatHasWarmedPhoto(path){
 const image=chatWarmedPhotos.get(path);
 return Boolean(chatCachedPhoto(path)&&image&&image.complete&&image.naturalWidth>0);
}
function chatWarmPhoto(path){
 const uid=currentUser?.id,generation=delivery.epoch();
 if(!uid||!chatPhotoPathValid(path)||document.hidden||navigator.connection?.saveData)return Promise.resolve(false);
 if(chatHasWarmedPhoto(path))return Promise.resolve(true);
 if(chatPhotoWarmTasks.has(path))return chatPhotoWarmTasks.get(path);
 const task=(async()=>{
  const url=await chatGetSignedImageUrl(path,0);
  if(currentUser?.id!==uid||generation!==delivery.epoch())return false;
  const image=new Image();image.decoding="async";
  const loaded=new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url});
  let timer;
  try{await Promise.race([loaded,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error("Photo decode timeout")),12000)})])}finally{clearTimeout(timer)}
  if(currentUser?.id!==uid||generation!==delivery.epoch()||!image.naturalWidth)return false;
  chatWarmedPhotos.set(path,image);
  while(chatWarmedPhotos.size>6)chatWarmedPhotos.delete(chatWarmedPhotos.keys().next().value);
  return true;
 })().catch(()=>false).finally(()=>{if(chatPhotoWarmTasks.get(path)===task)chatPhotoWarmTasks.delete(path)});
 chatPhotoWarmTasks.set(path,task);return task;
}
function chatWarmRecentPrivate(rows){
 if(!currentUser||document.hidden||navigator.connection?.saveData)return;
 const uid=currentUser.id,paths=[];
 for(const item of rows||[]){
  if(paths.length>=4)break;
  if(item.sender_id!==uid&&item.recipient_id!==uid)continue;
  if(typeof item.body!=="string"||!item.body.startsWith(CHAT_IMAGE_PREFIX))continue;
  const path=item.body.slice(CHAT_IMAGE_PREFIX.length);
  if(chatPhotoPathValid(path)&&!paths.includes(path))paths.push(path);
 }
 for(const path of paths)void chatWarmPhoto(path);
}
const groupPrefetchedMessages=new Map();
const groupMessagePreloadTasks=new Map();
const groupPrefetchScheduled=new Set();
function groupPrefetchKey(userId,groupId){return userId+":"+groupId}
function groupPrefetchRecent(group,photoLimit=1){
 const userId=currentUser?.id,groupId=group?.id;
 if(!userId||!groupId||document.hidden||navigator.connection?.saveData)return Promise.resolve(null);
 const key=groupPrefetchKey(userId,groupId);
 const existing=groupPrefetchedMessages.get(key);
 if(existing&&Date.now()-existing.at<45000)return Promise.resolve(existing.items);
 if(groupMessagePreloadTasks.has(key))return groupMessagePreloadTasks.get(key);
 const task=(async()=>{
  const {data,error}=await supabaseClient.from("chat_group_messages")
   .select("id,sender_id,body,created_at").eq("group_id",groupId)
   .order("created_at",{ascending:false}).limit(60);
  if(error)throw error;
  if(currentUser?.id!==userId)return null;
  const items=(data||[]).reverse();
  groupPrefetchedMessages.set(key,{items,at:Date.now()});
  while(groupPrefetchedMessages.size>3)groupPrefetchedMessages.delete(groupPrefetchedMessages.keys().next().value);
  const images=items.slice().reverse().filter(item=>typeof item.body==="string"&&
   item.body.startsWith("[myplanner-group-image]:")).map(item=>item.body.slice(24))
   .filter(path=>path.split("/")[1]===groupId).slice(0,photoLimit);
  for(const path of images){
   if(currentUser?.id!==userId)break;
   void chatWarmPhoto(path);
  }
  return items;
 })().catch(error=>{
  // Prefetch should never affect normal group-list rendering or error status.
  console.debug("Optional group media prefetch unavailable",error?.message||error);
  return null;
 }).finally(()=>groupMessagePreloadTasks.delete(key));
 groupMessagePreloadTasks.set(key,task);
 return task;
}
function groupQueueMediaPrefetch(groups,maxGroups=2){
 if(!currentUser||document.hidden||navigator.connection?.saveData||!Array.isArray(groups)||!groups.length)return;
 const selected=groups.slice().sort((a,b)=>Date.parse(b.previewTime||0)-Date.parse(a.previewTime||0)).slice(0,maxGroups);
 selected.forEach((group,i)=>{
  if(groupPrefetchScheduled.has(group.id))return;
  groupPrefetchScheduled.add(group.id);
  setTimeout(()=>{
   groupPrefetchScheduled.delete(group.id);
   if(!currentUser||chatActiveGroup||document.hidden)return;
   void groupPrefetchRecent(group,i===0?2:1);
  },i*180+80);
 });
}
function groupShowPrefetchedMessages(groupId){
 const userId=currentUser?.id;
 const snapshot=groupPrefetchedMessages.get(groupPrefetchKey(userId,groupId));
 if(!snapshot||Date.now()-snapshot.at>90000||chatActiveGroup?.id!==groupId)return false;
 groupRenderMessages(snapshot.items);
 groupLastSignature=uiLanguage+"|"+snapshot.items.map(m=>m.id+":"+chatRemarkFor(m.sender_id)).join(",");
 return true;
}

async function chatGetSignedImageUrl(path,priority=1){
 const uid=currentUser?.id,generation=delivery.epoch(),active=()=>uid&&currentUser?.id===uid&&delivery.epoch()===generation;
 if(!active()||!chatPhotoPathValid(path))throw Error("Photo session changed or invalid path");
 const cached=chatCachedPhoto(path);if(cached)return cached;
 if(chatImageUrlRequests.has(path)){
  const pending=chatImageUrlRequests.get(path);
  // Promote a queued prefetch when the corresponding photo becomes visible.
  for(const job of chatPhotoQueue)if(job.run===pending.run)job.priority=Math.max(job.priority,priority);
  return pending.promise;
 }
 const run=async()=>{
  if(!active())throw Error("Photo session changed");
  try{return await chatDownloadImageUrl(path)}
  catch(downloadError){
   if(!active())throw Error("Photo session changed");
   let timer;
   try{
    const {data,error}=await Promise.race([supabaseClient.storage.from("chat-photos").createSignedUrl(path,3600),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error("Photo URL timeout")),12000)})]);
    if(error||!data?.signedUrl||!active())throw error||Error("Photo URL unavailable");
    return chatRememberPhotoUrl(path,data.signedUrl,5*60*1000);
   }catch(signedError){const error=Error("Photo access failed");error.cause={signed:signedError?.message,download:downloadError?.message};throw error}
   finally{clearTimeout(timer)}
  }
 };
 const promise=chatSchedulePhoto(run,priority),pending={promise,run};
 chatImageUrlRequests.set(path,pending);
 try{const url=await promise;if(!active())throw Error("Photo session changed");return url}
 finally{if(chatImageUrlRequests.get(path)===pending)chatImageUrlRequests.delete(path)}
}
function chatFitMediaFrame(wrap,img){
 // Display photos at their actual aspect ratio instead of leaving a wide,
 // empty container around portrait pictures.
 if(!wrap||!img?.naturalWidth||!img.naturalHeight)return;
 const viewportHeight=window.visualViewport?.height||window.innerHeight;
 const maxWidth=Math.max(130,Math.min(285,window.innerWidth*0.70));
 const maxHeight=Math.max(200,Math.min(340,viewportHeight*0.53));
 const scale=Math.min(1,maxWidth/img.naturalWidth,maxHeight/img.naturalHeight);
 const width=Math.max(1,Math.round(img.naturalWidth*scale));
 const height=Math.max(1,Math.round(img.naturalHeight*scale));
 wrap.style.setProperty("width",width+"px","important");
 img.style.setProperty("width",width+"px","important");
 img.style.setProperty("height",height+"px","important");
}
function chatAttachStoredPhoto(node,path,isGroup=false,priority=false){
 const wrap=document.createElement("span");wrap.className="chat-media-frame chat-media-pending";
 const img=document.createElement("img");img.className="chat-photo";
 const warmed=chatHasWarmedPhoto(path)?chatWarmedPhotos.get(path):null;
 img.loading="eager";img.decoding="async";
 if(priority)img.fetchPriority="high";
 if(warmed?.naturalWidth){
  img.width=warmed.naturalWidth;img.height=warmed.naturalHeight;
  chatFitMediaFrame(wrap,warmed); // Reserve the final size before painting.
 }
 img.alt=chatText("照片加载中…","写真を読み込み中…","Loading photo...");
 const retry=document.createElement("button");retry.type="button";retry.className="chat-photo-retry";retry.hidden=true;
 retry.textContent=chatText("照片无法读取 · 点击重试","写真を読み込めません · 再試行","Photo unavailable · Retry");
 retry.setAttribute("aria-label",retry.textContent);
 retry.addEventListener("pointerdown",event=>event.stopPropagation());
 let activeRequest=0,photoTimer=null;
 const failed=(error)=>{
  clearTimeout(photoTimer);
  if(!wrap.isConnected)return;
  img.hidden=true;retry.hidden=false;wrap.classList.remove("chat-media-ready","chat-media-pending");
  if(isGroup)groupScrollPin();
  img.onerror=null;img.onload=null;img.removeAttribute("src");
  const details=String(error?.cause?.signed||"")+" "+String(error?.cause?.download||"")+" "+String(error?.message||"");
  const denied=/401|403|unauthori[sz]ed|permission|row.level|rls|not allowed|access denied/i.test(details);
  retry.textContent=denied?
    chatText("没有照片读取权限 · 点击重试","写真の閲覧権限がありません · 再試行","Photo permission denied · Retry"):
    chatText("照片无法读取 · 点击重试","写真を読み込めません · 再試行","Photo unavailable · Retry");
  retry.setAttribute("aria-label",retry.textContent);
  if(error)console.warn("Chat photo could not be loaded",path,error?.message||error,error?.cause||"");
 };
 const setPhoto=(url,requestId,allowDownload)=>{
  if(!wrap.isConnected||requestId!==activeRequest)return;
  img.onerror=()=>{
   if(requestId!==activeRequest)return;
   clearTimeout(photoTimer);
   if(allowDownload){
    // A previously issued signed URL can be rejected by an image request,
    // even if createSignedUrl succeeded. Fall back to authorized download.
    chatDownloadImageUrl(path).then(downloadUrl=>setPhoto(downloadUrl,requestId,false)).catch(error=>{if(requestId===activeRequest)failed(error)});
   }else failed(new Error("Image download or decoding failed"));
  };
  img.onload=()=>{
   if(requestId!==activeRequest)return;
   clearTimeout(photoTimer);chatFitMediaFrame(wrap,img);
   wrap.classList.remove("chat-media-pending");wrap.classList.add("chat-media-ready");
   img.alt=chatText("聊天照片","チャット写真","Chat photo");
   if(isGroup&&wrap.isConnected)groupScrollPin();
   else if(!isGroup&&Date.now()<chatAutoScrollUntil)chatScrollToLatest();
  };
  clearTimeout(photoTimer);photoTimer=setTimeout(()=>{if(requestId===activeRequest)failed(Error("Photo display timeout"))},20000);
  img.hidden=false;retry.hidden=true;img.src=url;
 };
 const load=(force=false)=>{
  const id=++activeRequest;
  wrap.classList.add("chat-media-pending");wrap.classList.remove("chat-media-ready");
  retry.hidden=true;img.hidden=false;
  if(force){
   chatForgetPhoto(path);
  }
  const cached=chatCachedPhoto(path);
  if(cached){setPhoto(cached,id,!cached.startsWith("blob:"));return}
  chatGetSignedImageUrl(path,priority?3:2).then(url=>setPhoto(url,id,!url.startsWith("blob:"))).catch(error=>{if(id===activeRequest)failed(error)});
 };
 retry.addEventListener("click",event=>{event.stopPropagation();load(true)});
 img.addEventListener("click",event=>{event.stopPropagation();if(img.src){const cached=chatCachedPhoto(path),uid=currentUser?.id,generation=delivery.epoch();if(cached)chatOpenPhotoPreview(cached);else chatGetSignedImageUrl(path,3).then(url=>{if(wrap.isConnected&&currentUser?.id===uid&&delivery.epoch()===generation)chatOpenPhotoPreview(url)}).catch(()=>{})}});
 wrap.append(img,retry);node.append(wrap);
 queueMicrotask(()=>{if(!wrap.isConnected)return;if(priority||chatCachedPhoto(path)||typeof IntersectionObserver==="undefined"){load();return}const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();if(wrap.isConnected)load()}},{rootMargin:"400px"});observer.observe(wrap);setTimeout(()=>{if(!wrap.isConnected)observer.disconnect()},15000)});
}
async function chatPrepareUploadFile(file){
 if(["image/jpeg","image/png","image/webp","image/gif"].includes(file.type)&&file.size<=8*1024*1024)return file;
 if(file.type==="image/gif")throw Error(chatText("超过8MB的动图请先压缩","8MBを超えるGIFは圧縮してください","Compress GIFs larger than 8MB first"));
 if(!file.type.startsWith("image/")&&!/\.(heic|heif|jpg|jpeg|png|webp)$/i.test(file.name))throw Error(chatText("请选择图片文件","画像を選択してください","Select an image"));
 // iPhone HEIC/HEIF photos need real JPEG encoding, not only a .jpg suffix.
 const objectUrl=URL.createObjectURL(file);
 try{
  const photo=await new Promise((resolve,reject)=>{
   const image=new Image();image.onload=()=>resolve(image);
   image.onerror=()=>reject(Error(chatText("此照片格式暂不支持，请转换成 JPEG 后重试","JPEG に変換して再試行してください","Convert this photo to JPEG and retry")));
   image.src=objectUrl;
  });
  const scale=Math.min(1,2048/Math.max(photo.naturalWidth,photo.naturalHeight));
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(photo.naturalWidth*scale));
  canvas.height=Math.max(1,Math.round(photo.naturalHeight*scale));
  const ctx=canvas.getContext("2d");if(!ctx)throw Error("Image conversion unavailable");
  ctx.drawImage(photo,0,0,canvas.width,canvas.height);
  let blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.88));
  for(const quality of [.72,.55,.35]){if(blob&&blob.size<=8*1024*1024)break;blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",quality))}
  if(!blob||blob.size>8*1024*1024)throw Error("JPEG conversion or compression unavailable");
  return new File([blob],(file.name||"photo").replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg"});
 }finally{URL.revokeObjectURL(objectUrl)}
}
function chatOpenPhotoPreview(url){
 if(!url)return;
 let overlay=document.getElementById("chatPhotoPreview");
 if(!overlay){
  overlay=document.createElement("div");overlay.id="chatPhotoPreview";overlay.className="chat-photo-preview";overlay.hidden=true;
  overlay.innerHTML='<button type="button" class="chat-photo-preview-close" aria-label="Close photo">×</button><img class="chat-photo-preview-image" alt="Chat photo">';
  document.body.append(overlay);
  overlay.addEventListener("click",event=>{if(event.target!==overlay&&event.target.closest(".chat-photo-preview-close")===null)return;overlay.hidden=true;overlay.querySelector("img").removeAttribute("src")});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!overlay.hidden){overlay.hidden=true;overlay.querySelector("img").removeAttribute("src")}});
 }
 overlay.querySelector("img").src=url;overlay.hidden=false;
}

const CHAT_REPLY_PREFIX="[myplanner-reply]:";
let chatReplyTarget=null;
function chatShowBuildVersion(){
 // Internal build tags should not appear in a customer-facing chat header.
 document.getElementById("chatBuildVersion")?.remove();
}
function chatParseReply(body){
 if(typeof body!=="string")return null;
 if(body.startsWith(CHAT_REPLY_PREFIX)){
  try{const value=JSON.parse(body.slice(CHAT_REPLY_PREFIX.length));if(value&&typeof value.text==="string"&&typeof value.quote==="string")return value}catch{}
  return null;
 }
 const match=/^↪「([^\n]{0,120})」\n([\s\S]+)$/.exec(body);
 return match?{quote:match[1],text:match[2]}:null;
}
function chatPlainBody(body){const reply=chatParseReply(body);return reply?reply.text:body}
function chatQuoteText(body){
 const value=String(chatPlainBody(body)||"");
 return value.startsWith(CHAT_IMAGE_PREFIX)?chatText("图片","画像","Photo"):value.replace(/^↪\s*/,"").replace(/\s+/g," ").slice(0,100);
}
function chatUpdateReplyPreview(){
 let preview=document.getElementById("chatReplyPreview");
 if(!preview){
  preview=document.createElement("div");preview.id="chatReplyPreview";preview.className="chat-reply-preview";
  const form=$("chatSendForm");form.parentNode.insertBefore(preview,form);
 }
 preview.replaceChildren();
 preview.hidden=!chatReplyTarget;
 if(!chatReplyTarget)return;
 const info=document.createElement("span");info.className="chat-reply-preview-info";
 const title=document.createElement("strong");title.textContent=chatText("正在回复","返信中","Replying to");
 const quote=document.createElement("span");quote.textContent=chatQuoteText(chatReplyTarget.body);
 info.append(title,quote);
 const close=document.createElement("button");close.type="button";close.className="chat-reply-close";close.textContent="×";close.setAttribute("aria-label",chatText("取消回复","返信をキャンセル","Cancel reply"));close.addEventListener("click",()=>{chatReplyTarget=null;chatUpdateReplyPreview()});
 preview.append(info,close);
}
function chatSetReply(item){
 chatReplyTarget={id:String(item.id),body:item.body,peer:chatPeer};
 chatUpdateReplyPreview();
 $("chatMessageInput").focus();
}
function chatMarkReplyBubble(bubble){
 bubble.classList.add("chat-reply-bubble");
 const critical={display:"flex",flexDirection:"column",alignItems:"stretch",height:"auto",minHeight:"0px",maxHeight:"none",width:"fit-content",maxWidth:"min(80%, calc(100% - 94px), 340px)",boxSizing:"border-box",overflow:"visible"};
 for(const [key,value] of Object.entries(critical))
  bubble.style.setProperty(key.replace(/[A-Z]/g,x=>"-"+x.toLowerCase()),value,"important");
}
function chatBuildReplyBody(node,reply){
 node.classList.add("chat-reply-stack");
 const quote=document.createElement("div");quote.className="chat-quoted-message";
 const title=document.createElement("strong");title.textContent=chatText("回复消息","返信","Reply");
 const summary=document.createElement("span");summary.textContent=reply.quote;
 quote.append(title,summary);
 const message=document.createElement("div");message.className="chat-reply-text";message.textContent=reply.text;
 node.append(quote,message);
}
function chatDisplayBody(node,body,priority=false){
 const reply=chatParseReply(body);
 if(reply)chatBuildReplyBody(node,reply);
 else chatMessageContent(node,body,priority);
}
function chatMessageContent(node,body,priority=false){
 if(typeof body==="string"&&body.startsWith(CHAT_IMAGE_PREFIX)){
  const path=body.slice(CHAT_IMAGE_PREFIX.length);
  if(!/^([0-9a-f-]{36})\/([0-9a-f-]{36})\/([0-9a-f-]{36})\.(jpg|png|webp|gif)$/i.test(path)){node.textContent=chatText("图片格式无效","画像形式が無効です","Invalid photo format");return}
  chatAttachStoredPhoto(node,path,false,priority);

 }else node.textContent=body;
}
const CHAT_HIDDEN_KEY="myplanner-hidden-messages-v1";
function chatHiddenIds(){
 if(!currentUser)return new Set();
 try{const all=JSON.parse(localStorage.getItem(CHAT_HIDDEN_KEY)||"{}");return new Set(Array.isArray(all[currentUser.id])?all[currentUser.id]:[])}catch{return new Set()}
}
function chatHideForMe(id){
 if(!currentUser)return;
 let all={};try{all=JSON.parse(localStorage.getItem(CHAT_HIDDEN_KEY)||"{}")||{}}catch{}
 const ids=new Set(Array.isArray(all[currentUser.id])?all[currentUser.id]:[]);
 ids.add(String(id));all[currentUser.id]=[...ids].slice(-3000);
 try{localStorage.setItem(CHAT_HIDDEN_KEY,JSON.stringify(all))}catch(error){console.warn("Could not save hidden messages",error)}
 chatLastSignature="";chatRenderMessages();
}
const chatRemovingMessages=new Set();
async function chatRemoveMessage(item,recall){
 if(!currentUser||!chatPeer||!item?.id)return;
 if(recall&&item.sender_id!==currentUser.id)return;
 const id=String(item.id);
 if(chatRemovingMessages.has(id))return;
 const question=recall?chatText("撤回这条消息？对方的聊天记录也将删除。","このメッセージを取り消しますか？相手側からも削除されます。","Recall this message for everyone?"):chatText("仅在此设备隐藏这条消息？","この端末でのみ非表示にしますか？","Hide this message on this device only?");
 if(!window.confirm(question))return;
 if(!recall){chatHideForMe(id);return}
 const peer=chatPeer,userId=currentUser.id;
 chatRemovingMessages.add(id);
 document.querySelectorAll(".chat-bubble[data-message-id]").forEach(node=>{
  if(node.dataset.messageId===id)node.querySelectorAll(".chat-message-action").forEach(btn=>btn.disabled=true);
 });
 chatStatus(chatText("正在撤回消息…","メッセージを取り消しています…","Recalling message…"));
 try{
  const {data,error}=await supabaseClient.from("chat_messages").delete().eq("id",item.id).eq("sender_id",userId).eq("recipient_id",peer).select("id");
  if(error)throw error;
  if(!data?.length)throw new Error(chatText("服务器未授权删除。请在 Supabase 中配置 chat_messages 的 DELETE 权限。","サーバーに削除権限がありません。Supabase の DELETE ポリシーを確認してください。","Server did not authorize deletion. Check the chat_messages DELETE policy in Supabase."));
  if(currentUser?.id===userId){void delivery.clean(delivery.photoPath(item.body),userId).catch(e=>console.warn("Photo cleanup failed",e))}
   if(currentUser?.id!==userId||chatPeer!==peer)return;
  removeHistoryId(false,id);
  chatSaveSnapshot(peer,chatConfirmedCache);
  chatLastSignature="";chatRenderMessages();
  chatBroadcastRecall(peer,id).catch(console.warn);
  chatStatus(chatText("消息已撤回","メッセージを取り消しました","Message recalled"));
  await loadChatMessages();
 }catch(error){
  const message=chatText("撤回失败：","取り消しに失敗：","Recall failed: ")+(error.message||String(error));
  chatError(message);
  window.alert(message);
 }finally{
  chatRemovingMessages.delete(id);
  document.querySelectorAll(".chat-bubble[data-message-id]").forEach(node=>{
   if(node.dataset.messageId===id)node.querySelectorAll(".chat-message-action").forEach(btn=>btn.disabled=false);
  });
 }
}
let chatMenuNode=null;
function chatCloseMessageMenu(){
 if(chatMenuNode){chatMenuNode.remove();chatMenuNode=null}
}
function chatPlaceMessageMenu(menu,bubble){
 // Place the compact action menu near the selected message, not at the bottom
 // of the document. Fixed positioning is essential on iPhone Safari.
 menu.classList.add("chat-message-popover");
 menu.style.setProperty("position","fixed","important");
 menu.style.setProperty("z-index","100100","important");
 menu.style.setProperty("left","0px","important");
 menu.style.setProperty("top","0px","important");
 const vv=window.visualViewport;
 const topOffset=Math.max(0,vv?.offsetTop||0);
 const viewportHeight=Math.max(240,vv?.height||window.innerHeight);
 const viewportBottom=topOffset+viewportHeight;
 const viewportWidth=vv?.width||window.innerWidth;
 const header=document.querySelector(".chat-conversation:not([hidden]) .chat-conversation-header");
 const composer=document.querySelector(".chat-conversation:not([hidden]) .chat-send");
 const ceiling=Math.max(topOffset+12,(header?.getBoundingClientRect().bottom||topOffset)+8);
 const floor=Math.max(ceiling+100,Math.min(viewportBottom-12,(composer?.getBoundingClientRect().top||viewportBottom)-8));
 const height=menu.getBoundingClientRect().height;
 const width=menu.getBoundingClientRect().width;
 const rect=bubble.getBoundingClientRect();
 let top;
 if(rect.top-height-9>=ceiling)top=rect.top-height-9;
 else if(rect.bottom+9+height<=floor)top=rect.bottom+9;
 else top=ceiling+(Math.max(0,floor-ceiling-height)/2);
 top=Math.max(ceiling,Math.min(top,Math.max(ceiling,floor-height)));
 const ideal=bubble.classList.contains("mine")?rect.right-width:rect.left;
 const left=Math.max(12,Math.min(viewportWidth-width-12,ideal));
 menu.style.setProperty("top",Math.round(top)+"px","important");
 menu.style.setProperty("left",Math.round(left)+"px","important");
}
function chatOpenMessageMenu(item,bubble){
 chatCloseMessageMenu();
 const menu=document.createElement("div");menu.className="chat-context-menu";menu.setAttribute("role","menu");
 const add=(label,action,extra="")=>{
  const btn=document.createElement("button");btn.type="button";btn.className="chat-context-option "+extra;btn.textContent=label;
  btn.addEventListener("click",e=>{e.stopPropagation();chatCloseMessageMenu();action()});menu.append(btn);
 };
 if(!String(chatPlainBody(item.body)||"").startsWith(CHAT_IMAGE_PREFIX)){
  add(chatText("复制","コピー","Copy"),async()=>{
   try{await navigator.clipboard.writeText(chatPlainBody(item.body));chatStatus(chatText("已复制","コピーしました","Copied"))}
   catch{window.prompt(chatText("复制消息","メッセージをコピー","Copy message"),chatPlainBody(item.body))}
  });
 }
 add(chatText("回复","返信","Reply"),()=>{
  chatSetReply(item);
 });
 if(item.sender_id===currentUser.id)add(chatText("撤回","送信取消","Recall"),()=>chatRemoveMessage(item,true),"danger");
 add(chatText("仅为我删除","自分のみ削除","Delete for me"),()=>chatRemoveMessage(item,false),"danger");
 document.body.append(menu);chatMenuNode=menu;
 chatPlaceMessageMenu(menu,bubble);
 setTimeout(()=>document.addEventListener("pointerdown",chatDismissMessageMenu,{once:true}),0);
}
function chatDismissMessageMenu(e){if(chatMenuNode&&!chatMenuNode.contains(e.target))chatCloseMessageMenu()}
// If the conversation scrolls, dismiss a detached contextual menu.
for(const id of ["chatMessages","chatGroupMessages"]){
 $(id)?.addEventListener("scroll",()=>{if(chatMenuNode)chatCloseMessageMenu()},{passive:true});
}
function chatMessageActions(bubble,item){
 let timer=null,startX=0,startY=0,longPressed=false;
 const cancel=()=>{if(timer!==null){clearTimeout(timer);timer=null}};
 bubble.addEventListener("pointerdown",e=>{
  if(e.button!==0||e.target.closest("button,a"))return;
  startX=e.clientX;startY=e.clientY;longPressed=false;cancel();
  timer=setTimeout(()=>{timer=null;longPressed=true;chatOpenMessageMenu(item,bubble);navigator.vibrate?.(12)},480);
 });
 bubble.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-startX)>12||Math.abs(e.clientY-startY)>12)cancel()});
 bubble.addEventListener("pointerup",cancel);bubble.addEventListener("pointercancel",cancel);bubble.addEventListener("pointerleave",cancel);
 bubble.addEventListener("selectstart",e=>e.preventDefault());
 bubble.addEventListener("contextmenu",e=>{e.preventDefault();cancel();if(!longPressed)chatOpenMessageMenu(item,bubble)});
}
const CHAT_REMARKS_KEY="myplanner-chat-remarks-v1";
function chatRemarkFor(userId){
 if(!currentUser||!userId)return "";
 try{return String(JSON.parse(localStorage.getItem(CHAT_REMARKS_KEY)||"{}")[currentUser.id]?.[userId]||"")}catch{return ""}
}
function chatSetRemarkFor(userId){
 if(!currentUser||!userId||userId===currentUser.id)return;
 const old=chatRemarkFor(userId);
 const value=prompt(chatText("设置备注（留空则恢复原名称）","表示名を設定（空欄で元に戻す）","Set a nickname (blank to reset)"),old);
 if(value===null)return;
 const remark=value.trim().slice(0,40);
 try{
  const all=JSON.parse(localStorage.getItem(CHAT_REMARKS_KEY)||"{}");
  const own=all[currentUser.id]||{};
  if(remark)own[userId]=remark;else delete own[userId];
  all[currentUser.id]=own;localStorage.setItem(CHAT_REMARKS_KEY,JSON.stringify(all));
 }catch(error){alert(chatText("备注保存失败","保存できませんでした","Could not save nickname"));return}
 chatLastSignature="";groupLastSignature="";
 if(chatPeer===userId&&$("chatPeerName"))chatUpdatePeerHeader(userId,$("chatPeerName").dataset.originalName);
 if(chatPeer)chatRenderMessages();
 if(chatActiveGroup){groupLastSignature="";groupRenderMessages(groupConfirmedItems)}
}
function chatBubbleAvatar(bubble, senderId, isGroup=false){
 const mine=senderId===currentUser?.id;
 const remark=chatRemarkFor(senderId);
 let label=mine?chatText("我","私","Me"):remark?remark.slice(0,1):isGroup?String(senderId||"?").slice(0,1).toUpperCase():String($("chatPeerName")?.textContent||$("chatTitle")?.textContent||"?").trim().slice(0,1).toUpperCase();
 if(!label)label="?";
 bubble.dataset.avatar=label;
 bubble.classList.add("chat-with-avatar");
 if(!mine){
  const avatar=document.createElement("button");
  avatar.type="button";avatar.className="chat-avatar-action";
  avatar.textContent=label;
  avatar.setAttribute("aria-label",chatText("设置用户备注","相手の表示名を設定","Set contact nickname"));
  avatar.addEventListener("pointerdown",event=>event.stopPropagation());
  avatar.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();chatCloseMessageMenu();chatSetRemarkFor(senderId)});
  bubble.append(avatar);
 }
}
function chatRenderMessages(){
 if(!currentUser||!chatPeer)return;
 const root=$("chatMessages");
 const hidden=chatHiddenIds();
 const confirmed=(chatCachePeer===chatPeer?chatConfirmedCache:[]).filter(m=>!hidden.has(String(m.id)));
 const pending=delivery.pending(false,chatPeer).filter(e=>!delivery.isConfirmed(e,confirmed)).map(e=>[e.id,e]);
 const signature=uiLanguage+"|"+confirmed.map(m=>m.id+":"+(m.read_at||"")+":"+m.body).join(",")+"|"+pending.map(([key,item])=>key+":"+item.status).join(",");
 if(signature===chatLastSignature)return;
 chatLastSignature=signature;
 // If only read receipts or pending delivery labels changed, update clocks
 // in place; never tear down already decoded photos or quoted messages.
 const structure=JSON.stringify([
  uiLanguage,
  confirmed.map(m=>[m.id,m.sender_id,m.created_at,m.body,m.photoUrl||""]),
  pending.map(([key,m])=>[key,m.body,m.status,m.at])
 ]);
 if(!pending.length&&root.dataset.chatStructure===structure&&root.children.length===confirmed.length){
  let sameKeys=true;
  for(let i=0;i<confirmed.length;i++){
   if(root.children[i].dataset.messageId!==String(confirmed[i].id)){sameKeys=false;break}
  }
  if(sameKeys)for(let i=0;i<pending.length;i++){
   if(root.children[confirmed.length+i].dataset.pendingKey!==pending[i][0]){sameKeys=false;break}
  }
  if(sameKeys){
   for(let i=0;i<confirmed.length;i++){
    const m=confirmed[i];
    const text=new Date(m.created_at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})+
      (m.sender_id===currentUser.id&&m.read_at?" · "+chatText("已读","既読","Read"):"");
    const clock=root.children[i].querySelector(":scope > small");
    if(clock&&clock.textContent!==text)clock.textContent=text;
   }
   for(let i=0;i<pending.length;i++){
    const m=pending[i][1];
    const state=m.status==="failed"?chatText("发送失败","送信失敗","Failed"):m.status==="uncertain"?chatText("发送超时·待确认","送信確認中","Delivery unconfirmed"):m.status==="sent"?"":chatText("发送中…","送信中…","Sending...");
    const text=formatChatClock(m.createdAt)+(state?" · "+state:"");
    const clock=root.children[confirmed.length+i].querySelector(":scope > small");
    if(clock&&clock.textContent!==text)clock.textContent=text;
   }
   return;
  }
 }
 const fragment=document.createDocumentFragment();
 const priorityPhotos=new Set(confirmed.filter(m=>m.body?.startsWith(CHAT_IMAGE_PREFIX)).slice(-4).map(m=>String(m.id)));
 for(const item of confirmed){
  const div=document.createElement("div");div.className="chat-bubble"+(item.sender_id===currentUser.id?" mine":"");div.dataset.messageId=String(item.id);chatBubbleAvatar(div,item.sender_id);
  const replying=!item.photoUrl&&Boolean(chatParseReply(item.body));
  const body=document.createElement(replying?"div":"span");
  if(replying)chatMarkReplyBubble(div);
  if(item.photoUrl){const img=document.createElement("img");img.className="chat-photo";img.src=item.photoUrl;img.alt=chatText("聊天照片","チャット写真","Chat photo");body.append(img)}
  else chatDisplayBody(body,item.body,priorityPhotos.has(String(item.id)));
  const time=document.createElement("small");time.textContent=formatChatClock(item.created_at)+(item.sender_id===currentUser.id&&item.read_at?" · "+chatText("已读","既読","Read"):"");
  div.append(body,time);chatMessageActions(div,item);fragment.append(div);
 }
 for(const [key,item] of pending)fragment.append(delivery.bubble(item,false));
 const wasNearBottom=root.scrollHeight-root.scrollTop-root.clientHeight<130;
 // Append new messages without recreating existing image nodes or restarting their downloads.
 const oldNodes=[...root.children];
 const newNodes=[...fragment.children];
 let canAppend=oldNodes.length>0&&newNodes.length>=oldNodes.length;
 if(canAppend){
  for(let i=0;i<oldNodes.length;i++){
   if(oldNodes[i].dataset.messageId!==newNodes[i].dataset.messageId||
      oldNodes[i].dataset.pendingKey!==newNodes[i].dataset.pendingKey||
      oldNodes[i].textContent!==newNodes[i].textContent){canAppend=false;break}
  }
 }
 if(canAppend){for(let i=oldNodes.length;i<newNodes.length;i++)root.append(newNodes[i]);}
 else root.replaceChildren(fragment);
 root.dataset.chatStructure=structure;
 if(wasNearBottom||Date.now()<chatAutoScrollUntil)chatScrollToLatest();
}
// v216: read receipts are server-acknowledged; never hide badges on a failed update.
async function chatMarkRead(){
 if(chatReadBusy||!currentUser||!chatPeer||document.hidden||document.body.dataset.activePage!=="chat")return;
 const root=$("chatMessages");if(root.scrollHeight-root.scrollTop-root.clientHeight>130)return;
 const peer=chatPeer,userId=currentUser.id;
 const unread=(chatCachePeer===peer?chatConfirmedCache:[]).filter(m=>m.sender_id===peer&&m.recipient_id===userId&&!m.read_at);
 if(!unread.length)return;
 const latest=unread[unread.length-1].id;
 if(chatReadLastId===latest)return;
 chatReadBusy=true;
 try{
  // RPC updates only read_at for this signed-in recipient, avoiding general UPDATE RLS issues.
  const result=await supabaseClient.rpc("chat_mark_read",{p_peer:peer});
  if(result.error){
   // Backwards-compatible until chat-mark-read-v216.sql is installed.
   if(!["PGRST202","42883","PGRST116"].includes(result.error.code))throw result.error;
   const {error}=await supabaseClient.from("chat_messages").update({read_at:new Date().toISOString()}).eq("recipient_id",userId).eq("sender_id",peer).is("read_at",null);
   if(error)throw error;
  }
  const at=new Date().toISOString();
  for(const item of unread)item.read_at=at;
  if(chatPeer===peer&&currentUser?.id===userId)chatReadLastId=latest;
  // Clear only the specific private-chat badge after the server confirms.
  const row=[...$("chatFriends").querySelectorAll(".chat-friend")].find(el=>el.dataset.peerId===peer);
  row?.querySelector(".chat-unread")?.remove();
  $("chatFriends").dataset.renderSignature="";
  chatFriendsLastLoaded=0;
  if(!chatPeer&&chatMode==="private")void loadChatFriends();
 }catch(error){
  console.warn("Read receipt update failed",error);
  if(chatPeer===peer)chatStatus(chatText("已读状态同步失败，稍后重试","既読の同期に失敗しました","Read sync failed; retrying later"));
 }finally{chatReadBusy=false}
}
async function loadChatMessages(){
 if(!currentUser||!chatPeer)return;
 if(chatRefreshBusy){chatReloadQueued=true;return}
 chatRefreshBusy=true;
 const requestedPeer=chatPeer,requestedUser=currentUser.id;
 try{
 const {data,more}=await fetchMessageWindow(()=>supabaseClient.from("chat_messages").select("id,sender_id,recipient_id,body,created_at,read_at").or("and(sender_id.eq."+requestedUser+",recipient_id.eq."+requestedPeer+"),and(sender_id.eq."+requestedPeer+",recipient_id.eq."+requestedUser+")"),200);
 if(chatPeer!==requestedPeer||currentUser?.id!==requestedUser)return;
 chatConfirmedCache=mergeRecent(false,data,more);historyButton(false).hidden=!privateHistoryMore;
 chatSaveSnapshot(requestedPeer,chatConfirmedCache);
 chatLastFetchAt=Date.now();
 chatCachePeer=requestedPeer;
 chatRenderMessages();
 chatMarkRead();
 }catch(error){if(chatPeer===requestedPeer&&currentUser?.id===requestedUser)chatError(error?.message||String(error))}
 finally{chatRefreshBusy=false;if(chatReloadQueued){chatReloadQueued=false;if(chatPeer&&currentUser?.id===requestedUser)queueMicrotask(()=>loadChatMessages())}}


}
let chatUsernameLoadedFor=null;
async function chatLoadMyUsername(){
 if(!currentUser||chatUsernameLoadedFor===currentUser.id)return;
 const userId=currentUser.id,cacheKey="myplanner-own-username-"+userId;
 try{const cached=localStorage.getItem(cacheKey);if(cached!==null&&document.activeElement!==$("accountMyUsername"))$("accountMyUsername").value=cached}catch{}
 const {data,error}=await supabaseClient.rpc("chat_get_my_username");
 if(!error&&currentUser?.id===userId){
  if(document.activeElement!==$("accountMyUsername"))$("accountMyUsername").value=data||"";
  try{localStorage.setItem(cacheKey,data||"")}catch{}
  chatUsernameLoadedFor=userId;
 }
}
function chatUsernameValid(value){return /^[a-z0-9_]{3,20}$/.test(value)}
$("accountSaveUsername").addEventListener("click",async()=>{
 if(!currentUser)return;
 const username=$("accountMyUsername").value.trim().toLowerCase();
 const status=$("accountUsernameStatus");
 if(!chatUsernameValid(username)){status.textContent=chatText("用户名需要3–20位小写字母、数字或下划线","ユーザー名は英小文字・数字・_ の3〜20文字","Use 3–20 lowercase letters, numbers or underscores");return}
 const button=$("accountSaveUsername");button.disabled=true;
 try{
  const {error}=await supabaseClient.rpc("chat_set_username",{new_username:username});
  if(error)throw error;
  chatUsernameLoadedFor=currentUser.id;
  try{localStorage.setItem("myplanner-own-username-"+currentUser.id,username)}catch{}
  $("accountMyUsername").value=username;
  status.textContent=chatText("用户名已保存：@","ユーザー名を保存しました：@","Username saved: @")+username;
 }catch(error){status.textContent=error.message||String(error)}
 finally{button.disabled=false}
});
$("chatSearchUser").addEventListener("click",async()=>{
 if(!currentUser)return;
 const username=$("chatSearchUsername").value.trim().replace(/^@/,"").toLowerCase();
 const root=$("chatSearchResult");root.replaceChildren();
 if(!chatUsernameValid(username)){root.textContent=chatText("请输入完整用户名（3–20位）","ユーザー名を入力してください","Enter a full username");return}
 const button=$("chatSearchUser");button.disabled=true;root.textContent=chatText("搜索中…","検索中…","Searching…");
 try{
  const {data,error}=await supabaseClient.rpc("chat_find_username",{search_username:username});
  if(error)throw error;
  root.replaceChildren();
  const person=Array.isArray(data)?data[0]:null;
  if(!person){root.textContent=chatText("没有找到该用户名","ユーザーが見つかりません","No user found");return}
  const name=document.createElement("span");name.textContent="@"+person.username;
  root.append(name);
  if(person.id===currentUser.id){root.append(document.createTextNode(chatText("（这是你）","（自分）"," (You)")));return}
  const add=document.createElement("button");add.type="button";add.className="button button-primary";add.textContent=chatText("添加好友","友達を追加","Add friend");
  add.addEventListener("click",async()=>{
   add.disabled=true;
   try{const {error}=await supabaseClient.rpc("chat_add_friend",{friend_code:person.id});if(error)throw error;chatStatus(chatText("好友添加成功","友達を追加しました","Friend added"));root.replaceChildren();await loadChatFriends()}
   catch(error){chatError(error);add.disabled=false}
  });
  root.append(add);
 }catch(error){root.textContent=error.message||String(error)}
 finally{button.disabled=false}
});
$("chatCopyCode").addEventListener("click",async()=>{
 if(!currentUser)return;
 try{await navigator.clipboard.writeText(currentUser.id);chatStatus(chatText("邀请码已复制","コードをコピーしました","Code copied"))}
 catch{const identity=$("chatIdentity");identity.hidden=false;identity.textContent=currentUser.id;chatStatus(chatText("长按邀请码复制","コードを長押ししてコピー","Long press the code to copy"))}
});
$("chatShareCode").addEventListener("click",async()=>{
 if(!currentUser)return;
 const code=currentUser.id;
 if(navigator.share){try{await navigator.share({title:"SOVEREIGN",text:chatText("在 SOVEREIGN 添加我为好友：","SOVEREIGN で友達に追加：","Add me on SOVEREIGN: ")+code});return}catch(error){if(error.name==="AbortError")return}}
 try{await navigator.clipboard.writeText(code);chatStatus(chatText("邀请码已复制，可以发送给好友","コードをコピーしました","Code copied; send it to your friend"))}
 catch{const identity=$("chatIdentity");identity.hidden=false;identity.textContent=code}
});
$("chatPasteCode").addEventListener("click",async()=>{
 try{$("chatFriendCode").value=(await navigator.clipboard.readText()).trim();$("chatFriendCode").focus()}
 catch{$("chatFriendCode").focus();chatStatus(chatText("请长按输入框粘贴","入力欄を長押しして貼り付け","Long press the field to paste"))}
});
$("chatAddFriend").addEventListener("click",async()=>{
 if(!currentUser)return;
 const code=$("chatFriendCode").value.trim().toLowerCase();
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(code)){chatStatus(chatText("请输入完整的好友邀请码。","正しい招待コードを入力してください。","Enter a complete invite code."));return}
 const {error}=await supabaseClient.rpc("chat_add_friend",{friend_code:code});
 if(error){chatError(error);return}
 $("chatFriendCode").value="";chatStatus(chatText("好友添加成功！","友達を追加しました。","Friend added."));window.closeChatActionScreen?.();await loadChatFriends();
});
$("chatBack").addEventListener("click",chatShowList);
$("chatPhotoInput").addEventListener("change",e=>delivery.photos(e,false));
$("chatSendForm").addEventListener("submit",e=>{e.preventDefault();void delivery.text(false)});
$("chatMessages").addEventListener("scroll",()=>void chatMarkRead(),{passive:true});
/* v74: batch bursts of realtime events into one reconciliation request. */
let chatReconcileTimer=null;
function scheduleChatReconcile(){
 if(chatReconcileTimer!==null)return;
 chatReconcileTimer=setTimeout(()=>{
  chatReconcileTimer=null;
  if(!document.hidden&&document.body.dataset.activePage==="chat"&&chatPeer)loadChatMessages();
 },900);
}
/* v39: mobile Safari may suspend Realtime sockets; periodically reconcile from DB while chat is visible. */
setInterval(()=>{
 if(document.hidden||document.body.dataset.activePage!=="chat"||!currentUser)return;
 if(chatActiveGroup){if(Date.now()-groupMessageLastFetched>12000)groupLoadMessages();return}
 if(chatPeer){if(!document.hidden&&document.body.dataset.activePage==="chat"&&Date.now()-chatLastFetchAt>3000)loadChatMessages()}else if(chatMode==="private"&&Date.now()-chatFriendsLastLoaded>20000)loadChatFriends();
},3000);
function chatRefreshAfterReconnect(){
 if(document.hidden||document.body.dataset.activePage!=="chat"||!currentUser)return;
 if(chatActiveGroup)groupScheduleRefresh();
 else if(chatPeer)loadChatMessages();
 else if(chatMode==="group")groupLoadList(true);
 else loadChatFriends();
}
document.addEventListener("visibilitychange",chatRefreshAfterReconnect);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(refreshPlannerDay())render();if(currentUser)void loadCloudTasks()}});
window.addEventListener("online",()=>{if(currentUser)void loadCloudTasks()});
setInterval(()=>{if(!document.hidden){if(refreshPlannerDay())render();if(currentUser&&Object.keys(taskReadPending()).length)void loadCloudTasks()}},30000);
window.addEventListener("online",chatRefreshAfterReconnect);


/* v80: group chats are separate from private chats and require the group SQL setup. */
let chatMode="private",chatActiveGroup=null,groupPolling=false,groupLastSignature="",groupChannel=null;
let groupListLoading=false,groupListLastLoaded=0,groupListSignature="",groupMessageRefreshTimer=null,groupMessageLastFetched=0;
const groupListCacheKey="myplanner-groups-v1";
let groupListWarmedFor=null;
async function groupWarmListCache(){
 const userId=currentUser?.id;
 if(!userId||groupListWarmedFor===userId||chatMode==="group")return;
 groupListWarmedFor=userId;
 try{
  const {data:members,error}=await supabaseClient.from("chat_group_members").select("group_id").eq("user_id",userId);
  if(error)throw error;
  const ids=[...new Set((members||[]).map(x=>x.group_id))];
  let groups=[];
  if(ids.length){
   const res=await supabaseClient.from("chat_groups").select("id,name,created_by").in("id",ids);
   if(res.error)throw res.error;
   groups=res.data||[];
  }
  if(currentUser?.id!==userId||chatMode==="group")return;
  let existing=[];
  try{const cache=JSON.parse(localStorage.getItem(groupListCacheKey)||"null");if(cache?.userId===userId&&Array.isArray(cache.groups))existing=cache.groups}catch{}
  const old=new Map(existing.map(g=>[g.id,g]));
  const merged=groups.map(g=>({...old.get(g.id),...g}));
  localStorage.setItem(groupListCacheKey,JSON.stringify({userId,groups:merged}));
  groupQueueMediaPrefetch(merged,1);
 }catch(error){console.warn("Group list warmup unavailable",error);groupListWarmedFor=null}
}

const groupReadKey="myplanner-group-read-v1";
function groupReadTimes(){
 try{const all=JSON.parse(localStorage.getItem(groupReadKey)||"{}");return all[currentUser?.id]||{}}catch{return {}}
}
function groupMarkSeen(groupId,when){
 if(!currentUser||!groupId)return;
 try{
  const all=JSON.parse(localStorage.getItem(groupReadKey)||"{}");
  const times=all[currentUser.id]||{};
  const value=when||new Date().toISOString();
  if(!times[groupId]||times[groupId]<value)times[groupId]=value;
  all[currentUser.id]=times;localStorage.setItem(groupReadKey,JSON.stringify(all));
 }catch{}
}

/* v176 — Real group read receipts. Does not simulate reads locally:
   absent RLS/table => no group read count displayed.
   One row per member per group, written only by the reading user.
*/
let groupReceiptState={
 groupId:null,readers:new Map(),members:[],ready:false,messagesReady:false,lastRecordedMessageId:null,
 lastPoll:0,lastWrite:0,lastMemberFetch:0,polling:false,writing:false
};
let groupReceiptTimer=null;
function groupReceiptReset(groupId=null){
 if(groupReceiptTimer){clearInterval(groupReceiptTimer);groupReceiptTimer=null}
 groupReceiptState={
  groupId,readers:new Map(),members:[],ready:false,messagesReady:false,lastRecordedMessageId:null,
  lastPoll:0,lastWrite:0,lastMemberFetch:0,polling:false,writing:false
 };
}
function groupReceiptIsActive(groupId){
 return Boolean(groupId&&currentUser&&chatActiveGroup?.id===groupId
  &&!document.hidden&&document.body.dataset.activePage==="chat"
  &&!$("chatGroupConversation").hidden);
}
function groupReceiptNearBottom(){
 const root=$("chatGroupMessages");
 return Boolean(root&&root.scrollHeight-root.scrollTop-root.clientHeight<170);
}
function groupReceiptPaint(){
 const state=groupReceiptState;
 const root=$("chatGroupMessages");
 if(!root)return;
 const currentId=currentUser?.id;
 for(const bubble of root.querySelectorAll(".chat-bubble.mine[data-group-message-id]")){
  const time=bubble.querySelector(":scope > small");
  if(!time)continue;
  const base=time.dataset.baseClock||time.textContent.split(" · ")[0];
  time.dataset.baseClock=base;
  let full=base;
  if(state.ready&&state.groupId===chatActiveGroup?.id&&state.members.length>1){
   const created=Date.parse(bubble.dataset.groupMessageCreated||"");
   if(Number.isFinite(created)){
    let count=0;
    for(const member of state.members){
     if(member.user_id===currentId)continue;
     const joined=Date.parse(member.joined_at||"");
     if(Number.isFinite(joined)&&joined>created)continue;
     const readTime=Date.parse(state.readers.get(member.user_id)||"");
     if(Number.isFinite(readTime)&&readTime>=created)count++;
    }
    full+=" · "+chatText("已读","既読","Read")+" "+count;
   }
  }
  if(time.textContent!==full)time.textContent=full;
 }
}
async function groupReceiptMarkRead(){
 const state=groupReceiptState;
 const groupId=chatActiveGroup?.id,userId=currentUser?.id;
 if(!state.ready||!state.messagesReady||!groupReceiptIsActive(groupId)||state.groupId!==groupId
    ||!groupReceiptNearBottom()||state.writing
    ||Date.now()-state.lastWrite<6000)return;
 const root=$("chatGroupMessages");
 const latest=[...(root?.querySelectorAll(".chat-bubble[data-group-message-id]")||[])].at(-1);
 const latestId=latest?.dataset.groupMessageId;
 if(!latestId||state.lastRecordedMessageId===latestId)return;
 state.lastWrite=Date.now();
 state.writing=true;
 try{
  // Server trigger overwrites last_read_at with server time.
  const {data,error}=await supabaseClient.from("chat_group_read_receipts")
   .upsert({group_id:groupId,user_id:userId},{onConflict:"group_id,user_id"})
   .select("last_read_at").single();
  if(error)throw error;
  if(groupReceiptState!==state||!groupReceiptIsActive(groupId))return;
  if(data?.last_read_at)state.readers.set(userId,data.last_read_at);
  state.lastRecordedMessageId=latestId;
  groupReceiptPaint();
 }catch(error){
  if(groupReceiptState===state)state.lastWrite=Date.now();
  console.warn("Group read receipt update unavailable:",error?.message||error);
 }finally{state.writing=false}
}
async function groupReceiptPoll(force=false){
 const state=groupReceiptState,groupId=chatActiveGroup?.id;
 if(!groupId||state.groupId!==groupId||state.polling
    ||!groupReceiptIsActive(groupId))return;
 const now=Date.now();
 const minimumDelay=state.ready?9000:30000;
 if(!force&&now-state.lastPoll<minimumDelay)return;
 state.lastPoll=now;state.polling=true;
 try{
  const refreshMembers=!state.members.length||now-state.lastMemberFetch>60000;
  const [membership,receipts]=await Promise.all([
   refreshMembers?supabaseClient.from("chat_group_members").select("user_id,joined_at").eq("group_id",groupId):Promise.resolve({data:state.members,error:null}),
   supabaseClient.from("chat_group_read_receipts").select("user_id,last_read_at").eq("group_id",groupId)
  ]);
  if(membership.error)throw membership.error;
  if(receipts.error)throw receipts.error;
  if(groupReceiptState!==state||chatActiveGroup?.id!==groupId)return;
  state.members=membership.data||[];
  if(refreshMembers)state.lastMemberFetch=now;
  state.readers=new Map((receipts.data||[]).map(row=>[row.user_id,row.last_read_at]));
  state.ready=true;
  groupReceiptPaint();
  void groupReceiptMarkRead();
 }catch(error){
  if(groupReceiptState!==state)return;
  state.ready=false;
  groupReceiptPaint(); // Never display an invented '0' without confirmed backend.
  if(state.lastPoll===now)console.info("Group read counts require the v176 Supabase migration:",error?.message||error);
 }finally{state.polling=false}
}
function groupReceiptStart(groupId){
 groupReceiptReset(groupId);
 // Read receipts poll independently from messages; do not rebuild message bubbles.
 groupReceiptTimer=setInterval(()=>{
  if(groupReceiptIsActive(groupId))void groupReceiptPoll();
 },12000);
 void groupReceiptPoll(true);
}
document.addEventListener("visibilitychange",()=>{
 if(!document.hidden&&chatActiveGroup?.id){
  void groupReceiptPoll(true);
  void groupReceiptMarkRead();
 }
});

let groupListRequestId=0;
async function groupFetchPreviews(groups){
 if(!currentUser||!groups.length)return groups;
 const userId=currentUser.id,readTimes=groupReadTimes();
 return Promise.all(groups.map(async group=>{
  try{
   const latest=await supabaseClient.from("chat_group_messages").select("id,body,created_at,sender_id").eq("group_id",group.id).order("created_at",{ascending:false}).limit(1);
   if(latest.error)throw latest.error;
   const message=latest.data?.[0];
   if(!message)return {...group,preview:"",previewTime:"",unread:0};
   let unread=0;
   const since=readTimes[group.id];
   if(since){
    const result=await supabaseClient.from("chat_group_messages").select("id",{count:"exact",head:true}).eq("group_id",group.id).gt("created_at",since).neq("sender_id",userId);
    if(!result.error)unread=result.count||0;
   }else{
    // Existing groups start without a historical unread backlog.
    groupMarkSeen(group.id,message.created_at);
   }
   const body=message.body||"";
   const preview=body.startsWith("[myplanner-group-image]:")?chatText("📷 图片","📷 写真","📷 Photo"):body;
   return {...group,preview,previewTime:message.created_at,unread};
  }catch{return group}
 }));
}
function groupRenderList(groups){
 const signature=uiLanguage+"|"+JSON.stringify(groups.map(g=>[g.id,g.name,g.created_by,g.preview,g.previewTime,g.unread]));
 if(signature===groupListSignature&&$("chatGroups").children.length)return;
 groupListSignature=signature;
 const root=$("chatGroups"),fragment=document.createDocumentFragment();
 if(!groups.length){const empty=document.createElement("p");empty.className="chat-group-empty";empty.textContent=chatText("还没有群聊，创建或加入一个吧","グループはまだありません。作成または参加してください","No groups yet. Create or join one.");fragment.append(empty)}
 for(const group of groups){
  const btn=document.createElement("button");btn.type="button";btn.className="chat-friend";
  const avatar=document.createElement("span");avatar.className="chat-list-avatar";avatar.textContent=chatText("群","グ","G");
  const info=document.createElement("span");info.className="chat-friend-info";
  const name=document.createElement("strong");name.textContent=group.name;
  const hint=document.createElement("small");hint.textContent=group.preview||chatText("暂无消息","メッセージなし","No messages yet");
  hint.style.cssText="display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:58vw";
  info.append(name,hint);btn.append(avatar,info);
  const side=document.createElement("span");side.style.cssText="display:flex;flex-direction:column;align-items:flex-end;gap:6px;margin-left:auto;flex-shrink:0";
  if(group.previewTime){const time=document.createElement("small");time.textContent=formatChatClock(group.previewTime);side.append(time)}
  if(group.unread>0){const badge=document.createElement("span");badge.textContent=group.unread>99?"99+":String(group.unread);badge.setAttribute("aria-label",chatText("未读消息","未読メッセージ","Unread messages"));badge.style.cssText="background:var(--accent);color:var(--on-accent);border-radius:999px;min-width:22px;height:22px;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700";side.append(badge)}
  btn.append(side);btn.addEventListener("click",()=>groupOpen(group));fragment.append(btn);
 }
 root.replaceChildren(fragment);
 groupQueueMediaPrefetch(groups,2);
}
function groupShowCachedList(){
 if(!currentUser||chatActiveGroup)return;
 try{const cache=JSON.parse(localStorage.getItem(groupListCacheKey)||"null");if(cache?.userId===currentUser.id&&Array.isArray(cache.groups))groupRenderList(cache.groups)}catch{}
}

function groupStatus(message){$("chatGroupStatus").textContent=message}
function groupError(error){groupStatus(error?.message||String(error))}
function refreshChatLocalizedViews(){
 /* Fast language patch, even when the group message cache is empty.
    Keep currently mounted media and scroll position undisturbed. */
 const own=chatText("我","私","Me");
 for(const id of ["chatMessages","chatGroupMessages"]){
  const root=$(id);if(!root)continue;
  root.querySelectorAll(".chat-bubble.mine.chat-with-avatar").forEach(el=>{el.dataset.avatar=own});
  root.querySelectorAll(".chat-bubble.mine .group-message-sender").forEach(el=>{el.textContent=own});
  root.querySelectorAll(".chat-avatar-action").forEach(el=>el.setAttribute("aria-label",chatText("设置用户备注","相手の表示名を設定","Set contact nickname")));
  root.querySelectorAll(".chat-bubble>small").forEach(el=>{el.textContent=el.textContent.replace(/ · (?:已读|既読|Read)(?=\s\d+|$)/g," · "+chatText("已读","既読","Read"))});
  root.querySelectorAll(".chat-quoted-message>strong").forEach(el=>{if(["回复消息","返信","Reply"].includes(el.textContent.trim()))el.textContent=chatText("回复消息","返信","Reply")});
 }
 $("chatFriends")?.querySelectorAll(".chat-friend-info small").forEach(el=>{
  const mine=el.dataset.previewMine===undefined?undefined:el.dataset.previewMine==="true";
  el.textContent=chatLocalizedFriendPreview(el.textContent,mine);
 });
  chatLastSignature="";
  groupLastSignature="";
  if(chatPeer)chatRenderMessages();
  if(chatActiveGroup){
   groupRenderMessages(groupConfirmedItems);
  }
  if(chatMode==="group"&&!chatActiveGroup){
   groupListSignature="";
   groupShowCachedList();
  }
}
window.chatRefreshLocalizedViews=refreshChatLocalizedViews;
function groupMode(mode){
 if(chatPeer)chatShowList();
 if(chatActiveGroup)groupClose();
 chatMode=mode;
 $("chatPrivateMode").classList.toggle("active",mode==="private");
 $("chatGroupMode").classList.toggle("active",mode==="group");
 $("chatFriends").hidden=mode!=="private";
 $("chatGroups").hidden=mode!=="group";
 $("chatGroupTools").hidden=true;
 $("chatToggleAdd").hidden=false;
 $("chatInviteSection").hidden=true;
 $("chatToggleAdd").setAttribute("aria-expanded","false");
 $("chatToggleAdd").setAttribute("aria-controls",mode==="group"?"chatGroupTools":"chatInviteSection");
 $("chatToggleAdd").setAttribute("aria-label",mode==="group"?chatText("创建或加入群聊","グループを作成・参加","Create or join a group"):chatText("添加好友","友達を追加","Add friend"));
 $("chatStatus").hidden=mode==="group";
 if(mode==="private"&&$("chatStatus").dataset.friendsSyncedCount!==undefined)updateChatLanguage();
 $("chatTitle").textContent=chatText("聊天","チャット","Chats");
 if(mode==="group"){groupShowCachedList();groupLoadList()}else loadChatFriends();
}
async function groupLoadList(force=false){
 if(!currentUser||chatMode!=="group"||chatActiveGroup||groupListLoading)return;
 if(!force&&Date.now()-groupListLastLoaded<12000)return;
 groupListLoading=true;const userId=currentUser.id;
 try{
  const {data:membership,error}=await supabaseClient.from("chat_group_members").select("group_id").eq("user_id",userId);
  if(error)throw error;
  const ids=[...new Set((membership||[]).map(m=>m.group_id))];
  let groups=[];
  if(ids.length){const result=await supabaseClient.from("chat_groups").select("id,name,created_by").in("id",ids);if(result.error)throw result.error;groups=result.data||[]}
  if(currentUser?.id!==userId||chatMode!=="group"||chatActiveGroup)return;
  groupListLastLoaded=Date.now();
  // Show the list as soon as group metadata arrives. Unread/last-message
  // previews can update separately; a slow preview query must not block taps.
  let saved=[];
  try{
   const previous=JSON.parse(localStorage.getItem(groupListCacheKey)||"null");
   if(previous?.userId===userId&&Array.isArray(previous.groups))saved=previous.groups;
  }catch{}
  const byId=new Map(saved.map(g=>[g.id,g]));
  groupRenderList(groups.map(group=>({...byId.get(group.id),...group})));
  const enriched=await groupFetchPreviews(groups);
  if(currentUser?.id!==userId||chatMode!=="group"||chatActiveGroup)return;
  groupRenderList(enriched);
  const validGroups=new Set(groups.map(g=>g.id));
  try{
   for(let i=sessionStorage.length-1;i>=0;i--){
    const key=sessionStorage.key(i);
    const prefix="myplanner-group-msg-"+userId+"-";
    if(key?.startsWith(prefix)&&!validGroups.has(key.slice(prefix.length)))sessionStorage.removeItem(key);
   }
  }catch{}
  try{localStorage.setItem(groupListCacheKey,JSON.stringify({userId,groups:enriched}))}catch{}
 }catch(error){groupError(error)}
 finally{groupListLoading=false}
}
const GROUP_REPLY_PREFIX="[myplanner-group-reply]:";
let groupReplyTarget=null;
const groupRecallBusy=new Set();
const GROUP_HIDDEN_KEY="myplanner-group-hidden-v1";
function groupHiddenIds(groupId){
 if(!currentUser)return new Set();
 try{const all=JSON.parse(localStorage.getItem(GROUP_HIDDEN_KEY)||"{}");return new Set(all[currentUser.id+"|"+groupId]||[])}catch{return new Set()}
}
function groupHideForMe(item){
 if(!currentUser||!chatActiveGroup)return;
 const groupId=chatActiveGroup.id,userId=currentUser.id,key=userId+"|"+groupId;
 if(!confirm(chatText("仅在此设备隐藏这条群消息？其他成员仍然可以看到。","この端末でのみ非表示にしますか？","Hide this group message on this device only?")))return;
 try{
  const all=JSON.parse(localStorage.getItem(GROUP_HIDDEN_KEY)||"{}");
  all[key]=[...new Set([...(all[key]||[]),String(item.id)])].slice(-3000);
  localStorage.setItem(GROUP_HIDDEN_KEY,JSON.stringify(all));
 }catch(error){groupError(error);return}
 groupLastSignature="";
 document.querySelectorAll("#chatGroupMessages [data-group-message-id]").forEach(el=>{if(el.dataset.groupMessageId===String(item.id))el.remove()});
 groupLoadMessages();
}

function groupParseReply(body){
 if(typeof body!=="string"||!body.startsWith(GROUP_REPLY_PREFIX))return null;
 try{const data=JSON.parse(body.slice(GROUP_REPLY_PREFIX.length));return typeof data.text==="string"&&typeof data.quote==="string"?data:null}catch{return null}
}
function groupPlainBody(body){return groupParseReply(body)?.text??body}
function groupQuote(body){
 const text=String(groupPlainBody(body)||"");
 return text.startsWith("[myplanner-group-image]:")?chatText("图片","画像","Photo"):text.replace(/\\s+/g," ").slice(0,100);
}
function groupUpdateReplyPreview(){
 let node=document.getElementById("chatGroupReplyPreview");
 if(!node){
  node=document.createElement("div");node.id="chatGroupReplyPreview";node.className="chat-reply-preview";
  const form=$("chatGroupSendForm");form.parentNode.insertBefore(node,form);
 }
 node.replaceChildren();node.hidden=!groupReplyTarget;
 if(!groupReplyTarget)return;
 const info=document.createElement("span");info.className="chat-reply-preview-info";
 const title=document.createElement("strong");title.textContent=chatText("正在回复","返信中","Replying to");
 const quote=document.createElement("span");quote.textContent=groupQuote(groupReplyTarget.body);
 info.append(title,quote);
 const close=document.createElement("button");close.type="button";close.className="chat-reply-close";close.textContent="×";
 close.setAttribute("aria-label",chatText("取消回复","返信をキャンセル","Cancel reply"));
 close.addEventListener("click",()=>{groupReplyTarget=null;groupUpdateReplyPreview()});
 node.append(info,close);
}
async function groupRecallMessage(item){
 if(!currentUser||!chatActiveGroup||item.sender_id!==currentUser.id)return;
 const id=String(item.id),groupId=chatActiveGroup.id,userId=currentUser.id;
 if(groupRecallBusy.has(id)||!confirm(chatText("撤回这条群消息？所有群成员都将看不到它。","このグループメッセージを取り消しますか？","Recall this message for everyone in the group?")))return;
 groupRecallBusy.add(id);
 try{
  const {data,error}=await supabaseClient.from("chat_group_messages").delete().eq("id",item.id).eq("group_id",groupId).eq("sender_id",userId).select("id");
  if(error)throw error;
  if(!data?.length)throw new Error(chatText("服务器未授权删除，请检查群消息 DELETE 权限。","グループメッセージの削除権限を確認してください。","Group message DELETE permission is missing."));
  if(currentUser?.id===userId){void delivery.clean(delivery.photoPath(item.body),userId).catch(e=>console.warn("Group photo cleanup failed",e))}
   if(currentUser?.id!==userId)return;
   for(const storage of [sessionStorage,localStorage])try{const key="myplanner-group-msg-"+userId+"-"+groupId,cached=JSON.parse(storage.getItem(key)||"null");if(Array.isArray(cached?.items)){cached.items=cached.items.filter(x=>String(x.id)!==id);storage.setItem(key,JSON.stringify(cached))}}catch{}
   if(chatActiveGroup?.id!==groupId)return;
  removeHistoryId(true,id);document.querySelectorAll("#chatGroupMessages [data-group-message-id]").forEach(el=>{if(el.dataset.groupMessageId===id)el.remove()});
  groupLastSignature="";
  try{
   const key="myplanner-group-msg-"+userId+"-"+groupId;
   const cached=JSON.parse(sessionStorage.getItem(key)||"null");
   if(Array.isArray(cached?.items)){cached.items=cached.items.filter(x=>String(x.id)!==id);sessionStorage.setItem(key,JSON.stringify(cached))}
  }catch{}
  if(groupReplyTarget?.id===id){groupReplyTarget=null;groupUpdateReplyPreview()}
  groupStatus(chatText("消息已撤回","メッセージを取り消しました","Message recalled"));
  groupScheduleRefresh();
 }catch(error){groupError(error);alert(chatText("撤回失败：","取り消し失敗：","Recall failed: ")+(error?.message||String(error)))}
 finally{groupRecallBusy.delete(id)}
}
function groupMessageActions(bubble,item){
 let timer=null,x=0,y=0,opened=false;
 const cancel=()=>{if(timer!==null){clearTimeout(timer);timer=null}};
 const open=()=>{
  if(opened)return;opened=true;cancel();chatCloseMessageMenu();
  const menu=document.createElement("div");menu.className="chat-context-menu";menu.setAttribute("role","menu");
  const add=(label,action,extra="")=>{
   const btn=document.createElement("button");btn.type="button";btn.className="chat-context-option "+extra;btn.textContent=label;
   btn.addEventListener("click",e=>{e.stopPropagation();chatCloseMessageMenu();action()});menu.append(btn);
  };
  if(!String(groupPlainBody(item.body)||"").startsWith("[myplanner-group-image]:")){
   add(chatText("复制","コピー","Copy"),async()=>{
    const value=String(groupPlainBody(item.body)||"");
    try{await navigator.clipboard.writeText(value);groupStatus(chatText("已复制","コピーしました","Copied"))}
    catch{window.prompt(chatText("复制消息","メッセージをコピー","Copy message"),value)}
   });
  }
  add(chatText("回复","返信","Reply"),()=>{
   groupReplyTarget={id:String(item.id),body:item.body,groupId:chatActiveGroup?.id};
   groupUpdateReplyPreview();$("chatGroupMessageInput").focus();
  });
  if(item.sender_id===currentUser?.id)add(chatText("撤回","送信取消","Recall"),()=>groupRecallMessage(item),"danger");
  add(chatText("仅为我删除","自分のみ削除","Delete for me"),()=>groupHideForMe(item),"danger");
  document.body.append(menu);chatMenuNode=menu;
  chatPlaceMessageMenu(menu,bubble);
  setTimeout(()=>document.addEventListener("pointerdown",chatDismissMessageMenu,{once:true}),0);
 };
 bubble.addEventListener("pointerdown",e=>{if(e.button!==0||e.target.closest("button,a,img"))return;x=e.clientX;y=e.clientY;opened=false;cancel();timer=setTimeout(open,480)});
 bubble.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-x)>12||Math.abs(e.clientY-y)>12)cancel()});
 for(const type of ["pointerup","pointercancel","pointerleave"])bubble.addEventListener(type,cancel);
 bubble.addEventListener("contextmenu",e=>{e.preventDefault();open()});
}
function groupClose(){
 delivery.closePhotos();delivery.bindDraft(true,null);
 groupReplyTarget=null;groupUpdateReplyPreview();
 if(groupMessageRefreshTimer){clearTimeout(groupMessageRefreshTimer);groupMessageRefreshTimer=null}
 $("chatGroupMembersPanel").hidden=true;$("chatGroupInvitePanel").hidden=true;
 groupReceiptReset();
 groupScrollStop();
 chatActiveGroup=null;groupLastSignature="";
 if(groupChannel){supabaseClient.removeChannel(groupChannel);groupChannel=null}
 $("chatGroupConversation").hidden=true;$("chatModeSwitch").hidden=false;
 $("chatGroups").hidden=chatMode!=="group";$("chatGroupTools").hidden=true;$("chatToggleAdd").setAttribute("aria-expanded","false");
 document.body.classList.remove("chat-open");
 if(chatMode==="group")groupLoadList(true);
}
let groupPanelPrefetch=null;
function groupPreparePanels(group){
 if(!currentUser||!group)return;
 const userId=currentUser.id,groupId=group.id;
 const members=supabaseClient.from("chat_group_members").select("user_id,joined_at").eq("group_id",groupId).order("joined_at").then(x=>x);
 const friends=supabaseClient.from("chat_friends").select("user_a,user_b").or("user_a.eq."+userId+",user_b.eq."+userId).then(x=>x);
 const inviteMembers=supabaseClient.from("chat_group_members").select("user_id").eq("group_id",groupId).then(x=>x);
 groupPanelPrefetch={groupId,userId,members,friends,inviteMembers};
}
let groupPanelWarm=null;
function groupWarmPanels(group){
 if(!currentUser||!group)return;
 const state={groupId:group.id,userId:currentUser.id,membersPending:true,invitePending:true};
 groupPanelWarm=state;
 groupShowMembers(true).catch(error=>console.warn("Member preload failed",error)).finally(()=>{state.membersPending=false});
 if(group.created_by===currentUser.id){
  groupLoadInviteFriends(true).catch(error=>console.warn("Invite preload failed",error)).finally(()=>{state.invitePending=false});
 }else state.invitePending=false;
}
/* v181: Group conversation scroll-follow state.
   Keep the newest message visible when photos decode or expand. A user who
   deliberately swipes up to read history keeps their own scroll position.
*/
const groupScrollFollow={groupId:null,followLatest:false,lastUserMove:0,scheduled:false,touchY:null,gesture:false,blockAutoUntil:0,latestDistance:0};
let groupMediaResizeObserver=null;
function groupScrollUpdateJump(){
 const button=$("chatGroupJumpToLatest");
 const root=$("chatGroupMessages");
 if(!button||!root||!chatActiveGroup){if(button&&!button.hidden)button.hidden=true;return}
 const distance=root.scrollHeight-root.scrollTop-root.clientHeight;
 const shouldHide=groupScrollFollow.followLatest||distance<170;
 if(button.hidden!==shouldHide)button.hidden=shouldHide;
}
function groupScrollBegin(groupId){
 groupScrollFollow.groupId=groupId;
 groupScrollFollow.followLatest=true;
 groupScrollFollow.lastUserMove=0;
 groupScrollFollow.touchY=null;
 groupScrollFollow.gesture=false;
 groupScrollFollow.blockAutoUntil=0;
 groupScrollFollow.latestDistance=0;
 groupScrollFollow.scheduled=false;
 if(groupMediaResizeObserver)groupMediaResizeObserver.disconnect();
 groupScrollUpdateJump();
}
function groupScrollStop(){
 groupScrollFollow.groupId=null;
 groupScrollFollow.followLatest=false;
 groupScrollFollow.scheduled=false;
 groupScrollFollow.touchY=null;
 groupScrollFollow.gesture=false;
 groupScrollFollow.blockAutoUntil=0;
 if(groupMediaResizeObserver)groupMediaResizeObserver.disconnect();
 const jump=$("chatGroupJumpToLatest");
 if(jump)jump.hidden=true;
}
function groupScrollPin(groupId=chatActiveGroup?.id,forced=false){
 const state=groupScrollFollow;
 if(!groupId||state.groupId!==groupId||!state.followLatest||state.scheduled)return;
 if(!forced&&(state.gesture||Date.now()<state.blockAutoUntil))return;
 state.scheduled=true;
 requestAnimationFrame(()=>{
  state.scheduled=false;
  const root=$("chatGroupMessages");
  if(!root||!chatActiveGroup||chatActiveGroup.id!==groupId||state.groupId!==groupId||!state.followLatest)return;
  if(!forced&&(state.gesture||Date.now()<state.blockAutoUntil))return;
  const bottom=Math.max(0,root.scrollHeight-root.clientHeight);
  if(Math.abs(root.scrollTop-bottom)>2)root.scrollTop=bottom;
  state.latestDistance=0;
  groupScrollUpdateJump();
 });
}
function groupScrollWatchMedia(){
 const root=$("chatGroupMessages");
 if(!root||!window.ResizeObserver||!chatActiveGroup)return;
 if(!groupMediaResizeObserver){
  groupMediaResizeObserver=new ResizeObserver(()=>{
   if(groupScrollFollow.followLatest)groupScrollPin();
  });
 }
 groupMediaResizeObserver.disconnect();
 // The most recent image messages are most likely to affect the open viewport.
 const frames=root.querySelectorAll(".chat-media-frame");
 for(const frame of Array.from(frames).slice(-6))groupMediaResizeObserver.observe(frame);
}
function groupScrollTrackIntent(){
 const state=groupScrollFollow;
 const root=$("chatGroupMessages");
 if(!root||!chatActiveGroup||state.groupId!==chatActiveGroup.id)return;
 const distance=Math.max(0,root.scrollHeight-root.scrollTop-root.clientHeight);
 state.latestDistance=distance;
 // Scroll events must never write scrollTop: doing so steals momentum gestures.
 if(distance<32&&!state.gesture){
  state.followLatest=true;
 }else if(state.gesture||Date.now()<state.blockAutoUntil){
  state.followLatest=false;
 }
 groupScrollUpdateJump();
}
function groupScrollWireUserGestures(){
 const root=$("chatGroupMessages");
 if(!root)return;
 const conv=$("chatGroupConversation");
 let jump=$("chatGroupJumpToLatest");
 if(!jump&&conv){
  jump=document.createElement("button");
  jump.id="chatGroupJumpToLatest";jump.className="chat-jump-to-latest";
  jump.type="button";jump.hidden=true;
  jump.setAttribute("aria-label",chatText("跳到最新消息","最新メッセージへ","Jump to latest"));
  jump.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  conv.append(jump);
 }
 jump?.addEventListener("click",()=>{
  groupScrollFollow.followLatest=true;
  groupScrollFollow.gesture=false;
  groupScrollFollow.blockAutoUntil=0;
  groupScrollPin(chatActiveGroup?.id,true);
  groupScrollUpdateJump();
 });
 const beginGesture=()=>{
  groupScrollFollow.gesture=true;
  groupScrollFollow.followLatest=false;
  groupScrollFollow.lastUserMove=Date.now();
  groupScrollFollow.blockAutoUntil=Date.now()+900;
 };
 const endGesture=()=>{
  groupScrollFollow.gesture=false;
  groupScrollFollow.touchY=null;
  groupScrollFollow.blockAutoUntil=Date.now()+450;
  // Native momentum stays in control; only the user's own return to bottom
  // (or explicit jump button) will re-enable auto-follow.
  groupScrollTrackIntent();
 };
 root.addEventListener("touchstart",e=>{
  if(e.touches.length!==1)return;
  groupScrollFollow.touchY=e.touches[0].clientY;
  beginGesture();
 },{passive:true});
 root.addEventListener("touchmove",e=>{
  if(e.touches.length!==1||groupScrollFollow.touchY===null)return;
  if(Math.abs(e.touches[0].clientY-groupScrollFollow.touchY)>5){
   groupScrollFollow.lastUserMove=Date.now();
   groupScrollFollow.blockAutoUntil=Date.now()+900;
  }
 },{passive:true});
 root.addEventListener("touchend",endGesture,{passive:true});
 root.addEventListener("touchcancel",endGesture,{passive:true});
 root.addEventListener("wheel",()=>{beginGesture();groupScrollFollow.gesture=false},{passive:true});
 root.addEventListener("scroll",groupScrollTrackIntent,{passive:true});
 root.addEventListener("keydown",e=>{
  if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)){
   beginGesture();groupScrollFollow.gesture=false;
  }
 });
 // iOS Safari dynamically changes the viewport when its browser bars move.
 const keepLatestAfterViewportChange=()=>{if(groupScrollFollow.followLatest)groupScrollPin()};
 window.addEventListener("resize",keepLatestAfterViewportChange,{passive:true});
 window.visualViewport?.addEventListener("resize",keepLatestAfterViewportChange,{passive:true});
 // Keyboard resize may change only the message-list box, not window size.
 // Keep the most recent bubble in view while latest-message follow is active.
 if(window.ResizeObserver){
  let previousHeight=0;
  new ResizeObserver(entries=>{
   if(document.body.dataset.activePage!=="chat"||!chatActiveGroup||!groupScrollFollow.followLatest||groupScrollFollow.gesture)return;
   const height=Math.round(entries[0]?.contentRect?.height||root.clientHeight);
   if(!height||Math.abs(height-previousHeight)<2)return;
   previousHeight=height;
   groupScrollPin(chatActiveGroup.id,true);
  }).observe(root);
 }
}

async function groupOpen(group){
 olderGroup=[];groupConfirmedItems=[];groupHistoryExpanded=false;groupHistoryMore=false;historyButton(true).hidden=true;
 if(groupMessageRefreshTimer){clearTimeout(groupMessageRefreshTimer);groupMessageRefreshTimer=null}
 if(groupChannel){supabaseClient.removeChannel(groupChannel);groupChannel=null}
 groupReplyTarget=null;groupUpdateReplyPreview();
 chatActiveGroup=group;delivery.bindDraft(true,group.id);void delivery.activate(currentUser.id).catch(console.warn);groupLastSignature="";groupMessageLastFetched=0;
 groupScrollBegin(group.id);
 groupReceiptReset(group.id);
 groupMarkSeen(group.id);
 $("chatGroupTitle").textContent=group.name;
 $("chatGroups").hidden=true;$("chatGroupTools").hidden=true;$("chatModeSwitch").hidden=true;
 $("chatGroupConversation").hidden=false;document.body.classList.add("chat-open");
 $("chatGroupMessages").replaceChildren();delete $("chatGroupMessages").dataset.loaded;
 $("chatGroupMessages").style.overflowAnchor="auto";
 $("chatGroupMembersPanel").hidden=true;$("chatGroupInvitePanel").hidden=true;
 if(!groupShowPrefetchedMessages(group.id))groupShowCachedMessages(group.id);
 groupScrollPin(group.id);
 groupReceiptStart(group.id);
 groupChannel=supabaseClient.channel("group-"+group.id)
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_group_messages",filter:"group_id=eq."+group.id},()=>groupScheduleRefresh())
 .on("postgres_changes",{event:"DELETE",schema:"public",table:"chat_group_messages"},payload=>{if(chatActiveGroup?.id===group.id){removeHistoryId(true,payload.old?.id);groupLastSignature="";groupRenderMessages(groupConfirmedItems);groupScheduleRefresh()}})
 .subscribe();
 const messagesRequest=groupLoadMessages();
 groupPreparePanels(group);
 groupWarmPanels(group);
 await messagesRequest;
}
function groupScheduleRefresh(){
 if(groupMessageRefreshTimer||!chatActiveGroup)return;
 groupMessageRefreshTimer=setTimeout(()=>{groupMessageRefreshTimer=null;if(chatActiveGroup&&!document.hidden)groupLoadMessages()},250);
}
function groupShowCachedMessages(groupId){
 if(!currentUser)return;
 try{const key="myplanner-group-msg-"+currentUser.id+"-"+groupId;const cache=JSON.parse(sessionStorage.getItem(key)||localStorage.getItem(key)||"null");if(Array.isArray(cache?.items)&&chatActiveGroup?.id===groupId){groupRenderMessages(cache.items);groupLastSignature=uiLanguage+"|"+cache.items.map(m=>m.id+":"+chatRemarkFor(m.sender_id)).join(",")}}catch{}
}
function groupRenderMessages(items){
 if(!chatActiveGroup)return;groupConfirmedItems=items;
 const root=$("chatGroupMessages"),nearBottom=root.scrollHeight-root.scrollTop-root.clientHeight<140;
 const hidden=groupHiddenIds(chatActiveGroup?.id);
 const visibleItems=items.filter(item=>!hidden.has(String(item.id)));
 const priorityImages=new Set(visibleItems.filter(item=>typeof item.body==="string"&&
  item.body.startsWith("[myplanner-group-image]:")).slice(-2).map(item=>String(item.id)));
 /* Ignore temporary sends when comparing the visible server-message prefix.
    This preserves existing photo nodes rather than rebuilding the whole list. */
 for(const node of [...root.querySelectorAll(":scope > [data-pending-key]")])node.remove();
 const oldNodes=[...root.children].filter(node=>node.dataset.groupMessageId!==undefined);
 const oldIds=oldNodes.map(node=>node.dataset.groupMessageId);
 const keepLocal=[],localPreviews=[];
 const context=uiLanguage+"|"+[...new Set(visibleItems.map(item=>item.sender_id))]
   .map(id=>id+":"+chatRemarkFor(id)).join(",");
 const canAppend=oldIds.length>0&&root.dataset.renderContext===context
   &&visibleItems.length>=oldIds.length
   &&oldIds.every((id,i)=>id===String(visibleItems[i].id));
 const canPrepend=!canAppend&&oldIds.length>0&&root.dataset.renderContext===context
   &&visibleItems.length>=oldIds.length
   &&oldIds.every((id,i)=>id===String(visibleItems[visibleItems.length-oldIds.length+i].id));
 const fragment=document.createDocumentFragment();
 const incoming=canAppend?visibleItems.slice(oldIds.length)
  :canPrepend?visibleItems.slice(0,visibleItems.length-oldIds.length):visibleItems;
 for(const item of incoming){
  const bubble=document.createElement("div");bubble.dataset.groupMessageId=String(item.id);bubble.dataset.groupMessageCreated=item.created_at;bubble.className="chat-bubble"+(item.sender_id===currentUser.id?" mine":"");chatBubbleAvatar(bubble,item.sender_id,true);
  const sender=document.createElement("span");sender.className="group-message-sender";sender.textContent=item.sender_id===currentUser.id?chatText("我","私","Me"):(chatRemarkFor(item.sender_id)||item.sender_id.slice(0,8));
  const parsedReply=!item.body.startsWith("[myplanner-group-image]:")?groupParseReply(item.body):null;
  const body=document.createElement(parsedReply?"div":"span");
  if(parsedReply)chatMarkReplyBubble(bubble);
  if(item.body.startsWith("[myplanner-group-image]:")){
   const path=item.body.slice("[myplanner-group-image]:".length);
   if(/^[0-9a-f-]{36}\/[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp|gif)$/i.test(path)){
    chatAttachStoredPhoto(body,path,true,priorityImages.has(String(item.id)));

   }else body.textContent=chatText("照片无效","無効な画像","Invalid photo");
  }else{
   if(parsedReply)chatBuildReplyBody(body,parsedReply);
   else body.textContent=item.body;
  }
  const time=document.createElement("small");time.className="chat-clock";time.textContent=formatChatClock(item.created_at);time.dataset.baseClock=time.textContent;
  bubble.append(body,time);groupMessageActions(bubble,item);fragment.append(bubble);
 }
 const beforeHeight=root.scrollHeight;
 const beforeTop=root.scrollTop;
 if(canAppend){
  for(const node of localPreviews)if(!keepLocal.includes(node))node.remove();
  root.insertBefore(fragment,keepLocal[0]||null);
 }else if(canPrepend){
  for(const node of localPreviews)if(!keepLocal.includes(node))node.remove();
  root.prepend(fragment);
 }else root.replaceChildren(fragment,...keepLocal);
 if(canPrepend&&!groupScrollFollow.followLatest)
  root.scrollTop=beforeTop+Math.max(0,root.scrollHeight-beforeHeight);
 root.dataset.renderContext=context;
 delivery.groupPending();
 if(groupScrollFollow.followLatest&&!groupScrollFollow.gesture&&Date.now()>=groupScrollFollow.blockAutoUntil)
  root.scrollTop=Math.max(0,root.scrollHeight-root.clientHeight);
 root.dataset.loaded="1";
 groupScrollWatchMedia();
 groupScrollPin();
 groupScrollUpdateJump();
 groupReceiptPaint();
}
async function groupLoadMessages(){
 if(groupPolling||!chatActiveGroup||!currentUser)return;
 groupPolling=true;const groupId=chatActiveGroup.id,userId=currentUser.id;groupMessageLastFetched=Date.now();
 try{
  const {data,more}=await fetchMessageWindow(()=>supabaseClient.from("chat_group_messages").select("id,sender_id,body,created_at").eq("group_id",groupId),150);
  if(!chatActiveGroup||chatActiveGroup.id!==groupId||currentUser?.id!==userId)return;
  const items=mergeRecent(true,data,more);historyButton(true).hidden=!groupHistoryMore;const signature=uiLanguage+"|"+items.map(m=>m.id+":"+chatRemarkFor(m.sender_id)+":"+m.body).join(",");
  if(signature===groupLastSignature){if(groupReceiptState.groupId===groupId)groupReceiptState.messagesReady=true;void groupReceiptMarkRead();return;}
  groupLastSignature=signature;
  groupRenderMessages(items);
  if(groupReceiptState.groupId===groupId)groupReceiptState.messagesReady=true;
  groupMarkSeen(groupId,items[items.length-1]?.created_at);
  void groupReceiptMarkRead();
  try{const key="myplanner-group-msg-"+currentUser.id+"-"+groupId;const payload=JSON.stringify({items:items.slice(-60)});sessionStorage.setItem(key,payload);localStorage.setItem(key,payload)}catch{}
 }catch(error){if(chatActiveGroup?.id===groupId&&currentUser?.id===userId)groupError(error);groupMessageLastFetched=0}
 finally{groupPolling=false}
}
$("chatPrivateMode").addEventListener("click",()=>groupMode("private"));
$("chatGroupMode").addEventListener("click",()=>groupMode("group"));
$("chatGroupBack").addEventListener("click",groupClose);
$("chatGroupMessages").addEventListener("scroll",()=>{if(chatActiveGroup)void groupReceiptMarkRead()},{passive:true});
groupScrollWireUserGestures();
$("chatCreateGroup").addEventListener("click",async()=>{
 if(!currentUser)return;
 const name=$("chatGroupName").value.trim();if(name.length<2||name.length>40){groupStatus(chatText("群名称需要2–40个字符","グループ名は2〜40文字","Group name must be 2–40 characters"));return}
 const btn=$("chatCreateGroup");btn.disabled=true;
 try{
  groupStatus(chatText("正在创建群聊…","グループを作成中…","Creating group..."));
  btn.textContent=chatText("创建中…","作成中…","Creating...");
  const {data:groupId,error}=await supabaseClient.rpc("chat_create_group",{group_name:name});
  if(error)throw error;
  window.closeChatActionScreen?.();
  $("chatGroupName").value="";
  groupStatus(chatText("群聊创建成功，正在打开…","作成しました。開いています…","Group created. Opening..."));
  if(typeof groupId==="string"&&/^[0-9a-f-]{36}$/i.test(groupId)){
   await groupOpen({id:groupId,name,created_by:currentUser.id});
  }else{
   await groupLoadList(true);
   groupStatus(chatText("群聊已创建，请在下方列表中打开","グループを作成しました","Group created; open it below"));
  }
 }catch(error){
  groupError(error);
  alert(chatText("创建群聊失败：","グループ作成に失敗：","Could not create group: ")+(error?.message||String(error)));
 }finally{btn.disabled=false;btn.textContent=chatText("创建群聊","グループ作成","Create")}
});
$("chatJoinGroup").addEventListener("click",async()=>{
 if(!currentUser)return;
 const code=$("chatGroupJoinCode").value.trim();
 if(!/^[0-9a-f-]{36}$/i.test(code)){groupStatus(chatText("请输入有效的群邀请码","有効な招待コードを入力","Enter a valid group invite code"));return}
 const btn=$("chatJoinGroup");btn.disabled=true;
 try{const {error}=await supabaseClient.rpc("chat_join_group",{invite_code:code});if(error)throw error;window.closeChatActionScreen?.();$("chatGroupJoinCode").value="";groupStatus(chatText("已加入群聊","グループに参加しました","Joined group"));await groupLoadList(true)}catch(error){groupError(error)}finally{btn.disabled=false}
});
$("chatGroupInvite").addEventListener("click",()=>{
 if(!chatActiveGroup)return;
 $("chatGroupInviteCode").value=chatActiveGroup.id;
 $("chatGroupInviteFeedback").textContent="";
 $("chatGroupMembersPanel").hidden=true;
 $("chatGroupInvitePanel").hidden=false;
 groupLoadInviteFriends();
});
async function groupLoadInviteFriends(warm=false,force=false){
 if(!chatActiveGroup||!currentUser)return;
 const groupId=chatActiveGroup.id;
 const area=$("chatGroupFriendInvite"),root=$("chatGroupFriendInviteList");
 const isOwner=chatActiveGroup.created_by===currentUser.id;
 area.hidden=!isOwner;
 const cached=root.dataset.groupId===groupId&&root.dataset.userId===currentUser.id&&root.children.length>0;
 if(!cached){root.replaceChildren();root.dataset.groupId=groupId;root.dataset.userId=currentUser.id;root.dataset.renderedAt="0"}
 if(!warm&&!force&&cached&&Date.now()-Number(root.dataset.renderedAt||0)<30000)return;
 if(!warm&&groupPanelWarm?.groupId===groupId&&groupPanelWarm?.userId===currentUser.id&&groupPanelWarm.invitePending)return;
 if(!isOwner){root.replaceChildren();return}
 // Keep the panel stable while fetching; no temporary loading text or layout jump.
 const prepared=groupPanelPrefetch?.groupId===groupId&&groupPanelPrefetch?.userId===currentUser.id?groupPanelPrefetch:null;
 const prefetchedFriends=prepared?.friends,prefetchedInviteMembers=prepared?.inviteMembers;
 if(prepared){prepared.friends=null;prepared.inviteMembers=null}
 const [friendsResult,membersResult]=await Promise.all([
  prefetchedFriends||supabaseClient.from("chat_friends").select("user_a,user_b").or("user_a.eq."+currentUser.id+",user_b.eq."+currentUser.id),
  prefetchedInviteMembers||supabaseClient.from("chat_group_members").select("user_id").eq("group_id",groupId)
 ]);
 if(!chatActiveGroup||chatActiveGroup.id!==groupId||($("chatGroupInvitePanel").hidden&&!warm))return;
 if(friendsResult.error||membersResult.error){if(!cached)root.textContent=(friendsResult.error||membersResult.error).message;return}
 const ids=[...new Set((friendsResult.data||[]).map(f=>f.user_a===currentUser.id?f.user_b:f.user_a))].filter(id=>id!==currentUser.id);
 const members=new Set((membersResult.data||[]).map(m=>m.user_id));
 if(!ids.length){root.textContent=chatText("还没有好友，可以先添加好友","友達がまだいません","No friends yet");return}
 const {data:profiles,error}=await supabaseClient.from("chat_profiles").select("id,display_name").in("id",ids);
 if(!chatActiveGroup||chatActiveGroup.id!==groupId||($("chatGroupInvitePanel").hidden&&!warm))return;
 if(error){if(!cached)root.textContent=error.message;return}
 const fragment=document.createDocumentFragment();
 const names=new Map((profiles||[]).map(p=>[p.id,p.display_name]));
 for(const id of ids){
  const row=document.createElement("div");row.className="chat-group-invite-friend";
  const name=document.createElement("span");name.textContent=chatRemarkFor(id)||names.get(id)||id.slice(0,8);
  const btn=document.createElement("button");btn.type="button";
  const joined=members.has(id);btn.textContent=joined?chatText("已在群里","参加済み","Joined"):chatText("添加","追加","Add");btn.disabled=joined;
  btn.addEventListener("click",async()=>{
   if(!chatActiveGroup||chatActiveGroup.id!==groupId)return;
   btn.disabled=true;btn.textContent=chatText("添加中…","追加中…","Adding...");
   const {error:addError}=await supabaseClient.rpc("chat_add_group_member",{target_group:groupId,target_user:id});
   if(addError){btn.disabled=false;btn.textContent=chatText("重试","再試行","Retry");$("chatGroupInviteFeedback").textContent=addError.message;return}
   $("chatGroupMembersList").dataset.renderedAt="0";
   members.add(id);btn.textContent=chatText("已在群里","参加済み","Joined");
   $("chatGroupInviteFeedback").textContent=chatText("已添加好友到群聊","友達をグループに追加しました","Friend added to group");
  });
  row.append(name,btn);fragment.append(row);
 }
 root.replaceChildren(fragment);root.dataset.renderedAt=String(Date.now());
}
$("chatGroupInviteClose").addEventListener("click",()=>{$("chatGroupInvitePanel").hidden=true});
$("chatGroupCopyInvite").addEventListener("click",async()=>{
 const code=$("chatGroupInviteCode").value;
 try{await navigator.clipboard.writeText(code);$("chatGroupInviteFeedback").textContent=chatText("邀请码已复制","招待コードをコピーしました","Invite code copied")}
 catch{$("chatGroupInviteCode").focus();$("chatGroupInviteCode").select();$("chatGroupInviteFeedback").textContent=chatText("请长按邀请码复制","コードを長押ししてコピー","Long-press the code to copy")}
});
$("chatGroupShareInvite").addEventListener("click",async()=>{
 const code=$("chatGroupInviteCode").value;
 if(navigator.share){try{await navigator.share({title:"SOVEREIGN",text:chatText("加入我的 SOVEREIGN 群聊：","SOVEREIGN のグループに参加：","Join my SOVEREIGN group: ")+code});return}catch(e){if(e?.name==="AbortError")return}}
 $("chatGroupInviteCode").focus();$("chatGroupInviteCode").select();
 $("chatGroupInviteFeedback").textContent=chatText("请复制上方邀请码分享给好友","上のコードをコピーして共有","Copy the code above to share");
});
async function groupShowMembers(warm=false,force=false){
 if(!chatActiveGroup)return;
 const panel=$("chatGroupMembersPanel"),root=$("chatGroupMembersList");
 if(!warm){$("chatGroupInvitePanel").hidden=true;panel.hidden=false;}
 const groupId=chatActiveGroup.id;
 const cached=root.dataset.groupId===groupId&&root.dataset.userId===currentUser.id&&root.children.length>0;
 if(!cached){root.replaceChildren();root.dataset.groupId=groupId;root.dataset.userId=currentUser.id;root.dataset.renderedAt="0"}
 if(!warm&&!force&&cached&&Date.now()-Number(root.dataset.renderedAt||0)<30000)return;
 if(!warm&&groupPanelWarm?.groupId===groupId&&groupPanelWarm?.userId===currentUser.id&&groupPanelWarm.membersPending)return;
 const prepared=groupPanelPrefetch?.groupId===groupId&&groupPanelPrefetch?.userId===currentUser.id?groupPanelPrefetch:null;
 const prefetchedMembers=prepared?.members;
 if(prepared)prepared.members=null;
 const {data,error}=await (prefetchedMembers||supabaseClient.from("chat_group_members").select("user_id,joined_at").eq("group_id",groupId).order("joined_at"));
 if(error){groupError(error);return}
 if(!chatActiveGroup||chatActiveGroup.id!==groupId||(panel.hidden&&!warm))return;
 const fragment=document.createDocumentFragment();
 $("chatGroupAddMember").hidden=chatActiveGroup.created_by!==currentUser.id;
 $("chatGroupDisband").hidden=chatActiveGroup.created_by!==currentUser.id;
 if(chatActiveGroup.created_by===currentUser.id){
  const renameRow=document.createElement("div");renameRow.className="group-rename-row";
  const renameButton=document.createElement("button");renameButton.type="button";
  renameButton.textContent=chatText("修改群名称","グループ名を変更","Rename group");
  renameButton.addEventListener("click",async()=>{
   const active=chatActiveGroup;if(!active||active.created_by!==currentUser?.id)return;
   const input=prompt(chatText("输入新的群名称","新しいグループ名","New group name"),active.name);
   if(input===null)return;
   const name=input.trim().slice(0,40);if(name.length<2){alert(chatText("群名称至少需要2个字符","グループ名は2文字以上必要です","Group name must contain at least 2 characters"));return}if(name===active.name)return;
   renameButton.disabled=true;
   const result=await supabaseClient.from("chat_groups").update({name}).eq("id",active.id).eq("created_by",currentUser.id).select("id,name");
   renameButton.disabled=false;
   if(result.error||!result.data?.length){
    alert(chatText("修改失败：请检查群名称修改权限","変更できません。権限を確認してください","Rename failed. Check group permissions.")+(result.error?"\n"+result.error.message:""));
    return;
   }
   if(chatActiveGroup?.id===active.id){chatActiveGroup.name=name;$("chatGroupTitle").textContent=name}
   groupListLastLoaded=0;groupListSignature="";
  });
  renameRow.append(renameButton);fragment.append(renameRow);
 }
 const members=[...new Map((data||[]).map(m=>[m.user_id,m])).values()];
 const ids=members.map(x=>x.user_id);
 let profiles=[];
 if(ids.length){
  const res=await supabaseClient.from("chat_profiles").select("id,display_name,username").in("id",ids);
  if(!res.error)profiles=res.data||[];
  else {
   const fallback=await supabaseClient.from("chat_profiles").select("id,display_name").in("id",ids);
   if(!fallback.error)profiles=fallback.data||[];
  }
 }
 const names=new Map(profiles.map(p=>[p.id,p.username?"@"+p.username:(p.display_name||"")]));
 const nameCounts=new Map();for(const id of ids){const name=names.get(id);if(name)nameCounts.set(name,(nameCounts.get(name)||0)+1)}
 for(const member of members){
  const row=document.createElement("div");row.className="chat-group-member";
  const label=document.createElement("span");label.textContent=(chatRemarkFor(member.user_id)||names.get(member.user_id)||"ID: "+member.user_id.slice(0,8))+(nameCounts.get(names.get(member.user_id))>1?" · "+member.user_id.slice(0,8):"")+(member.user_id===chatActiveGroup.created_by?" ★":"")+(member.user_id===currentUser.id?chatText("（我）","（自分）"," (Me)"):"");
  row.append(label);
  if(member.user_id!==currentUser.id){
   const remarkBtn=document.createElement("button");remarkBtn.type="button";
   remarkBtn.className="group-member-remark-btn";
   remarkBtn.textContent=chatText("备注","メモ","Nickname");
   remarkBtn.addEventListener("click",()=>{
    chatSetRemarkFor(member.user_id);
    label.textContent=(chatRemarkFor(member.user_id)||names.get(member.user_id)||"ID: "+member.user_id.slice(0,8))+(nameCounts.get(names.get(member.user_id))>1?" · "+member.user_id.slice(0,8):"")+(member.user_id===chatActiveGroup.created_by?" ★":"");
   });
   row.append(remarkBtn);
  }
  if(chatActiveGroup.created_by===currentUser.id&&member.user_id!==currentUser.id){
   const kick=document.createElement("button");kick.type="button";kick.textContent=chatText("移除","削除","Remove");
   kick.addEventListener("click",async()=>{
    if(!confirm(chatText("确定移除此成员？","このメンバーを削除しますか？","Remove this member?")))return;
    const {error}=await supabaseClient.rpc("chat_remove_group_member",{target_group:groupId,target_user:member.user_id});
    if(error)groupError(error);else {$("chatGroupFriendInviteList").dataset.renderedAt="0";groupShowMembers(false,true)};
   });row.append(kick);
  }
  fragment.append(row);
 }
 root.replaceChildren(fragment);root.dataset.renderedAt=String(Date.now());
 if(!warm)panel.hidden=false;
}
$("chatGroupAddByUsername").addEventListener("click",async()=>{
 if(!chatActiveGroup||!currentUser||chatActiveGroup.created_by!==currentUser.id)return;
 const username=$("chatGroupAddUsername").value.trim().replace(/^@/,"").toLowerCase();
 const status=$("chatGroupAddStatus"),button=$("chatGroupAddByUsername");
 if(!chatUsernameValid(username)){status.textContent=chatText("请输入3–20位用户名","3〜20文字のユーザー名を入力","Enter a 3–20 character username");return}
 button.disabled=true;status.textContent=chatText("正在查找…","検索中…","Searching...");
 try{
  const {data,error}=await supabaseClient.rpc("chat_find_username",{search_username:username});
  if(error)throw error;
  const person=Array.isArray(data)?data[0]:null;
  if(!person)throw Error(chatText("找不到这个用户名","ユーザーが見つかりません","Username not found"));
  const groupId=chatActiveGroup.id;
  const {error:addError}=await supabaseClient.rpc("chat_add_group_member",{target_group:groupId,target_user:person.id});
  if(addError)throw addError;
  if(chatActiveGroup?.id!==groupId)return;
  $("chatGroupAddUsername").value="";
  status.textContent=chatText("已添加 @","追加しました @","Added @")+person.username;
  $("chatGroupFriendInviteList").dataset.renderedAt="0";
  await groupShowMembers(false,true);
 }catch(error){status.textContent=error?.message||String(error)}
 finally{button.disabled=false}
});
$("chatGroupManage").addEventListener("click",()=>groupShowMembers());
$("chatGroupMembersClose").addEventListener("click",()=>{$("chatGroupMembersPanel").hidden=true});
$("chatGroupDisband").addEventListener("click",async()=>{
 if(!currentUser||!chatActiveGroup||chatActiveGroup.created_by!==currentUser.id)return;
 const groupId=chatActiveGroup.id,groupName=chatActiveGroup.name;
 if(!confirm(chatText("确定解散「"+groupName+"」？所有群成员将被移除，群消息会永久删除。","「"+groupName+"」を解散しますか？メッセージとメンバーが完全に削除されます。","Disband "+groupName+"? All members and messages will be permanently deleted.")))return;
 const typed=prompt(chatText("为确认解散，请输入群名称："+groupName,"確認のためグループ名を入力："+groupName,"Type the group name to confirm: "+groupName));
 if(typed!==groupName){if(typed!==null)alert(chatText("群名称不一致，已取消","グループ名が一致しません","Group name did not match. Cancelled."));return}
 const button=$("chatGroupDisband");button.disabled=true;
 try{
  const {error}=await supabaseClient.rpc("chat_disband_group",{target_group:groupId});
  if(error)throw error;
  if(chatActiveGroup?.id===groupId)groupClose();
  groupStatus(chatText("群聊已解散","グループを解散しました","Group disbanded"));
 }catch(error){groupError(error);alert(chatText("解散失败：","解散に失敗：","Disband failed: ")+(error?.message||String(error)))}
 finally{button.disabled=false}
});
$("chatGroupLeave").addEventListener("click",async()=>{
 if(!chatActiveGroup||!currentUser)return;
 if(!confirm(chatText("确定退出群聊？","グループを退出しますか？","Leave this group?")))return;
 const {error}=await supabaseClient.rpc("chat_leave_group",{target_group:chatActiveGroup.id});
 if(error){groupError(error);return}
 groupClose();
});
$("chatGroupPhotoInput").addEventListener("change",e=>delivery.photos(e,true));
$("chatGroupSendForm").addEventListener("submit",e=>{e.preventDefault();void delivery.text(true)});
delivery.init();
setInterval(()=>{if(!document.hidden&&document.body.dataset.activePage==="chat"&&chatActiveGroup)groupLoadMessages()},5000);
/* Chat V43: LINE-style friend management drawer. */
$("chatToggleAdd").addEventListener("click",()=>{
 const isGroup=chatMode==="group";
 const panel=$(isGroup?"chatGroupTools":"chatInviteSection");
 const other=$(isGroup?"chatInviteSection":"chatGroupTools");
 const open=panel.hidden;
 other.hidden=true;panel.hidden=!open;
 $("chatToggleAdd").setAttribute("aria-expanded",String(open));
 $("chatToggleAdd").setAttribute("aria-controls",isGroup?"chatGroupTools":"chatInviteSection");
 if(open&&!isGroup&&currentUser){
  $("chatIdentity").textContent=chatText("我的邀请码：","自分の招待コード：","My invite code: ")+currentUser.id;
 }
});

// v66: initialize navigation only after chatPeer and all chat handlers exist.
window.myPlannerChatReady=true;
updateChatLanguage();
initPlannerPages();
showWelcomeAuth();


// V102: user-selectable appearance, saved only on this device.
(function initAppearance(){
  const key="myPlannerAppearance";
  const allowed=["auto","light","dark"];
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  let selected=localStorage.getItem(key)||"auto";
  if(!allowed.includes(selected))selected="auto";
  const apply=()=>{
    const mode=selected==="auto"?(media.matches?"dark":"light"):selected;
    document.documentElement.dataset.theme=mode;
    document.documentElement.style.colorScheme=mode;
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute("content",mode==="dark"?"#0b0813":"#c5d6e3");
    document.querySelectorAll("[data-appearance]").forEach(button=>{
      const active=button.dataset.appearance===selected;
      button.setAttribute("aria-pressed",String(active));
      button.classList.toggle("active",active);
    });
  };
  document.querySelectorAll("[data-appearance]").forEach(button=>button.addEventListener("click",()=>{
    selected=button.dataset.appearance;
    localStorage.setItem(key,selected);
    apply();
  }));
  if(media.addEventListener)media.addEventListener("change",()=>{if(selected==="auto")apply()});
  else if(media.addListener)media.addListener(()=>{if(selected==="auto")apply()});
  apply();
})();

// V103: fast local conversation search; does not send search terms to the server.
(function initChatListSearch(){
  const input=document.getElementById("chatListSearchInput");
  const clear=document.getElementById("chatListSearchClear");
  const empty=document.getElementById("chatListSearchEmpty");
  const wrap=document.getElementById("chatListSearch");
  const friends=document.getElementById("chatFriends");
  const groups=document.getElementById("chatGroups");
  const sectionTitle=document.getElementById("chatListSectionTitle");
  const sectionCount=document.getElementById("chatListSectionCount");
  if(!input||!clear||!empty||!wrap||!friends||!groups)return;
  const filter=()=>{
    const isGroup=document.getElementById("chatGroupMode")?.classList.contains("active");
    const active=isGroup?groups:friends;
    const term=input.value.trim().toLocaleLowerCase();
    clear.hidden=!term;
    let total=0,visible=0;
    for(const root of [friends,groups]){
      for(const item of root.querySelectorAll(".chat-friend")){
        if(root===active){
          total++;
          const name=item.querySelector(".chat-friend-info strong")?.textContent||"";
          const match=!term||name.toLocaleLowerCase().includes(term);
          item.hidden=!match;
          if(match)visible++;
        }else item.hidden=false;
      }
    }
    empty.hidden=!term||total===0||visible!==0;
    if(sectionTitle)sectionTitle.textContent=isGroup?chatText("我的群聊","グループチャット","My groups"):chatText("最近聊天","最近のチャット","Recent chats");
    if(sectionCount)sectionCount.textContent=uiLanguage==="zh"?total+(isGroup?" 个群聊":" 个会话"):uiLanguage==="ja"?total+" 件":total+(isGroup?" groups":" chats");
    wrap.hidden=Boolean(document.body.classList.contains("chat-open"));
  };
  let filterFrame=0;
  const scheduleFilter=()=>{
    if(filterFrame)return;
    filterFrame=requestAnimationFrame(()=>{filterFrame=0;filter()});
  };
  input.addEventListener("input",scheduleFilter,{passive:true});
  clear.addEventListener("click",()=>{input.value="";filter();input.focus()});
  // A single observer batches several consecutive list updates into one frame.
  const observer=new MutationObserver(scheduleFilter);
  for(const node of [friends,groups])observer.observe(node,{childList:true});
  observer.observe(document.body,{attributes:true,attributeFilter:["class"]});
  for(const id of ["chatPrivateMode","chatGroupMode","chatGroupBack","chatBack"]){
    document.getElementById(id)?.addEventListener("click",scheduleFilter);
  }
  window.chatRefreshListHeader=scheduleFilter;
  filter();
})();


/* v169: iOS Safari/PWA keyboard-safe composer.
   The visual viewport (not 100dvh) defines the usable screen while typing.
   Never add the keyboard height to composer padding; that double-offsets input.
*/
(function initChatKeyboardAndComposer(){
 const fields=[document.getElementById("chatMessageInput"),document.getElementById("chatGroupMessageInput")].filter(Boolean);
 if(!fields.length)return;
 const root=document.documentElement;
 let raf=0, lastHeight=0, lastTop=-1, wasOpen=false;
 let knownWidth=window.innerWidth, baseline=window.visualViewport?.height||window.innerHeight;
 let focusAnchor=null, settleTimer=0, viewportSettleTimer=0;
 // WebKit can pan fixed descendants when the keyboard opens even though the
 // page itself reports scrollY=0. A measured correction (not a guessed keyboard
 // height) keeps the entire conversation above the software keyboard.
 let renderCorrection=0, anchorRaf=0, recheckTimeout=0, anchorAgainRaf=0;
 const activeField=()=>fields.includes(document.activeElement)?document.activeElement:null;
 const activeConversation=()=>{
  const group=document.getElementById("chatGroupConversation");
  const direct=document.getElementById("chatConversation");
  return group&&!group.hidden?group:direct&&!direct.hidden?direct:null;
 };
 // Avoid feedback from measuring a viewport that iOS Safari is auto-panning.
 const measureChatAnchor=()=>{if(renderCorrection!==0){renderCorrection=0;root.style.setProperty("--chat-anchor-correction","0px")}};
 const scheduleChatAnchor=measureChatAnchor;
 const recheckChatAnchor=measureChatAnchor;
 const messageList=field=>document.getElementById(field?.id==="chatGroupMessageInput"?"chatGroupMessages":"chatMessages");
 // Keyboard focus is an intentional jump to the latest message, in both
 // private and group conversations. A subsequent manual swipe disables
 // follow mode so older messages remain readable.
 const scrollMessages=field=>{
  const list=messageList(field);
  if(list&&list.isConnected)list.scrollTop=Math.max(0,list.scrollHeight-list.clientHeight);
 };
 let focusPinLateTimer=0;
 const pinFocusedLatest=(anchor=focusAnchor)=>{
  if(!anchor?.follow||focusAnchor!==anchor||activeField()!==anchor.field||
     !document.body.classList.contains("chat-open"))return;
  scrollMessages(anchor.field);
  if(anchor.field.id==="chatGroupMessageInput"&&chatActiveGroup)
   groupScrollPin(chatActiveGroup.id,true);
 };
 const pinAfterFocus=()=>{
  const anchor=focusAnchor;
  if(!anchor?.follow)return;
  pinFocusedLatest(anchor);
  requestAnimationFrame(()=>requestAnimationFrame(()=>pinFocusedLatest(anchor)));
  if(focusPinLateTimer)clearTimeout(focusPinLateTimer);
  focusPinLateTimer=setTimeout(()=>{focusPinLateTimer=0;pinFocusedLatest(anchor)},320);
 };
 const scheduleStablePin=()=>{
  if(settleTimer)clearTimeout(settleTimer);
  if(!focusAnchor?.follow)return;
  const current=focusAnchor;
  settleTimer=setTimeout(()=>{
   settleTimer=0;
   if(focusAnchor!==current||!current.follow||activeField()!==current.field||
      !document.body.classList.contains("chat-open")||!wasOpen)return;
   requestAnimationFrame(()=>{if(focusAnchor===current&&current.follow)scrollMessages(current.field)});
  },130);
 };
 const applyViewport=()=>{
  raf=0;
  const vv=window.visualViewport;
  const height=Math.max(1,Math.round(vv?.height||window.innerHeight));
  const top=Math.max(0,Math.round(vv?.offsetTop||0));
  const field=activeField();
  const chatOpened=document.body.classList.contains("chat-open");
  const focused=Boolean(field&&chatOpened);
  if(knownWidth!==window.innerWidth){knownWidth=window.innerWidth;baseline=Math.max(height,window.innerHeight);focusAnchor=null}
  if(!focused&&!wasOpen&&height>baseline)baseline=height;
  const hiddenPixels=Math.max(0,window.innerHeight-height-top,baseline-height-top);
  // A hysteresis avoids switching bottom safe-area padding repeatedly while
  // Safari animates the keyboard and moves its own browser toolbar.
  const keyboardOpen=chatOpened&&(focused||wasOpen)&&hiddenPixels>(wasOpen?100:155);
  const resized=lastHeight===0||Math.abs(height-lastHeight)>1;
  const repositioned=lastTop<0||Math.abs(top-lastTop)>1;
  if(resized){root.style.setProperty("--chat-visible-height",height+"px");lastHeight=height}
  if(repositioned){root.style.setProperty("--chat-visible-top",top+"px");lastTop=top}
  // Use one consistent visual-viewport coordinate space for TOP and HEIGHT.
  // Combining the two into a height anchored at zero pushed the header out of
  // the visible iOS Safari viewport whenever WebKit auto-panned the keyboard.
  // CSS v210 consumes --chat-visible-top and --chat-visible-height directly.
  document.body.classList.toggle("chat-input-focused",focused);
  document.body.classList.toggle("chat-keyboard-open",keyboardOpen);
  // Do not force scroll in the focus handler AND again during keyboard entry.
  // Follow only when the reader was already near the most recent message;
  // pin once when the visual viewport finishes settling.
  if(keyboardOpen&&focused&&focusAnchor?.field===field&&
     focusAnchor.follow&&(resized||repositioned||!wasOpen)){
   scheduleStablePin();
   if(field?.id==="chatGroupMessageInput"&&groupScrollFollow.followLatest)
    groupScrollPin(chatActiveGroup?.id,true);
  }
  if(!keyboardOpen&&settleTimer){clearTimeout(settleTimer);settleTimer=0}
  if(chatOpened&&activeConversation()){
   scheduleChatAnchor();
   if(keyboardOpen&&!wasOpen)recheckChatAnchor();
  }else if(renderCorrection){
   renderCorrection=0;root.style.setProperty("--chat-anchor-correction","0px");
  }
  wasOpen=keyboardOpen;
 };
 const updateViewport=()=>{
  if(!raf)raf=requestAnimationFrame(applyViewport);
  // iOS can finish a keyboard/emoji transition after the last resize event.
  // Coalesce a trailing sample instead of relying on the intermediate size.
  if(activeField()&&document.body.classList.contains("chat-open")){
   if(viewportSettleTimer)clearTimeout(viewportSettleTimer);
   viewportSettleTimer=setTimeout(()=>{
    viewportSettleTimer=0;
    if(!document.hidden&&activeField()&&document.body.classList.contains("chat-open")&&!raf)
     raf=requestAnimationFrame(applyViewport);
   },220);
  }
 };
 const scheduledGrow=new WeakSet();
 const grow=input=>{
  input.style.height="auto";
  const height=Math.min(116,Math.max(40,input.scrollHeight));
  input.style.height=height+"px";
  input.style.overflowY=input.scrollHeight>116?"auto":"hidden";
 };
 const scheduleGrow=input=>{
  if(scheduledGrow.has(input))return;
  scheduledGrow.add(input);
  requestAnimationFrame(()=>{scheduledGrow.delete(input);grow(input)});
 };
 for(const input of fields){
  grow(input);
  const sendButton=input.form?.querySelector('button[type="submit"]');
  // Pointerdown should not steal keyboard focus from the active composer.
  // click/submit activation is still delivered by the pointer event model.
  sendButton?.addEventListener("pointerdown",event=>{
   if(document.activeElement===input&&event.isPrimary&&event.cancelable)event.preventDefault();
  },{passive:false});
  input.addEventListener("input",()=>scheduleGrow(input),{passive:true});
  input.addEventListener("focus",()=>{
   const composingInGroup=input.id==="chatGroupMessageInput"&&Boolean(chatActiveGroup);
   if(composingInGroup&&groupScrollFollow.groupId===chatActiveGroup.id){
    // Opening the keyboard to compose resumes reading the latest messages.
    // A later deliberate swipe still disengages auto-follow.
    groupScrollFollow.followLatest=true;
    groupScrollFollow.gesture=false;
    groupScrollFollow.blockAutoUntil=0;
   }
   focusAnchor={field:input,follow:true};
   updateViewport();
   recheckChatAnchor();
   // Immediately show the last message and retry after the iOS keyboard
   // completes its animation, unless the user has scrolled manually.
   pinAfterFocus();
  });
  input.addEventListener("blur",()=>{
   if(focusAnchor?.field===input)focusAnchor=null;
   if(settleTimer){clearTimeout(settleTimer);settleTimer=0}
   if(focusPinLateTimer){clearTimeout(focusPinLateTimer);focusPinLateTimer=0}
   updateViewport();
   recheckChatAnchor();
  });
  // A manual swipe to read older messages must never be undone by
  // keyboard viewport resize or keyboard switching. A ResizeObserver
  // also handles WebKit changing only the messages box's height.
  const list=messageList(input);
  if(list&&window.ResizeObserver){
   let measured=0;
   new ResizeObserver(entries=>{
    const height=Math.round(entries[0]?.contentRect?.height||0);
    if(height&&Math.abs(height-measured)>1){
     measured=height;
     if(focusAnchor?.field===input&&focusAnchor.follow)
      requestAnimationFrame(()=>pinFocusedLatest(focusAnchor));
    }
   }).observe(list);
  }
  list?.addEventListener("touchstart",()=>{
   if(focusAnchor?.field===input)focusAnchor.follow=false;
  },{passive:true});
  list?.addEventListener("wheel",()=>{
   if(focusAnchor?.field===input)focusAnchor.follow=false;
  },{passive:true});
  input.addEventListener("keydown",event=>{
   if(event.key==="Enter"&&(event.ctrlKey||event.metaKey)&&!event.isComposing){
    event.preventDefault();input.form?.requestSubmit();
   }
  });
  input.form?.addEventListener("submit",()=>scheduleGrow(input));
 }
 window.visualViewport?.addEventListener("resize",updateViewport,{passive:true});
 window.visualViewport?.addEventListener("scroll",updateViewport,{passive:true});
 window.addEventListener("resize",updateViewport,{passive:true});
 // iOS 26 can pan the visual layer while scrollY remains unchanged; when
 // a normal document scroll does occur, re-measure rather than scrollTo(0,0).
 // A conversation is an isolated fixed overlay. Page-level scroll during
 // keyboard focus should not reposition the composer or force an anchor jump.
 window.addEventListener("scroll",updateViewport,{passive:true});
 window.addEventListener("orientationchange",()=>{
  renderCorrection=0;root.style.setProperty("--chat-anchor-correction","0px");
  updateViewport();recheckChatAnchor();
 },{passive:true});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)updateViewport()});
 applyViewport();
})();
