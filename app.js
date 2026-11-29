// ===== إعدادات المتجر =====
const STORE_WHATSAPP='201040477804';      // اكتب رقم المتجر بصيغة دولية بدون + مثال: 201001234567
const ADMIN_EMAIL='marcellusvictor048@gmail.com';

const seed=[
{id:1,game:'Roblox',name:'Roblox Gift Card',image:'',desc:'كارت رقمي',variants:[{label:'400 Robux',price:250,stock:50},{label:'800 Robux',price:480,stock:50}]},
{id:4,type:'game',game:'GTA V',name:'GTA V',image:'',desc:'لعبة مدفوعة (مثال — عدّل السعر)',variants:[{label:'PC',price:300,stock:10},{label:'PlayStation',price:350,stock:10}]},
{id:5,type:'game',game:'EA FC',name:'EA FC 26',image:'',desc:'لعبة مدفوعة (مثال — عدّل السعر)',variants:[{label:'PC',price:1200,stock:10},{label:'PlayStation',price:1400,stock:10}]},
{id:6,type:'account',game:'PUBG Mobile',name:'حساب PUBG Mobile',image:'',desc:'حساب جاهز (مثال — عدّل التفاصيل والسعر)',variants:[{label:'مستوى متوسط',price:500,stock:3},{label:'مستوى عالي',price:1500,stock:2}]},
{id:7,type:'account',game:'Steam',name:'حساب Steam',image:'',desc:'حساب منصة (مثال — عدّل التفاصيل والسعر)',variants:[{label:'حساب جديد',price:100,stock:5}]}
];

function load(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}}
const $=id=>document.getElementById(id);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

let products=seed.concat(typeof NEW_ITEMS!=='undefined'?NEW_ITEMS:[]).map(p=>JSON.parse(JSON.stringify(p))),cart=load('maro_cart',[]),orders=[],settings={};
function persist(){}
function persistCart(){try{localStorage.setItem('maro_cart',JSON.stringify(cart))}catch(e){}}

// ===== الحسابات عبر Firebase Authentication (تأكيد الإيميل إجباري) =====
const FB_ON=typeof firebase!=='undefined'&&typeof FIREBASE_CONFIG!=='undefined'&&FIREBASE_CONFIG.apiKey&&!/PASTE/.test(FIREBASE_CONFIG.apiKey);
let auth=null,currentUser=null;
let db=null;
if(FB_ON){firebase.initializeApp(FIREBASE_CONFIG);auth=firebase.auth();auth.languageCode='ar';if(firebase.firestore)db=firebase.firestore()}
// ===== البيانات في Firestore (مشتركة بين كل الأجهزة) =====
let dbErr=false;
async function loadData(){
 if(!db)return;
 try{
  let ps=await db.collection('products').get();
  if(!ps.empty)products=ps.docs.map(d=>d.data()).sort((a,b)=>a.id-b.id);
  else if(isAdmin()){for(const p of products)await db.collection('products').doc(String(p.id)).set(p)}
  let st=await db.collection('settings').doc('main').get();settings=st.exists?st.data():{};
  if(isAdmin()&&!settings.itemsV4&&typeof NEW_ITEMS!=='undefined'){
   for(const old of products.filter(p=>p.id===2||p.id===3||(p.id>=100&&p.id<200))){products=products.filter(p=>p.id!==old.id);await db.collection('products').doc(String(old.id)).delete()}
   for(const it of NEW_ITEMS){if(!products.some(p=>p.id===it.id)){products.push(JSON.parse(JSON.stringify(it)));await db.collection('products').doc(String(it.id)).set(it)}}
   products.sort((a,b)=>a.id-b.id);settings.itemsV4=true;await db.collection('settings').doc('main').set(settings);
  }
  let u=session();
  if(u){
   let q=isAdmin()?db.collection('orders'):db.collection('orders').where('email','==',u.email);
   let os=await q.get();orders=os.docs.map(d=>d.data()).sort((a,b)=>(b.ts||0)-(a.ts||0));
  }
 }catch(e){dbErr=true;console.error(e);toast('تعذّر تحميل البيانات — تأكد من تفعيل Firestore وقواعد الأمان')}
}
async function dbSet(col,id,data){if(!db){toast('Firestore غير متاح');return false}try{await db.collection(col).doc(String(id)).set(data);return true}catch(e){toast('فشل الحفظ: '+((e&&e.code)||e));return false}}
async function dbDel(col,id){if(!db)return false;try{await db.collection(col).doc(String(id)).delete();return true}catch(e){toast('فشل الحذف: '+((e&&e.code)||e));return false}}
const saveProd=p=>dbSet('products',p.id,p);

// المستخدم "داخل" فقط لو إيميله متأكد
const authReady=new Promise(res=>{
 if(!FB_ON){res();return}
 auth.onAuthStateChanged(u=>{currentUser=u&&u.emailVerified?{email:(u.email||'').toLowerCase(),name:u.displayName||(u.email||'').split('@')[0]}:null;res();if(window.onAuthChange)window.onAuthChange()});
});
function session(){return currentUser}
function isAdmin(){let u=session();return !!u&&u.email===ADMIN_EMAIL}
const FBERR={'auth/email-already-in-use':'الإيميل ده مسجل قبل كده','auth/invalid-credential':'الإيميل أو كلمة السر غلط','auth/wrong-password':'الإيميل أو كلمة السر غلط','auth/user-not-found':'الإيميل أو كلمة السر غلط','auth/invalid-email':'اكتب إيميل صحيح','auth/weak-password':'كلمة السر ضعيفة','auth/too-many-requests':'محاولات كتير، استنى شوية وجرّب تاني','auth/network-request-failed':'مشكلة في الاتصال بالإنترنت','auth/requires-recent-login':'سجّل دخول من جديد وجرّب تاني'};
function fbMsg(e){return FBERR[e&&e.code]||('حصل خطأ: '+((e&&e.code)||e))}
function needFb(){if(!FB_ON){toast('لازم تحط إعدادات Firebase في ملف firebase-config.js الأول');return true}return false}

// ===== أدوات عامة =====
let tt;function toast(msg){let t=$('toast');if(!t)return;t.textContent=msg;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',2800)}
function stockOf(v){return v.stock==null?Infinity:v.stock}
function stockText(v){let n=stockOf(v);return n===Infinity?['','']:n<=0?['نفدت الكمية','none']:n<=5?['باقي '+n+' فقط','low']:['متوفر: '+n,'']}
function cartVariant(c){let p=products.find(x=>String(x.id)===String(c.key).split('|')[0]);return p&&p.variants.find(v=>v.label===c.variant)}
function applyStock(o,sign){o.items.forEach(c=>{let v=cartVariant(c);if(v&&v.stock!=null)v.stock=Math.max(0,v.stock+sign*c.qty)})}
function cartCount(){return cart.reduce((s,c)=>s+c.qty,0)}
function cartTotal(){return cart.reduce((s,c)=>s+c.price*c.qty,0)}
function waNumber(){return String(settings.whatsapp||STORE_WHATSAPP||'').replace(/\D/g,'')}
function updateBadge(){if($('cartCount'))$('cartCount').textContent=cartCount();if($('cartCount2'))$('cartCount2').textContent=cartCount()}
function headerView(){
 let u=session();
 if($('userBtn'))$('userBtn').textContent=u?'👤 '+u.name:'👤 تسجيل الدخول';
 if($('adminBtn'))$('adminBtn').style.display=isAdmin()?'':'none';
}
function qs(k){return new URLSearchParams(location.search).get(k)}

// ===== الصفحة الرئيسية =====
let section='topup';const inSec=p=>(p.type||'topup')===section;
const sel={};
function render(){
 let query=$('search').value.trim().toLowerCase(),filter=$('filter').value;
 let games=[...new Set(products.filter(inSec).map(p=>p.game))];
 $('tab-topup').classList.toggle('on',section==='topup');$('tab-game').classList.toggle('on',section==='game');$('tab-account').classList.toggle('on',section==='account');$('secTitle').textContent=section==='game'?'الألعاب المتاحة':section==='account'?'الحسابات المتاحة':'كروت الشحن المتاحة';
 if(filter!=='all'&&!games.includes(filter))filter='all';
 $('filter').innerHTML='<option value="all">كل الألعاب</option>'+games.map(g=>`<option ${filter===g?'selected':''} value="${esc(g)}">${esc(g)}</option>`).join('');
 $('catrow').innerHTML=['all',...games].map(g=>`<button class="chip ${filter===g?'on':''}" data-g="${esc(g)}" onclick="setFilter(this.dataset.g)">${g==='all'?'الكل':esc(g)}</button>`).join('');
 let shown=products.filter(p=>inSec(p)&&p.variants.length&&(filter==='all'||p.game===filter)&&(p.game.toLowerCase().includes(query)||p.name.toLowerCase().includes(query)));
 let so=$('sort')?$('sort').value:'new',minP=p=>Math.min(...p.variants.map(v=>Number(v.price)));
 if(so==='low')shown=[...shown].sort((x,y)=>minP(x)-minP(y));else if(so==='high')shown=[...shown].sort((x,y)=>minP(y)-minP(x));
 if($('resCount'))$('resCount').textContent='عرض '+shown.length+' منتج';
 let wn=waNumber(),wl=wn?'https://wa.me/'+wn:'#';['waSupport','waFoot'].forEach(i=>{if($(i)){$(i).href=wl;$(i).onclick=wn?null:(e=>{e.preventDefault();toast('رقم الواتساب لسه ما اتحددش')})}});
 $('products').innerHTML=shown.map(p=>`<article class="card">${p.variants.every(v=>stockOf(v)<=0)?'<span class="badge out">نفدت الكمية</span>':p.variants.length>1?'<span class="badge">عدة فئات</span>':''}${p.image?`<img class="gameicon" src="${p.image}" alt="${esc(p.name)}">`:`<div class="gameicon ph" style="background:${gStyle(p.game)[1]}"><span style="font-size:46px">${gStyle(p.game)[0]}</span></div>`}<span class="tag">${esc(p.game)}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc||p.game)}</p><div class="pick">اختر الكمية</div><div class="chips">${p.variants.map((v,i)=>`<button class="chip ${i===selIdx(p)?'on':''} ${stockOf(v)<=0?'out':''}" onclick="pickVariant(${p.id},${i})">${esc(v.label)}</button>`).join('')}</div><div class="price" id="price-${p.id}">${p.variants[selIdx(p)].price} ج.م</div>${(()=>{let t=stockText(p.variants[selIdx(p)]);return t[0]?`<div class="stk ${t[1]}">${t[0]}</div>`:''})()}<button class="primary" ${stockOf(p.variants[selIdx(p)])<=0?'disabled':''} onclick="addToCart(${p.id})">${stockOf(p.variants[selIdx(p)])<=0?'نفدت الكمية':'أضف للسلة'}</button></article>`).join('')||'<p class="empty">مفيش منتجات مطابقة حاليًا.</p>';
}
function setSection(x){section=x;$('filter').value='all';$('search').value='';render()}
function setFilter(g){$('filter').value=g;render()}
function gStyle(n){n=String(n).toLowerCase();const m=[['roblox','🧱','#e6e6f5'],['pubg','🎯','#ffe9d6'],['free fire','🔥','#ffe0e0'],['valorant','⚔️','#ffdfe6'],['fortnite','🪂','#e8dcff'],['call of duty','🪖','#e3ecff'],['playstation','🎮','#dcecff'],['steam','💨','#dff3ee']];for(const x of m)if(n.includes(x[0]))return[x[1],x[2]];return['🎮','#f1edff']}
function selIdx(p){let i=sel[p.id]||0;return i<p.variants.length?i:0}
function pickVariant(id,i){sel[id]=i;render()}
function addToCart(id){
 let p=products.find(x=>x.id===id),v=p.variants[selIdx(p)],key=id+'|'+v.label;
 let ex=cart.find(c=>c.key===key);
 if((ex?ex.qty:0)+1>stockOf(v)){toast(stockOf(v)<=0?'نفدت الكمية':'المتاح بس '+stockOf(v));return}
 if(ex)ex.qty++;else cart.push({key,name:p.name,game:p.game,variant:v.label,price:Number(v.price),qty:1});
 persistCart();updateBadge();toast('اتضاف للسلة ✓')}

// ===== صفحة السلة =====
function payView(){$('instaBox').innerHTML='الدفع بيتم <b>عندما نتواصل معاك على الواتس</b>. اضغط تأكيد الطلب وهيتسجل عندنا، وهنكلمك لتأكيد التفاصيل وطريقة الدفع.'}
function cartView(){
 if(!cart.length){$('cartItems').innerHTML='<p class="empty">السلة فاضية. <a class="tlink" href="index.html">تصفح المنتجات</a></p>';$('cartTotal').textContent='';return}
 $('cartItems').innerHTML=cart.map((c,i)=>`<div class="cartline"><div><bdi>${esc(c.name)}</bdi><br><small><bdi>${esc(c.variant)}</bdi> — <bdi>${c.price} ج.م</bdi> للقطعة</small></div><div class="qty"><button onclick="chgQty(${i},1)">+</button><b>${c.qty}</b><button onclick="chgQty(${i},-1)">−</button></div><b>${c.price*c.qty} ج.م</b><button class="secondary danger" onclick="removeCart(${i})">حذف</button></div>`).join('');
 $('cartTotal').textContent='الإجمالي المبدئي: '+cartTotal()+' ج.م'}
function chgQty(i,d){let v=cartVariant(cart[i]);if(d>0&&v&&cart[i].qty+1>stockOf(v)){toast('المتاح بس '+stockOf(v));return}cart[i].qty+=d;if(cart[i].qty<1)cart.splice(i,1);persistCart();updateBadge();cartView();payView()}
function removeCart(i){cart.splice(i,1);persistCart();updateBadge();cartView();payView()}
function validPhone(s){let d=s.replace(/[\s\-+()]/g,'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));return /^\d{10,15}$/.test(d)}
async function submitOrder(){
 if(!cart.length){toast('ضيف منتج للسلة الأول');return}
 if(!session()){toast('سجّل حساب أو ادخل الأول عشان تكمل الطلب');setTimeout(()=>location.href='login.html?mode=register&next=cart.html',900);return}
 let name=$('customerName').value.trim(),contact=$('customerContact').value.trim();
 if(!$('termsOk').checked){toast('لازم توافق على الشروط والأحكام الأول');return}
 if(!name){toast('يرجى كتابة الاسم');$('customerName').focus();return}
 if(!contact||!validPhone(contact)){toast('اكتب رقم واتساب صحيح');$('customerContact').focus();return}
 for(const c of cart){let v=cartVariant(c);if(!v){toast('المنتج '+c.name+' لم يعد متاحًا');return}if(c.qty>stockOf(v)){toast('المتاح من '+c.name+' ('+c.variant+') بس '+stockOf(v));return}}
 let order={id:'M-'+Date.now().toString().slice(-6),items:cart.map(c=>({...c})),total:cartTotal(),name,contact,email:session()?session().email:'',notes:$('notes').value.trim(),payment:'عند التواصل على الواتس',terms:true,status:'طلب جديد',stockApplied:false,ts:Date.now(),date:new Date().toLocaleString('ar-EG')};
 if(!await dbSet('orders',order.id,order))return;orders.unshift(order);
 cart=[];persistCart();updateBadge();
 alert('تم تسجيل طلبك: '+order.id+'\nحالة الطلب: طلب جديد.\nهنتواصل معاك على واتساب لتأكيد التفاصيل والدفع.');
 location.href='login.html'}

// ===== صفحة تسجيل الدخول / الحساب =====
let mode='login';
const COMMON=['12345678','123456789','1234567890','password','password1','qwerty123','11111111','00000000','abcd1234','iloveyou','12341234','admin1234'];
const WEAKMSG='كلمة السر ضعيفة — استخدم 8 حروف على الأقل مع خليط من الحروف والأرقام';
function pwStrength(pw){
 if(!pw)return{level:0,label:''};
 let c=[/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z0-9]/].filter(r=>r.test(pw)).length;
 if(pw.length<8||c<2||COMMON.includes(pw.toLowerCase())||/^(.)\1+$/.test(pw))return{level:1,label:'ضعيفة'};
 if(pw.length>=10&&c>=3)return{level:3,label:'قوية'};
 return{level:2,label:'متوسطة'}}
function showMeter(inp,m){let r=pwStrength($(inp).value);$(m).className='meter l'+r.level;$(m+'L').className='mlabel l'+r.level;$(m+'L').textContent=r.label?'قوة كلمة السر: '+r.label:''}
function togglePw(id,btn){let i=$(id),show=i.type==='password';i.type=show?'text':'password';btn.textContent=show?'🙈':'👁️'}
function hidePw(id){let i=$(id);i.type='password';i.nextElementSibling.textContent='👁️'}
function authMode(m){$('aMeterBox').style.display=m==='register'?'block':'none';$('aPass').autocomplete=m==='register'?'new-password':'current-password';mode=m;$('regName').style.display=m==='register'?'block':'none';$('regTerms').style.display=m==='register'?'block':'none';$('authGo').textContent=m==='register'?'إنشاء الحساب':'دخول';$('authTitle').textContent=m==='register'?'حساب جديد':'تسجيل الدخول'}
function stepsHtml(o){if(o.status==='ملغي')return'<div class="small" style="flex-basis:100%;color:#e11d48">الطلب ملغي</div>';const L={'طلب جديد':0,'مراجعة الطلب':0,'بانتظار الدفع':1,'تم الدفع':1,'تم التنفيذ':2}[o.status]||0;return'<div class="steps">'+['تم الاستلام','الدفع','التسليم'].map((t,i)=>'<div class="st '+(i<=L?'d':'')+'">'+t+'</div>').join('')+'</div>'}
function authView(){
 let u=session();headerView();
 $('authGuest').style.display=u?'none':'block';$('authUser').style.display=u?'block':'none';
 if(u){$('authTitle').textContent='حسابي';$('authHello').innerHTML='أهلًا <b>'+esc(u.name)+'</b><br><small><bdi>'+esc(u.email)+'</bdi></small>';
  $('adminLink').style.display=isAdmin()?'inline-block':'none';
  let mine=orders.filter(o=>o.email===u.email);
  $('myOrders').innerHTML=mine.map(o=>`<div class="cartline"><div><b>${esc(o.id)}</b><br><small>${esc(o.date)}</small></div><div>${o.total} ج.م</div><span class="pill">${esc(o.status)}</span>${stepsHtml(o)}</div>`).join('')||'<p class="empty">لسه ما عملتش طلبات.</p>'}
 else authMode(mode)}
async function authSubmit(){
 if(needFb())return;
 let email=$('aEmail').value.trim().toLowerCase(),pw=$('aPass').value,name=$('aName').value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast('اكتب إيميل صحيح');return} if(mode==='register'&&!/^[a-z0-9._%+-]+@gmail\.com$/.test(email)){toast('التسجيل بإيميل @gmail.com بس');return}
 if(!pw){toast('اكتب كلمة السر');return}
 $('authGo').disabled=true;
 try{
  if(mode==='register'){
   if(pwStrength(pw).level<2){toast(WEAKMSG);return}
   if(!name){toast('اكتب اسمك');return}
   let cred=await auth.createUserWithEmailAndPassword(email,pw);
   await cred.user.updateProfile({displayName:name});
   await cred.user.sendEmailVerification();
   await auth.signOut();
   verifyNotice(email,'تم إنشاء الحساب. بعتنا رابط تأكيد على <b dir="ltr">'+esc(email)+'</b> — افتح الإيميل واضغط على الرابط (شوف الـ Spam كمان)، وبعدها سجّل دخول.');
   mode='login';authMode('login');return}
  let cred=await auth.signInWithEmailAndPassword(email,pw);
  if(!cred.user.emailVerified){
   try{await cred.user.sendEmailVerification()}catch(e){}
   await auth.signOut();
   verifyNotice(email,'الإيميل ده لسه ما اتأكدش. بعتنا لك رابط تأكيد جديد على <b dir="ltr">'+esc(email)+'</b> — اضغط عليه وبعدها سجّل دخول.');return}
 }catch(e){toast(fbMsg(e));return}
 finally{$('authGo').disabled=false}
 await authReady;await new Promise(r=>setTimeout(r,300));
 $('aPass').value='';hidePw('aPass');showMeter('aPass','aMeter');
 let next=qs('next');
 if(next&&/^[a-z]+\.html$/.test(next)){toast('تم تسجيل الدخول ✓');setTimeout(()=>location.href=next,500);return}
 authView();toast('تم تسجيل الدخول ✓')}
function verifyNotice(email,html){let n=$('verifyBox');n.innerHTML=html;n.style.display='block'}
async function forgotPw(){
 if(needFb())return;
 let email=$('aEmail').value.trim().toLowerCase();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast('اكتب إيميلك في الخانة الأول');return}
 try{await auth.sendPasswordResetEmail(email);toast('لو الإيميل مسجل، بعتنا رابط تغيير كلمة السر')}catch(e){toast(fbMsg(e))}}
async function logout(){if(auth)await auth.signOut();await new Promise(r=>setTimeout(r,200));authView();toast('تم تسجيل الخروج')}

// ===== صفحة الإدارة =====
function adminInit(){
 headerView();
 if(!isAdmin()){$('adminDenied').style.display='block';$('adminArea').style.display='none';return}
 $('adminDenied').style.display='none';$('adminArea').style.display='block';
 renderAdminProducts();renderAdminOrders();$('setWa').value=settings.whatsapp||''}
function showAdminTab(t){['productsTab','ordersTab','accountsTab','storyTab','settingsTab'].forEach(x=>$(x).style.display=x===t?'block':'none');if(t==='accountsTab')renderAccounts();if(t==='storyTab')renderStory()}
function renderAccounts(){
 $('adminAccounts').innerHTML='<div class="notice">الحسابات بتتخزن عند Firebase مش في المتصفح. شوفها وامسحها من <b>Firebase Console ← Authentication ← Users</b>. الطلبات هنا بتظهر لكل إيميل أكمل طلب.</div>'+[...new Set(orders.map(o=>o.email).filter(Boolean))].map(e=>{let mine=orders.filter(o=>o.email===e);return `<div class="box" style="margin:10px 0"><b><bdi>${esc(e)}</bdi></b> ${e===ADMIN_EMAIL?'<span class="pill">أدمن</span>':''}<p class="small" style="margin:0">عدد الطلبات: <b>${mine.length}</b> • الإجمالي: <b>${mine.reduce((n,o)=>n+o.total,0)} ج.م</b></p></div>`}).join('')}
function renderStats(){
 let rev=orders.filter(o=>o.status==='تم الدفع'||o.status==='تم التنفيذ').reduce((s,o)=>s+o.total,0);
 $('stats').innerHTML=`<div class="stat"><b>${products.length}</b>منتج</div><div class="stat"><b>${orders.length}</b>طلب</div><div class="stat"><b>${orders.filter(o=>o.status==='طلب جديد').length}</b>طلب جديد</div><div class="stat"><b>${rev}</b>إيراد (ج.م)</div><div class="stat"><b>${products.reduce((n,p)=>n+p.variants.filter(v=>v.stock!=null&&v.stock<=3).length,0)}</b>مخزون منخفض</div>`}
function shrink(file,cb){
 let r=new FileReader();r.onload=()=>{let img=new Image();img.onload=()=>{let m=500,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);cb(c.toDataURL('image/webp',.82))};img.onerror=()=>cb('');img.src=r.result};r.readAsDataURL(file)}
function addProduct(){
 let game=$('newGame').value.trim(),name=$('newName').value.trim(),variant=$('newVariant').value.trim(),price=Number($('newPrice').value),stRaw=$('newStock').value.trim(),stock=stRaw===''?null:Math.max(0,parseInt(stRaw)||0),file=$('newImage').files[0],type=$('newType').value;
 if(!game||!name||!variant||!(price>=1)){toast('املأ بيانات المنتج بشكل صحيح');return}
 const save=async image=>{
  let existing=products.find(p=>(p.type||'topup')===type&&p.game.toLowerCase()===game.toLowerCase()&&p.name.toLowerCase()===name.toLowerCase());
  let snapshot=JSON.stringify(products),target;
  if(existing){existing.variants.push({label:variant,price,stock});if(image&&!existing.image)existing.image=image;target=existing}
  else products.push(target={id:Date.now(),type,game,name,image:image||'',desc:type==='game'?'لعبة مدفوعة':type==='account'?'حساب جاهز':'كارت رقمي',variants:[{label:variant,price,stock}]});
  if(!await saveProd(target)){products=JSON.parse(snapshot);return}
  renderAdminProducts();['newGame','newName','newVariant','newPrice','newStock'].forEach(id=>$(id).value='');$('newImage').value='';toast(existing?'تمت إضافة الفئة للمنتج الموجود':'تم إضافة المنتج')};
 file?shrink(file,save):save('')}
function renderAdminProducts(){
 renderStats();
 $('adminProducts').innerHTML=products.map(p=>`<div class="box" style="margin:10px 0"><div style="display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div style="display:flex;gap:10px;align-items:center">${p.image?`<img src="${p.image}" style="width:64px;height:64px;object-fit:contain;border-radius:10px;background:#f1e8ff">`:''}<b><bdi>${esc(p.game)} — ${esc(p.name)}</bdi></b> <span class="pill">${{game:'شراء لعبة',account:'حساب'}[p.type]||'شحن'}</span></div><button class="secondary danger" onclick="deleteProduct(${p.id})">حذف المنتج</button></div>${p.variants.map((v,i)=>`<div class="vrow"><span><bdi>${esc(v.label)}</bdi> : <b><bdi>${v.price} ج.م</bdi></b> • المخزون: <b>${v.stock==null?'∞':v.stock}</b></span><button class="secondary" onclick="editPrice(${p.id},${i})">✎ السعر</button><button class="secondary" onclick="editStock(${p.id},${i})">✎ المخزون</button><button class="secondary danger" onclick="delVariant(${p.id},${i})">✕</button></div>`).join('')}<div class="addv adminform"><input id="vl-${p.id}" placeholder="فئة جديدة"><input id="vp-${p.id}" type="number" min="1" placeholder="السعر"><input id="vs-${p.id}" type="number" min="0" placeholder="المخزون"><button class="secondary" onclick="addVariant(${p.id})">+ فئة</button></div></div>`).join('')||'<p class="empty">لا توجد منتجات.</p>'}
function editPrice(id,i){let p=products.find(x=>x.id===id),n=Number(prompt('السعر الجديد (ج.م):',p.variants[i].price));if(n>=1){p.variants[i].price=n;saveProd(p);renderAdminProducts();toast('تم تحديث السعر')}}
function delVariant(id,i){let p=products.find(x=>x.id===id);if(!confirm('حذف الفئة؟'))return;p.variants.splice(i,1);if(!p.variants.length){products=products.filter(x=>x.id!==id);dbDel('products',id)}else saveProd(p);renderAdminProducts()}
function editStock(id,i){let v=products.find(x=>x.id===id).variants[i],r=prompt('المخزون الجديد (فاضي = بلا حدود):',v.stock==null?'':v.stock);if(r===null)return;r=r.trim();v.stock=r===''?null:Math.max(0,parseInt(r)||0);saveProd(products.find(x=>x.variants.includes(v)));renderAdminProducts();toast('تم تحديث المخزون')}
function addVariant(id){let l=$('vl-'+id).value.trim(),pr=Number($('vp-'+id).value),sr=$('vs-'+id).value.trim(),sk=sr===''?null:Math.max(0,parseInt(sr)||0);if(!l||!(pr>=1)){toast('اكتب الفئة والسعر');return}{let p=products.find(x=>x.id===id);p.variants.push({label:l,price:pr,stock:sk});saveProd(p)}renderAdminProducts();toast('تمت إضافة الفئة')}
function deleteProduct(id){if(!confirm('حذف المنتج؟'))return;products=products.filter(p=>p.id!==id);dbDel('products',id);renderAdminProducts()}
const STATUSES=['طلب جديد','مراجعة الطلب','بانتظار الدفع','تم الدفع','تم التنفيذ','ملغي'];
function waLink(o){let n=o.contact.replace(/[\s\-+()]/g,'');if(n.startsWith('0'))n='20'+n.slice(1);return 'https://wa.me/'+n+'?text='+encodeURIComponent('أهلًا '+o.name+'، بخصوص طلبك '+o.id+' من Maro Store')}
function renderAdminOrders(){
 renderStats();
 $('adminOrders').innerHTML=orders.map(o=>`<div class="box" style="margin:10px 0"><b>${esc(o.id)}</b> — ${esc(o.date)}<p>العميل: ${esc(o.name)} • التواصل: ${esc(o.contact)}${o.email?' • <bdi>'+esc(o.email)+'</bdi>':''}</p><p>الطلب: ${o.items.map(i=>'<bdi>'+esc(i.name)+' / '+esc(i.variant)+'</bdi> × '+(i.qty||1)).join('، ')}</p><b>الإجمالي المبدئي: ${o.total} جنيه</b><p>ملاحظات: ${esc(o.notes||'—')}</p><label>حالة الطلب</label><div class="adminform"><select onchange="updateStatus('${o.id}',this.value)">${STATUSES.map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><a class="wa" target="_blank" rel="noopener" href="${waLink(o)}">💬 تواصل واتساب</a><button class="secondary danger" onclick="deleteOrder('${o.id}')">حذف الطلب</button></div></div>`).join('')||'<p class="empty">لا توجد طلبات بعد.</p>'}
async function syncStock(o,st){
 let want=st!=='ملغي'&&st!=='طلب جديد';
 if(want&&!o.stockApplied){applyStock(o,-1);o.stockApplied=true}
 else if(!want&&o.stockApplied){applyStock(o,1);o.stockApplied=false}
 for(const p of products)if(o.items.some(c=>String(c.key).split('|')[0]===String(p.id)))await saveProd(p)}
async function updateStatus(id,st){let o=orders.find(x=>x.id===id);if(o){await syncStock(o,st);o.status=st;if(await dbSet('orders',o.id,o)){renderAdminProducts();toast('تم تحديث حالة الطلب')}}}
async function deleteOrder(id){if(!confirm('حذف الطلب؟'))return;let o=orders.find(x=>x.id===id);if(o)await syncStock(o,'ملغي');orders=orders.filter(x=>x.id!==id);await dbDel('orders',id);renderAdminOrders()}
async function saveSettings(){let w=$('setWa').value.replace(/[\s+\-]/g,'');if(w&&!/^\d{10,15}$/.test(w)){toast('رقم غير صحيح');return}settings.whatsapp=w;if(await dbSet('settings','main',settings))toast('تم حفظ الإعدادات')}
async function changePassword(){
 if(!isAdmin()||!auth.currentUser){toast('غير مصرّح');return}
 let o=$('pwOld').value,n=$('pwNew').value,n2=$('pwNew2').value;
 if(pwStrength(n).level<2){toast(WEAKMSG);return}
 if(n!==n2){toast('التأكيد مش مطابق');return}
 try{
  let u=auth.currentUser;
  await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,o));
  await u.updatePassword(n);
 }catch(e){toast(e&&e.code==='auth/invalid-credential'||e.code==='auth/wrong-password'?'كلمة السر الحالية غلط':fbMsg(e));return}
 ['pwOld','pwNew','pwNew2'].forEach(id=>{$(id).value='';hidePw(id)});showMeter('pwNew','nMeter');toast('تم تغيير كلمة السر ✓')}

// ===== تشغيل الصفحة =====
document.addEventListener('DOMContentLoaded',async()=>{
 updateBadge();
 const page=document.body.dataset.page;
 if(page==='home')render();
 await authReady;
 await loadData();
 if(page==='home')render();
 headerView();
 if(page==='cart'){cartView();payView();let u=session();if(u&&!$('customerName').value)$('customerName').value=u.name}
 if(page==='login'){let m=qs('mode');if(m==='register')mode='register';authView();if(!FB_ON)verifyNotice('','⚠️ Firebase لسه مش متفعّل — حط إعداداتك في ملف firebase-config.js عشان التسجيل والدخول يشتغلوا.')}
 if(page==='admin')adminInit();
});

// ===== رحلة المستخدم (للإدارة فقط) =====
function renderStory(){
 let n=s=>orders.filter(o=>o.status===s).length,total=orders.length;
 let steps=[
  ['🌐','يدخل الموقع ويتصفح','يشوف الأقسام (شحن الألعاب / شراء الألعاب / حسابات) ويختار اللعبة من الفلاتر أو البحث.',''],
  ['🛒','يختار الفئة ويضيفها للسلة','يختار الفئة المناسبة ويضغط "أضف للسلة" ويعدّل الكمية لو عايز.',''],
  ['👤','يسجّل دخول أو ينشئ حساب','لازم حساب بإيميل متأكد قبل ما يكمّل الطلب.',''],
  ['📝','يكتب بياناته','الاسم + رقم الواتساب + ملاحظات (زي ID اللاعب) ويوافق على الشروط.',''],
  ['✅','يضغط "تأكيد الطلب"','الطلب بيتسجل في الموقع فورًا بحالة "طلب جديد" من غير ما يتنقل لواتساب.','إجمالي الطلبات: '+total],
  ['💬','أنت تتواصل معاه على واتساب','من تاب "الطلبات" اضغط "تواصل واتساب" وتتفقوا على التفاصيل وطريقة الدفع.','طلبات جديدة منتظرة: '+n('طلب جديد')],
  ['📦','تسلّمه الكارت وتقفل الطلب','بعد الدفع غيّر حالة الطلب لحد التسليم.','']
 ];
 $('storyBox').innerHTML=steps.map((s,i)=>`<div class="stp"><div class="num">${i+1}</div><div class="body"><b>${s[0]} ${s[1]}</b><p>${s[2]}</p>${s[3]?'<span class="pill">'+s[3]+'</span>':''}</div></div>`).join('')}
