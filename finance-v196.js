/* SOVEREIGN Finance v196: local-first; optional Supabase when finance_documents exists. */
(function(){
'use strict';
const BASE='mpfinance-v196-',META='mpfinance-meta-v196-';
const translations={
zh:{title:'资产',overview:'总览',history:'收支',invest:'投资',budgets:'预算',manage:'账户',net:'净资产',assets:'总资产',debt:'总负债',addAccount:'添加账户',addTx:'记一笔',addHolding:'添加持仓',addTrade:'记录买卖',accounts:'账户',transactions:'交易记录',income:'收入',expense:'支出',transfer:'转账',adjust:'余额校准',bank:'银行',cash:'现金',broker:'证券',credit:'信用卡',other:'其他',name:'名称',type:'类型',amount:'金额（日元）',opening:'初始余额 / 欠款',actual:'实际余额',date:'日期',note:'备注',from:'付款账户',to:'收款账户',transferFrom:'转出账户',transferTo:'转入账户',category:'分类',save:'保存',cancel:'取消',delete:'删除',ticker:'股票代码',qty:'股数',price:'每股价格',cost:'每股成本',fx:'兑日元汇率',fees:'手续费',buy:'买入',sell:'卖出',spending:'分类支出',trend:'净资产趋势',chart:'最近六个月收支',food:'餐饮',transport:'交通',shopping:'购物',housing:'住房',utilities:'水电通信',medical:'医疗',entertainment:'娱乐',salary:'工资',refund:'退款',noData:'暂无数据',noAccounts:'请先添加账户',noHoldings:'暂无持仓',limit:'月度预算',used:'已使用',remaining:'剩余',dueDay:'每月还款日（1–31）',due:'信用卡还款日临近，请核对账单',over:'预算已超额',local:'仅本机保存',synced:'云端已同步',missing:'Supabase 财务表尚未创建',failed:'同步失败，保存在本机',conflict:'云端与本机有冲突',sync:'同步',useCloud:'保留云端数据',useDevice:'上传本机数据',export:'导出 JSON 备份',import:'导入 JSON 备份',csv:'导出 CSV',guest:'导入访客数据',manual:'行情未取得时使用手动价格；汇率仍需手动设置。',warning:'不要在此输入银行密码。未启用云同步前请定期备份。',confirm:'确定删除？',replace:'确认覆盖另一份财务数据？',invalid:'请输入有效数值',different:'请选择不同账户',reconcile:'对账',noSell:'卖出数量超过持仓',edit:'编辑',perMonth:'本月'},
ja:{title:'資産',overview:'概要',history:'収支',invest:'投資',budgets:'予算',manage:'口座',net:'純資産',assets:'総資産',debt:'負債',addAccount:'口座追加',addTx:'取引記録',addHolding:'銘柄追加',addTrade:'売買記録',accounts:'口座',transactions:'取引履歴',income:'収入',expense:'支出',transfer:'振替',adjust:'残高調整',bank:'銀行',cash:'現金',broker:'証券',credit:'クレジットカード',other:'その他',name:'名前',type:'種類',amount:'金額（円）',opening:'開始残高 / 未払額',actual:'現在の残高',date:'日付',note:'メモ',from:'支払口座',to:'入金口座',transferFrom:'振替元口座',transferTo:'振替先口座',category:'カテゴリー',save:'保存',cancel:'キャンセル',delete:'削除',ticker:'銘柄コード',qty:'数量',price:'現在株価',cost:'取得単価',fx:'円換算レート',fees:'手数料',buy:'買付',sell:'売却',spending:'支出内訳',trend:'純資産推移',chart:'過去6か月の収支',food:'食費',transport:'交通',shopping:'買い物',housing:'家賃',utilities:'水道光熱・通信',medical:'医療',entertainment:'娯楽',salary:'給与',refund:'返金',noData:'データなし',noAccounts:'口座を登録してください',noHoldings:'保有銘柄なし',limit:'月間予算',used:'使用済み',remaining:'残り',dueDay:'毎月引落日（1–31）',due:'カードの引落日が近づいています。明細をご確認ください',over:'予算超過',local:'端末のみ保存',synced:'クラウド同期済み',missing:'Supabase の資産テーブルが未設定',failed:'同期失敗。端末に保存',conflict:'クラウドと端末のデータが競合',sync:'同期',useCloud:'クラウド版を使用',useDevice:'端末版をアップロード',export:'JSON バックアップ',import:'JSON 読込',csv:'CSV 出力',guest:'端末データを読込',manual:'参考株価を取得できない場合は手入力価格を使用します。為替は手動です。',warning:'銀行パスワードを入力しないでください。同期前はバックアップしてください。',confirm:'削除しますか？',replace:'別のデータを上書きしますか？',invalid:'正しい数値を入力',different:'異なる口座を選択',reconcile:'残高照合',noSell:'売却数量が保有数量を超過',edit:'編集',perMonth:'今月'},
en:{title:'Assets',overview:'Overview',history:'Cash flow',invest:'Investing',budgets:'Budget',manage:'Accounts',net:'Net worth',assets:'Assets',debt:'Liabilities',addAccount:'Add account',addTx:'New entry',addHolding:'Holding',addTrade:'New trade',accounts:'Accounts',transactions:'Transactions',income:'Income',expense:'Expense',transfer:'Transfer',adjust:'Reconcile',bank:'Bank',cash:'Cash',broker:'Brokerage',credit:'Credit card',other:'Other',name:'Name',type:'Type',amount:'Amount (JPY)',opening:'Opening balance / owed',actual:'Actual balance',date:'Date',note:'Note',from:'Payment account',to:'Receiving account',transferFrom:'From account',transferTo:'To account',category:'Category',save:'Save',cancel:'Cancel',delete:'Delete',ticker:'Ticker',qty:'Quantity',price:'Latest share price',cost:'Cost basis',fx:'JPY conversion rate',fees:'Fees',buy:'Buy',sell:'Sell',spending:'Spending by category',trend:'Net worth history',chart:'Six-month cash flow',food:'Food',transport:'Transport',shopping:'Shopping',housing:'Housing',utilities:'Utilities',medical:'Medical',entertainment:'Entertainment',salary:'Salary',refund:'Refund',noData:'No records yet',noAccounts:'Add an account first',noHoldings:'No holdings',limit:'Monthly limit',used:'Spent',remaining:'Remaining',dueDay:'Monthly due day (1–31)',due:'Card due date near. Verify your statement',over:'Budget exceeded',local:'Device only',synced:'Cloud synced',missing:'Supabase finance table not configured',failed:'Sync failed; saved on device',conflict:'Cloud and device data conflict',sync:'Sync',useCloud:'Use cloud data',useDevice:'Upload device data',export:'Export JSON backup',import:'Import JSON backup',csv:'Export CSV',guest:'Import guest records',manual:'Manual prices are used when quotes are unavailable; FX rates are manual.',warning:'Never enter banking passwords here. Export backups before cloud sync is available.',confirm:'Delete?',replace:'Overwrite another finance dataset?',invalid:'Enter a valid number',different:'Choose different accounts',reconcile:'Reconcile',noSell:'Cannot sell more shares than held',edit:'Edit',perMonth:'This month'}
};
const CURRENCIES=['JPY','CNY','USD','EUR','TWD','HKD','KRW','GBP','SGD','AUD'];
const currencySymbol=c=>({JPY:'¥',CNY:'¥',USD:'$',EUR:'€',TWD:'NT$',HKD:'HK$',KRW:'₩',GBP:'£',SGD:'S$',AUD:'A$'})[c]||c;
const currencyOptions=()=>CURRENCIES.map(c=>[c,currencySymbol(c)+'  '+c]);
const selectedRecordCurrency=()=>CURRENCIES.includes(doc.preferences?.record)?doc.preferences.record:'JPY';
const currencyWords={
 zh:{display:'显示币种',account:'账户币种',rate:'手动汇率',edit:'设置汇率',hint:'每 1 单位外币兑换多少日元。不是实时汇率。',missing:'请先设置该币种兑日元的汇率',info:'外币金额按手动汇率换算；实际银行汇率可能不同。'},
 ja:{display:'表示通貨',account:'口座通貨',rate:'手動為替レート',edit:'レートの設定',hint:'外貨1単位＝何円かを入力。リアルタイムレートではありません。',missing:'先に円換算レートを設定してください',info:'換算は手動レートに基づき、実際の銀行レートと異なる場合があります。'},
 en:{display:'Currency',account:'Account currency',rate:'Manual FX rates',edit:'Set exchange rate',hint:'JPY for one unit of currency. This is not a live exchange rate.',missing:'Set this currency’s JPY rate first',info:'Conversions use manual rates, not live bank rates.'}
};
const ct=k=>currencyWords[language]?.[k]||currencyWords.en[k]||k;
const blank=()=>({version:1,accounts:[],transactions:[],holdings:[],trades:[],budgets:[],snapshots:[],investmentSnapshots:[],preferences:{display:'JPY',rates:{JPY:1}}});
function ensurePrefs(){
 if(!doc.preferences||typeof doc.preferences!=='object')doc.preferences={display:'JPY',rates:{JPY:1}};
 if(!doc.preferences.rates||typeof doc.preferences.rates!=='object')doc.preferences.rates={JPY:1};
 doc.preferences.rates.JPY=1;
 if(!CURRENCIES.includes(doc.preferences.display))doc.preferences.display='JPY';
 if(!CURRENCIES.includes(doc.preferences.record))doc.preferences.record='JPY';
}
function rate(code){
 if(!code||code==='JPY')return 1;
 const v=Number(doc.preferences?.rates?.[code]);
 return Number.isFinite(v)&&v>0&&v<1e7?v:null;
}
const toJPY=(n,code)=>{const amount=Number(n)||0;if(amount===0)return 0;const fx=rate(code);return fx===null?NaN:amount*fx};
const bookedJPY=x=>x.jpy!=null&&Number.isFinite(Number(x.jpy))?Number(x.jpy):(x.fx===null?NaN:(Number(x.amount)||0));
const recordCurrency=x=>account(x.from||x.to)?.currency||'JPY';
const recordMoney=x=>nativeMoney(x.amount,recordCurrency(x));
const recordTargetMoney=x=>x.kind==='transfer'&&x.toAmount!=null?nativeMoney(x.toAmount,account(x.to)?.currency||'JPY'):'';
const nativeMoney=(amount,code)=>{
 const c=CURRENCIES.includes(code)?code:'JPY';
 if(c==='CNY'){const n=Number(amount)||0;return (n<0?'−':'')+'¥'+new Intl.NumberFormat('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(n))}
 return new Intl.NumberFormat('ja-JP',{style:'currency',currency:c,maximumFractionDigits:c==='JPY'||c==='KRW'?0:2}).format(Number(amount)||0);
};
const displayCode=()=>doc.preferences?.display||'JPY';
const currencyValue=(amount,code,target=selectedRecordCurrency())=>{
 const n=Number(amount)||0;if(n===0)return 0;
 if(code===target)return n;
 const source=rate(code),dest=rate(target);
 return source===null||dest===null?NaN:n*source/dest;
};
const bookedValue=(x,target=selectedRecordCurrency())=>{
 const source=recordCurrency(x),n=Number(x.amount);
 if(source===target)return n;
 const fx=x.bookingRates?.[source]??x.fx??rate(source),dest=target==='JPY'?1:(x.bookingRates?.[target]??rate(target));
 const jpy=x.jpy!=null?Number(x.jpy):(fx==null?NaN:n*fx);
 return Number.isFinite(jpy)&&Number.isFinite(dest)&&dest>0?jpy/dest:NaN;
};
const currencyMoney=value=>Number.isFinite(value)?nativeMoney(value,selectedRecordCurrency()):'—';
const nativeTotals=()=>{
 const b=balances();let assets=0,debt=0;
 for(const a of doc.accounts){const v=currencyValue(b.get(a.id),a.currency);if(credit(a))debt+=v;else assets+=v}
 for(const holding of doc.holdings){
  const value=qty(holding)*effectivePrice(holding),target=selectedRecordCurrency();
  if(!value)continue;
  if(holding.currency===target){assets+=value;continue}
  const sourceFX=holdingFX(holding),targetFX=rate(target);
  assets+=sourceFX===null||targetFX===null?NaN:value*sourceFX/targetFX;
 }
 return {assets,debt,net:assets-debt};
};
const nativeMonthData=(ym=nowDate().slice(0,7))=>doc.transactions.filter(x=>x.date.startsWith(ym)).reduce((sum,x)=>{
 if(x.kind==='income'||x.kind==='expense')sum[x.kind]+=bookedValue(x);
 return sum;
},{income:0,expense:0});
const conversionNote=()=>language==='zh'?'其他币种缺少汇率，无法准确合计。':language==='ja'?'他通貨の為替レートがないため合計できません。':'Some currencies lack exchange rates; totals are unavailable.';
const spentFor=(category,currency,month=nowDate().slice(0,7))=>
 doc.transactions.filter(x=>x.kind==='expense'&&(x.category||'other')===category&&x.date.startsWith(month))
 .reduce((sum,x)=>sum+bookedValue(x,currency),0);
const budgetCurrency=b=>CURRENCIES.includes(b?.currency)?b.currency:'JPY';

const converted=jpy=>{
 const code=selectedRecordCurrency(),fx=rate(code);
 if(!Number.isFinite(jpy))return '—';
 if(jpy===0)return nativeMoney(0,code);
 return fx===null?'—':nativeMoney(jpy/fx,code);
};
let language='zh',owner='guest',doc=blank(),pane='overview',revision=null,dirty=false,cloud='local',remote=null,api=null,modal=null,busy=false,pushTimer=null;
let chartRanges={net:'1y',investment:'1y',cashflow:'1y'};
let syncCheckBusy=false,syncNotice='';
const syncWords=(zh,ja,en)=>language==='ja'?ja:language==='en'?en:zh;
/* v247: PostgreSQL jsonb can reorder object keys; stringification alone
   creates false finance conflicts. Arrays retain their original order. */
function stableFinanceObject(value){
 if(Array.isArray(value))return value.map(stableFinanceObject);
 if(value&&typeof value==='object'){
  const result={};
  for(const key of Object.keys(value).sort())result[key]=stableFinanceObject(value[key]);
  return result;
 }
 return value;
}
const financeContentEqual=(a,b)=>JSON.stringify(stableFinanceObject(a))===JSON.stringify(stableFinanceObject(b));
let financeSyncEpoch=0;
// v222: poll reference quotes while Finance is in view; upstream prices may be delayed.
const LIVE_FINANCE_POLL_MS=3*60*1000;
const liveQuotes=new Map();let liveBusy=false,liveAttempt=0,liveError='';
const financeHistoryRange={net:1825,investment:1825};let lastFinanceDate='';
const liveCode=x=>String(x?.symbol||'').trim().toUpperCase().replace(/\.T$/,'');
function liveQuote(x){
 const q=liveQuotes.get(liveCode(x)),age=q?Date.now()-Date.parse(q.asOf):Infinity;
 return q&&Number.isFinite(q.price)&&q.price>0&&age>=-3600000&&age<345600000?q:null;
}
const effectivePrice=x=>(liveQuote(x)?.price??Number(x.price))||0;
function holdingBasis(x){
 if(x.manualAverageCost!=null){const sharesNow=qty(x);return sharesNow>0?Number(x.manualAverageCost):0;}
  let shares=Number(x.openingQty)||0,book=shares*(Number(x.cost)||0);
 for(const trade of doc.trades.filter(t=>t.holding===x.id).slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')))){
  const n=Number(trade.qty)||0,p=Number(trade.price)||0;
  if(trade.side==='buy'){shares+=n;book+=n*p}
  else if(trade.side==='sell'&&shares>0){book*=Math.max(0,shares-n)/shares;shares=Math.max(0,shares-n)}
 }
 return shares>0?book/shares:0;
}
const quoteClock=at=>{try{return new Intl.DateTimeFormat(language==='ja'?'ja-JP':language==='en'?'en-US':'zh-CN',{timeZone:'Asia/Tokyo',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(at))}catch{return ''}};
async function refreshQuotes(force=false){
 if(!api||owner==='guest'||liveBusy||document.hidden)return;
 const symbols=[...new Set(doc.holdings.filter(x=>x.currency==='JPY').map(liveCode).filter(x=>/^([0-9]{4}|[0-9]{3}[A-Z])$/.test(x)))];
 if(!symbols.length||(!force&&Date.now()-liveAttempt<LIVE_FINANCE_POLL_MS))return;
 liveAttempt=Date.now();liveBusy=true;liveError='';const requestOwner=owner;
 try{
  const {data,error}=await api.functions.invoke('finance-quotes',{body:{symbols}});
  if(owner!==requestOwner)return;
  if(error||!Array.isArray(data?.quotes))throw error||Error('Invalid quote response');
  for(const q of data.quotes){
   const symbol=String(q.symbol||'').toUpperCase(),price=Number(q.price),asOf=String(q.asOf||'');
   if(symbols.includes(symbol)&&q.currency==='JPY'&&Number.isFinite(price)&&price>0&&Date.parse(asOf)>Date.now()-345600000&&Date.parse(asOf)<Date.now()+3600000)
    liveQuotes.set(symbol,{price,asOf});
  }
  if(!data.quotes.length)liveError=language==='zh'?'暂时无法取得行情报价':language==='ja'?'参考株価なし':'No quotes available';
 }catch(e){if(owner===requestOwner)liveError=language==='zh'?'行情接口暂时不可用，保留现有价格':language==='ja'?'株価APIに接続できません。既存価格を維持':'Quote API unavailable; existing prices retained'}
 finally{
  liveBusy=false;
  if(owner===requestOwner){
   // Update both same-day series from the same market/account state.
   captureFinanceDay(true);
   render();
  }
 }
}

const t=k=>translations[language]?.[k]||translations.en[k]||k;
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yen=converted;
const id=()=>crypto.randomUUID?crypto.randomUUID():'f-'+Date.now()+Math.random().toString(36).slice(2);
const number=(v,allowZero=false)=>Number.isFinite(Number(v))&&Number(v)>=(allowZero?0:0.000001)&&Number(v)<1e12;
const nowDate=()=>japanFinanceDate();
const account=id=>doc.accounts.find(x=>x.id===id),holding=id=>doc.holdings.find(x=>x.id===id),credit=a=>a?.type==='credit';
const catKeys=['food','transport','shopping','housing','utilities','medical','entertainment','other'];
function balances(){
 const sums=new Map(doc.accounts.map(a=>[a.id,Number(a.opening)||0]));
 const change=(a,v)=>{if(a&&sums.has(a.id))sums.set(a.id,sums.get(a.id)+v)};
 for(const x of doc.transactions){
  const a=account(x.from),b=account(x.to),n=Number(x.amount)||0;
  if(x.kind==='income')change(b,credit(b)?-n:n);
  if(x.kind==='expense')change(a,credit(a)?n:-n);
  if(x.kind==='transfer'){const toAmount=x.toAmount==null?n:Number(x.toAmount);change(a,credit(a)?n:-n);change(b,credit(b)?-toAmount:toAmount)}
  if(x.kind==='adjust')change(a,n);
 }
 for(const x of doc.trades){const a=account(x.account);if(!a)continue;const gross=x.qty*x.price*x.fx;const accountFX=Number(x.accountFx)||1;change(a,(x.side==='buy'?-gross:gross)/accountFX-(x.feeUnit==='account'?Number(x.fees):Number(x.fees)/accountFX))}
 return sums;
}
const qty=x=>doc.trades.filter(y=>y.holding===x.id).reduce((n,y)=>n+(y.side==='buy'?Number(y.qty):-Number(y.qty)),Number(x.openingQty)||0);
const holdingFX=x=>rate(x.currency)??(x.fx!=null&&Number.isFinite(Number(x.fx))&&Number(x.fx)>0?Number(x.fx):null);
const priceValue=x=>{const original=qty(x)*effectivePrice(x);if(!original)return 0;const fx=holdingFX(x);return fx===null?NaN:original*fx};
function totals(){const b=balances();let assets=0,debt=0;for(const a of doc.accounts){if(credit(a))debt+=toJPY(b.get(a.id),a.currency);else assets+=toJPY(b.get(a.id),a.currency)}for(const x of doc.holdings)assets+=priceValue(x);return {assets,debt,net:assets-debt}}
let financeReadBlocked=false;
// Keep the finance UI hidden until the initial local/cloud owner and payload are settled.
let financeBootReady=false,financeBootLoading=true;
function read(){
 financeReadBlocked=false;revision=null;dirty=false;
 try{const raw=localStorage.getItem(BASE+owner);doc=raw===null?blank():validateFinance(JSON.parse(raw));ensurePrefs()}
 catch(e){financeReadBlocked=true;doc=blank();console.warn("Finance record read blocked",e);return}
 try{const m=JSON.parse(localStorage.getItem(META+owner)||'null');revision=m?.revision??null;dirty=Boolean(m?.dirty)}
 catch(e){dirty=true;console.warn("Finance sync metadata invalid",e)}
}
function financeStorageError(){return syncWords('本机保存失败，请检查存储空间或导出备份。','端末保存に失敗しました。空き容量とバックアップを確認してください。','Local save failed. Check storage or export a backup.')}
function persistFinance(){
 if(financeReadBlocked)throw Error(financeStorageError());
 const key=BASE+owner,mkey=META+owner;
 let prior=null,priorMeta=null,read=false,wrote=false,rollbackFailed=false;
 try{prior=localStorage.getItem(key);priorMeta=localStorage.getItem(mkey);read=true;localStorage.setItem(key,JSON.stringify(doc));wrote=true;metadata()}
 catch(e){
  if(read&&wrote){try{if(prior===null)localStorage.removeItem(key);else localStorage.setItem(key,prior);if(priorMeta===null)localStorage.removeItem(mkey);else localStorage.setItem(mkey,priorMeta)}catch(rollbackError){rollbackFailed=true;console.warn("Finance rollback storage error",rollbackError)}}
  if(read){try{doc=prior===null?blank():validateFinance(JSON.parse(prior));ensurePrefs();const m=JSON.parse(priorMeta||'null');revision=m?.revision??null;dirty=Boolean(m?.dirty)}catch{financeReadBlocked=true}}
  else financeReadBlocked=true;
  if(rollbackFailed)financeReadBlocked=true;
  syncNotice=financeStorageError();render();throw Error(syncNotice)
 }
}
function metadata(){localStorage.setItem(META+owner,JSON.stringify({revision,dirty}))}
function save(){
 if(financeReadBlocked)throw Error(financeStorageError());
 captureFinanceDay(false,true);
 dirty=true;persistFinance();
 if(cloud==='synced')schedulePush();render();
}
const hasRecords=()=>doc.accounts.length||doc.transactions.length||doc.holdings.length||doc.trades.length||doc.budgets.length;
function monthData(ym=nowDate().slice(0,7)){return doc.transactions.filter(x=>x.date.startsWith(ym)).reduce((a,x)=>{if(x.kind==='income')a.income+=bookedJPY(x);if(x.kind==='expense')a.expense+=bookedJPY(x);return a},{income:0,expense:0})}
const section=(title,action,content,kind='')=>'<section class="fin-card'+(kind?' '+kind:'')+'"><div class="fin-section-title"><h2>'+title+'</h2>'+(action||'')+'</div>'+(content||'')+'</section>';
const button=(label,act)=>'<button type="button" class="fin-small" data-fin-action="'+act+'">'+label+'</button>';
const option=(name,choices,selected)=>'<select name="'+name+'" required>'+choices.map(([v,label])=>'<option value="'+h(v)+'" '+(v===selected?'selected':'')+'>'+h(label)+'</option>').join('')+'</select>';
const field=(label,name,type='text',value='',extra='')=>'<label class="fin-field"><span>'+label+'</span><input type="'+type+'" name="'+name+'" value="'+h(value)+'" '+extra+' required></label>';
const pick=(label,name,choices,selected)=>'<label class="fin-field"><span>'+label+'</span>'+option(name,choices,selected)+'</label>';
const accountOpts=()=>doc.accounts.map(a=>[a.id,a.name]);
function accounts(){
 const b=balances();let liquid=0,liabilities=0,known=true;
 for(const a of doc.accounts){const value=toJPY(b.get(a.id),a.currency);if(!Number.isFinite(value)){known=false;continue}if(credit(a))liabilities+=value;else liquid+=value}
 const total=known?historyMoney(liquid):'—',liability=known?historyMoney(liabilities):'—';
 const rows=doc.accounts.map(a=>{
  const type=credit(a)?'credit':a.type==='broker'?'broker':a.type==='cash'?'cash':a.type==='bank'?'bank':'other';
  const label=credit(a)?syncWords('待还','未払','DUE'):syncWords('可用余额','利用可能額','AVAILABLE');
  const meta=[t(a.type),a.currency||'JPY',a.dueDay?syncWords('每月 '+a.dueDay+' 日还款','毎月 '+a.dueDay+' 日引落','DUE DAY '+a.dueDay):''].filter(Boolean).join(' · ');
  return '<button class="sv-account-row sv-account-'+type+'" type="button" data-fin-account="'+h(a.id)+'" aria-label="'+h(a.name+' '+nativeMoney(b.get(a.id),a.currency))+'">'+
   '<span class="sv-account-leading"><span class="sv-account-symbol" aria-hidden="true">'+(type==='broker'?'↗':type==='cash'?'¥':type==='credit'?'▤':'⌁')+'</span><span class="sv-account-copy"><strong>'+h(a.name)+'</strong><small>'+h(meta)+'</small></span></span>'+
   '<span class="sv-account-trailing"><small>'+label+'</small><strong>'+nativeMoney(b.get(a.id),a.currency)+'</strong></span><span class="sv-account-chevron" aria-hidden="true">›</span></button>';
 }).join('');
 const overview='<div class="sv-account-totals"><div><small>'+syncWords('账户资产','口座資産','ACCOUNT ASSETS')+'</small><strong>'+total+'</strong></div><div><small>'+syncWords('信用卡待还','カード未払','CARD OUTSTANDING')+'</small><strong>'+liability+'</strong></div></div>';
 const list='<div class="sv-account-list">'+(rows||'<p class="fin-empty">'+t('noAccounts')+'</p>')+'</div>';
 return '<section class="fin-card sv-accounts-card"><div class="fin-section-title">'+button('＋ '+t('addAccount'),'account')+'</div>'+overview+list+'<p class="fin-wallet-hint">'+syncWords('点击账户行查看详情、修改或对账。','口座をタップして詳細・編集・残高照合。','Select an account to view details, edit or reconcile.')+'</p></section>';
}
function entries(limit=80,ym=null,readOnly=false){
 return section(t('transactions'),readOnly?'':button('＋ '+t('addTx'),'tx'),doc.transactions.filter(x=>!ym||x.date.slice(0,7)===ym).sort((a,b)=>b.date.localeCompare(a.date)||b.created-a.created).slice(0,limit).map(x=>{
  const name=x.kind==='transfer'?(account(x.from)?.name||'?')+' → '+(account(x.to)?.name||'?'):(account(x.from||x.to)?.name||'?');
  const category=x.kind==='transfer'||x.kind==='adjust'?x.kind:(x.category||'other');
  const glyph=x.kind==='income'?'M12 4v15m-5-5 5 5 5-5':x.kind==='transfer'?'M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4':x.kind==='adjust'?'M5 12h14M12 5v14':({food:'M5 3v7a3 3 0 0 0 6 0V3M8 3v18M19 3c-3 0-4 4-4 7v3h4m0-10v18',transport:'M5 16V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v9M5 10h14M5 16h14M8 16l-2 4m10-4 2 4',shopping:'M4 8h16l-1 13H5L4 8m4 0V6a4 4 0 0 1 8 0v2',housing:'m3 10 9-7 9 7M5 9v12h14V9M10 21v-7h4v7',utilities:'m13 2-8 12h7l-1 8 8-12h-7l1-8',medical:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z',entertainment:'M4 8h16l2 10-4 2-4-4h-4l-4 4-4-2L4 8m3 3v4m-2-2h4m7 0h.01m3 2h.01'})[category]||'M5 12h14M12 5v14';
  const title=x.note?.trim()||t(category),meta=(x.note?.trim()?t(category)+' · ':'')+name;
  return '<div class="fin-entry fin-entry-refined"><span class="fin-entry-identity"><span class="fin-entry-icon '+(x.kind==='income'?'is-income':'')+'" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyph+'"/></svg></span><span class="fin-entry-copy"><b>'+h(title)+'</b><small>'+h(meta)+'</small><small class="fin-entry-date">'+h(x.date)+'</small></span></span><span class="fin-entry-value"><strong class="'+(x.kind==='income'?'fin-positive':'')+'">'+(x.kind==='income'?'+':x.kind==='expense'?'−':'↔')+recordMoney(x)+(recordTargetMoney(x)?' → '+recordTargetMoney(x):'')+'</strong>'+(readOnly?'':'<button data-fin-delete="'+h(x.id)+'" aria-label="'+t('delete')+'">×</button>')+'</span></div>';
 }).join('')||'<p class="fin-empty">'+t('noData')+'</p>');
}
function cashFlow(){
 const m=nativeMonthData(),net=m.income-m.expense,month=japanFinanceDate().slice(0,7);
 const signed=Number.isFinite(net)?(net>0?'+':'')+currencyMoney(net):'—';
 return '<section class="sv-cashflow-hero">'+
  '<div class="sv-cashflow-hero-head"><div><small>'+chartString('本月净现金流','今月の純キャッシュフロー','NET CASH FLOW')+'</small><span>'+h(cashFlowMonthLabel(month))+'</span></div><button type="button" data-fin-pane="budgets">'+chartString('预算管理 ↗','予算管理 ↗','Budgets ↗')+'</button></div>'+
  '<strong class="sv-cashflow-net '+(net>=0?'fin-cashflow-income':'fin-cashflow-expense')+'">'+signed+'</strong>'+
  '<div class="sv-cashflow-metrics"><div><small>'+t('income')+'</small><b class="fin-cashflow-income">+'+currencyMoney(m.income)+'</b></div><div><small>'+t('expense')+'</small><b class="fin-cashflow-expense">−'+currencyMoney(m.expense)+'</b></div></div>'+
  ((!Number.isFinite(m.income)||!Number.isFinite(m.expense))?'<p class="fin-note">'+conversionNote()+'</p>':'')+
  '<div class="sv-cashflow-actions">'+button('＋ '+t('addTx'),'tx')+button('＋ '+t('addAccount'),'account')+'</div>'+
 '</section>';
}
function cashFlowMonths(){
 const rows=[];const [year,month]=japanFinanceDate().slice(0,7).split('-').map(Number);
 for(let i=5;i>=0;i--){const d=new Date(Date.UTC(year,month-1-i,1));const k=d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0');rows.push({k,values:nativeMonthData(k)})}
 return rows;
}
function cashFlowMonthLabel(k){
 const [y,m]=k.split('-');return syncWords(y+'年'+Number(m)+'月',y+'年'+Number(m)+'月',new Intl.DateTimeFormat('en',{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(Number(y),Number(m)-1,1))));
}

function cashFlowLineChart(){
 const range=chartRanges.cashflow||"1y";
 const today=japanFinanceDate(),latest=today.slice(0,7);
 // Historical estimate only: month-end total assets = stock market value + cash.
 // The April 2026 ¥200,000 amount is the starting investment base; May closes at ¥350,000
 // (about ¥320,000 in stocks + ¥30,000 cash), and June closes at ¥414,000.
 // Monthly investment P/L is separated from salary so market gains/losses are not mistaken for income/spending.
 // Estimated take-home pay varies month to month; these estimates never write to real transactions.
 const monthEndBalances=[
  ["2025-01",30000,125000],["2025-02",50000,130000],["2025-03",40000,115000],["2025-04",60000,125000],
  ["2025-05",80000,130000],["2025-06",100000,125000],["2025-07",12000,110000],["2025-08",40000,130000],
  ["2025-09",135000,140000],["2025-10",5000,115000],["2025-11",30000,125000],["2025-12",60000,130000],
  ["2026-01",120000,135000],["2026-02",150000,125000],["2026-03",170000,120000],["2026-04",200000,130000],
  ["2026-05",350000,140000],["2026-06",414000,135000],["2026-07",294000,115000],["2026-08",235200,120000],
  ["2026-09",240000,125000],["2026-10",286000,130000],["2026-11",300000,125000]
 ];
 // Returns are aligned to the month-end intervals confirmed in the conversation:
 // May +60%, June +20%, July -30%, August -20%, September -10%, October +2%, November +2%.
 // April's ¥200,000 is the base value, not a profit month.
 const investmentReturns={
  "2026-05":0.60,"2026-06":0.20,"2026-07":-0.30,"2026-08":-0.20,
  "2026-09":-0.10,"2026-10":0.02,"2026-11":0.02
 };
 const estimatedMonths=new Map();
 let previousMonthEnd=0,investmentValue=200000;
 for(const [month,balance,income] of monthEndBalances){
  let investmentGain=0;
  if(month>"2026-04"){
   const rate=investmentReturns[month]??0;
   investmentGain=investmentValue*rate;
   investmentValue+=investmentGain;
  }
  const balanceChange=balance-previousMonthEnd;
  // Δ(total assets) = salary - spending + investment P/L.
  // Do not clamp: a negative estimate exposes an assumption/data mismatch instead of hiding it.
  const expense=income+investmentGain-balanceChange;
  estimatedMonths.set(month,{income,expense,investmentGain});
  previousMonthEnd=balance;
 }
 const [ly,lm]=latest.split("-").map(Number);
 const monthIndex=(y,m)=>y*12+m-1;
 const end=monthIndex(ly,lm),startAll=monthIndex(2025,1);
 const count=range==="all"?Math.max(2,end-startAll+1):range==="1y"?12:range==="90d"?3:2;
 const start=Math.max(startAll,end-count+1);
 const rows=[];
 for(let idx=start;idx<=end;idx++){
  const y=Math.floor(idx/12),m=idx%12+1,key=y+"-"+String(m).padStart(2,"0");
  const totals=estimatedMonths.get(key)||nativeMonthData(key);
  rows.push({date:key+"-01",income:totals.income,expense:totals.expense});
 }
 const L=68,R=636,T=24,B=292,W=640,H=360;
 const vals=rows.flatMap(p=>[p.income,p.expense]).filter(Number.isFinite);
 const max=Math.max(1,...vals),min=Math.min(0,...vals),rawStep=Math.max(max-min,1)/4,power=Math.pow(10,Math.floor(Math.log10(Math.max(1,rawStep))));
 const normalized=rawStep/power,step=(normalized<=1?1:normalized<=2?2:normalized<=5?5:10)*power;
 const axisMax=Math.max(step,Math.ceil(max/step)*step),axisMin=Math.min(0,Math.floor(min/step)*step),axisY=v=>T+(axisMax-v)/(axisMax-axisMin)*(B-T);
 const X=i=>rows.length<=1?(L+R)/2:L+i/(rows.length-1)*(R-L);
 const label=v=>"¥"+(Math.abs(v)>=10000?(v/10000).toLocaleString("ja-JP",{maximumFractionDigits:1})+"万":Math.round(v).toLocaleString("ja-JP"));
 const grid=[];
 for(let v=axisMin;v<=axisMax+step*.001;v+=step)grid.push('<line class="fin-daily-grid" x1="'+L+'" y1="'+axisY(v).toFixed(2)+'" x2="'+R+'" y2="'+axisY(v).toFixed(2)+'"/><text class="fin-daily-axis-label" x="'+(L-9)+'" y="'+(axisY(v)+4).toFixed(2)+'" text-anchor="end">'+label(v)+'</text>');
 const path=key=>rows.map((p,i)=>(i?"L":"M")+X(i).toFixed(2)+","+axisY(p[key]).toFixed(2)).join(" ");
 const incomePath=path("income"),expensePath=path("expense");
 const incomeAreaPath=incomePath+" L"+R+","+B+" L"+L+","+B+" Z";
 const expenseAreaPath=expensePath+" L"+R+","+B+" L"+L+","+B+" Z";
 const dots=rows.map((p,i)=>'<circle cx="'+X(i).toFixed(2)+'" cy="'+axisY(p.income).toFixed(2)+'" r="3" fill="#f04444"/><circle cx="'+X(i).toFixed(2)+'" cy="'+axisY(p.expense).toFixed(2)+'" r="3" fill="#35b779"/>').join("");
 const tickIndexes=rows.length<=4?rows.map((p,i)=>i):[0,Math.round((rows.length-1)/2),rows.length-1];
 const ticks=tickIndexes.map(i=>({p:rows[i],i}));
 const xlabels=ticks.map(({p,i})=>'<text x="'+X(i).toFixed(2)+'" y="340" text-anchor="'+(i===0?"start":i===rows.length-1?"end":"middle")+'" class="fin-daily-label">'+p.date.slice(0,7).replace("-","/")+'</text>').join("");
 const options=[["7d","7天"],["30d","30天"],["90d","90天"],["1y","1年"],["all","全期间"]];
 const periods='<label class="fin-range-picker"><span>'+chartString("周期","期間","Period")+'</span><select data-fin-chart-range="cashflow" aria-label="'+chartString("选择图表周期","表示期間を選択","Choose chart range")+'">'+options.map(([v,l])=>'<option value="'+v+'" '+(range===v?"selected":"")+'>'+chartString(l,v==="7d"?"7日間":v==="30d"?"30日間":v==="90d"?"90日間":v==="1y"?"1年":"全期間",v==="1y"?"1Y":v==="all"?"All":v.toUpperCase())+'</option>').join("")+'</select><b aria-hidden="true">⌄</b></label>';
 const crosshairPoints=JSON.stringify(rows.map((p,i)=>({date:p.date,x:X(i),income:p.income,expense:p.expense,incomeY:axisY(p.income),expenseY:axisY(p.expense)}))).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
 const svg='<svg class="fin-daily-svg fin-cashflow-svg" data-fin-chart-kind="cashflow" data-fin-chart-points="'+crosshairPoints+'" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+chartString("每月收入与支出","月次収入と支出","Monthly income and expenses")+'">'+
  '<defs><linearGradient id="finCashIncomeArea" x1="0" y1="'+T+'" x2="0" y2="'+B+'" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f04444" stop-opacity=".105"/><stop offset="100%" stop-color="#f04444" stop-opacity=".004"/></linearGradient><linearGradient id="finCashExpenseArea" x1="0" y1="'+T+'" x2="0" y2="'+B+'" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#35b779" stop-opacity=".095"/><stop offset="100%" stop-color="#35b779" stop-opacity=".003"/></linearGradient></defs>'+grid.join("")+'<path d="'+incomeAreaPath+'" fill="url(#finCashIncomeArea)" stroke="none"/><path d="'+expenseAreaPath+'" fill="url(#finCashExpenseArea)" stroke="none"/><path d="'+incomePath+'" fill="none" stroke="#f04444" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="'+expensePath+'" fill="none" stroke="#35b779" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'+dots+
  '<g class="fin-daily-crosshair" hidden style="display:none"><line class="fin-daily-crosshair-line" x1="'+L+'" y1="'+T+'" x2="'+L+'" y2="'+B+'"/><text class="fin-daily-tooltip-date fin-cashflow-date" x="'+L+'" y="12" text-anchor="middle"></text><circle class="fin-daily-crosshair-dot fin-cashflow-income-dot" cx="'+L+'" cy="'+T+'" r="4" fill="#f04444"/><circle class="fin-daily-crosshair-dot fin-cashflow-expense-dot" cx="'+L+'" cy="'+B+'" r="4" fill="#35b779"/><text class="fin-daily-tooltip-value fin-cashflow-income-value" x="'+L+'" y="37" text-anchor="middle" fill="#f04444"></text><text class="fin-daily-tooltip-value fin-cashflow-expense-value" x="'+L+'" y="58" text-anchor="middle" fill="#35b779"></text></g>'+xlabels+'</svg>';
 const legend='<div class="fin-cashflow-line-legend"><span><i class="income"></i>'+t("income")+'</span><span><i class="expense"></i>'+t("expense")+'</span></div>';
 const note=rows.length===0?'<p class="fin-daily-empty">'+t("noData")+'</p>':svg;
 return '<section class="fin-card fin-daily-chart fin-investment-chart fin-cashflow-line-chart"><div class="fin-section-title"><h2>'+chartString("每月收支走势","月次収支推移","Monthly cash flow")+'</h2>'+periods+'</div><div class="fin-daily-plot investment">'+note+'</div>'+legend+'</section>';
}

function bars(){
 const rows=cashFlowMonths(),max=Math.max(1,...rows.flatMap(x=>[x.values.income,x.values.expense]).filter(Number.isFinite));
 const height=v=>Number.isFinite(v)&&v>0?Math.max(2,v/max*100):0;
 return section(t('chart'),'', '<div class="fin-bars fin-month-bars">'+rows.map(x=>'<button type="button" class="fin-month-column" data-fin-month="'+x.k+'" aria-label="'+h(cashFlowMonthLabel(x.k)+' · '+t('income')+' '+currencyMoney(x.values.income)+' · '+t('expense')+' '+currencyMoney(x.values.expense))+'"><span class="fin-bar" aria-hidden="true"><i style="height:'+height(x.values.income)+'%"></i><b style="height:'+height(x.values.expense)+'%"></b></span><small>'+x.k.slice(-2)+'</small></button>').join('')+'</div><div class="fin-month-legend"><span><i></i>'+t('income')+'</span><span><i></i>'+t('expense')+'</span></div><p class="fin-note fin-month-hint">'+syncWords('点击月份查看收支明细','月をタップして収支明細を表示','Tap a month for cash flow details')+'</p>'+(rows.some(x=>!Number.isFinite(x.values.income)||!Number.isFinite(x.values.expense))?'<p class="fin-note">'+conversionNote()+'</p>':''));
}
function openCashFlowMonth(k){
 if(!cashFlowMonths().some(row=>row.k===k))return;
 const m=nativeMonthData(k),net=m.income-m.expense,close=syncWords('关闭','閉じる','Close');
 const signed=v=>Number.isFinite(v)?(v>0?'+':'')+currencyMoney(v):'—';
 const box=document.createElement('dialog');box.className='fin-dialog fin-month-detail';
 const summary='<div class="fin-month-summary"><div class="fin-month-net"><small>'+syncWords('当月结余','月間収支','Monthly balance')+' · '+h(selectedRecordCurrency())+'</small><strong>'+signed(net)+'</strong></div><div class="fin-stats"><div><small>'+t('income')+'</small><b class="fin-positive fin-cashflow-income">'+currencyMoney(m.income)+'</b></div><div><small>'+t('expense')+'</small><b class="fin-cashflow-expense">'+currencyMoney(m.expense)+'</b></div></div></div>';
 box.innerHTML='<form method="dialog"><header><h2>'+h(cashFlowMonthLabel(k))+'</h2><button type="submit" aria-label="'+h(close)+'">×</button></header><div class="fin-dialog-fields">'+summary+(!Number.isFinite(net)?'<p class="fin-note">'+conversionNote()+'</p>':'')+monthlyBudgetReport(k)+entries(Infinity,k,true)+'</div><footer><button type="submit">'+close+'</button></footer></form>';
 if(modal?.open)modal.close();
 document.body.append(box);modal=box;
 box.addEventListener('close',()=>{box.remove();if(modal===box)modal=null},{once:true});
 box.addEventListener('click',event=>{const btn=event.target.closest('[data-fin-month-budget]');if(btn){box.close();addBudget(btn.dataset.finMonthBudget||undefined,k,()=>openCashFlowMonth(k))}});
 box.showModal();
}
function categoryBreakdown(ym=nowDate().slice(0,7)){
 const totals=Object.create(null),target=selectedRecordCurrency();
 for(const x of doc.transactions){
  if(x.kind!=='expense'||x.date.slice(0,7)!==ym)continue;
  const category=x.category||'other',v=bookedValue(x,target);
  totals[category]=(totals[category]??0)+v;
 }
 const rows=Object.entries(totals).sort((a,b)=>b[1]-a[1]);
 const total=rows.reduce((sum,[,v])=>sum+v,0);
 if(!Number.isFinite(total)||rows.some(([,v])=>!Number.isFinite(v)||v<0))return section(t('spending'),'','<p class="fin-note">'+conversionNote()+'</p>');
 return section(t('spending'),'',
  rows.filter(([,v])=>v>0).map(([k,v])=>{
   const ratio=total>0?Math.min(100,Math.max(0,v/total*100)):0;
   return '<div class="fin-category fin-category-share"><div class="fin-category-head"><span>'+h(t(k))+'</span><span class="fin-category-meta"><strong>'+currencyMoney(v)+'</strong><small>'+ratio.toFixed(1)+'%</small></span></div><i aria-hidden="true"><b style="width:'+ratio+'%"></b></i></div>';
  }).join('')||'<p class="fin-empty">'+t('noData')+'</p>');
}
/* v221 — daily valuations; JPY history is independent of display currency. */
const japanFinanceDate=()=>{
 const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const part=k=>parts.find(x=>x.type===k)?.value||"";
 return part("year")+"-"+part("month")+"-"+part("day");
};
const dateNumber=d=>{
 if(typeof d!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(d))return NaN;
 const [y,m,day]=d.split("-").map(Number),t=Date.UTC(y,m-1,day),check=new Date(t);
 return check.getUTCFullYear()===y&&check.getUTCMonth()===m-1&&check.getUTCDate()===day?t:NaN;
};
function captureFinanceDay(persist=true,force=false){
 if(financeReadBlocked||cloud==='conflict')return false;
 const migrated=migrateLegacyBudgets();
 if(!hasRecords()&&!doc.snapshots?.length&&!doc.investmentSnapshots?.length)return false;
 const today=japanFinanceDate(),netValue=totals().net;
 const investedValue=doc.holdings.length?doc.holdings.reduce((sum,x)=>sum+priceValue(x),0):(doc.investmentSnapshots?.length?0:null);
 const quoteCount=doc.holdings.filter(x=>qty(x)>0&&liveQuote(x)).length;
 const heldCount=doc.holdings.filter(x=>qty(x)>0).length;
 let changed=migrated;
 if(!Array.isArray(doc.snapshots))doc.snapshots=[];
 if(!Array.isArray(doc.investmentSnapshots)){doc.investmentSnapshots=[];changed=true}
 const put=(key,value)=>{
  if(value===null||!Number.isFinite(value)||Math.abs(value)>1e13)return;
  const record={date:today,value:Math.round(value*100)/100,quotes:quoteCount,holdings:heldCount,...(key==="snapshots"?{investedValue:Math.round(investedValue*100)/100}:{})};
  const rows=doc[key],index=rows.findIndex(p=>p?.date===today);
  if(index>=0){
   const old=rows[index];
   if(!force&&(Number(old.quotes)||0)>quoteCount)return;
   if(old.value===record.value&&old.quotes===record.quotes&&old.holdings===record.holdings&&old.investedValue===record.investedValue)return;
   rows[index]=record;
  }else rows.push(record);
  rows.sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  if(rows.length>366)rows.splice(0,rows.length-366);
  changed=true;
 };
 put("snapshots",netValue);put("investmentSnapshots",investedValue);
 lastFinanceDate=today;
 if(changed&&persist){
  dirty=true;
  try{persistFinance()}catch(e){console.warn(e);return false}
  if(cloud==="synced")schedulePush();
 }
 return changed;
}
function historyMoney(v){
 const code=selectedRecordCurrency(),fx=rate(code);
 return !Number.isFinite(v)||fx===null?"—":nativeMoney(code==="JPY"?v:v/fx,code);
}
function investmentPerformance(){
 let market=0,basis=0,realized=0,known=true;
 for(const x of doc.holdings){
  const fx=holdingFX(x),shares0=Number(x.openingQty)||0;
  let shares=shares0,book=shares0*(Number(x.cost)||0);
  const trades=doc.trades.filter(t=>t.holding===x.id).slice().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
  for(const trade of trades){
   const n=Number(trade.qty)||0,p=Number(trade.price)||0,tradeFX=Number(trade.fx)||fx;
   if(!(n>0)||tradeFX===null||!Number.isFinite(tradeFX)){known=false;continue}
   const feeJPY=(Number(trade.fees)||0)*(Number(trade.accountFx)||tradeFX);
   if(trade.side==='buy'){book+=n*p+feeJPY/tradeFX;shares+=n}
   else if(trade.side==='sell'&&shares>0){
    const sold=Math.min(n,shares),average=book/shares;
    realized+=sold*(p-average)*tradeFX-feeJPY;
    book*=Math.max(0,shares-sold)/shares;shares=Math.max(0,shares-sold);
   }
  }
  if(qty(x)>0){
   const value=priceValue(x);
   if(fx===null||!Number.isFinite(value)){known=false;continue}
   market+=value;basis+=book*fx;
  }
 }
 const unrealized=market-basis,holdingPct=basis>0?unrealized/basis*100:null;
 return {market,basis,unrealized,realized,holdingPct,totalPct:(unrealized+realized)/350000*100,known};
}
let investmentPeriodReturnMarkup='';
function historyCard(kind){
 const investing=kind==="investment",key=investing?"investmentSnapshots":"snapshots";
 const performance=investing?investmentPerformance():null;
 const title=investing?chartString("市值走势","評価額の推移","Market value trend"):
  chartString("净资产走势","純資産の推移","Net worth trend");
 const current=dateNumber(japanFinanceDate());
 const monthEnds=[
  ["2025-01",30000],["2025-02",50000],["2025-03",40000],["2025-04",60000],
  ["2025-05",80000],["2025-06",100000],["2025-07",12000],["2025-08",40000],
  ["2025-09",135000],["2025-10",5000],["2025-11",30000],["2025-12",60000],
  ["2026-01",120000],["2026-02",150000],["2026-03",170000],["2026-04",200000],
  ["2026-05",350000],["2026-06",420000],["2026-07",294000],["2026-08",235200],
  ["2026-09",240000],["2026-10",286000]
 ];
 const dailyManualHistory=[];
 let previousMonthEnd=0;
 for(const [month,targetValue] of monthEnds){
  const [year,monthNo]=month.split("-").map(Number);
  const daysInMonth=new Date(Date.UTC(year,monthNo,0)).getUTCDate();
  const fixedBills=[
   [15,2690],[15,1500],[20,8000],[26,40220],[28,8000],[Math.min(30,daysInMonth),1500]
  ];
  const monthlyExpenses=daysInMonth*1500+fixedBills.reduce((sum,item)=>sum+item[1],0);
  const salary=targetValue-previousMonthEnd+monthlyExpenses;
  let balance=previousMonthEnd;
  for(let day=1;day<=daysInMonth;day++){
   const date=month+"-"+String(day).padStart(2,"0");
   balance-=1500;
   for(const [billDay,amount] of fixedBills)if(day===billDay)balance-=amount;
   if(day===15)balance+=salary;
   dailyManualHistory.push({date,value:Math.round(balance*100)/100,quotes:0,holdings:0,manual:true});
  }
  previousMonthEnd=targetValue;
 }
 const manualHistory=dailyManualHistory;
 const actualHistory=Array.isArray(doc[key])?doc[key]:[];
 const investmentSnapshotHistory=Array.isArray(doc.investmentSnapshots)?doc.investmentSnapshots:[];
 const firstInvestmentDate=investmentSnapshotHistory.filter(p=>p&&Number.isFinite(Number(p.value))&&Number.isFinite(dateNumber(p.date)))
  .map(p=>p.date).sort()[0]||null;
 const investmentZeroHistory=manualHistory
  .filter(p=>!firstInvestmentDate||p.date<firstInvestmentDate)
  .map(p=>({...p,value:0,manual:true}));
 const investmentHistory=[
  {date:"2026-04-30",principal:200000,profit:0,value:200000},
  {date:"2026-05-31",principal:200000,profit:120000,value:320000},
  {date:"2026-06-30",principal:200000,profit:184000,value:384000},
  {date:"2026-07-31",principal:200000,profit:68800,value:268800},
  {date:"2026-08-31",principal:200000,profit:15040,value:215040},
  {date:"2026-09-30",principal:200000,profit:-6464,value:193536},
  {date:"2026-10-31",principal:200000,profit:80000,value:280000}
 ];
 const investmentActual=investmentSnapshotHistory.filter(p=>p&&p.date>"2026-10-31"&&p.date!=="2026-12-24").map(p=>{
  const principal=200000;
  return {...p,principal,profit:Number(p.value)-principal};
 });
 // 2026-12-24 is a confirmed historical correction: 1570 at ¥56,720 × 5 shares.
 // Always override any stale device snapshot for this date in the chart projection.
 investmentActual.push({date:"2026-12-24",value:283600,principal:200000,profit:83600,quotes:1,holdings:1});
 // Reconstruct daily values between confirmed month-end and actual snapshot anchors.
 // Anchor dates remain exact; intermediate points are illustrative, not broker records.
 const investmentAnchors=[...investmentHistory,...investmentActual]
  .filter(p=>p&&Number.isFinite(Number(p.value))&&Number.isFinite(dateNumber(p.date)))
  .sort((a,b)=>a.date.localeCompare(b.date));
 const investmentDailyHistory=[];
 const principalAt=()=>200000;
 // Deterministic seeded Brownian bridge: irregular daily market moves, exact anchor closes.
 const seededShock=(segment,dayIndex)=>{
  const x=Math.sin((segment+1)*127.1+(dayIndex+1)*311.7)*43758.5453123;
  const u1=Math.max(.000001,x-Math.floor(x));
  const y=Math.sin((segment+1)*269.5+(dayIndex+1)*183.3)*24634.6345;
  const u2=Math.max(.000001,y-Math.floor(y));
  return Math.sqrt(-2*Math.log(u1))*Math.cos(2*Math.PI*u2);
 };
 for(let i=0;i<investmentAnchors.length-1;i++){
  const a=investmentAnchors[i],b=investmentAnchors[i+1];
  const startDay=dateNumber(a.date),endDay=dateNumber(b.date),span=Math.max(1,Math.round((endDay-startDay)/86400000));
  const shocks=[0],walk=[0];
  for(let d=1;d<=span;d++){shocks[d]=seededShock(i,d);walk[d]=walk[d-1]+shocks[d];}
  const isSpring=a.date>="2026-04-30"&&b.date<="2026-06-30";
  const isOctober=a.date==="2026-09-30"&&b.date==="2026-10-31";
  const dailyVolatility=isSpring ? 0.026 : isOctober ? 0.034 : 0.039;
  for(let d=0;d<span;d++){
   const t=d/span,day=new Date(startDay+d*86400000).toISOString().slice(0,10);
   const logStart=Math.log(Math.max(1,Number(a.value))),logEnd=Math.log(Math.max(1,Number(b.value)));
   const bridge=walk[d]-t*walk[span];
   let value=Math.round(Math.exp(logStart+(logEnd-logStart)*t+dailyVolatility*bridge));
   // Keep the single historical -45% trough and the one-day spring peak as isolated events.
   if(isOctober&&day==="2026-10-15") value=192500;
   else if(isOctober&&value<=192500) value=193000+Math.round(Math.abs(seededShock(i,d))*1800);
   if(isSpring&&value>=420000&&day!=="2026-06-16") value=419000;
   if(isSpring&&day==="2026-06-16") value=420000;
   const principal=principalAt(day);
   investmentDailyHistory.push({date:day,value,principal,profit:value-principal,reconstructed:true});
  }
 }
 if(investmentAnchors.length){
  const p=investmentAnchors[investmentAnchors.length-1],principal=principalAt(p.date);
  investmentDailyHistory.push({...p,principal,profit:Number(p.value)-principal});
 }
 const netManualHistory=investing?manualHistory:manualHistory.map(p=>{
  const month=p.date.slice(0,7),monthPoints=investmentDailyHistory.filter(q=>q.date.slice(0,7)===month);
  if(!monthPoints.length)return p;
  const currentPoint=investmentDailyHistory.find(q=>q.date===p.date);
  if(!currentPoint)return p;
  const previousMonthPoint=investmentDailyHistory.filter(q=>q.date<month+"-01").at(-1);
  const previousInvestment=previousMonthPoint?Number(previousMonthPoint.value):0;
  const monthEndInvestment=Number(monthPoints[monthPoints.length-1].value);
  const monthlyInvestmentChange=monthEndInvestment-previousInvestment;
  const salaryAdjustment=Number(p.date.slice(8,10))>=15?monthlyInvestmentChange:0;
  const adjustment=Number(currentPoint.value)-previousInvestment-salaryAdjustment;
  return {...p,value:p.value+adjustment,investmentAdjusted:true};
 });
 // From 2026-11-01 onward, build net worth from the cash/debt balance plus
 // the same daily investment valuation used by the investment chart.
 // 2026-10-31 was ¥286,000 total, including ¥280,000 investments and ¥6,000 cash.
 const cashEvents=new Map();
 const addCashEvent=(date,amount)=>{
  if(typeof date!=="string"||date<"2026-11-01"||!Number.isFinite(dateNumber(date))||!Number.isFinite(amount))return;
  cashEvents.set(date,(cashEvents.get(date)||0)+amount);
 };
 for(const tx of doc.transactions){
  const amount=Number(tx.amount)||0,a=account(tx.from),b=account(tx.to);
  if(tx.kind==="income"&&b)addCashEvent(tx.date,toJPY(amount,b.currency));
  else if(tx.kind==="expense"&&a)addCashEvent(tx.date,-toJPY(amount,a.currency));
  else if(tx.kind==="transfer"&&a&&b){
   const toAmount=tx.toAmount==null?amount:Number(tx.toAmount);
   addCashEvent(tx.date,-toJPY(amount,a.currency)+toJPY(toAmount,b.currency));
  }else if(tx.kind==="adjust"&&a){
   addCashEvent(tx.date,(credit(a)?-1:1)*toJPY(amount,a.currency));
  }
 }
 for(const trade of doc.trades){
  const a=account(trade.account);if(!a)continue;
  const gross=(Number(trade.qty)||0)*(Number(trade.price)||0)*(Number(trade.fx)||1);
  const accountFX=Number(trade.accountFx)||1;
  const accountDelta=(trade.side==="buy"?-gross:gross)/accountFX-
   (trade.feeUnit==="account"?(Number(trade.fees)||0):(Number(trade.fees)||0)/accountFX);
  addCashEvent(trade.date,(credit(a)?-1:1)*toJPY(accountDelta,a.currency));
 }
 const cashSnapshotByDate=new Map(actualHistory.filter(p=>p&&p.date>="2026-11-01"&&
  Number.isFinite(Number(p.value))&&Number.isFinite(Number(p.investedValue)))
  .map(p=>[p.date,Number(p.value)-Number(p.investedValue)]));
 const cashDates=[...new Set([...cashEvents.keys(),...cashSnapshotByDate.keys()])].sort();
 const netPostOctober=[];
 let cashBalance=6000,eventIndex=0;
 for(const point of investmentDailyHistory.filter(p=>p.date>"2026-10-31")){
  while(eventIndex<cashDates.length&&cashDates[eventIndex]<=point.date){
   const date=cashDates[eventIndex];
   cashBalance+=cashEvents.get(date)||0;
   if(cashSnapshotByDate.has(date))cashBalance=cashSnapshotByDate.get(date);
   eventIndex++;
  }
  netPostOctober.push({...point,value:Math.round((cashBalance+Number(point.value))*100)/100,
   investedValue:Number(point.value),cashComponent:cashBalance,investmentAdjusted:true});
 }
 const source=investing?investmentDailyHistory:[...netManualHistory,...netPostOctober];
 const valid=source.filter(p=>p&&Number.isFinite(Number(p.value))&&
  Number.isFinite(dateNumber(p.date))&&dateNumber(p.date)<=current);
 const rawPoints=[...new Map(valid.sort((a,b)=>a.date.localeCompare(b.date)).map(p=>[p.date,p])).values()];
 // Range selection changes only the displayed window and sampling density.
 const rangeKey=investing?"investment":"net";
 const range=chartRanges[rangeKey]||"1y";
 const rangeDays={"7d":7,"30d":30,"90d":90,"1y":365,"all":Infinity}[range]||365;
 const latestDate=rawPoints.at(-1)?.date||japanFinanceDate();
 const cutoff=dateNumber(latestDate)-(rangeDays-1)*86400000;
 const rangedPoints=rawPoints.filter(p=>dateNumber(p.date)>=cutoff);
 const sampling=investing?"daily":range==="all"?"monthly":(range==="90d"||range==="1y")?"weekly":"daily";
 const sampled=new Map();
 for(const point of rangedPoints){
  const bucket=sampling==="daily"?point.date:sampling==="monthly"?point.date.slice(0,7):"w"+Math.floor(dateNumber(point.date)/604800000);
  sampled.set(bucket,point);
 }
 const points=[...sampled.values()];
 const rangeOptions=[["7d","7天"],["30d","30天"],["90d","90天"],["1y","1年"],["all","全期间"]];
 const selectedRange=rangeOptions.find(([value])=>value===range)?.[1]||"1年";
 const periods='<label class="fin-range-picker"><span>'+chartString("周期","期間","Period")+'</span><select data-fin-chart-range="'+rangeKey+'" aria-label="'+chartString("选择图表周期","表示期間を選択","Choose chart range")+'">'+rangeOptions.map(([value,label])=>'<option value="'+value+'" '+(range===value?"selected":"")+'>'+chartString(label,value==="7d"?"7日間":value==="30d"?"30日間":value==="90d"?"90日間":value==="1y"?"1年":"全期間",value==="1y"?"1Y":value==="all"?"All":value.toUpperCase())+'</option>').join("")+'</select><b aria-hidden="true">⌄</b></label>';
 const titlePeriods=periods;
 const metricPeriods="";
 let content;
 if(!points.length){
  content='<div class="fin-chart-metric-row"><div class="fin-chart-metric"><div class="fin-daily-empty">'+(investing?
   chartString("添加持仓后开始记录每日市值","銘柄登録後に毎日の評価額を記録","Add a holding to start daily valuation history"):
   chartString("有资产记录后将开始每天保存净资产","資産登録後に純資産の記録を開始","Daily snapshots begin when you add assets"))+'</div></div>'+metricPeriods+'</div>';
 }else{
  const first=points[0],last=points.at(-1);
  const delta=last.value-first.value,pct=first.value===0?null:delta/Math.abs(first.value)*100;
  const up=delta>0?"positive":delta<0?"negative":"neutral";
  const change=points.length===1?chartString("首日记录","初日記録","First recorded day"):
   (delta>0?"+":delta<0?"−":"")+historyMoney(Math.abs(delta))+
   (pct===null?"":" ("+(pct>0?"+":"")+pct.toFixed(2)+"%)");
  const L=68,R=636,T=24,B=292;
  // Investment chart uses yen-denominated market value; principal remains a separate reference line.
  const chartValues=points.map(p=>p.value);
  const hi=Math.max(...chartValues),lo=Math.min(...chartValues);
  const rawStep=Math.max(1,Math.abs(hi),Math.abs(lo))/4,power=Math.pow(10,Math.floor(Math.log10(rawStep)));
  const normalized=rawStep/power,niceStep=(normalized<=1?1:normalized<=2?2:normalized<=5?5:10)*power;
  const axisMax=investing?Math.max(200000,Math.ceil(hi/niceStep)*niceStep):Math.max(niceStep,Math.ceil(hi/niceStep)*niceStep);
  const axisMin=investing?Math.min(200000,Math.floor(lo/niceStep)*niceStep):Math.min(0,Math.floor(lo/niceStep)*niceStep);
  const pad=0;
  const axisY=value=>T+(axisMax-value)/(axisMax-axisMin)*(B-T);
  const axisLabel=value=>"¥"+(Math.abs(value)>=10000?(value/10000).toLocaleString("ja-JP",{maximumFractionDigits:1})+"万":Math.round(value).toLocaleString("ja-JP"));
  // Show all recorded days without compressing a short history into a right-edge vertical line.
  // The selected filter is still applied above; only the visible x-axis is auto-zoomed.
  const observedDays=Math.round((dateNumber(last.date)-dateNumber(first.date))/86400000)+1;
  const visibleDays=Math.max(1,observedDays);
  const plotStart=dateNumber(first.date);
  const plotEnd=dateNumber(last.date);
  const X=p=>L+(dateNumber(p.date)-plotStart)/Math.max(plotEnd-plotStart,86400000)*(R-L);
  const Y=p=>axisY(p.value);
  const plotted=points.map(p=>({x:X(p),y:Y(p),principalY:investing?axisY(200000):null,profitY:null,record:p}));
  let missingDays=0;
  if(sampling==="daily"){
   for(let i=1;i<points.length;i++)missingDays+=Math.max(0,Math.round((dateNumber(points[i].date)-dateNumber(points[i-1].date))/86400000)-1);
  }
  const smoothPath=plotted.map((p,i)=>(i===0?"M":" L")+p.x.toFixed(2)+","+p.y.toFixed(2)).join("");
  const principalPath=investing?plotted.map((p,i)=>(i===0?"M":" L")+p.x.toFixed(2)+","+p.principalY.toFixed(2)).join(""):"";
  const coloredValuePaths=investing?(()=>{const paths={profit:"",loss:""};for(let i=1;i<plotted.length;i++){const a=plotted[i-1],b=plotted[i],da=a.record.value-a.record.principal,db=b.record.value-b.record.principal;let x1=a.x,y1=a.y,x2=b.x,y2=b.y;if(da*db<0){const ratio=Math.abs(da)/(Math.abs(da)+Math.abs(db)),cross={x:x1+(x2-x1)*ratio,y:y1+(y2-y1)*ratio};const key=da>0?"profit":"loss",other=key==="profit"?"loss":"profit";paths[key]+=(paths[key]?" L":"M")+x1.toFixed(2)+","+y1.toFixed(2)+" L"+cross.x.toFixed(2)+","+cross.y.toFixed(2);paths[other]+="M"+cross.x.toFixed(2)+","+cross.y.toFixed(2)+" L"+x2.toFixed(2)+","+y2.toFixed(2)}else{const key=(da+db)/2>=0?"profit":"loss";paths[key]+=(paths[key]?" L":"M")+x1.toFixed(2)+","+y1.toFixed(2)+" L"+x2.toFixed(2)+","+y2.toFixed(2)}}return paths})():null;
  const zeroY=investing?axisY(0):B;
  const coloredValueAreas=investing?(()=>{const areas={profit:"",loss:""};const polygon=(a,b,key)=>{areas[key]+='<path d="M'+a.x.toFixed(2)+','+a.y.toFixed(2)+' L'+b.x.toFixed(2)+','+b.y.toFixed(2)+' L'+b.x.toFixed(2)+','+b.principalY.toFixed(2)+' L'+a.x.toFixed(2)+','+a.principalY.toFixed(2)+' Z"/>'};for(let i=1;i<plotted.length;i++){const a=plotted[i-1],b=plotted[i],da=a.record.value-a.record.principal,db=b.record.value-b.record.principal;if(da*db<0){const ratio=Math.abs(da)/(Math.abs(da)+Math.abs(db)),cross={x:a.x+(b.x-a.x)*ratio,y:a.y+(b.y-a.y)*ratio,principalY:a.principalY+(b.principalY-a.principalY)*ratio};polygon(a,cross,da>0?"profit":"loss");polygon(cross,b,db>0?"profit":"loss")}else polygon(a,b,(da+db)/2>=0?"profit":"loss")}return areas})():null;
  const areaPath=smoothPath+" L"+R+","+B+" L"+L+","+B+" Z";
  const chartId=investing?"investment":"net";
  const dots=(points.length<=12?plotted.slice(0,-1).map(p=>'<circle class="fin-daily-point fin-daily-point-muted" cx="'+p.x.toFixed(2)+'" cy="'+p.y.toFixed(2)+'" r="2.2"/>').join(""):"")+
   '<circle class="fin-daily-end-halo" cx="'+X(last).toFixed(2)+'" cy="'+Y(last).toFixed(2)+'" r="9"/>'+
   '<circle class="fin-daily-point fin-daily-point-current" cx="'+X(last).toFixed(2)+'" cy="'+Y(last).toFixed(2)+'" r="3.6"/>';
  const ticks=[];for(let value=axisMin;value<=axisMax+niceStep*.001;value+=niceStep)ticks.push(value);
  const grid=ticks.map(value=>'<line class="fin-daily-grid" x1="'+L+'" y1="'+axisY(value).toFixed(2)+'" x2="'+R+'" y2="'+axisY(value).toFixed(2)+'"/><text class="fin-daily-axis-label" x="'+(L-9)+'" y="'+(axisY(value)+4).toFixed(2)+'" text-anchor="end">'+axisLabel(value)+'</text>').join("");
  const from=new Date(plotStart).toISOString().slice(5,10).replace("-","/");
  const to=last.date.slice(5).replace("-","/");
  const pointPeriod=investing?"day":"month";
  const pointData=JSON.stringify(points.map((p,i)=>{const previous=points[i-1],dailyChange=previous?p.value-previous.value:null,dailyPct=previous&&previous.value!==0?dailyChange/previous.value*100:null;return {date:p.date,value:p.value,principal:p.principal??null,profit:p.profit??null,dailyChange,dailyPct,x:X(p),y:Y(p),principalY:investing?axisY(200000):null,profitY:null}})).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
  const svg='<svg class="fin-daily-svg" data-fin-chart-kind="'+chartId+'" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+title+'" data-fin-period="'+pointPeriod+'" data-fin-chart-points="'+pointData+'">'+
   '<defs><linearGradient id="finDailyArea-'+chartId+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--fin-line,#b8adca)" stop-opacity=".24"/><stop offset="100%" stop-color="var(--fin-line,#b8adca)" stop-opacity=".015"/></linearGradient><linearGradient id="finDailyProfitArea-'+chartId+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f04444" stop-opacity=".24"/><stop offset="100%" stop-color="#f04444" stop-opacity=".025"/></linearGradient><linearGradient id="finDailyLossArea-'+chartId+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#35b779" stop-opacity=".025"/><stop offset="100%" stop-color="#35b779" stop-opacity=".24"/></linearGradient><filter id="finDailyGlow-'+chartId+'" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3.2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+
   grid+(investing?'<line class="fin-daily-principal-line" x1="'+L+'" y1="'+axisY(200000).toFixed(2)+'" x2="'+R+'" y2="'+axisY(200000).toFixed(2)+'"/>':'')+
   (investing
    ?'<g class="fin-daily-investment-zones"><g fill="url(#finDailyProfitArea-'+chartId+')">'+coloredValueAreas.profit+'</g><g fill="url(#finDailyLossArea-'+chartId+')">'+coloredValueAreas.loss+'</g></g><path d="'+coloredValuePaths.profit+'" fill="none" stroke="#f04444" stroke-width="2.2" stroke-linejoin="miter"/><path d="'+coloredValuePaths.loss+'" fill="none" stroke="#35b779" stroke-width="2.2" stroke-linejoin="miter"/>'
    :'<path class="fin-daily-area" d="'+areaPath+'" fill="url(#finDailyArea-'+chartId+')"/><path class="fin-daily-line-glow" filter="url(#finDailyGlow-'+chartId+')" d="'+smoothPath+'"/><path class="fin-daily-line" d="'+smoothPath+'"/>')+' '+dots+
   '<g class="fin-daily-crosshair" hidden style="display:none"><line class="fin-daily-crosshair-line" x1="'+L+'" y1="'+T+'" x2="'+L+'" y2="'+B+'"/><circle class="fin-daily-crosshair-dot" cx="'+L+'" cy="'+T+'" r="4"/><text class="fin-daily-tooltip-date" x="'+L+'" y="13" text-anchor="middle"></text><text class="fin-daily-tooltip-value" x="'+L+'" y="31" text-anchor="middle">¥0</text></g>'+
   '<text x="'+L+'" y="340" text-anchor="start" class="fin-daily-label">'+from+'</text>'+
   '<text x="'+R+'" y="340" text-anchor="end" class="fin-daily-label">'+to+'</text></svg>';
  const periodProfitPct=investing&&points.length>1&&points[0].value!==0?(last.value-points[0].value)/points[0].value*100:null;
  const periodProfitText=periodProfitPct==null?'—':(periodProfitPct>0?'+':'')+periodProfitPct.toFixed(2)+'%';
  const periodProfitAmount=investing&&points.length>1?last.value-points[0].value:null;
  const periodAmountText=periodProfitAmount==null?'—':(periodProfitAmount>0?'+':'')+historyMoney(periodProfitAmount);
  const periodTone=periodProfitPct==null?"neutral":periodProfitPct<0?"negative":"positive";
  const periodReturn=investing?'<div class="fin-period-return"><strong class="'+periodTone+'">'+periodAmountText+'</strong><strong class="'+periodTone+'">'+periodProfitText+'</strong></div>':'';
  if(investing)investmentPeriodReturnMarkup=periodReturn;
  const metric=investing?periodReturn:'<div class="fin-daily-delta '+up+'">'+change+'</div>';
  content='<div class="fin-daily-value">'+historyMoney(last.value)+'</div>'+
    '<div class="fin-chart-metric-row"><div class="fin-chart-metric">'+metric+'</div>'+metricPeriods+'</div>'+
    '<div class="fin-daily-plot '+(investing?"investment":"net")+'">'+svg+'</div>';
 }
 const note=investing?
  chartString("每日估值 · 参考行情可能延迟","日次評価 · 参考株価は遅延する場合があります","Daily valuation · reference prices may be delayed"):
  chartString("每日估值 · 包含账户、投资及负债","日次評価 · 口座・投資・負債を含みます","Daily valuation · accounts, investments and liabilities");
 return '<section class="fin-card fin-daily-chart '+(investing?'fin-investment-chart':'fin-networth-chart')+'"><div class="fin-section-title"><h2>'+title+
  '</h2>'+titlePeriods+'</div>'+content+'</section>';
}
function netChart(){return historyCard("net")}
function investmentChart(){return historyCard("investment")}

const quoteLink=x=>{
 const code=String(x.symbol||'').trim().toUpperCase().replace(/\.T$/,'');
 // An external Japanese market page is a quote reference, NOT an automatic
 // feed into user holdings and NOT a claim that the data is real-time.
 if(x.currency!=='JPY'||!/^([0-9]{4}|[0-9]{3}[A-Z])$/.test(code))return '';
 const label=chartString('查看行情','株価を見る','View chart');
 const shortLabel=chartString('行情','株価','Chart');
 return '<button type="button" class="fin-quote-link" data-fin-quote="'+h(x.id)+'" aria-label="'+h(label+' · '+code)+'">'+
  '<span>'+h(shortLabel)+'</span><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></button>';
};
const quoteText=(zh,ja,en)=>language==='zh'?zh:language==='ja'?ja:en;
// v217 native chart: draws only ticker-specific OHLC data from our quote endpoint.
const chartHistoryCache=new Map();
const chartPeriods=["1d","5d","1mo","3mo","1y"];
function chartString(zh,ja,en){return language==="zh"?zh:language==="ja"?ja:en}
function chartDate(t,period){
 const opts=period==="1d"||period==="5d"?
  {timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}:
  {timeZone:"Asia/Tokyo",month:"numeric",day:"numeric"};
 try{return new Intl.DateTimeFormat(language==="ja"?"ja-JP":language==="en"?"en-US":"zh-CN",opts).format(new Date(t*1000))}
 catch{return "—"}
}
function nativeChartSVG(bars,period,mode){
 const W=600,H=310,left=12,right=72,top=25,bottom=264;
 const points=bars.slice(-180),n=points.length;
 if(n<2)return "";
 const min=Math.min(...points.map(p=>p.l)),max=Math.max(...points.map(p=>p.h)),spread=Math.max(1,max-min);
 const low=Math.max(0,min-spread*.07),high=max+spread*.07,range=high-low;
 const x=i=>left+(right?((W-left-right)*(i+.5)/n):0);
 const y=p=>top+(high-p)/range*(bottom-top);
 const fmt=v=>Math.round(v).toLocaleString("ja-JP");
 const last=points[n-1].c,first=points[0].c,rising=last>=first;
 const stroke=rising?"#15956c":"#d84d65";
 let grid="";
 for(let i=0;i<=4;i++){
  const val=low+(range*i)/4, yy=y(val);
  grid+='<line x1="'+left+'" y1="'+yy.toFixed(1)+'" x2="'+(W-right+6)+'" y2="'+yy.toFixed(1)+'" class="fin-chart-grid"/>'+
   '<text x="'+(W-right+11)+'" y="'+(yy+4).toFixed(1)+'" class="fin-chart-axis">'+fmt(val)+'</text>';
 }
 const line=points.map((p,i)=>(i?"L":"M")+x(i).toFixed(1)+","+y(p.c).toFixed(1)).join(" ");
 let plot="";
 if(mode==="candle"){
  const w=Math.max(1.5,Math.min(13,(W-left-right)/n*.64));
  plot=points.map((p,i)=>{
   const cx=x(i),up=p.c>=p.o,c=up?"#18a47b":"#e25b6e";
   const yt=y(Math.max(p.o,p.c)),yb=y(Math.min(p.o,p.c));
   return '<line x1="'+cx.toFixed(2)+'" x2="'+cx.toFixed(2)+'" y1="'+y(p.h).toFixed(2)+'" y2="'+y(p.l).toFixed(2)+'" stroke="'+c+'" stroke-width="1.4"/>'+
    '<rect x="'+(cx-w/2).toFixed(2)+'" y="'+yt.toFixed(2)+'" width="'+w.toFixed(2)+'" height="'+Math.max(1.1,yb-yt).toFixed(2)+'" fill="'+c+'" rx=".4"/>';
  }).join("");
 }else{
  const area=line+" L"+x(n-1).toFixed(1)+","+bottom+" L"+x(0).toFixed(1)+","+bottom+" Z";
  plot='<path d="'+area+'" fill="url(#finNativeArea217)"/><path d="'+line+'" fill="none" stroke="'+stroke+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+
   '<circle cx="'+x(n-1).toFixed(1)+'" cy="'+y(last).toFixed(1)+'" r="4" fill="'+stroke+'" stroke="var(--surface,#fff)" stroke-width="2"/>';
 }
 const iMid=Math.floor((n-1)/2);
 const ticks=[[0,"start"],[iMid,"middle"],[n-1,"end"]].map(([i,anchor])=>
  '<text x="'+x(i).toFixed(1)+'" y="296" text-anchor="'+anchor+'" class="fin-chart-axis">'+h(chartDate(points[i].t,period))+'</text>').join("");
 const latestY=y(last);
 return '<svg class="fin-native-chart" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+
  h(chartString("行情价格走势图","株価チャート","Stock price history"))+'">'+
  '<defs><linearGradient id="finNativeArea217" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+stroke+'" stop-opacity=".22"/><stop offset="1" stop-color="'+stroke+'" stop-opacity=".01"/></linearGradient></defs>'+
  grid+plot+ticks+
  '<line x1="'+(W-right+6)+'" y1="'+latestY.toFixed(1)+'" x2="'+(W-right+6)+'" y2="'+latestY.toFixed(1)+'" stroke="'+stroke+'"/>'+
  '</svg>';
}
function openNativeQuote(x){
 const symbol=liveCode(x);
 if(!x||x.currency!=="JPY"||!/^([0-9]{4}|[0-9]{3}[A-Z])$/.test(symbol))return;
 document.querySelector(".fin-quote-dialog[open]")?.close();
 const box=document.createElement("dialog");box.className="fin-quote-dialog fin-native-dialog";
 const labels={"1d":chartString("1日","1日","1D"),"5d":chartString("5日","5日","5D"),"1mo":chartString("1月","1か月","1M"),"3mo":chartString("3月","3か月","3M"),"1y":chartString("1年","1年","1Y")};
 let period="1mo",mode="line",seq=0;
 const latest=()=>liveQuote(x);
 const quoteInfo=()=>latest()?
  chartString("参考报价","参考株価","Reference quote")+" · "+quoteClock(latest().asOf):
  chartString("手动记录价格","手入力価格","Manual recorded price");
 box.innerHTML='<div class="fin-quote-shell">'+
  '<header class="fin-quote-head"><div><small>'+chartString("东京证券交易所参考行情","東京証券取引所・参考株価","Tokyo reference quote")+
  '</small><h2>'+h(symbol)+' · '+h(x.name||symbol)+'</h2></div><button type="button" data-quote-close aria-label="'+
  chartString("关闭","閉じる","Close")+'">×</button></header>'+
  '<div class="fin-quote-info"><span data-chart-source>'+h(quoteInfo())+'</span><span><strong data-chart-price>'+
  nativeMoney(effectivePrice(x),"JPY")+'</strong></span></div>'+
  '<div class="fin-chart-controls"><div class="fin-chart-periods" role="group" aria-label="Period">'+
  chartPeriods.map(p=>'<button type="button" data-chart-period="'+p+'" class="'+(p===period?"active":"")+'">'+labels[p]+'</button>').join("")+
  '</div><div class="fin-chart-modes" role="group" aria-label="Chart style">'+
  '<button type="button" data-chart-mode="line" class="active">'+chartString("走势","ライン","Line")+'</button>'+
  '<button type="button" data-chart-mode="candle">'+chartString("K线","ローソク","Candles")+'</button></div></div>'+
  '<div class="fin-quote-frame"><div class="fin-chart-status" role="status">'+chartString("正在读取行情…","株価データを取得中…","Loading market data…")+'</div></div>'+
  '<div class="fin-chart-summary" data-chart-summary></div>'+
  '<p class="fin-quote-explain">'+chartString(
   "图表由 SOVEREIGN 绘制，数据为非官方参考行情，可能延迟或不可用；不会修改持仓成本。",
   "SOVEREIGN独自表示。非公式参考データのため遅延・取得失敗の可能性があります。取得原価は変更しません。",
   "Chart rendered by SOVEREIGN using unofficial reference data; may be delayed or unavailable. Cost basis is unchanged.")+'</p>'+
  '<footer class="fin-quote-footer"><button type="button" data-quote-close>'+
  chartString("完成","閉じる","Done")+'</button></footer></div>';
 document.body.append(box);
 const chartNode=box.querySelector(".fin-quote-frame"),summary=box.querySelector("[data-chart-summary]");
 function setStatus(message){
  chartNode.innerHTML='<div class="fin-chart-status" role="status">'+h(message)+'</div>';
  summary.textContent="";
 }
 function paint(history){
  const bars=history?.bars;
  if(!Array.isArray(bars)||bars.length<2){
   setStatus(chartString("该时间段暂无可用历史行情；请换一个周期或稍后重试。",
    "この期間のデータは取得できません。期間を変更してください。",
    "History unavailable for this period. Try another timeframe."));return;
  }
  chartNode.innerHTML=nativeChartSVG(bars,period,mode);
  const first=bars[0].c,last=bars[bars.length-1].c,diff=last-first,pct=first?diff/first*100:0;
  const trend=diff>0?"is-profit":diff<0?"is-loss":"is-flat";
  summary.innerHTML='<span>'+chartString("最新图表收盘","最終チャート価格","Latest plotted close")+
   ' <b>'+nativeMoney(last,"JPY")+'</b></span><span class="'+trend+'">'+(diff>0?"+":diff<0?"−":"")+
   nativeMoney(Math.abs(diff),"JPY")+' ('+(pct>0?"+":"")+pct.toFixed(2)+'%)</span>'+
   '<small>'+chartString("数据时间","データ日時","Data timestamp")+': '+h(chartDate(bars[bars.length-1].t,period))+'</small>';
 }
 async function load(force=false){
  const token=++seq,key=symbol+":"+period,requestPeriod=period;
  box.querySelectorAll("[data-chart-period]").forEach(b=>{const active=b.dataset.chartPeriod===period;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
  box.querySelectorAll("[data-chart-mode]").forEach(b=>{const active=b.dataset.chartMode===mode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
  const cached=chartHistoryCache.get(key);
  if(cached&&!force&&cached.expires>Date.now()){paint(cached.history);return}
  setStatus(chartString("正在读取 "+symbol+" 行情…","株価データを取得中…","Loading "+symbol+" history…"));
  if(!api||owner==="guest"){
   setStatus(chartString("登录 SOVEREIGN 后才能加载在线行情。","ログイン後に株価を取得できます。","Sign in to load market data."));return;
  }
  try{
   const {data,error}=await api.functions.invoke("finance-quotes",{body:{symbols:[symbol],period:requestPeriod}});
   if(error)throw error;
   if(token!==seq||!box.isConnected)return;
   const history=data?.history;
   if(history?.symbol!==symbol||history?.period!==requestPeriod||history?.currency!=="JPY"||!Array.isArray(history.bars))
    throw Error("Invalid chart response");
   const bars=history.bars.filter(b=>Number.isFinite(Number(b.t))&&
    ["o","h","l","c"].every(k=>Number.isFinite(Number(b[k]))&&Number(b[k])>0)).map(b=>({t:Number(b.t),o:Number(b.o),h:Number(b.h),l:Number(b.l),c:Number(b.c)}));
   const cleaned={...history,bars};
   chartHistoryCache.set(key,{history:cleaned,expires:Date.now()+(requestPeriod==="1d"?90000:300000)});
   const quote=(data.quotes||[]).find(q=>q.symbol===symbol&&q.currency==="JPY");
   if(quote&&Number(quote.price)>0&&Date.parse(quote.asOf)>Date.now()-345600000){
    liveQuotes.set(symbol,{price:Number(quote.price),asOf:quote.asOf});
    box.querySelector("[data-chart-price]").textContent=nativeMoney(Number(quote.price),"JPY");
    box.querySelector("[data-chart-source]").textContent=quoteInfo();
    render();
   }
   paint(cleaned);
  }catch(error){
   if(token!==seq||!box.isConnected)return;
   setStatus(chartString(
    "历史行情暂时无法获取。请确认 Supabase finance-quotes 函数已更新到 v217。",
    "履歴データを取得できません。finance-quotes v217のデプロイをご確認ください。",
    "History unavailable. Check that finance-quotes v217 is deployed."));
  }
 }
 box.querySelectorAll("[data-quote-close]").forEach(b=>b.addEventListener("click",()=>box.close()));
 box.querySelectorAll("[data-chart-period]").forEach(b=>b.addEventListener("click",()=>{if(period!==b.dataset.chartPeriod){period=b.dataset.chartPeriod;void load()}}));
 box.querySelectorAll("[data-chart-mode]").forEach(b=>b.addEventListener("click",()=>{
  if(mode===b.dataset.chartMode)return;
  mode=b.dataset.chartMode;
  const cached=chartHistoryCache.get(symbol+":"+period);
  if(cached){box.querySelectorAll("[data-chart-mode]").forEach(c=>{c.classList.toggle("active",c.dataset.chartMode===mode);c.setAttribute("aria-pressed",String(c.dataset.chartMode===mode))});paint(cached.history)}
  else void load();
 }));
 // Refresh the open chart periodically; no work when the page is backgrounded.
 const chartAutoTimer=setInterval(()=>{
  if(box.open&&!document.hidden&&navigator.onLine!==false)void load(true);
 },180000);
 box.addEventListener("click",e=>{if(e.target===box)box.close()});
 box.addEventListener("close",()=>{clearInterval(chartAutoTimer);seq++;box.remove()},{once:true});
 box.showModal();void load();
}

// v223: Investment tab metrics are independent of cash/credit account presentation.
/* v224: separate unrealized winners from unrealized losers.
   No account balances or credit liabilities belong in this investment-only view. */
function investmentSummary(){
 let marketJPY=0,grossProfitJPY=0,grossLossJPY=0,active=0,knownBasis=true;
 for(const item of doc.holdings){
  const shares=qty(item);if(!(shares>0))continue;active++;
  const holdingMarketJPY=priceValue(item);marketJPY+=holdingMarketJPY;
  const averageCost=holdingBasis(item),fx=holdingFX(item);
  if(!(averageCost>0)||fx===null||!Number.isFinite(holdingMarketJPY)){knownBasis=false;continue}
  const unrealizedJPY=holdingMarketJPY-shares*averageCost*fx;
  if(unrealizedJPY>0)grossProfitJPY+=unrealizedJPY;else if(unrealizedJPY<0)grossLossJPY+=-unrealizedJPY;
 }
 const hasMarket=Number.isFinite(marketJPY),hasPnL=hasMarket&&knownBasis;
 const label=(zh,ja,en)=>chartString(zh,ja,en);
 const profitDisplay=hasPnL?(grossProfitJPY>0?'+':'')+historyMoney(grossProfitJPY):'—';
 const periodReturnMarkup=investmentPeriodReturnMarkup||'<div class="fin-period-return"><strong class="neutral">—</strong><strong class="neutral">—</strong></div>';
 const lossDisplay=hasPnL?(grossLossJPY>0?'−':'')+historyMoney(grossLossJPY):'—';
 return '<section class="fin-invest-terminal" aria-label="'+label('证券账户终端','証券口座ターミナル','Brokerage terminal')+'">'+

 '<div class="fin-invest-summary-main"><small>'+label('投资总市值','投資評価額','PORTFOLIO MARKET VALUE')+'</small><strong>'+(hasMarket?historyMoney(marketJPY):'—')+'</strong></div>'+periodReturnMarkup+
 '<div class="fin-invest-summary-stats"><div><small>'+label('持仓盈利','評価益','UNREALIZED GAINS')+'</small><strong class="'+(hasPnL&&grossProfitJPY>0?'is-profit':'is-neutral')+'">'+profitDisplay+'</strong></div><div><small>'+label('持仓亏损','評価損','UNREALIZED LOSSES')+'</small><strong class="'+(hasPnL&&grossLossJPY>0?'is-loss':'is-neutral')+'">'+lossDisplay+'</strong></div></div>'+

 '</section>';
}
function portfolio(){
 const targetCurrency=selectedRecordCurrency();
 const allocationColors=["#f2f2f2","#bdbdbd","#858585","#5b5b5b","#dedede","#999999","#737373","#414141"];
 const allocation=doc.holdings.map(x=>({item:x,value:priceValue(x)})).filter(x=>Number.isFinite(x.value)&&x.value>0);
 const allocationTotal=allocation.reduce((sum,x)=>sum+x.value,0);
 const allocationRows=allocationTotal>0?allocation.map((entry,index)=>{
  const share=entry.value/allocationTotal,percent=share*100;
  return {...entry,share,percent,color:allocationColors[index%allocationColors.length]};
 }):[];
 const ringRadius=52,ringCircumference=2*Math.PI*ringRadius;
 let ringOffset=0;
 const ringSegments=allocationRows.map(entry=>{
  const length=entry.share*ringCircumference,offset=ringOffset;
  ringOffset+=length;
  return '<circle cx="70" cy="70" r="'+ringRadius+'" fill="none" stroke="'+entry.color+'" stroke-width="13" stroke-dasharray="'+length.toFixed(3)+' '+(ringCircumference-length).toFixed(3)+'" stroke-dashoffset="'+(-offset).toFixed(3)+'" transform="rotate(-90 70 70)"/>';
 }).join("");
 const allocationLegend=allocationRows.map(entry=>
  '<div class="fin-holding-allocation-row"><span class="fin-holding-allocation-dot" style="background:'+entry.color+'"></span>'+
  '<span class="fin-holding-allocation-name"><strong>'+h(entry.item.symbol||entry.item.name)+'</strong><small>'+h(entry.item.name||"")+'</small></span>'+
  '<span class="fin-holding-allocation-share">'+entry.percent.toFixed(1)+'%</span>'+
  '<span class="fin-holding-allocation-value">'+historyMoney(entry.value)+'</span></div>'
 ).join("");
 const allocationChart=allocationRows.length?
  '<div class="fin-holding-allocation"><div class="fin-holding-allocation-heading"><strong>'+chartString("持仓分布","保有比率","PORTFOLIO ALLOCATION")+'</strong><span>100%</span></div>'+
  '<div class="fin-holding-allocation-content"><div class="fin-holding-donut-wrap"><svg class="fin-holding-donut" viewBox="0 0 140 140" role="img" aria-label="'+chartString("各持仓市值占比，合计100%","各保有銘柄の評価額構成、合計100%","Holdings market-value allocation, total 100%")+'">'+
  '<circle cx="70" cy="70" r="'+ringRadius+'" fill="none" stroke="#292929" stroke-width="13"/>'+ringSegments+
  '</svg><div class="fin-holding-donut-center"><small>'+chartString("总市值","合計評価額","TOTAL VALUE")+'</small><strong>'+historyMoney(allocationTotal)+'</strong></div></div>'+
  '<div class="fin-holding-allocation-legend">'+allocationLegend+'</div></div></div>':'';
 const rows=doc.holdings.map(x=>{
  const q=qty(x),p=effectivePrice(x),basis=holdingBasis(x),value=q*p,delta=q*(p-basis),percent=basis?(p-basis)/basis*100:null;
  const quote=liveQuote(x),sign=delta>0?"+":delta<0?"−":"",pClass=delta>0?"sv-holding-profit":delta<0?"sv-holding-loss":"is-flat";
  const priceLabel=quote?chartString("参考行情价","参考株価","Reference price"):chartString("手动价格","手入力価格","Manual price");
  const quoteDate=quote?quoteClock(quote.asOf):chartString("未连接行情","株価未取得","No live quote");
  const costLabel=chartString("平均成本","平均取得単価","Average cost");
  const marketValueLabel=chartString("持仓市值","評価額","Market value");
  const gainLabel=chartString("浮动盈亏","評価損益","Unrealized P/L");
  const pnlText=basis>0?sign+nativeMoney(Math.abs(delta),x.currency):"—";
  const pctText=percent!==null?"("+ (percent>0?"+":"")+percent.toFixed(2)+"%)":chartString("未填写成本","取得単価未設定","No cost basis");
  return '<article class="fin-holding-card sv-holding-card"><div class="fin-holding-card-head">'+
   '<button type="button" class="fin-holding-identity" data-fin-holding="'+h(x.id)+'" title="'+h(x.name)+'">'+
   '<span class="fin-emblem">↗</span><span class="fin-holding-name"><strong>'+h(x.symbol)+' · '+h(x.name)+'</strong>'+
   '<small>'+q+' '+chartString("股","株","shares")+'</small></span></button>'+
   '<button type="button" class="fin-holding-manage" data-fin-holding="'+h(x.id)+'" aria-label="'+
   h(chartString("编辑或删除持仓","保有銘柄の編集・削除","Edit or remove holding"))+'" title="'+
   h(chartString("管理持仓","保有銘柄の管理","Manage holding"))+'"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.55"/><circle cx="12" cy="12" r="1.55"/><circle cx="19" cy="12" r="1.55"/></svg></button></div>'+
   '<div class="fin-holding-prices"><div><small>'+priceLabel+'</small><strong>'+nativeMoney(p,x.currency)+'</strong>'+
   '<span>'+h(quoteDate)+'</span></div><div><small>'+costLabel+'</small><strong>'+nativeMoney(basis,x.currency)+'</strong>'+
   '<span>'+chartString("每股","1株あたり","Per share")+'</span></div></div>'+
   '<div class="fin-holding-totals"><div><small>'+marketValueLabel+'</small><strong>'+nativeMoney(value,x.currency)+'</strong></div>'+
   '<div class="fin-holding-totals-right"><small>'+gainLabel+'</small><strong class="'+pClass+'">'+pnlText+'</strong>'+
   '<span class="'+pClass+'">'+pctText+'</span></div></div></article>';
 }).join("");
 return section(chartString("持仓明细","保有銘柄","Holdings"),"",
  allocationChart+(rows||'<p class="fin-empty">'+t("noHoldings")+'</p>'),"fin-invest-holdings");
}
// v270.5: dated recurring budget versions and exact historical overrides.
const validBudgetMonth=m=>typeof m==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(m);
function migrateLegacyBudgets(){
 const current=japanFinanceDate().slice(0,7),legacy=doc.budgets.filter(b=>!b.month);
 if(!legacy.length)return false;
 for(const b of legacy)if(!doc.budgets.some(x=>x.category===b.category&&validBudgetMonth(x.month)&&!x.historical&&x.month<=current))doc.budgets.push({...b,currency:budgetCurrency(b),month:current});
 doc.budgets=doc.budgets.filter(b=>b.month);return true;
}
function budgetRowsForMonth(month){
 const current=japanFinanceDate().slice(0,7),chosen=new Map();
 // Legacy budgets have no date. They are usable for the present, not as historical evidence.
 for(const b of doc.budgets)if(!b.month&&month===current)chosen.set(b.category,b);
 const versions=doc.budgets.filter(b=>validBudgetMonth(b.month)&&!b.historical&&b.month<=month).sort((a,b)=>a.month.localeCompare(b.month));
 for(const b of versions)chosen.set(b.category,b);
 for(const b of doc.budgets)if(b.month===month&&b.historical===true)chosen.set(b.category,b);
 return [...chosen.values()];
}
function storeMonthlyBudget(month,category,limit,currency){
 const current=japanFinanceDate().slice(0,7),historical=month<current;
 if(!validBudgetMonth(month)||month>current||!catKeys.includes(category)||!number(limit)||!CURRENCIES.includes(currency))throw Error(t('invalid'));
 // On first dated edit, preserve known current legacy defaults without fabricating prior months.
 if(!historical)migrateLegacyBudgets();
 doc.budgets=doc.budgets.filter(b=>!(b.category===category&&b.month===month));
 doc.budgets.push({category,limit:Number(limit),currency,month,...(historical?{historical:true}:{})});
}
function monthlyBudgetReport(month){
 const budgets=new Map(budgetRowsForMonth(month).map(b=>[b.category,b])),target=selectedRecordCurrency(),totals=new Map();
 for(const x of doc.transactions){if(x.kind!=='expense'||x.date.slice(0,7)!==month)continue;const key=x.category||'other';totals.set(key,(totals.get(key)??0)+bookedValue(x,target))}
 const categories=[...new Set([...totals.keys(),...budgets.keys()])].sort((a,b)=>(Number.isFinite(totals.get(b))?totals.get(b):0)-(Number.isFinite(totals.get(a))?totals.get(a):0));
 const body=categories.map(key=>{
  const b=budgets.get(key),actual=totals.get(key)??0,canEdit=catKeys.includes(key);
  const open=canEdit?'<button type="button" class="sv-budget-row" data-fin-month-budget="'+h(key)+'">':'<div class="sv-budget-row">',close=canEdit?'</button>':'</div>';
  if(!b)return open+'<span class="sv-budget-row-top"><strong>'+h(t(key))+'</strong><span class="sv-budget-row-percent">—</span></span><span class="sv-budget-row-values"><b>'+currencyMoney(actual)+'</b><span>'+syncWords('尚未设置预算','予算未設定','No budget set')+'</span></span><span class="sv-budget-row-bottom"><small>'+syncWords('尚未设置该月预算','この月の予算未設定','No budget set for this month')+'</small><small>'+(canEdit?'＋ '+syncWords('设置预算','予算設定','Set budget'):'')+'</small></span>'+close;
  const c=budgetCurrency(b),used=spentFor(key,c,month),limit=Number(b.limit),valid=Number.isFinite(used)&&used>=0&&Number.isFinite(limit)&&limit>0,ratio=valid?used/limit*100:0,over=valid&&ratio>100,pct=Math.min(100,Math.max(0,ratio));
  return open+'<span class="sv-budget-row-top"><strong>'+h(t(key))+'</strong><span class="sv-budget-row-percent '+(over?'is-loss':'')+'">'+(valid?ratio.toFixed(0)+'%':'—')+'</span></span><span class="sv-budget-row-values"><b>'+(valid?nativeMoney(used,c):'—')+'</b><span> / '+nativeMoney(limit,c)+(c!==target?' · '+h(c):'')+'</span></span><span class="sv-budget-track"><i class="'+(over?'over':'')+'" style="width:'+pct+'%"></i></span><span class="sv-budget-row-bottom"><small>'+syncWords('剩余','残り','Left')+' '+(valid?nativeMoney(limit-used,c):'—')+'</small><small>'+syncWords('编辑预算','予算を編集','Edit budget')+' ›</small></span>'+close;
 }).join('');
 const note=syncWords('预算使用率与预算管理页面保持一致。','予算使用率は予算管理画面と共通です。','Budget usage matches the Budget Management page.');
 const conversion=categories.some(key=>{const b=budgets.get(key);return b&&!Number.isFinite(spentFor(key,budgetCurrency(b),month))})?'<p class="fin-note">'+conversionNote()+'</p>':'';
 return section(syncWords('分类预算','カテゴリー別予算','Category budgets'),'<button type="button" class="fin-small" data-fin-month-budget="">＋ '+syncWords('设置','設定','Set')+'</button>','<div class="sv-budget-categories"><p class="fin-note">'+note+'</p>'+conversion+(body||'<p class="fin-empty">'+t('noData')+'</p>')+'</div>','fin-month-budget-section');
}
function budgetView(){
 const month=japanFinanceDate().slice(0,7),target=selectedRecordCurrency();
 const budgetRows=budgetRowsForMonth(month);
 const totalLimit=budgetRows.reduce((sum,b)=>sum+currencyValue(Number(b.limit),budgetCurrency(b),target),0);
 const spent=doc.transactions.filter(x=>x.kind==='expense'&&x.date.slice(0,7)===month).reduce((sum,x)=>sum+bookedValue(x,target),0);
 const totalValid=Number.isFinite(spent)&&spent>=0,totalBudgetValid=budgetRows.every(b=>Number.isFinite(currencyValue(Number(b.limit),budgetCurrency(b),target)));
 const totalRatio=totalLimit>0&&totalValid?spent/totalLimit*100:0;
 const totalRemaining=totalLimit-spent;
 const totalCard='<section class="sv-budget-total">'+
  '<div class="sv-budget-total-head"><div><small>'+syncWords('本月总预算','今月の総予算','MONTHLY BUDGET')+'</small><strong>'+(totalBudgetValid&&totalLimit>0?currencyMoney(totalLimit):syncWords('尚未设置','未設定','Not set'))+'</strong></div>'+
  '<span class="sv-budget-month">'+h(month)+'</span></div>'+
  '<div class="sv-budget-total-stats"><div><small>'+syncWords('已支出','使用済み','Spent')+'</small><b>'+(totalValid?currencyMoney(spent):'—')+'</b></div><div><small>'+syncWords('剩余预算','残り予算','Remaining')+'</small><b class="'+(totalRemaining<0?'is-loss':'')+'">'+(totalLimit>0&&totalBudgetValid&&totalValid?currencyMoney(totalRemaining):'—')+'</b></div></div>'+
  (totalLimit>0&&totalBudgetValid?'<div class="sv-budget-track"><i class="'+(totalValid&&totalRatio>100?'over':'')+'" style="width:'+Math.min(100,Math.max(0,totalRatio))+'%"></i></div><div class="sv-budget-total-foot"><span>'+syncWords('预算使用率','予算使用率','Used')+'</span><b>'+(totalValid?totalRatio.toFixed(1)+'%':'—')+'</b></div>':'<p class="fin-note">'+syncWords('添加分类预算后，会自动汇总总预算。','カテゴリー予算を追加すると総予算が自動集計されます。','Add category budgets to calculate the total.')+'</p>')+
 '</section>';
 const rows=budgetRows.map(b=>{
  const currency=budgetCurrency(b),used=spentFor(b.category,currency,month),limit=Number(b.limit);
  const valid=Number.isFinite(used)&&used>=0&&Number.isFinite(limit)&&limit>0;
  const ratio=valid?used/limit*100:0,pct=Math.min(100,Math.max(0,ratio));
  const over=valid&&ratio>100;
  return '<button type="button" class="sv-budget-row" data-fin-budget="'+h(b.category)+'">'+
   '<span class="sv-budget-row-top"><strong>'+h(t(b.category))+'</strong><span class="sv-budget-row-percent '+(over?'is-loss':'')+'">'+(valid?ratio.toFixed(0)+'%':'—')+'</span></span>'+
   '<span class="sv-budget-row-values"><b>'+(valid?nativeMoney(used,currency):'—')+'</b><span> / '+nativeMoney(limit,currency)+(currency!==target?' · '+h(currency):'')+'</span></span>'+
   '<span class="sv-budget-track"><i class="'+(over?'over':'')+'" style="width:'+pct+'%"></i></span>'+
   '<span class="sv-budget-row-bottom"><small>'+syncWords('剩余','残り','Left')+' '+(valid?nativeMoney(limit-used,currency):'—')+'</small><small>'+syncWords('编辑预算','予算を編集','Edit budget')+' ›</small></span>'+
  '</button>';
 }).join('');
 const conversion=budgetRows.some(b=>!Number.isFinite(spentFor(b.category,budgetCurrency(b),month)))?'<p class="fin-note">'+conversionNote()+'</p>':'';
 const categorySection='<section class="sv-budget-categories"><div class="sv-budget-section-head"><div><small>S P E N D I N G</small><h2>'+syncWords('分类预算','カテゴリー別予算','Category budgets')+'</h2></div><button type="button" data-fin-action="budget">＋ '+syncWords('添加','追加','Add')+'</button></div>'+
 conversion+(rows||'<div class="sv-budget-empty">'+syncWords('还没有分类预算','カテゴリー予算はまだありません','No category budgets yet')+'<button type="button" data-fin-action="budget">＋ '+syncWords('设置第一个预算','最初の予算を設定','Set your first budget')+'</button></div>')+'</section>';
 return '<div class="sv-budget-page"><div class="sv-budget-toolbar"><span>'+syncWords('每月支出计划','毎月の支出プラン','MONTHLY PLAN')+'</span><button type="button" data-fin-pane="history">← '+syncWords('现金流','キャッシュフロー','Cash flow')+'</button></div>'+totalCard+categorySection+'</div>';
}
function alerts(){
 const today=new Date(),now=Date.UTC(today.getFullYear(),today.getMonth(),today.getDate());
 const due=doc.accounts.filter(a=>{
  if(!credit(a)||!a.dueDay||balances().get(a.id)<=0)return false;
  let year=today.getFullYear(),month=today.getMonth();
  const dueIn=(y,m)=>Math.min(a.dueDay,new Date(y,m+1,0).getDate());
  if(dueIn(year,month)<today.getDate()){month++;if(month===12){year++;month=0}}
  const days=(Date.UTC(year,month,dueIn(year,month))-now)/86400000;
  return days>=0&&days<=7;
 });
 const month=japanFinanceDate().slice(0,7);
 const over=budgetRowsForMonth(month).filter(b=>{const used=spentFor(b.category,budgetCurrency(b),month);return Number.isFinite(used)&&used>b.limit});
 return (due.length?'<p class="fin-alert">'+t('due')+' · '+due.map(a=>h(a.name)).join(', ')+'</p>':'')+
 (over.length?'<p class="fin-alert">'+t('over')+'</p>':'');
}
function manualRates(){
 return section(ct('rate'),'','<p class="fin-note">'+ct('hint')+'</p><div class="fin-rate-list">'+CURRENCIES.filter(c=>c!=='JPY').map(c=>
  '<button type="button" class="fin-rate-row" data-fin-rate="'+c+'"><span>'+c+'</span><strong>'+(rate(c)===null?'—':'1 '+c+' = ¥'+rate(c).toLocaleString('ja-JP',{maximumFractionDigits:6}))+'</strong><span>›</span></button>').join('')+'</div><p class="fin-note">'+ct('info')+'</p>');
}
function editRate(currency,setDisplayAfter=false){
 if(currency==='JPY'){ensurePrefs();doc.preferences.display='JPY';save();return}
 dialog(ct('edit')+' · '+h(currency),'<p class="fin-note">'+ct('hint')+'</p>'+
  field('1 '+currency+' = JPY','newRate','number',rate(currency)||'','min="0.000001" step="any"'),v=>{
   const n=Number(v.newRate);
   if(!Number.isFinite(n)||n<=0||n>=1e7){alert(t('invalid'));return false}
   ensurePrefs();
   // Preserve previously known rates before changing them. Never invent a past rate.
   const previous=rate(currency);
   if(previous!==null)for(const tx of doc.transactions){
    tx.bookingRates={...(tx.bookingRates||{})};
    if(tx.bookingRates[currency]==null)tx.bookingRates[currency]=recordCurrency(tx)===currency&&tx.fx!=null?Number(tx.fx):previous;
   }
   doc.preferences.rates[currency]=n;
   if(setDisplayAfter)doc.preferences.display=currency;
  });
}
function changeDisplay(currency){
 if(!CURRENCIES.includes(currency))return;
 ensurePrefs();
 if(currency!=='JPY'&&rate(currency)===null){editRate(currency,true);render();return}
 doc.preferences.display=currency;save();
}
function settings(){
 const hasLocal=Boolean(hasRecords());
 const status=syncCheckBusy?syncWords('正在检查云端…','クラウド確認中…','Checking cloud…'):
 cloud==='synced'?(dirty?syncWords('本机已保存 · 等待上传','端末保存済み・アップロード待ち','Saved locally · upload pending'):t('synced')+' · '+syncWords('自动同步已开启','自動同期オン','Auto-sync on')):
 cloud==='ready'?syncWords('云端尚无资产备份','クラウドに資産バックアップなし','No cloud backup yet'):
 cloud==='missing'?t('missing'):cloud==='failed'?t('failed'):cloud==='conflict'?t('conflict'):
 owner==='guest'?syncWords('尚未登录 · 仅本机保存','未ログイン・端末のみ','Not signed in · device only'):t('local');
 const advice=cloud==='ready'?
 (hasLocal?syncWords('先导出 JSON 备份，再从有完整资产记录的设备首次上传。成功后自动同步。','JSONを保存後、記録のある端末から初回アップロードしてください。以降は自動同期です。','Export JSON first, then upload from the device containing full records. Future changes sync automatically.'):
 syncWords('本设备没有资产记录。请从有记录的 Safari 版本上传，切勿上传空白数据。','この端末に資産がありません。記録のあるSafari側からアップロードしてください。','This device is empty. Upload from Safari with existing records, not from here.')):
 cloud==='synced'?syncWords('之后的资产修改会自动同步到 Supabase。','今後の資産変更はSupabaseに自動同期されます。','Future asset changes sync automatically to Supabase.'):
 cloud==='conflict'?syncWords('云端和本机资产不同。先导出备份，再决定使用哪一份。','クラウドと端末でデータが異なります。先にバックアップしてください。','Cloud and device differ. Export backups before choosing.'):
 cloud==='failed'?syncWords('检查网络、登录和 Supabase 权限。','接続・ログイン・権限を確認してください。','Check network, sign-in and Supabase permissions.'):
 cloud==='missing'?syncWords('请在 Supabase 创建 finance_documents 表。','finance_documentsテーブルを作成してください。','Create the finance_documents table in Supabase.'):
 syncWords('登录账户后才能启用云端保存。','ログインしてからクラウド同期を開始してください。','Sign in to enable cloud backup.');
 const notes=syncNotice?'<p class="fin-sync-feedback" role="status">'+h(syncNotice)+'</p>':'';
 const first=cloud==='ready'&&hasLocal&&owner!=='guest'?
 '<div class="fin-sync-upload">'+button(syncWords('启用自动同步 · 上传当前资产','自動同期を開始 · この端末の資産を送信','Enable auto-sync · Upload assets'),'upload')+'</div>':'';
 const conflict=cloud==='conflict'?
 '<div class="fin-actions fin-sync-conflict-actions">'+button(t('useCloud'),'useCloud')+'</div><div class="fin-sync-upload">'+button(syncWords('覆盖云端（请先备份）','クラウドを上書き（要バックアップ）','Overwrite cloud (back up first)'),'upload')+'</div>':'';
 return section(t('manage'),'','<p class="fin-note">'+t('warning')+'</p>'+
 '<div class="fin-sync-panel"><p class="fin-sync" role="status" aria-live="polite">'+h(status)+'</p>'+
 '<p class="fin-sync-description">'+h(advice)+'</p>'+notes+
 '<div class="fin-actions fin-sync-main-actions">'+button(syncWords('检查云端状态','クラウド状態を確認','Check cloud status'),'sync')+button(t('export'),'export')+'</div>'+
 first+conflict+'</div>'+
 '<div class="fin-actions fin-sync-secondary-actions">'+button(t('import'),'import')+button(t('csv'),'csv')+'</div>'+
 (owner!=='guest'&&localStorage.getItem(BASE+'guest')?'<div class="fin-sync-guest">'+button(t('guest'),'guest')+'</div>':''));
}
function render(){
 const root=document.getElementById('financeRoot');if(!root||!financeBootReady||financeBootLoading)return;
 try{
 if(financeReadBlocked){root.innerHTML=section(t('title'),'','<p class="fin-note">'+syncWords('本机财务记录读取失败，已停止写入以保护原始数据。请导出原始备份或检查云端。','端末の資産記録を読み込めません。元データ保護のため書き込みを停止しました。','Unable to read local finance data. Writes are blocked to protect the original records.')+'</p><div class="fin-actions">'+button(t('export'),'rawBackup')+button(t('sync'),'sync')+button(t('import'),'import')+(remote?.payload&&cloud==='conflict'?button(t('useCloud'),'useCloud'):'')+'</div>');return}
 const x=nativeTotals();
 const home=pane==='overview';
 const paneTitles={history:chartString('现金流','キャッシュフロー','Cash flow'),invest:chartString('投资','投資','Investments'),budgets:t('budgets'),manage:chartString('账户','口座','Accounts')};
 const navItems=[
  ['overview',chartString('总览','概要','Overview'),'01'],
  ['manage',chartString('账户','口座','Accounts'),'02'],
  ['invest',chartString('投资','投資','Investments'),'03'],
  ['history',chartString('现金流','キャッシュフロー','Cash flow'),'04']
 ];
 const nav='<nav class="sv-wealth-nav" aria-label="'+h(chartString('财富导航','資産ナビゲーション','Wealth navigation'))+'">'+navItems.map(v=>'<button type="button" data-fin-pane="'+v[0]+'" class="'+(pane===v[0]?'active':'')+'"><small>'+v[2]+'</small><span>'+v[1]+'</span></button>').join('')+'</nav>';
 const header='<header class="sv-page-head"><div><h1>'+(home?chartString('财富','ウェルス','Wealth'):paneTitles[pane]||chartString('财富管理','資産管理','Wealth'))+'</h1></div><button type="button" class="sv-settings-open" data-open-settings aria-label="Settings"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.8 1.8 0 0 0-1.9.1l-.2.1-.4 2h-3.3l-.4-2-.2-.1a1.8 1.8 0 0 0-1.9-.1l-.2.1-1.7-2.9.1-.1a1.7 1.7 0 0 0 .3-1.9l-.1-.2-1.9-.8 1.7-2.9 1.9.7.2-.1a1.8 1.8 0 0 0 1.1-1.5V8h3.3v.2a1.8 1.8 0 0 0 1.1 1.5l.2.1 1.9-.7 1.7 2.9-1.9.8z"/></svg></button></header>';
 const summary='<section class="sv-networth-hero"><div class="sv-hero-top"><span>'+chartString('总资产','総資産','TOTAL ASSETS')+'</span></div><strong>'+currencyMoney(x.assets)+'</strong><div class="sv-hero-bottom"><div><small>'+t('net')+'</small><b>'+currencyMoney(x.net)+'</b></div><div><small>'+t('debt')+'</small><b>'+currencyMoney(x.debt)+'</b></div></div></section>';
 const quickActions='<div class="sv-command-row">'+button(chartString('＋ 记一笔','＋ 取引を記録','＋ Record'),'tx')+button(chartString('＋ 添加持仓','＋ 銘柄を追加','＋ Add holding'),'holding')+'</div>';
 const holdingsValue=doc.holdings.reduce((sum,item)=>sum+priceValue(item),0);
 const accountBalances=balances();
 let accountValue=0,accountKnown=true;
 for(const accountItem of doc.accounts){if(credit(accountItem))continue;const value=toJPY(accountBalances.get(accountItem.id),accountItem.currency);if(!Number.isFinite(value)){accountKnown=false;break}accountValue+=value}
 const allocationTotal=accountValue+holdingsValue;
 const allocationCash=allocationTotal>0&&accountKnown?accountValue/allocationTotal*100:0;
 const allocationInvest=allocationTotal>0&&accountKnown?holdingsValue/allocationTotal*100:0;
 const month=nativeMonthData(),monthNet=month.income-month.expense;
 const recentTransactions=entries(4,null,true);
 const homeRingRadius=48,homeRingCircumference=2*Math.PI*homeRingRadius;
 const homeAllocationSegments=accountKnown&&allocationTotal>0?[
  {label:chartString('账户资产','口座資産','Accounts'),value:accountValue,share:allocationCash,color:'#f2f2f2'},
  {label:chartString('证券投资','証券投資','Investments'),value:holdingsValue,share:allocationInvest,color:'#777777'}
 ].filter(item=>item.value>0):[];
 let homeRingOffset=0;
 const homeRingSvg=homeAllocationSegments.map(item=>{
  const length=item.share/100*homeRingCircumference,offset=homeRingOffset;homeRingOffset+=length;
  return '<circle cx="62" cy="62" r="'+homeRingRadius+'" fill="none" stroke="'+item.color+'" stroke-width="12" stroke-dasharray="'+length.toFixed(3)+' '+(homeRingCircumference-length).toFixed(3)+'" stroke-dashoffset="'+(-offset).toFixed(3)+'" transform="rotate(-90 62 62)"/>';
 }).join("");
 const homeAllocationLegend=homeAllocationSegments.map(item=>
  '<div class="sv-allocation-donut-row"><i style="background:'+item.color+'"></i><span>'+item.label+'</span><b>'+item.share.toFixed(1)+'%</b><small>'+currencyMoney(item.value)+'</small></div>'
 ).join("");
 const overviewAllocation='<section class="sv-overview-card sv-allocation-card"><div class="sv-card-heading"><div><small>ASSET ALLOCATION</small><h2>'+chartString('资产配置','資産配分','Asset allocation')+'</h2></div><button type="button" data-fin-pane="manage">'+chartString('账户详情 ↗','口座詳細 ↗','Accounts ↗')+'</button></div>'+
  '<div class="sv-allocation-donut-content">'+
  (homeAllocationSegments.length?'<div class="sv-allocation-donut-wrap"><svg class="sv-allocation-donut" viewBox="0 0 124 124" role="img" aria-label="'+chartString('账户资产与证券投资占比，合计100%','口座資産と証券投資の構成比、合計100%','Accounts and investments allocation, total 100%')+'"><circle cx="62" cy="62" r="'+homeRingRadius+'" fill="none" stroke="#292929" stroke-width="12"/>'+homeRingSvg+'</svg><div class="sv-allocation-donut-center"><small>100%</small><strong>'+currencyMoney(allocationTotal)+'</strong></div></div>'+
  '<div class="sv-allocation-donut-legend">'+homeAllocationLegend+'</div>':'<div class="sv-allocation-donut-empty">'+chartString('暂无可计算的资产配置','資産配分を計算できるデータがありません','No allocation data available')+'</div>')+
  '</div></section>';
 const overviewMetrics='<section class="sv-overview-card sv-performance-card"><div class="sv-card-heading"><div><h2>'+chartString('本月现金流','今月のキャッシュフロー','Monthly cash flow')+'</h2></div><button type="button" data-fin-pane="history">'+chartString('查看全部 ↗','すべて表示 ↗','View all ↗')+'</button></div><div class="sv-cashflow-pair"><div><small>'+t('income')+'</small><strong class="sv-cashflow-increase">+'+currencyMoney(month.income)+'</strong></div><div><small>'+t('expense')+'</small><strong class="sv-cashflow-decrease">−'+currencyMoney(month.expense)+'</strong></div></div><div class="sv-month-net"><span>'+chartString('本月结余','今月の収支','NET THIS MONTH')+'</span><b class="'+(monthNet>=0?'sv-cashflow-increase':'sv-cashflow-decrease')+'">'+(monthNet>0?'+':'')+currencyMoney(monthNet)+'</b></div></section>';
 const overviewLinks='<section class="sv-overview-card sv-shortcuts-card"><div class="sv-card-heading"><div><small>QUICK ACCESS</small><h2>'+chartString('快捷操作','クイックアクセス','Quick access')+'</h2></div></div>'+quickActions+'<div class="sv-module-list">'+navItems.slice(1).map(v=>'<button type="button" data-fin-pane="'+v[0]+'"><span class="sv-module-no">'+v[2]+'</span><span class="sv-module-name">'+v[1]+'</span><span class="sv-module-arrow">↗</span></button>').join('')+'</div></section>';
 const homeContent='<div class="sv-home-layout">'+
  summary+
  '<section class="sv-home-chart">'+netChart()+'</section>'+
  '<div class="sv-home-lower sv-home-lower-single">'+
   '<section class="sv-home-allocation">'+overviewAllocation+'</section>'+
  '</div>'+
 '</div>';
 const content=home?homeContent:
  pane==='history'?'<div class="sv-cashflow-layout">'+cashFlow()+cashFlowLineChart()+'<div class="sv-cashflow-bottom"><section>'+categoryBreakdown()+'</section><section>'+entries()+'</section></div></div>':
  pane==='invest'?(()=>{const chart=investmentChart();const summary=investmentSummary();return '<div class="sv-pane-layout sv-invest-layout"><section class="sv-invest-primary">'+summary+chart+'</section><section class="sv-invest-secondary">'+portfolio()+'</section></div>'})():
  pane==='budgets'?'<div class="sv-subpage-tools"><button type="button" data-fin-pane="history">← '+chartString('返回现金流','キャッシュフローに戻る','Back to cash flow')+'</button></div><div class="sv-pane-layout sv-budget-layout">'+budgetView()+'</div>':
  '<div class="sv-pane-layout sv-wallet-layout sv-wallet-single-column">'+accounts()+'</div>';
 root.innerHTML=header+nav+content;
 if(home){
  const hero=root.querySelector('.sv-networth-hero');
  const netChartCard=root.querySelector('.fin-networth-chart');
  const growth=netChartCard?.querySelector('.fin-daily-delta');
  if(hero&&growth){hero.querySelector('.sv-hero-bottom')?.insertAdjacentElement('beforebegin',growth);}
  netChartCard?.querySelector('.fin-daily-value')?.remove();
  const metricRow=netChartCard?.querySelector('.fin-chart-metric-row');
  const emptyMetric=metricRow?.querySelector('.fin-chart-metric');
  if(emptyMetric&&!emptyMetric.textContent.trim())emptyMetric.remove();
 }
 const label=document.getElementById('tabFinanceLabel');if(label)label.textContent=chartString('财富','資産管理','Wealth');
 if(document.body.dataset.activePage==='finance'&&(pane==='overview'||pane==='invest'))void refreshQuotes();
 }catch(error){
  console.error('SOVEREIGN finance render failed:',error);
  root.innerHTML='<section style="padding:24px 18px;border:1px solid rgba(180,120,120,.35);border-radius:8px;background:var(--surface);color:var(--ink)"><strong style="display:block;margin-bottom:9px">财富页面加载失败</strong><p style="font-size:12px;color:var(--muted);line-height:1.6">'+h(error&&error.message?error.message:String(error))+'</p><button type="button" onclick="window.MyPlannerFinance&&window.MyPlannerFinance.render()" style="margin-top:12px;padding:10px 16px;border:1px solid var(--line);border-radius:5px;background:var(--surface);color:var(--ink)">重新加载</button></section>';
 }
}
function dialog(title,body,onSave,after){
 const openedOwner=owner;
 const box=document.createElement('dialog');box.className='fin-dialog';
 box.innerHTML='<form><header><h2>'+title+'</h2><button type="button" data-close aria-label="Close"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header><div class="fin-dialog-fields">'+body+'</div><footer><button type="button" data-close>'+t('cancel')+'</button><button type="submit">'+t('save')+'</button></footer></form>';
 document.body.append(box);modal=box;
 box.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>box.close());
 box.querySelector('form').onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));try{if(owner!==openedOwner)throw Error(t('invalid'));if(onSave(v)!==false){save();box.close()}}catch(err){alert(err.message||t('invalid'))}};
 box.addEventListener('close',()=>{box.remove();if(modal===box)modal=null},{once:true});box.showModal();after?.(box);const fields=box.querySelector('.fin-dialog-fields');if(fields)fields.scrollTop=0;
}
function addAccount(existing){
 const options=['bank','cash','broker','credit','other'].map(k=>[k,t(k)]);
 const current=existing?.currency||selectedRecordCurrency();
 dialog(existing?t('edit'):t('addAccount'),
  field(t('name'),'name','text',existing?.name||'','maxlength="70"')+
  pick(t('type'),'type',options,existing?.type||'bank')+
  '<input type="hidden" name="currency" value="'+h(current)+'">'+
  (existing?'':field(t('opening'),'opening','number',0,'step="any" min="0"'))+
  '<label class="fin-field fin-credit-due"'+((existing?.type||'bank')==='credit'?'':' hidden')+'><span>'+t('dueDay')+'</span><input name="dueDay" type="number" min="1" max="31" value="'+(existing?.dueDay||'')+'"></label>',
 v=>{
  if(!v.name.trim()||(!existing&&!number(v.opening,true)))return false;
  const due=(existing?.type||v.type)==='credit'&&v.dueDay?Number(v.dueDay):null;
  if(due!==null&&(!Number.isInteger(due)||due<1||due>31))return false;
  if(existing){existing.name=v.name.trim().slice(0,70);existing.dueDay=due;return true}
  if(!CURRENCIES.includes(v.currency))return false;
  doc.preferences.record=v.currency;
  doc.accounts.push({id:id(),name:v.name.trim().slice(0,70),type:v.type,currency:v.currency,opening:Number(v.opening),dueDay:due});
 },box=>{
  const typeField=box.querySelector('[name="type"]'),dueField=box.querySelector('.fin-credit-due');
  const syncDue=()=>{dueField.hidden=typeField.value!=='credit';if(dueField.hidden)dueField.querySelector('input').value=''};
  typeField.addEventListener('change',syncDue);syncDue();
  if(existing){
   box.querySelector('[name="type"]').disabled=true;
   box.querySelector('[name="currency"]').disabled=true;
   box.querySelector('form').insertAdjacentHTML('beforeend','<button type="button" class="fin-danger">'+t('delete')+'</button>');
   box.querySelector('.fin-danger').onclick=()=>{
    const tx=doc.transactions.filter(x=>x.from===existing.id||x.to===existing.id).length;
    const trades=doc.trades.filter(x=>x.account===existing.id).length;
    if(tx||trades){alert(chartString('此账户有关联流水或买卖记录，不能删除，以免破坏历史和持仓。','履歴または売買がある口座は削除できません。','An account with linked transactions or trades cannot be deleted.'));return}
     if(confirm(t('confirm'))){
      try{localStorage.setItem(BASE+owner+'.backup.account-delete.'+Date.now(),JSON.stringify({format:'mpfinance-v196',doc}))}catch{alert(t('failed'));return}
      doc.accounts=doc.accounts.filter(a=>a.id!==existing.id);
      box.close();save();
    }
   };
  }
 });
}
function reconcile(a){
 dialog(t('adjust'),field(t('actual'),'actual','number',balances().get(a.id),'step="any"'),v=>{
  if(!Number.isFinite(Number(v.actual))||Math.abs(Number(v.actual))>=1e12)return false;
  const delta=Number(v.actual)-balances().get(a.id);
  if(delta)doc.transactions.push({id:id(),kind:'adjust',from:a.id,to:null,amount:delta,date:nowDate(),created:Date.now(),category:'other',note:t('adjust')});
 });
}
function repaymentLabel(){return syncWords('信用卡还款','カード返済','Credit card repayment')}
function repaymentSource(a){return !!a&&!credit(a)}
function repaymentTotal(card,month=japanFinanceDate().slice(0,7)){
 return doc.transactions.filter(x=>x.kind==='transfer'&&x.to===card.id&&repaymentSource(account(x.from))&&x.date.slice(0,7)===month)
 .reduce((sum,x)=>sum+Number(x.toAmount??x.amount),0);
}
function makeRepayment(cardId,v){
 const card=account(cardId),from=account(v.from),amount=Number(v.amount),date=v.date;
 if(!credit(card)||!repaymentSource(from)||!number(amount)||!Number.isFinite(dateNumber(date))||date>japanFinanceDate())throw Error(t('invalid'));
 const outstanding=balances().get(card.id);
 if(amount>outstanding+0.000001)throw Error(syncWords('还款金额不能超过当前欠款','返済額が現在の未払残高を超えています','Repayment exceeds outstanding balance'));
 const debit=from.currency===card.currency?amount:Number(v.debit);
 if(!number(debit))throw Error(t('invalid'));
 const available=balances().get(from.id);if(debit>available&&!confirm(syncWords('付款账户余额不足，继续记录实际还款（余额将为负数）？','支払口座の残高不足です。実際の返済として記録しますか？','Insufficient payment account balance. Record the actual repayment with a negative balance?')))throw Error(t('invalid'));
 if(from.currency!==card.currency){const expected=currencyValue(amount,card.currency,from.currency);if(Number.isFinite(expected)&&expected>0&&Math.abs(debit/expected-1)>.2&&!confirm(syncWords('实际扣款与参考换算相差超过20%，请确认金额。','実際の引落額が参考換算と20%以上異なります。確認してください。','Actual debit differs from reference conversion by over 20%. Confirm?')))throw Error(t('invalid'))}
 const fx=rate(from.currency);
 return {id:id(),kind:'transfer',from:from.id,to:card.id,amount:debit,toAmount:amount,fx,bookingRates:{...doc.preferences.rates},jpy:fx===null?null:Number((debit*fx).toFixed(6)),date,created:Date.now(),category:'other',note:repaymentLabel()};
}
function addRepayment(card){
 const openedOwner=owner, sources=doc.accounts.filter(repaymentSource),outstanding=balances().get(card.id);
 if(!sources.length){alert(syncWords('请先添加付款账户','支払口座を先に登録してください','Add a payment account first'));return}
 if(!(outstanding>0)){alert(syncWords('当前没有待还欠款','現在の未払残高はありません','No outstanding balance'));return}
 const preferred=sources.find(a=>a.currency===card.currency)||sources[0];
 dialog(repaymentLabel(),
  '<div class="fin-repay-summary"><small>'+syncWords('当前待还','現在の未払残高','Outstanding')+'</small><strong>'+nativeMoney(outstanding,card.currency)+'</strong></div>'+
  pick(t('from'),'from',sources.map(a=>[a.id,a.name+' ('+a.currency+')']),preferred.id)+
  field(syncWords('已还金额','返済額','Repaid amount')+' · '+h(card.currency),'amount','number','','min="0.000001" step="any" max="'+outstanding+'"')+
  '<div class="fin-repay-foreign" hidden>'+field(syncWords('实际扣款金额','実際の引落額','Actual debit'),'debit','number','','min="0.000001" step="any"')+'</div>'+
  field(syncWords('还款日期','返済日','Repayment date'),'date','date',japanFinanceDate(),'max="'+japanFinanceDate()+'"')+
  '<p class="fin-note fin-repay-preview"></p><p class="fin-note">'+syncWords('还款记为账户转账，不重复计入消费支出。','返済は口座振替として記録し、支出に重複計上しません。','Recorded as an account transfer, not a second expense.')+'</p>',
  v=>{if(owner!==openedOwner)throw Error(t('invalid'));doc.transactions.push(makeRepayment(card.id,v));return true},
  box=>{
   const from=box.querySelector('[name="from"]'),amount=box.querySelector('[name="amount"]'),foreign=box.querySelector('.fin-repay-foreign'),debit=foreign.querySelector('input'),preview=box.querySelector('.fin-repay-preview');
   const update=()=>{
    const a=account(from.value),other=a?.currency!==card.currency;foreign.hidden=!other;debit.disabled=!other;
    foreign.querySelector('label>span').textContent=syncWords('实际扣款金额','実際の引落額','Actual debit')+' · '+(a?.currency||'');
    const n=Number(amount.value);
    preview.textContent=syncWords('还款后待还','返済後の未払残高','Remaining after repayment')+' · '+(number(n)&&n<=outstanding?nativeMoney(Math.max(0,outstanding-n),card.currency):nativeMoney(outstanding,card.currency));
   };
   from.addEventListener('change',()=>{debit.value='';update()});amount.addEventListener('input',update);update();
  });
}
function openAccountDetail(a){
 const isCard=credit(a),balance=balances().get(a.id),close=syncWords('关闭','閉じる','Close'),box=document.createElement('dialog');
 box.className='fin-dialog fin-account-detail';
 const label=isCard?syncWords('当前待还','現在の未払残高','Outstanding'):syncWords('当前余额','現在の残高','Current balance');
 const summary='<div class="fin-repay-summary"><small>'+label+'</small><strong>'+nativeMoney(balance,a.currency)+'</strong></div>'+
 (isCard?'<div class="fin-stats fin-repay-stats"><div><small>'+syncWords('本月已还','今月の返済額','Repaid this month')+'</small><b>'+nativeMoney(repaymentTotal(a),a.currency)+'</b></div><div><small>'+syncWords('每月还款日','毎月の返済日','Monthly due day')+'</small><b>'+ (a.dueDay?h(a.dueDay):'—')+'</b></div></div>':'');
 box.innerHTML='<form method="dialog"><header><h2>'+h(a.name)+'</h2><button type="submit" aria-label="'+h(close)+'">×</button></header><div class="fin-dialog-fields">'+summary+
 (isCard?'<button type="button" class="fin-repay-primary" data-account-repay>'+syncWords('＋ 记录还款','＋ 返済を記録','＋ Record repayment')+'</button>':'')+
 '<div class="fin-actions">'+button(t('edit'),'editAccount')+button(t('reconcile'),'reconcile')+'</div></div><footer><button type="submit">'+close+'</button></footer></form>';
 const openedOwner=owner;
 const next=fn=>{if(owner!==openedOwner)return;const live=account(a.id);box.close();if(live)fn(live)};
 box.querySelector('[data-account-repay]')?.addEventListener('click',()=>next(addRepayment));
 box.querySelector('[data-fin-action="editAccount"]').onclick=()=>next(addAccount);
 box.querySelector('[data-fin-action="reconcile"]').onclick=()=>next(reconcile);
 if(modal?.open)modal.close();document.body.append(box);modal=box;
 box.addEventListener('close',()=>{box.remove();if(modal===box)modal=null},{once:true});box.showModal();
}
function addTx(){
 if(!doc.accounts.length)return alert(t('noAccounts'));
 const opts=accountOpts(),initial=(opts.find(([key])=>account(key)?.currency===selectedRecordCurrency())||opts[0])[0];
 dialog(t('addTx'),
  pick(t('type'),'kind',[['expense',t('expense')],['income',t('income')],['transfer',t('transfer')]],'expense')+
  field(t('amount'),'amount','number','','min="0.000001" step="any"')+
  pick(t('from'),'from',opts.map(([id,name])=>[id,name+' ('+(account(id)?.currency||'JPY')+')']),initial)+
  '<div class="fin-destination">'+pick(t('to'),'to',opts.map(([id,name])=>[id,name+' ('+(account(id)?.currency||'JPY')+')']),opts[1]?.[0]||initial)+'<p class="fin-note fin-exchange-preview"></p></div>'+
  pick(t('category'),'category',catKeys.map(k=>[k,t(k)]),'food')+
  field(t('date'),'date','date',nowDate())+
  '<label class="fin-field"><span>'+t('note')+'</span><input name="note" maxlength="140"></label>',
 v=>{
  const from=account(v.from),target=account(v.to),n=Number(v.amount);
  if(!number(n)||!from||!v.date||!['income','expense','transfer'].includes(v.kind))return false;
  const fromRate=rate(from.currency);
  // Foreign currency transactions are valid without FX conversion.
  if(v.kind==='transfer'&&(!target||target.id===from.id)){alert(t('different'));return false}
  const toRate=v.kind==='transfer'?rate(target.currency):null;
  if(v.kind==='transfer'&&from.currency!==target.currency&&(fromRate===null||toRate===null)){alert(ct('missing'));return false}
  const toAmount=v.kind==='transfer'?(from.currency===target.currency?n:Number((n*fromRate/toRate).toFixed(6))):null;
  doc.transactions.push({
   id:id(),kind:v.kind,from:v.kind==='income'?null:from.id,
   to:v.kind==='income'?from.id:v.kind==='transfer'?target.id:null,
   amount:n,toAmount,fx:fromRate,bookingRates:{...doc.preferences.rates},jpy:fromRate===null?null:Number((n*fromRate).toFixed(6)),
   date:v.date,created:Date.now(),category:v.category,note:(v.note||'').trim().slice(0,140)
  });
 },box=>{
  const kind=box.querySelector('[name="kind"]'),cat=box.querySelector('[name="category"]'),
   target=box.querySelector('.fin-destination'),from=box.querySelector('[name="from"]'),
   to=box.querySelector('[name="to"]'),amount=box.querySelector('[name="amount"]'),
   preview=box.querySelector('.fin-exchange-preview'),amountLabel=amount.closest('label').querySelector('span');
  const update=()=>{
   from.closest('label').querySelector('span').textContent=t(kind.value==='income'?'to':kind.value==='transfer'?'transferFrom':'from');
   to.closest('label').querySelector('span').textContent=t('transferTo');
   target.hidden=kind.value!=='transfer';cat.closest('label').hidden=kind.value==='transfer';
   cat.innerHTML=(kind.value==='income'?['salary','refund','other']:catKeys).map(k=>'<option value="'+k+'">'+t(k)+'</option>').join('');
   updateFX();
  };
  const updateFX=()=>{
   const source=account(from.value),dest=account(to.value);
   amountLabel.textContent=(language==='zh'?'金额':language==='ja'?'金額':'Amount')+' · '+(source?.currency||selectedRecordCurrency());
   if(kind.value==='transfer'&&source&&dest){
    const fromRate=rate(source.currency),toRate=rate(dest.currency),value=Number(amount.value||0);
    preview.textContent=source.currency===dest.currency?nativeMoney(value,dest.currency):fromRate&&toRate?nativeMoney(value*fromRate/toRate,dest.currency):ct('missing');
   }
  };
  kind.addEventListener('change',update);
  from.addEventListener('change',updateFX);to.addEventListener('change',updateFX);
  amount.addEventListener('input',updateFX);update();
 });
}
function addHolding(x){
 const current=x?.currency||'JPY';
 dialog(x?chartString('编辑持仓','保有銘柄の編集','Edit holding'):t('addHolding'),
  field(t('ticker'),'symbol','text',x?.symbol||'','maxlength="20"')+
  field(t('name'),'name','text',x?.name||'','maxlength="70"')+
  (x?'<label class="fin-field"><span>'+ct('account')+'</span><input value="'+h(current)+'" readonly></label><input type="hidden" name="currency" value="'+h(current)+'">':pick(t('type'),'currency',currencyOptions(),current))+
  (x?'':field(t('qty'),'openingQty','number',0,'min="0" step="0.0001"')+
    field(t('cost'),'cost','number',0,'min="0" step="0.0001"'))+
  (x?field(chartString('取得平均单价','取得平均単価','Average acquisition price'),'manualAverageCost','number',holdingBasis(x),'min="0" step="0.0001"'): '')+
   (x?'':field(t('price'),'price','number',0,'min="0" step="0.0001"')),
 v=>{
  if(!v.symbol.trim()||!CURRENCIES.includes(v.currency)||(x&&v.currency!==current)||
     (x&&!number(v.manualAverageCost,true))||(!x&&(!number(v.price,true)||!number(v.openingQty,true)||!number(v.cost,true))))return false;
  const oldFx=x&&x.currency===v.currency&&x.fx!=null&&Number(x.fx)>0?Number(x.fx):null;
  const fx=rate(v.currency)??oldFx;
  const data={name:v.name.trim().slice(0,70),symbol:v.symbol.trim().slice(0,20),currency:v.currency,price:x?Number(x.price):Number(v.price),fx};
  if(x)Object.assign(x,data,{manualAverageCost:Number(v.manualAverageCost)});
  else doc.holdings.push({id:id(),...data,openingQty:Number(v.openingQty),cost:Number(v.cost)});
 },box=>{
  if(!x)return;
  const fields=box.querySelector('.fin-dialog-fields');
  if(!fields)return;
  const trade=document.createElement('button');
  trade.type='button';
  trade.className='fin-small sv-trade-action';
  trade.textContent=chartString('记录买卖','売買を記録','Record trade');
  fields.append(trade);
  trade.addEventListener('click',()=>{
   box.querySelector('form').requestSubmit();
   if(!box.open)setTimeout(()=>addTrade(x.id),0);
  });

 });
}
function validTradeTimeline(holding,rows){
 let shares=Number(holding.openingQty)||0;
 for(const row of rows.slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)))){
  if(!Number.isFinite(dateNumber(row.date)))return false;
  shares+=(row.side==='buy'?1:-1)*Number(row.qty);
  if(shares< -1e-8)return false;
 }
 return true;
}
function addTrade(preselectedHolding=null){
 if(!doc.holdings.length)return alert(t('noHoldings'));
 const accountList=doc.accounts.filter(a=>!credit(a));
 const unlinkedLabel=language==='zh'?'仅记录股数（不影响资金余额）':language==='ja'?'数量のみ記録（口座残高は変更しない）':'Quantity only (no cash movement)';
 const hint=language==='zh'?'不关联资金账户时，仅更新持仓股数，不记录买卖资金流；账户现金和净资产可能需要另行对账。':language==='ja'?'口座未連携の場合は保有数量のみ更新され、売買代金は口座に反映されません。':'Without a linked cash account, only shares change; proceeds and payments are not tracked.';
 const options=[['__unlinked__',unlinkedLabel],...accountList.map(a=>[a.id,a.name+' ('+a.currency+')'])];
 dialog(t('addTrade'),
  pick(t('ticker'),'holding',doc.holdings.map(x=>[x.id,x.symbol+' '+x.name]),preselectedHolding||doc.holdings[0]?.id)+
  pick(t('type'),'side',[['buy',t('buy')],['sell',t('sell')]])+
  field(t('qty'),'qty','number','','min="0.0001" step="0.0001"')+
  field(t('price'),'price','number','','min="0" step="0.0001"')+
  field(t('fees'),'fees','number',0,'min="0" step="any"')+
  pick(t('accounts'),'account',options,'__unlinked__')+
  '<p class="fin-note">'+hint+'</p>'+
  field(t('date'),'date','date',nowDate()),v=>{
   const x=holding(v.holding),unlinked=v.account==='__unlinked__',a=unlinked?null:account(v.account);
   if(!x||(!unlinked&&(!a||credit(a)))||!number(v.qty)||!number(v.price,true)||!number(v.fees,true))return false;
   if(!validTradeTimeline(x,[...doc.trades.filter(row=>row.holding===x.id),{date:v.date,side:v.side,qty:Number(v.qty)}]))return alert(t('noSell')),false;
   const sameCurrency=a&&x.currency===a.currency;
   const stockFX=holdingFX(x),accountFX=a?rate(a.currency):null;
   if(a&&!sameCurrency&&(stockFX===null||accountFX===null)){alert(ct('missing'));return false}
   if(x.manualAverageCost!=null){
     const held=qty(x),basis=holdingBasis(x),tradeQty=Number(v.qty),tradePrice=Number(v.price);
     if(v.side==='buy')x.manualAverageCost=held+tradeQty>0?(held*basis+tradeQty*tradePrice)/(held+tradeQty):tradePrice;
     else if(held-tradeQty<=1e-8)x.manualAverageCost=0;
    }
    doc.trades.push({id:id(),holding:x.id,side:v.side,qty:Number(v.qty),price:Number(v.price),
    fees:Number(v.fees),feeUnit:'account',fx:unlinked?stockFX:sameCurrency?1:stockFX,
    accountFx:unlinked?null:sameCurrency?1:accountFX,account:a?.id||null,date:v.date});
   },box=>{
    const a=box.querySelector('[name="account"]'),s=box.querySelector('[name="holding"]'),fee=box.querySelector('[name="fees"]').closest('label').querySelector('span');
    const update=()=>fee.textContent=t('fees')+' · '+(account(a.value)?.currency||holding(s.value)?.currency||'JPY');
    a.addEventListener('change',update);s.addEventListener('change',update);update();
   });
}
function addBudget(category,month=japanFinanceDate().slice(0,7),afterClose=null){
 const current=japanFinanceDate().slice(0,7),openedOwner=owner;
 if(!validBudgetMonth(month)||month>current)return;
 const old=budgetRowsForMonth(month).find(b=>b.category===category),currency=old?budgetCurrency(old):selectedRecordCurrency();
 dialog(t('budgets')+' · '+h(month)+' · '+h(currency),
  pick(t('category'),'category',catKeys.map(k=>[k,t(k)]),category||'food')+
  field(t('limit'),'limit','number',old?.limit||'','min="0.01" step="any"')+
  '<p class="fin-note">'+(month<current?syncWords('仅设置该月预算，不影响其他月份。','この月だけの予算を設定します。','Only this month will be changed.'):syncWords('从本月起生效，未来月份自动沿用，历史月份不变。','今月から適用し、翌月以降も引き継ぎます。','Applies from this month onward; past months are unchanged.'))+'</p>',v=>{
   if(owner!==openedOwner||!number(v.limit))return false;
   const previous=budgetRowsForMonth(month).find(b=>b.category===v.category);
   storeMonthlyBudget(month,v.category,Number(v.limit),previous?budgetCurrency(previous):currency);
   return true;
  },box=>{if(afterClose)box.addEventListener('close',()=>{if(owner===openedOwner)afterClose()},{once:true})});
}
function download(name,content,type){
 const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');
 a.href=url;a.download=name;a.style.display='none';document.body.append(a);a.click();
 setTimeout(()=>a.remove(),0);
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function exportJSON(){download('sovereign-finance-'+nowDate()+'.json',JSON.stringify({format:'mpfinance-v196',doc},null,2),'application/json')}
function exportCSV(){
 // CSV formula injection guard for user-created labels and notes.
 const q=v=>{const raw=String(v??'');const safe=typeof v==='string'&&/^[\s\uFEFF\u200B]*[=+@-]/.test(raw)?"'"+raw:raw;return '"'+safe.replace(/"/g,'""')+'"'};
 const rows=[['Date','Type','Original Amount','Currency','JPY Book Value','From','To','Category','Note'],...doc.transactions.map(x=>[x.date,x.kind,x.amount,account(x.from||x.to)?.currency||'JPY',Number.isFinite(bookedJPY(x))?bookedJPY(x):'',account(x.from)?.name,account(x.to)?.name,x.category,x.note])];
 download('sovereign-finance-'+nowDate()+'.csv','\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n'),'text/csv;charset=utf-8');
}
function validateFinance(d){
  if(!d||d.version!==1||
   !['accounts','transactions','holdings','trades','budgets','snapshots'].every(k=>Array.isArray(d[k])&&d[k].length<30000))throw Error('Invalid backup');
  const finite=(v,nonnegative=false)=>(typeof v==='number'||(typeof v==='string'&&v.trim()!==''))&&Number.isFinite(Number(v))&&Math.abs(Number(v))<1e13&&(!nonnegative||Number(v)>=0);
  const currencyOf=a=>a.currency||'JPY';
  const importedRates=d.preferences?.rates||{};
  const rateFor=c=>c==='JPY'?1:Number(importedRates[c]);
  if(Object.entries(importedRates).some(([c,v])=>!CURRENCIES.includes(c)||!finite(v,true)||Number(v)<=0||Number(v)>=1e7))throw Error('Invalid FX rate');
  if(d.preferences?.display&&!CURRENCIES.includes(d.preferences.display))throw Error('Invalid display currency');
   if(d.preferences?.record&&!CURRENCIES.includes(d.preferences.record))throw Error('Invalid recorded currency');
  if(d.accounts.some(a=>!a||typeof a.id!=='string'||typeof a.name!=='string'||
    !['bank','cash','broker','credit','other'].includes(a.type)||
    !CURRENCIES.includes(currencyOf(a))||!finite(a.opening,a.type==='credit')||
    (importedRates[currencyOf(a)]!=null&&!(rateFor(currencyOf(a))>0&&rateFor(currencyOf(a))<1e7))))throw Error('Invalid account or FX rate');
  if(d.transactions.some(z=>!z||typeof z.id!=='string'||typeof z.date!=='string'||
    !['income','expense','transfer','adjust'].includes(z.kind)||!finite(z.amount,z.kind!=='adjust')||(z.note!=null&&typeof z.note!=='string')||(z.category!=null&&typeof z.category!=='string')||
    (z.jpy!=null&&!finite(z.jpy,true))||
    (z.toAmount!=null&&!finite(z.toAmount,true))))throw Error('Invalid transaction');
  if(d.holdings.some(z=>!z||typeof z.id!=='string'||!CURRENCIES.includes(z.currency||'JPY')||
    !finite(z.openingQty,true)||!finite(z.price,true)||(z.manualAverageCost!=null&&!finite(z.manualAverageCost,true))||(z.fx!=null&&(!finite(z.fx,true)||Number(z.fx)<=0))))throw Error('Invalid holding');
  if(d.trades.some(z=>!z||!['buy','sell'].includes(z.side)||!finite(z.qty,true)||
    !finite(z.price,true)||!finite(z.fx,true)||!finite(z.fees,true)||
    (z.accountFx!=null&&!finite(z.accountFx,true))))throw Error('Invalid trade');
  if(d.budgets.some(z=>!z||typeof z.category!=='string'||!finite(z.limit,true)||Number(z.limit)<=0||(z.currency!=null&&!CURRENCIES.includes(z.currency))||(z.month!=null&&!validBudgetMonth(z.month))||(z.historical!=null&&(typeof z.historical!=='boolean'||!validBudgetMonth(z.month)))))throw Error('Invalid budget');
  if(d.snapshots.some(z=>!z||typeof z.date!=='string'||!finite(z.value)))throw Error('Invalid snapshot');
   if(d.investmentSnapshots!==undefined&&(!Array.isArray(d.investmentSnapshots)||d.investmentSnapshots.length>366||d.investmentSnapshots.some(z=>!z||!Number.isFinite(dateNumber(z.date))||!finite(z.value))))throw Error('Invalid investment history');
  const accounts=new Set(d.accounts.map(a=>a.id)),holdings=new Set(d.holdings.map(a=>a.id));
   if(accounts.size!==d.accounts.length||holdings.size!==d.holdings.length||new Set(d.transactions.map(z=>z.id)).size!==d.transactions.length)throw Error('Duplicate record ID');
   if(d.transactions.some(z=>!Number.isFinite(dateNumber(z.date))||(z.from!=null&&!accounts.has(z.from))||(z.to!=null&&!accounts.has(z.to))||(z.kind==='income'&&!accounts.has(z.to))||(['expense','adjust','transfer'].includes(z.kind)&&!accounts.has(z.from))||(z.kind==='transfer'&&(!accounts.has(z.to)||z.from===z.to))))throw Error('Invalid transaction date or account');
   if(d.trades.some(z=>!Number.isFinite(dateNumber(z.date))||!holdings.has(z.holding)||(z.account!=null&&!accounts.has(z.account)))||d.holdings.some(z=>!validTradeTimeline(z,d.trades.filter(row=>row.holding===z.id))))throw Error('Invalid trade date, account or position');
   if(d.snapshots.some(z=>!Number.isFinite(dateNumber(z.date))))throw Error('Invalid history date');
  return d;
}
function importJSON(){
 const openedOwner=owner;
 const file=document.createElement('input');file.type='file';file.accept='.json,application/json';
 file.onchange=async()=>{try{
  const f=file.files?.[0];if(!f||f.size>50*1024*1024)throw Error('Invalid backup');
  const x=JSON.parse(await f.text()),d=x.doc;if(owner!==openedOwner)return;
  if(x.format!=='mpfinance-v196')throw Error('Invalid backup');
  validateFinance(d);
  if(owner!==openedOwner||!confirm(t('replace')))return;
   const original=localStorage.getItem(BASE+owner);if(original!==null)localStorage.setItem(BASE+owner+'.backup.before-import.'+Date.now(),original);
   doc=d;ensurePrefs();const wasBlocked=financeReadBlocked;financeReadBlocked=false;try{save()}catch(e){financeReadBlocked=wasBlocked;throw e}
 }catch(e){if(owner===openedOwner)alert(e.message||t('invalid'))}};
 file.click();
}
function schedulePush(){clearTimeout(pushTimer);pushTimer=setTimeout(()=>void push(),850)}
async function push(){
 if(financeReadBlocked||busy||cloud!=='synced'||!api||owner==='guest')return;
 const uid=owner,stamp=++financeSyncEpoch;
 busy=true;
 const snapshot=JSON.stringify(doc),submitted=JSON.parse(snapshot),starting=revision;
 try{
  const {data,error}=await api.from('finance_documents').update({payload:submitted,revision:starting+1,updated_at:new Date().toISOString()}).eq('user_id',uid).eq('revision',starting).select('revision,payload').maybeSingle();
  if(uid!==owner||stamp!==financeSyncEpoch)return;
  if(error)throw error;
  if(!data){cloud='conflict';syncNotice=syncWords('云端记录已更新，本机改动暂未上传。请先备份并检查。','クラウドが更新されました。先にバックアップして確認してください。','Cloud changed. Local edits were not uploaded. Back up and review.');return;}
  revision=data.revision;remote=data;
  dirty=!financeContentEqual(doc,data.payload);
  localStorage.setItem(META+owner,JSON.stringify({revision,dirty}));
  if(!financeContentEqual(submitted,data.payload)){
   cloud='conflict';syncNotice=syncWords('服务器返回的资产与上传内容不同。请备份并重新检查。','サーバーと送信記録が異なります。バックアップして確認してください。','Server records differ from submitted data. Back up and review.');
   return;
  }
  cloud='synced';syncNotice='';
 }catch(e){
  if(uid!==owner||stamp!==financeSyncEpoch)return;
  cloud='failed';syncNotice=syncWords('自动同步失败，本机数据仍保留。','自動同期失敗。端末の記録は保持されています。','Auto-sync failed; local records retained.');
 }finally{
  busy=false;
  render();
  if(cloud==='synced'&&dirty)schedulePush();
 }
}
async function fetchCloud(){
 if(!api||owner==='guest'||busy)return;
 const uid=owner,stamp=++financeSyncEpoch;
 try{
  const {data,error}=await api.from('finance_documents').select('payload,revision').eq('user_id',uid).maybeSingle();
  // Ignore older read requests that would reintroduce a conflict after
  // another device has uploaded or a newer fetch has completed.
  if(uid!==owner||stamp!==financeSyncEpoch||busy)return;
  if(error){cloud=['42P01','PGRST205'].includes(error.code)?'missing':'failed';render();return;}
  remote=data;
  if(!data){cloud='ready';render();return;}
  let validPayload=true;try{validateFinance(data.payload);if(!Number.isInteger(data.revision)||data.revision<0)throw Error('Invalid revision')}catch{validPayload=false}
  if(!validPayload){
   cloud='failed';syncNotice=syncWords('云端资产格式异常。没有覆盖本机记录，请保留备份。','クラウドの資産形式が不正です。端末は上書きされていません。','Invalid cloud finance data. Local data was not overwritten.');render();return;
  }
  if(financeReadBlocked){cloud='conflict';render();return}
  if(!hasRecords()&&!dirty){
   const prev=localStorage.getItem(BASE+owner);
   if(dirty&&prev)localStorage.setItem(BASE+owner+'.backup.before-cloud-restore.'+Date.now(),prev);
   doc=data.payload;ensurePrefs();revision=data.revision;dirty=false;
   persistFinance();
   cloud='synced';render();return;
  }
  if(financeContentEqual(doc,data.payload)){
   const wasConflict=cloud==='conflict';
   revision=data.revision;dirty=false;metadata();cloud='synced';
   if(wasConflict)syncNotice=syncWords('已核对：云端与本机内容一致，冲突已解除。','確認完了：クラウドと端末の内容は一致し、競合が解消されました。','Verified: cloud and local records match. Conflict cleared.');
   render();return;
  }
  if(revision===data.revision&&dirty){
   cloud='synced';schedulePush();render();return;
  }
  if(revision!==null&&data.revision>revision&&!dirty){
   const prev=localStorage.getItem(BASE+owner);
   if(prev)localStorage.setItem(BASE+owner+'.backup.before-cloud-update.'+Date.now(),prev);
   doc=data.payload;ensurePrefs();revision=data.revision;dirty=false;
   persistFinance();
   cloud='synced';render();return;
  }
  cloud='conflict';render();
 }catch(e){
  if(uid!==owner||stamp!==financeSyncEpoch)return;
  cloud='failed';render();
 }
}
async function login(){
 api=typeof supabaseClient!=='undefined'?supabaseClient:null;
 if(!api){financeBootReady=true;financeBootLoading=false;render();return}
 try{
  const {data}=await api.auth.getSession();const next=data.session?.user?.id||'guest';
  if(next!==owner){financeBootLoading=true;++financeSyncEpoch;clearTimeout(pushTimer);if(modal?.open)modal.close();owner=next;liveQuotes.clear();liveAttempt=0;read();cloud='local';remote=null}
  // Render the validated local snapshot as soon as the signed-in owner is known.
  // Cloud reconciliation and market quotes run after the first useful render.
  captureFinanceDay(true);
  financeBootReady=true;financeBootLoading=false;render();
  if(owner!=='guest'){
   await fetchCloud();
   captureFinanceDay(true);
   render();
   void refreshQuotes();
  }
 }catch(e){cloud='failed';console.warn('Initial finance hydration failed:',e)}
 finally{financeBootReady=true;financeBootLoading=false;render()}
}
async function checkSyncNow(){
 if(syncCheckBusy)return;
 syncCheckBusy=true;syncNotice=syncWords('正在检查云端…','クラウド確認中…','Checking cloud…');render();
 try {
  await login();
  if(owner==='guest')syncNotice=syncWords('尚未登录，请先登录原来的账号。','まず元のアカウントにログインしてください。','Sign in to your original account.');
  else if(cloud==='ready')syncNotice=hasRecords()?
   syncWords('云端连接正常，但尚无资产备份。请先导出 JSON，再点击启用自动同步。','クラウドにバックアップがありません。JSON保存後に自動同期を開始してください。','Cloud connected but empty. Export JSON before enabling auto-sync.'):
   syncWords('云端和本机都没有资产。请从有记录的 Safari 上传。','クラウドも端末も空です。Safariの元データを使用してください。','Cloud and device are empty. Upload from Safari with records.');
  else if(cloud==='synced')syncNotice=syncWords('云端连接正常。自动同步已开启。','クラウド接続済み、自動同期オン。','Cloud connected. Auto-sync is enabled.');
  else if(cloud==='missing')syncNotice=syncWords('未找到 finance_documents 数据表。','finance_documentsテーブルがありません。','finance_documents table is missing.');
  else if(cloud==='conflict')syncNotice=syncWords('本机和云端记录不同。请先备份再处理。','端末とクラウドの記録が異なります。先に保存してください。','Local and cloud differ. Back up before resolving.');
  else if(cloud==='failed')syncNotice=syncWords('连接失败：检查网络、登录与表权限。','接続失敗。ネットワーク、ログイン、権限を確認。','Connection failed. Check network, sign-in and permissions.');
  else syncNotice=syncWords('未启用云同步。','クラウド同期未設定。','Cloud sync is not enabled.');
 }catch(e){syncNotice=syncWords('检查失败：','確認失敗：','Check failed: ')+String(e?.message||e)}
 finally{syncCheckBusy=false;render();}
}
async function upload(){
 if(financeReadBlocked||busy||!api||owner==='guest')return;
 if(!hasRecords()){syncNotice=syncWords('已阻止上传空白资产。','空の資産データのアップロードを防止しました。','Blocked empty asset upload.');render();return;}
 const first=cloud==='ready';
 if(!first&&cloud!=='conflict'){syncNotice=syncWords('请先检查云端状态。','先にクラウド状態を確認してください。','Check cloud status first.');render();return;}
 const warning=first?
  syncWords('请确认已导出 JSON 备份。现在上传此设备的完整资产，成功后开启自动同步？','JSONバックアップを保存しましたか？端末の資産をアップロードし自動同期を開始しますか？','Have you saved a JSON backup? Upload complete local records and enable automatic sync?'):
  syncWords('警告：可能覆盖云端已有资产！请确认已分别备份本机和云端数据。','警告：クラウドの資産を上書きします。両方のバックアップがありますか？','Warning: this may overwrite cloud assets. Have you backed up both copies?');
 if(!confirm(warning))return;
 const uid=owner,snapshot=JSON.stringify(doc),stamp=++financeSyncEpoch;
 busy=true;syncNotice=syncWords('正在上传资产…','資産をアップロード中…','Uploading assets…');render();
 try {
  const {data:latest,error:readError}=await api.from('finance_documents').select('revision').eq('user_id',uid).maybeSingle();
  if(readError)throw readError;
  if(uid!==owner)return;
  if(first&&latest){cloud='conflict';syncNotice=syncWords('云端已有记录，为防覆盖已取消上传。','クラウドにデータが存在するため中止しました。','Cloud data exists. Upload cancelled.');return;}
  if(!first&&(!latest||latest.revision!==remote?.revision)){cloud='conflict';syncNotice=syncWords('云端版本已变化，覆盖已取消。','クラウド版が変更されたため中止しました。','Cloud version changed. Cancelled.');return;}
  const request=first?
   api.from('finance_documents').insert({user_id:uid,payload:JSON.parse(snapshot),revision:1}).select('revision,payload').maybeSingle():
   api.from('finance_documents').update({payload:JSON.parse(snapshot),revision:latest.revision+1,updated_at:new Date().toISOString()}).eq('user_id',uid).eq('revision',latest.revision).select('revision,payload').maybeSingle();
  const {data,error}=await request;
  if(error||!data)throw error||new Error('Server did not confirm upload');
  if(uid!==owner||stamp!==financeSyncEpoch)return;
  revision=data.revision;remote=data;
  dirty=!financeContentEqual(doc,data.payload);
  if(!financeContentEqual(JSON.parse(snapshot),data.payload)){
   cloud='conflict';syncNotice=syncWords('上传已返回，但服务器数据不一致。请导出备份并检查。','送信記録とサーバー内容が一致しません。バックアップして確認してください。','Server record does not match uploaded data. Back up and review.');render();return;
  }
  localStorage.setItem(META+owner,JSON.stringify({revision,dirty}));
  cloud='synced';syncNotice=syncWords('上传成功！自动同步已开启。','アップロード成功。自動同期オン。','Upload successful! Auto-sync enabled.');
  if(dirty)schedulePush();
 }catch(e){
  if(uid!==owner||stamp!==financeSyncEpoch)return;
  cloud=e?.code==='23505'?'conflict':'failed';
  syncNotice=syncWords('上传失败：','アップロード失敗：','Upload failed: ')+String(e?.message||e);
 }finally{busy=false;render();}
}
function useCloud(){
 if(!remote?.payload||!confirm(t('replace')))return;
 validateFinance(remote.payload);if(!Number.isInteger(remote.revision)||remote.revision<0)throw Error('Invalid revision');
 const old=localStorage.getItem(BASE+owner);if(old)localStorage.setItem(BASE+owner+'.backup.'+Date.now(),old);
 doc=remote.payload;ensurePrefs();revision=remote.revision;dirty=false;financeReadBlocked=false;persistFinance();cloud='synced';render();
}
function action(what,value){
 if(what==='account')addAccount();
 else if(what==='tx')addTx();
 else if(what==='holding')addHolding();
 else if(what==='trade')addTrade();
 else if(what==='budget')addBudget();
 else if(what==='sync')void checkSyncNow();
 else if(what==='export')exportJSON();
 else if(what==='rawBackup'){const raw=localStorage.getItem(BASE+owner);if(raw!==null)download('sovereign-finance-recovery-'+nowDate()+'.json',raw,'application/json')}
 else if(what==='import')importJSON();
 else if(what==='csv')exportCSV();
 else if(what==='upload')void upload();
 else if(what==='useCloud'){try{useCloud()}catch(e){alert(e.message||t('invalid'))}}
 else if(what==='guest'){const d=localStorage.getItem(BASE+'guest');if(d&&confirm(t('replace'))){doc=JSON.parse(d);ensurePrefs();save()}}
 else if(what==='delete'&&confirm(t('confirm'))){doc.transactions=doc.transactions.filter(x=>x.id!==value);save()}
 else if(what==='accountDetail'){const a=account(value);if(a)openAccountDetail(a)}
 else if(what==='holdingDetail'){const x=holding(value);if(x)addHolding(x)}
 else if(what==='budgetDetail')addBudget(value);
}
function bind(){
 const financeRoot=document.getElementById('financeRoot');
 financeRoot?.addEventListener('change',e=>{
  if(e.target?.name==='recordCurrency'){ensurePrefs();doc.preferences.record=e.target.value;save();return}
  const rangeSelect=e.target.closest?.('select[data-fin-chart-range]');
  if(rangeSelect){chartRanges[rangeSelect.dataset.finChartRange]=rangeSelect.value;hideChartCrosshair?.();render()}
 });
 let chartPressTimer=null,chartPressTarget=null,chartPressPointer=null,chartPressStart=null,chartPressActive=false,chartPressLastPoint=null;
 const hideChartCrosshair=()=>{if(chartPressTimer)clearTimeout(chartPressTimer);chartPressTimer=null;chartPressActive=false;const group=chartPressTarget?.querySelector('.fin-daily-crosshair');if(group){group.setAttribute('hidden','');group.style.display='none'}chartPressTarget=null;chartPressPointer=null;chartPressStart=null;chartPressLastPoint=null};
 const updateChartCrosshair=(svg,event)=>{
  const data=svg.dataset.finChartPoints;if(!data)return;
  let points;try{points=JSON.parse(data)}catch{return}if(!points.length)return;
  const p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;
  const matrix=svg.getScreenCTM();if(!matrix)return;
  const local=p.matrixTransform(matrix.inverse());
  const L=68,R=636,x=Math.max(L,Math.min(R,local.x));
  let selected=points[0];for(const item of points){if(Math.abs(item.x-x)<Math.abs(selected.x-x))selected=item}
  const group=svg.querySelector('.fin-daily-crosshair');if(!group)return;
  group.removeAttribute('hidden');group.style.display='inline';
  const line=group.querySelector('.fin-daily-crosshair-line');
  line.setAttribute('x1',selected.x);line.setAttribute('x2',selected.x);
  const labelX=Math.max(L+52,Math.min(R-52,selected.x));
  if(svg.dataset.finChartKind==="cashflow"){
   const incomeDot=group.querySelector('.fin-cashflow-income-dot');
   const expenseDot=group.querySelector('.fin-cashflow-expense-dot');
   incomeDot.setAttribute('cx',selected.x);incomeDot.setAttribute('cy',selected.incomeY);
   expenseDot.setAttribute('cx',selected.x);expenseDot.setAttribute('cy',selected.expenseY);
   const incomeValue=group.querySelector('.fin-cashflow-income-value');
   const expenseValue=group.querySelector('.fin-cashflow-expense-value');
   const dateLabel=group.querySelector('.fin-cashflow-date');
   const rawDate=String(selected.date||'');
   const dateParts=rawDate.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
   dateLabel.textContent=dateParts?`${dateParts[1]}年${Number(dateParts[2])}月${Number(dateParts[3])}日`:rawDate;
   dateLabel.setAttribute('x',String(labelX));dateLabel.setAttribute('y','15');dateLabel.setAttribute('fill','#ffffff');dateLabel.setAttribute('font-size','13');dateLabel.setAttribute('font-weight','600');
   incomeValue.textContent='收入  ¥'+Math.round(selected.income).toLocaleString('ja-JP');
   expenseValue.textContent='支出  ¥'+Math.round(selected.expense).toLocaleString('ja-JP');
   incomeValue.setAttribute('x',String(labelX));expenseValue.setAttribute('x',String(labelX));
   
  }else{
   const dot=group.querySelector('.fin-daily-crosshair-dot');
   dot.setAttribute('cx',selected.x);dot.setAttribute('cy',selected.y);
   const value=group.querySelector('.fin-daily-tooltip-value');
   const dateLabel=group.querySelector('.fin-daily-tooltip-date');
   const rawDate=String(selected.date||'');
   const dateParts=rawDate.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    dateLabel.textContent=dateParts?`${dateParts[1]}年${Number(dateParts[2])}月${Number(dateParts[3])}日`:rawDate;
   dateLabel.setAttribute('x',String(labelX));dateLabel.setAttribute('y','15');dateLabel.setAttribute('fill','#ffffff');dateLabel.setAttribute('font-size','13');dateLabel.setAttribute('font-weight','600');
   value.textContent='¥'+Math.round(selected.value).toLocaleString('ja-JP');
   // Date sits directly above the selected amount on all three charts.
   value.setAttribute('x',String(labelX));
   value.setAttribute('y','38');
   value.setAttribute('text-anchor','middle');
  }
 };
 financeRoot?.addEventListener('pointerdown',e=>{
  const svg=e.target.closest?.('.fin-daily-svg');
  if(!svg||(e.pointerType==='mouse'&&e.button!==0))return;
  hideChartCrosshair();
  const pointerId=e.pointerId,startPoint={x:e.clientX,y:e.clientY};
  chartPressTarget=svg;chartPressPointer=pointerId;chartPressStart=startPoint;chartPressLastPoint={clientX:e.clientX,clientY:e.clientY};
  try{svg.setPointerCapture(pointerId)}catch{}
  // A normal tap does nothing. Reveal chart details only after a sustained press.
  chartPressTimer=setTimeout(()=>{
   chartPressTimer=null;
   if(!chartPressTarget||chartPressPointer!==pointerId)return;
   chartPressActive=true;
   updateChartCrosshair(chartPressTarget,chartPressLastPoint||startPoint);
  },450);
 },true);
 // Keep the long-press selection visible after the finger is lifted.
 // Any subsequent press outside the chart dismisses it.
 document.addEventListener('pointerdown',e=>{
  if(chartPressActive&&!e.target.closest?.('.fin-daily-svg'))hideChartCrosshair();
 },true);
 financeRoot?.addEventListener('pointermove',e=>{
  if(!chartPressTarget||e.pointerId!==chartPressPointer)return;
  chartPressLastPoint={clientX:e.clientX,clientY:e.clientY};
  if(chartPressStart&&Math.hypot(e.clientX-chartPressStart.x,e.clientY-chartPressStart.y)>14&&!chartPressActive){hideChartCrosshair();return}
  if(chartPressActive)updateChartCrosshair(chartPressTarget,e);
 },true);
 financeRoot?.addEventListener('pointerup',e=>{
  if(!chartPressTarget||e.pointerId!==chartPressPointer)return;
  if(chartPressTimer){clearTimeout(chartPressTimer);chartPressTimer=null}
  if(chartPressActive){
   chartPressPointer=null;chartPressStart=null;chartPressLastPoint=null;
  }else hideChartCrosshair();
 },true);
 financeRoot?.addEventListener('pointercancel',e=>{
  if(chartPressTarget&&e.pointerId===chartPressPointer)hideChartCrosshair();
 },true);
 financeRoot?.addEventListener('contextmenu',e=>{
  if(e.target.closest?.('.fin-daily-svg'))e.preventDefault();
 },true);
 financeRoot?.addEventListener('click',e=>{
  const p=e.target.closest('[data-fin-pane]');if(p){pane=p.dataset.finPane;render();try{captureFinanceDay(true)}catch(error){console.warn('Finance snapshot skipped; navigation remains available.',error)}return}
  const month=e.target.closest('[data-fin-month]');if(month){openCashFlowMonth(month.dataset.finMonth);return}
  const q=e.target.closest('[data-fin-quote]');if(q){const item=holding(q.dataset.finQuote);if(item)openNativeQuote(item);return}
  const a=e.target.closest('[data-fin-action]');if(a){action(a.dataset.finAction);return}
  const ac=e.target.closest('[data-fin-account]');if(ac){action('accountDetail',ac.dataset.finAccount);return}
  const hd=e.target.closest('[data-fin-holding]');if(hd){action('holdingDetail',hd.dataset.finHolding);return}
  const bd=e.target.closest('[data-fin-budget]');if(bd){action('budgetDetail',bd.dataset.finBudget);return}
  const rateButton=e.target.closest('[data-fin-rate]');if(rateButton){editRate(rateButton.dataset.finRate);return}
  const del=e.target.closest('[data-fin-delete]');if(del)action('delete',del.dataset.finDelete);
 });
}
// v322: Delegate finance pane navigation at document level. The financeRoot
// node may be rendered/recovered after initial binding; delegation keeps tabs live.
document.addEventListener('click',e=>{
 const target=e.target;
 const p=target&&typeof target.closest==='function'?target.closest('#financeRoot [data-fin-pane]'):null;
 if(!p)return;
 e.preventDefault();e.stopImmediatePropagation();
 pane=p.dataset.finPane;
 render();
 try{captureFinanceDay(true)}catch(error){console.warn('Finance snapshot skipped; pane navigation remains available.',error)}
},true);
window.MyPlannerFinance={render,setLanguage(l){language=translations[l]?l:'zh';render()},setPane(next){if(!['overview','manage','invest','history'].includes(next))return;pane=next;document.querySelectorAll('.bottom-tabs .tab[data-fin-pane]').forEach(el=>el.classList.toggle('active',el.dataset.finPane===pane));render();try{captureFinanceDay(true)}catch(error){console.warn('Finance snapshot skipped; pane navigation remains available.',error)}}};
document.addEventListener('DOMContentLoaded',()=>{
 const v=document.getElementById('languageSelect')?.value||'auto';
 const appLanguage=(document.documentElement.lang||navigator.language||'en').toLowerCase().split('-')[0];
 language=v!=='auto'?v:(translations[appLanguage]?appLanguage:'en');
 bind();read();lastFinanceDate=japanFinanceDate();captureFinanceDay(true);render();void login();
 if(typeof supabaseClient!=='undefined')supabaseClient.auth.onAuthStateChange(()=>setTimeout(()=>void login(),0));
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden)return;
   void (async()=>{
    if(owner!=='guest'&&(dirty||cloud!=='synced'||!busy))await fetchCloud();
    captureFinanceDay(true);
    if(owner!=='guest')void refreshQuotes();
    if(document.body.dataset.activePage==='finance')render();
   })();
  });
  window.addEventListener('online',()=>{if(!document.hidden)void (async()=>{if(owner!=='guest')await fetchCloud();captureFinanceDay(true);if(owner!=='guest')void refreshQuotes()})()});
  // v222: poll in foreground only. Quote requests are throttled to 3 minutes.
  setInterval(()=>{
   if(document.hidden)return;
   if(owner!=='guest'&&navigator.onLine!==false&&dirty&&!busy){if(cloud==='synced')schedulePush();else if(cloud==='failed'||cloud==='local')void fetchCloud()}
   const today=japanFinanceDate(),rollover=today!==lastFinanceDate;
   if(rollover){
    lastFinanceDate=today;
    captureFinanceDay(true);
    if(document.body.dataset.activePage==='finance')render();
   }
   if(owner!=='guest'&&navigator.onLine!==false&&
      ((document.body.dataset.activePage==='finance'&&(pane==='overview'||pane==='invest'))||document.body.dataset.activePage==='wealth'))
    void refreshQuotes(rollover);
  },60*1000);
},{once:true});
})();