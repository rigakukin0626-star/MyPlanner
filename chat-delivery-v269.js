/* SOVEREIGN v270.1: auto-clear definitively failed local messages; preserve unconfirmed and delivered messages. */
const delivery=(()=>{
 const entries=new Map(),urls=new Map();
 const schemaMode=new Map();
 let dbPromise=null,owner=null,epoch=0,ready=null,busy=false,selection=null;
 const MAX_RETRIES=5, cancelRequests=new Set();
 const isPhoto=e=>!!(e.file||e.bytes);
 const photoBlob=e=>e.bytes?new Blob([e.bytes],{type:e.mime}):e.file;
 const deadline=(promise,ms=30000)=>{let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error("Photo preparation timeout")),ms)})]).finally(()=>clearTimeout(timer))};
 const retryDelay=n=>n>=MAX_RETRIES?Number.MAX_SAFE_INTEGER:Date.now()+Math.min(60000,2000*2**Math.min(n,5));
 const L=(zh,ja,en)=>chatText(zh,ja,en);
 const active=(uid,e=epoch)=>!!uid&&owner===uid&&currentUser?.id===uid&&epoch===e;
 const db=()=>dbPromise||(dbPromise=new Promise((resolve,reject)=>{
  const r=indexedDB.open("sovereign-chat-outbox-v269",1);
  r.onupgradeneeded=()=>r.result.createObjectStore("messages",{keyPath:"id"});
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error("Storage blocked"));
 }).catch(e=>{dbPromise=null;throw e}));
 async function tx(mode,fn){
  const database=await db();return new Promise((resolve,reject)=>{
   const t=database.transaction("messages",mode),r=fn(t.objectStore("messages"));
   t.oncomplete=()=>resolve(r?.result);t.onerror=()=>reject(t.error||r?.error);t.onabort=()=>reject(t.error||Error("Storage aborted"));
  });
 }
 const save=e=>tx("readwrite",s=>s.put(e)),del=id=>tx("readwrite",s=>s.delete(id));
 // Only remove a local outbox item that is still failed, never a server message or another user's item.
 async function discardFailed(e,generation){
  if(!active(e.uid,generation))return;
  await tx("readwrite",store=>{
   const request=store.get(e.id);
   request.onsuccess=()=>{const row=request.result;if(row?.uid===e.uid&&row.status==="failed")store.delete(e.id)};
   return request;
  });
  if(!active(e.uid,generation))return;
  if(entries.get(e.id)?.status==="failed"){entries.delete(e.id);release(e.id);paint()}
 }
 function briefFailure(e,error,generation){
  if(!active(e.uid,generation)||target(e.group)!==e.peer)return;
  const node=$(e.group?"chatGroupStatus":"chatStatus");
  const detail=String(error?.message||error||"").slice(0,180);
  const message=L("发送失败，未发送的消息已清除","送信失敗。未送信メッセージを削除しました","Send failed; unsent message removed")+(detail?" · "+detail:"");
  try{localStorage.setItem("sovereign-chat-last-error:"+e.uid,JSON.stringify({at:Date.now(),detail}))}catch{}
  console.warn("Chat delivery failed",error);
  report(e.group,message);
  setTimeout(()=>{if(active(e.uid,generation)&&target(e.group)===e.peer&&node?.textContent===message)report(e.group,"")},8000);
 }
 const target=g=>g?chatActiveGroup?.id:chatPeer;
 const table=e=>e.group?"chat_group_messages":"chat_messages";
 const fields=e=>"id,sender_id,body,created_at"+(e.group?"":",recipient_id,read_at");
 // Existing server IDs are generated bigint values; the UUID identifies the local outbox item.
 const missingColumn=error=>/client_message_id/i.test(String(error?.message||"")+String(error?.details||""))&&(["42703","PGRST204"].includes(String(error?.code))||/does not exist|not found|schema cache/i.test(String(error?.message||"")));
 function stamp(e){if(e.stamp)return e.stamp;const suffix=String(parseInt(e.id.replace(/-/g,"").slice(-6),16)%1000).padStart(3,"0");return new Date(e.at).toISOString().replace(/Z$/,suffix+"Z")}
 function timeKey(value){const s=String(value||""),m=s.match(/\.(\d+)(?:Z|[+-]\d\d(?::?\d\d)?)$/);const ms=Date.parse(s);return Number.isFinite(ms)?String(ms)+":"+(m?.[1]||"").padEnd(6,"0").slice(3,6):""}
 function matches(e,row){return !!row&&String(row.sender_id)===e.uid&&String(row.body)===String(e.body)&&((row.client_message_id&&String(row.client_message_id)===e.id)||isPhoto(e)&&!!e.path&&e.body===(e.group?"[myplanner-group-image]:":CHAT_IMAGE_PREFIX)+e.path||!!e.stamp&&timeKey(row.created_at)===timeKey(e.stamp))}
 function isConfirmed(e,rows){return rows.some(row=>matches(e,row))}
 const report=(g,e)=>(g?groupError:chatError)(e);
 function release(id){if(urls.has(id))URL.revokeObjectURL(urls.get(id));urls.delete(id)}
 function photoURL(e){if(!urls.has(e.id))urls.set(e.id,URL.createObjectURL(photoBlob(e)));return urls.get(e.id)}
 function pending(g,peer){return [...entries.values()].filter(e=>e.uid===currentUser?.id&&e.group===g&&e.peer===peer&&e.status!=="failed").sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))}
 function paint(){
  if(chatPeer){chatLastSignature="";chatRenderMessages()}
  if(chatActiveGroup){groupPending();groupReceiptPaint()}
 }
 async function activate(uid){
  if(uid===owner&&ready)return ready;
  const generation=++epoch;owner=uid||null;schemaMode.clear();cancelRequests.clear();closePhotos();for(const id of urls.keys())release(id);entries.clear();
  ready=(async()=>{if(!uid)return;const rows=await tx("readonly",s=>s.getAll());
   if(!active(uid,generation))return;
   for(const e of rows||[])if(e.uid===uid){
    if(!active(uid,generation))return;
    if(e.status==="failed"){try{await discardFailed(e,generation)}catch(error){console.warn("Failed outbox cleanup",error)}continue}
    if(e.status==="sending"||e.status==="uploading")e.status="uncertain";
    entries.set(e.id,e)
   }
   if(!active(uid,generation))return;
   paint();void drain();
  })().catch(e=>{if(active(uid,generation))report(false,L("发送队列无法读取","送信キューを読み込めません","Unable to read outbox"));ready=null;throw e});
  return ready;
 }
 function status(e){return e.status==="failed"?L("发送失败","送信失敗","Failed"):e.status==="uncertain"?(e.attempts>=MAX_RETRIES?L("待确认 · 请手动重试","確認待ち・手動再試行","Unconfirmed · retry manually"):L("待确认 · 可重试","送信確認待ち","Unconfirmed · retry")):e.status==="queued"?L("等待发送","送信待ち","Queued"):e.status==="uploading"?L("照片上传中…","写真を送信中…","Uploading…"):L("发送中…","送信中…","Sending…")}
 function bubble(e,g){
  const d=document.createElement("div");d.className="chat-bubble mine";d.dataset.pendingKey=e.id;chatBubbleAvatar(d,e.uid,g);
  const body=document.createElement("span");
  if(isPhoto(e)){const img=document.createElement("img");img.className="chat-photo";img.src=photoURL(e);img.alt=L("待发送照片","送信待ちの写真","Pending photo");body.append(img)}
  else if(g){const reply=groupParseReply(e.body);if(reply){chatMarkReplyBubble(d);chatBuildReplyBody(body,reply)}else body.textContent=e.body}
  else chatDisplayBody(body,e.body);
  const clock=document.createElement("small");clock.textContent=formatChatClock(e.at)+" · "+status(e);d.append(body,clock);
  const add=(label,fn)=>{const b=document.createElement("button");b.type="button";b.className="chat-outbox-action";b.textContent=label;b.onclick=fn;d.append(b)};
  if(["failed","uncertain"].includes(e.status)){if(e.error){const detail=document.createElement("small");detail.style.cssText="white-space:normal;overflow-wrap:anywhere;text-align:left;max-width:100%;opacity:.8";detail.textContent=e.error;d.append(detail)}add(L("重试","再送信","Retry"),()=>void retry(e.id));}
  if(["queued","failed","uncertain","uploading","sending"].includes(e.status))add(L("取消","キャンセル","Cancel"),()=>void cancel(e.id));
  return d;
 }
 function groupPending(){
  if(!chatActiveGroup)return;const root=$("chatGroupMessages");
  const near=root.scrollHeight-root.scrollTop-root.clientHeight<140;
  const confirmed=groupConfirmedItems;
  for(const n of [...root.querySelectorAll(":scope > [data-pending-key]")])n.remove();
  for(const e of pending(true,chatActiveGroup.id))if(!isConfirmed(e,confirmed))root.append(bubble(e,true));
  if(near&&groupScrollFollow.followLatest)groupScrollPin();
 }
 async function patch(e,change){Object.assign(e,change);await save(e);if(active(e.uid)&&entries.has(e.id)){entries.set(e.id,e);paint()}}
 function timed(run,ms=20000){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);return Promise.resolve().then(()=>run(controller.signal)).finally(()=>clearTimeout(timer))}
 // Materialize bytes, not a Safari/IndexedDB file reference. Storage accepts ArrayBuffer.
 async function photoBytes(file){
  if(!file||!Number.isFinite(file.size)||file.size<=0)throw Error(L("照片文件为空，请重新选择","写真ファイルが空です。選び直してください","Photo file is empty; select again"));
  let bytes;
  try{bytes=await file.arrayBuffer()}catch(error){
   bytes=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error||error);reader.readAsArrayBuffer(file)});
  }
  if(!(bytes instanceof ArrayBuffer)||bytes.byteLength===0||bytes.byteLength!==file.size)throw Error(L("无法读取完整照片，请重新选择","写真を完全に読み込めません","Photo content is incomplete; select again"));
  return bytes;
 }
 async function copyPhoto(file){const bytes=await photoBytes(file);return new File([bytes],file.name||"photo",{type:file.type,lastModified:file.lastModified||Date.now()})}
 // v270: Explicit authenticated Storage REST upload. Do not rely on SDK body serialization.
 async function uploadPhoto(e,bytes,mime,valid){
  if(!(bytes instanceof ArrayBuffer)||!bytes.byteLength)throw Error("Photo content is empty");
  const {data,error}=await deadline(supabaseClient.auth.getSession(),20000);
  if(error)throw error;
  const session=data?.session;
  if(!valid()||session?.user?.id!==e.uid||!session.access_token)throw Error("Photo upload session changed; sign in again");
  const endpoint=SUPABASE_URL.replace(/\/$/,"")+"/storage/v1/object/chat-photos/"+e.path.split("/").map(encodeURIComponent).join("/");
  const blob=new Blob([bytes],{type:mime});
  const filename=e.path.split("/").pop();
  const noContent=err=>err?.status===400&&/no.?content.?provided|empty (request )?body|missing (file|content)|no file/i.test(String(err.code||"")+" "+String(err.message||""));
  async function request(mode){
   if(!valid())throw Error("Photo upload session changed");
   const headers={apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:"Bearer "+session.access_token};
   let body;
   if(mode==="multipart"){
    const form=new FormData();
    form.append("cacheControl","3600");
    form.append("file",blob,filename);
    body=form; // Browser must generate Content-Type with the multipart boundary.
   }else{
    headers["Content-Type"]=mime;headers["Cache-Control"]="max-age=3600";
    body=blob;
   }
   return timed(async signal=>{
    const response=await fetch(endpoint,{method:"POST",headers,body,signal,credentials:"omit"});
    const raw=await response.text();let result;
    try{result=JSON.parse(raw)}catch{result=null}
    if(response.ok)return;
    const code=String(result?.code||result?.error||result?.statusCode||"");
    const message=String(result?.message||result?.error||raw||response.statusText).slice(0,500);
    const err=Object.assign(Error(mode+" · "+message),{status:response.status,code});
    // A retry can encounter the same UUID object after a previous ambiguous success.
    // Confirm this is a duplicate, not a generic HTTP 409.
    if(/^(Duplicate|KeyAlreadyExists|ResourceAlreadyExists)$/i.test(code)||(/already exists|duplicate/i.test(message)&&[400,409].includes(response.status)))return;
    throw err;
   },60000);
  }
  try{await request("multipart")}catch(err){
   if(!valid()||!noContent(err))throw err;
   await request("binary");
  }
 }
 async function find(e){
  const kind=table(e),known=schemaMode.get(kind);
  // Photos already have a globally unique storage path. Reconcile by that path, without requiring new DB columns or client timestamps.
  if(isPhoto(e)){if(!e.path||!e.body)return null;const {data,error}=await timed(signal=>supabaseClient.from(kind).select(fields(e)).eq("body",e.body).eq("sender_id",e.uid).eq(e.group?"group_id":"recipient_id",e.peer).limit(2).abortSignal(signal));if(error)throw error;return (data||[]).find(row=>matches(e,row))||null;}
  if(known!=="legacy"){
   const {data,error}=await timed(signal=>supabaseClient.from(kind).select(fields(e)+",client_message_id").eq("client_message_id",e.id).eq("sender_id",e.uid).eq(e.group?"group_id":"recipient_id",e.peer).maybeSingle().abortSignal(signal));
   if(!error){schemaMode.set(kind,"token");if(data)return data}
   else{if(!missingColumn(error))throw error;schemaMode.set(kind,"legacy");}
  }
  if(!e.stamp||!e.body)return null;
  const {data,error}=await timed(signal=>supabaseClient.from(kind).select(fields(e)).eq("created_at",e.stamp).eq("sender_id",e.uid).eq(e.group?"group_id":"recipient_id",e.peer).limit(3).abortSignal(signal));
  if(error)throw error;
  const matched=(data||[]).find(row=>matches(e,row));
  if(!matched&&data?.length)throw Error("Message timestamp collision; local message retained");
  return matched||null;
 }
 function transient(error){const s=Number(error?.status||error?.statusCode||0),code=String(error?.code||"");return navigator.onLine===false||["AbortError","QuotaExceededError","UnknownError","InvalidStateError","TransactionInactiveError"].includes(error?.name)||/timeout|abort|network|fetch|connection|offline|not acknowledge|timestamp collision|storage blocked|storage aborted|jwt expired/i.test(String(error?.message||error))||["PGRST301","PGRST302","57014","40001","40P01","23505"].includes(code)||[401,408,425,429].includes(s)||s>=500}
 async function confirmSent(e,row,generation){
  if(!active(e.uid,generation))return;
  if(e.path&&e.bytes&&typeof chatCacheSentPhoto==="function"){try{chatCacheSentPhoto(e.path,e.bytes,e.mime,e.uid)}catch(error){console.warn("Photo cache unavailable",error)}}
  await del(e.id);if(!active(e.uid,generation))return;entries.delete(e.id);release(e.id);
  if(target(e.group)===e.peer){
   if(e.group){groupLastSignature="";groupRenderMessages(orderedChatRows([...groupConfirmedItems,row]));groupScheduleRefresh()}else{chatAppendRealtime(row);scheduleChatReconcile()}
  }
  paint();
 }
 async function send(e,generation){
  const valid=()=>active(e.uid,generation);
  let stage="check";
  try{
   if(!e.stamp){await patch(e,{stamp:stamp(e)});if(!valid())return}
   let row=await find(e);if(!valid())return;if(row){await confirmSent(e,row,generation);return}
   if(isPhoto(e)&&!e.path){
    stage="prepare";
    await patch(e,{status:"uploading"});if(!valid())return;
    const file=e.bytes?photoBlob(e):await deadline(chatPrepareUploadFile(e.file));if(!valid())return;
    const ext=file.type==="image/png"?"png":file.type==="image/webp"?"webp":file.type==="image/gif"?"gif":"jpg";
    const path=e.uid+"/"+e.peer+"/"+e.id+"."+ext;
    const bytes=e.bytes||await deadline(photoBytes(file));if(!valid())return;
    await patch(e,{file:null,bytes,mime:file.type,path,body:(e.group?"[myplanner-group-image]:":CHAT_IMAGE_PREFIX)+path});if(!valid())return;
   }
   if(isPhoto(e)&&!e.uploaded){
    stage="read";await patch(e,{status:"uploading"});if(!valid())return;
    const bytes=e.bytes||await deadline(photoBytes(e.file));if(!valid())return;
    const ext=e.path.split(".").pop().toLowerCase(),mime=e.mime||e.file?.type||({"jpg":"image/jpeg","png":"image/png","webp":"image/webp","gif":"image/gif"}[ext]);
    if(!mime||!mime.startsWith("image/"))throw Error("Invalid photo content type");
    stage="upload";
    await uploadPhoto(e,bytes,mime,valid);
    if(!valid())return;
    await patch(e,{uploaded:true});if(!valid())return;
   }
   stage="insert";await patch(e,{status:"sending"});if(!valid())return;
   const payload={sender_id:e.uid,body:e.body,[e.group?"group_id":"recipient_id"]:e.peer};
   if(!isPhoto(e)){payload.created_at=e.stamp;if(schemaMode.get(table(e))==="token")payload.client_message_id=e.id;}
   const {data,error}=await timed(signal=>supabaseClient.from(table(e)).insert(payload).select(fields(e)).single().abortSignal(signal));
   if(!valid())return;
   if(error){if(String(error.code)==="23505"||transient(error)){row=await find(e);if(!valid())return;if(row){await confirmSent(e,row,generation);return}}throw error}
   if(!data||data.id==null||String(data.sender_id)!==e.uid||String(data.body)!==String(e.body))throw Error("Server did not acknowledge the message");
   await confirmSent(e,data,generation);
  }catch(error){
   if(!valid())return;
   const attempts=(e.attempts||0)+1;let retryable=transient(error)||stage==="check";
   // Only delete an uploaded file after a definitive write rejection and a successful absence check.
   if(!retryable&&e.path&&e.uploaded){try{const row=await find(e);if(!valid())return;if(row){await confirmSent(e,row,generation);return}await clean(e.path,e.uid);if(!valid())return;e.uploaded=false}catch(cleanupError){retryable=true;console.warn("Photo retained for reconciliation",cleanupError)}}
   await patch(e,{status:retryable?"uncertain":"failed",attempts,next:retryable?retryDelay(attempts):0,error:[({check:L("检查送达","送信確認","Delivery check"),prepare:L("处理照片","写真処理","Photo preparation"),read:L("读取照片","写真読み込み","Photo read"),upload:L("上传照片","写真アップロード","Photo upload"),insert:L("写入消息","メッセージ保存","Message insert")})[stage],error?.code||error?.statusCode||error?.status,error?.message||String(error)].filter(Boolean).join(" · ")});
   if(!retryable){
    try{await discardFailed(e,generation)}catch(cleanupError){console.warn("Failed outbox cleanup",cleanupError)}
    briefFailure(e,error,generation);
   }else if(target(e.group)===e.peer)report(e.group,error);
  }
 }
 async function drain(){
  if(busy||!owner||navigator.onLine===false||document.hidden)return;
  const uid=owner,generation=epoch;busy=true;
  try{for(const e of [...entries.values()].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))){
   if(!active(uid,generation)||navigator.onLine===false)break;
   if(cancelRequests.has(e.id))continue;
   if(e.uid===uid&&e.status==="failed"){try{await discardFailed(e,generation)}catch(error){console.warn("Failed outbox cleanup",error)}continue}
   if(e.uid===uid&&["queued","uncertain"].includes(e.status)&&!(e.next>Date.now())){
    if(navigator.locks?.request)await navigator.locks.request("sovereign-chat-send:"+e.id,{ifAvailable:true},async lock=>{if(lock&&active(uid,generation)){const stored=await tx("readonly",s=>s.get(e.id));if(!active(uid,generation))return;if(stored){entries.set(e.id,stored);if(["queued","uncertain","sending","uploading"].includes(stored.status)&&!(stored.next>Date.now())&&!cancelRequests.has(e.id))await send(stored,generation)}else{entries.delete(e.id);release(e.id);paint()}}});
    else await send(e,generation);
   }
  }}catch(e){console.warn("Chat outbox",e)}finally{busy=false;for(const id of [...cancelRequests]){cancelRequests.delete(id);await cancel(id,true)}}
 }
 async function retry(id){const e=entries.get(id);if(!e||!active(e.uid)||!["failed","uncertain"].includes(e.status))return;try{await patch(e,{status:"queued",next:0,attempts:0});void drain()}catch(err){report(e.group,err)}}
 function photoPath(body){for(const prefix of [CHAT_IMAGE_PREFIX,"[myplanner-group-image]:"])if(String(body||"").startsWith(prefix))return body.slice(prefix.length);return null}
 async function clean(path,uid){if(!path||currentUser?.id!==uid||!path.startsWith(uid+"/")||!/^[-a-f0-9]{36}\/[-a-f0-9]{36}\/[-a-f0-9]{36}\.(jpg|png|webp|gif)$/i.test(path))return;const {data,error}=await supabaseClient.storage.from("chat-photos").remove([path]);if(error)throw error;if(!data?.length)throw Error("Photo cleanup not confirmed; check Storage DELETE permission")}
 async function cancel(id,confirmed=false){
  const e=entries.get(id);if(!e||!active(e.uid)||!["queued","failed","uncertain","uploading","sending"].includes(e.status))return;
  if(!confirmed&&!confirm(L("取消这条待发送消息？","送信待ちのメッセージを取り消しますか？","Cancel this pending message?")))return;
  if(busy){cancelRequests.add(id);report(e.group,L("将在当前请求结束后取消","処理終了後に取消","Cancellation queued"));return}
  const generation=epoch;busy=true;
  const valid=()=>active(e.uid,generation);
  const run=async()=>{
   if(!valid())return;
   const stored=await tx("readonly",store=>store.get(id));if(!valid())return;
   if(!stored){entries.delete(id);release(id);paint();return}
   if(stored.uid!==e.uid)return;
   if(navigator.onLine!==false){const row=await find(stored);if(!valid())return;if(row){await confirmSent(stored,row,generation);return}}
   else if(stored.attempts||stored.path||["sending","uploading","uncertain"].includes(stored.status))throw Error(L("请联网确认后再取消","接続して送信状況を確認してください","Reconnect before cancelling"));
   if(!valid())return;
   // Without cross-context locking, leave uploaded objects untouched to avoid deleting delivered photos.
   if(stored.path&&stored.uploaded&&navigator.locks?.request){try{await deadline(clean(stored.path,stored.uid),20000)}catch(err){console.warn("Pending photo cleanup requires permission",err)}}
   await del(id);if(!valid())return;entries.delete(id);release(id);paint();
  };
  try{
   if(navigator.locks?.request){await navigator.locks.request("sovereign-chat-send:"+id,{ifAvailable:true},async lock=>{if(lock)await run();else{cancelRequests.add(id);report(e.group,L("另一窗口正在处理，稍后取消","別の画面で処理中","Cancellation waiting for another window"))}})}
   else await run();
  }catch(err){if(valid())report(e.group,err)}finally{busy=false}
 }
 async function enqueue(batch){
  const uid=batch[0]?.uid;if(!uid||uid!==currentUser?.id)return false;
  await activate(uid);const generation=epoch;if(!active(uid,generation))return false;
  for(const e of batch)e.stamp=stamp(e);
  await tx("readwrite",s=>{for(const e of batch)s.put(e)});
  if(!active(uid,generation))return false;
  for(const e of batch)entries.set(e.id,e);paint();void drain();return true;
 }
 const drafts={p:null,g:null},draftKey=(uid,g,peer)=>"sovereign-chat-draft-v269:"+uid+":"+(g?"g":"p")+":"+peer;
 function input(g){return $(g?"chatGroupMessageInput":"chatMessageInput")}
 function bindDraft(g,peer){const uid=currentUser?.id;drafts[g?"g":"p"]=uid&&peer?{uid,peer}:null;try{input(g).value=uid&&peer?localStorage.getItem(draftKey(uid,g,peer))||"":""}catch{input(g).value=""}input(g).dispatchEvent(new Event("input",{bubbles:true}))}
 function saveDraft(g){const o=drafts[g?"g":"p"];if(!o||o.uid!==currentUser?.id)return;try{const k=draftKey(o.uid,g,o.peer);if(input(g).value)localStorage.setItem(k,input(g).value);else localStorage.removeItem(k)}catch{}}
 const textBusy={p:false,g:false};
 function reveal(g,peer){if(g){groupScrollFollow.followLatest=true;groupScrollFollow.gesture=false;groupScrollFollow.blockAutoUntil=0;groupScrollPin(peer,true)}else{chatAutoScrollUntil=Date.now()+800;chatScrollToLatest()}}
 async function text(g){
  const uid=currentUser?.id,peer=target(g),el=input(g),original=el.value,value=original.trim(),key=g?"g":"p";if(!uid||!peer||!value||textBusy[key])return;
  const reply=g?(groupReplyTarget?.groupId===peer?groupReplyTarget:null):(chatReplyTarget?.peer===peer?chatReplyTarget:null);
  const body=reply?(g?GROUP_REPLY_PREFIX:CHAT_REPLY_PREFIX)+JSON.stringify({id:reply.id,quote:g?groupQuote(reply.body):chatQuoteText(reply.body),text:value}):value;
  textBusy[key]=true;
  try{
   if(!await enqueue([{id:crypto.randomUUID(),uid,peer,group:g,body,at:Date.now(),status:"queued",attempts:0,next:0}]))return;
   if(currentUser?.id===uid&&target(g)===peer){if(el.value===original){el.value="";saveDraft(g);el.style.height="40px";el.scrollTop=0}if(g){groupReplyTarget=null;groupUpdateReplyPreview()}else{chatReplyTarget=null;chatUpdateReplyPreview()}reveal(g,peer)}
  }catch(e){report(g,L("待发送消息保存失败，原文已保留。","入力内容は保持されました。","Unable to save outgoing message; text preserved.")+" "+String(e?.message||e))}finally{textBusy[key]=false}
 }
 function closePhotos(){if(!selection)return;const s=selection;selection=null;for(const x of s.items)URL.revokeObjectURL(x.url);if(s.dialog.open)s.dialog.close();s.dialog.remove()}
 async function photos(event,g){
  const picker=event.target,selected=Array.from(picker.files||[]);const uid=currentUser?.id,peer=target(g),generation=epoch;let files=selected;
  if(!uid||!peer||!files.length){picker.value="";return}
  if(files.length>9){picker.value="";report(g,L("一次最多9张，请重新选择","一度に9枚まで選択できます","Select at most nine photos"));return}
  if(files.some(f=>!f.type.startsWith("image/")&&!/\.(heic|heif|jpg|jpeg|png|webp|gif)$/i.test(f.name))){picker.value="";report(g,L("请选择图片","画像を選択してください","Select images"));return}
  picker.disabled=true;
  try{files=[];let total=0;for(const original of selected){const copied=await deadline(copyPhoto(original));const file=await deadline(chatPrepareUploadFile(copied));const bytes=await deadline(photoBytes(file));total+=bytes.byteLength;if(total>36*1024*1024)throw Error(L("照片合计超过36MB，请减少张数","合計36MBを超えています","Photo batch exceeds 36MB"));files.push({bytes,mime:file.type,name:file.name});if(!active(uid,generation)||target(g)!==peer)return}}
  catch(error){report(g,error);return}
  finally{picker.value="";picker.disabled=false}
  if(!active(uid,generation)||target(g)!==peer)return;
  closePhotos();const dialog=document.createElement("dialog"),items=files.map(file=>({...file,url:URL.createObjectURL(new Blob([file.bytes],{type:file.mime}))}));dialog.className="chat-send-photo-dialog";
  const s={uid,peer,g,dialog,items};selection=s;
  const h=document.createElement("h2"),grid=document.createElement("div"),footer=document.createElement("div"),cancelButton=document.createElement("button"),sendButton=document.createElement("button");
  h.textContent=L("发送照片","写真を送信","Send photos");grid.className="chat-send-photo-grid";footer.className="chat-send-photo-actions";cancelButton.type=sendButton.type="button";cancelButton.textContent=L("取消","キャンセル","Cancel");sendButton.className="button button-primary";
  function render(){grid.replaceChildren();for(const item of items){const cell=document.createElement("div"),img=document.createElement("img"),remove=document.createElement("button");img.src=item.url;img.alt=item.name;remove.type="button";remove.textContent="×";remove.setAttribute("aria-label",L("移除照片","写真を削除","Remove photo"));remove.onclick=()=>{URL.revokeObjectURL(item.url);items.splice(items.indexOf(item),1);render()};cell.append(img,remove);grid.append(cell)}sendButton.textContent=L("发送","送信","Send")+" ("+items.length+"/9)";sendButton.disabled=!items.length}
  cancelButton.onclick=closePhotos;dialog.addEventListener("cancel",e=>{e.preventDefault();if(!cancelButton.disabled)closePhotos()});
  sendButton.onclick=async()=>{if(sendButton.disabled||selection!==s||currentUser?.id!==uid||target(g)!==peer)return;sendButton.disabled=cancelButton.disabled=true;grid.querySelectorAll("button").forEach(b=>b.disabled=true);
   try{const now=Date.now(),batch=items.map((x,i)=>({id:crypto.randomUUID(),uid,peer,group:g,bytes:x.bytes,mime:x.mime,body:"",at:now+i,status:"queued",attempts:0,next:0}));if(await enqueue(batch)){if(selection===s)closePhotos();if(currentUser?.id===uid&&target(g)===peer)reveal(g,peer)}}
   catch(e){report(g,L("照片队列保存失败，未发送","写真を保存できません。未送信です","Photo queue not saved; not sent"));if(selection===s){cancelButton.disabled=false;render()}}
  };
  footer.append(cancelButton,sendButton);dialog.append(h,grid,footer);document.body.append(dialog);render();dialog.showModal();
 }
 function init(){window.addEventListener("online",()=>void drain());document.addEventListener("visibilitychange",()=>{if(!document.hidden)void drain()});setInterval(()=>void drain(),3000);input(false).addEventListener("input",()=>saveDraft(false));input(true).addEventListener("input",()=>saveDraft(true))}
 return {activate,init,pending,bubble,groupPending,text,photos,closePhotos,bindDraft,clean,photoPath,isConfirmed,epoch:()=>epoch};
})();