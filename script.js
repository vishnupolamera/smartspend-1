const $=id=>document.getElementById(id);
const money=n=>'₹'+Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const now=new Date(),month=iso(now).slice(0,7);
let supabase=null,user=null,items=[],budget=15000;
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2300)}
function setAuthMessage(s){$('authMessage').textContent=s}
function configured(){return window.SUPABASE_URL?.startsWith('https://')&&!window.SUPABASE_URL.includes('YOUR-PROJECT')&&window.SUPABASE_ANON_KEY&&!window.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE')}
function authUI(){
 const signed=!!user;$('authStatus').textContent=signed?'Connected':'Not signed in';$('authHeading').textContent=signed?`Signed in as ${user.email}`:'Sign in to sync your data';
 $('signInBtn').hidden=signed;$('signUpBtn').hidden=signed;$('signOutBtn').hidden=!signed;
 $('authEmail').hidden=signed;$('authPassword').hidden=signed;
}
async function loadData(){
 if(!user){items=[];budget=15000;render();return}
 const [tx,bg]=await Promise.all([
  supabase.from('transactions').select('*').order('transaction_date',{ascending:false}),
  supabase.from('budgets').select('monthly_limit').eq('user_id',user.id).maybeSingle()
 ]);
 if(tx.error)throw tx.error;if(bg.error)throw bg.error;
 items=(tx.data||[]).map(x=>({id:x.id,desc:x.description,amount:Number(x.amount),type:x.type,category:x.category,date:x.transaction_date,note:x.note||''}));
 budget=Number(bg.data?.monthly_limit||15000);render();
}
async function init(){
 if(!configured()){setAuthMessage('Setup required: paste your Supabase Project URL and anon/public key into config.js, then refresh.');authUI();render();return}
 supabase=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
 const {data:{session}}=await supabase.auth.getSession();user=session?.user||null;authUI();
 if(user){try{await loadData();setAuthMessage('Your transactions and budget are securely synced to your Supabase account.')}catch(e){setAuthMessage(e.message)}}
 supabase.auth.onAuthStateChange((_event,session)=>{user=session?.user||null;authUI();setTimeout(async()=>{try{await loadData()}catch(e){setAuthMessage(e.message)}},0)});
}
async function signIn(signup){
 if(!supabase){toast('Configure Supabase first');return}
 const email=$('authEmail').value.trim(),password=$('authPassword').value;
 if(!email||password.length<6){setAuthMessage('Enter a valid email and password (at least 6 characters).');return}
 const result=signup?await supabase.auth.signUp({email,password}):await supabase.auth.signInWithPassword({email,password});
 if(result.error){setAuthMessage(result.error.message);return}
 if(signup&&!result.data.session){setAuthMessage('Account created. Check your email to confirm, then sign in.');return}
 user=result.data.user;authUI();try{await loadData();setAuthMessage('Account connected. Your data will sync with Supabase.')}catch(e){setAuthMessage(e.message)}
}
$('signInBtn').onclick=()=>signIn(false);$('signUpBtn').onclick=()=>signIn(true);
$('signOutBtn').onclick=async()=>{await supabase.auth.signOut();user=null;items=[];authUI();render();setAuthMessage('Signed out.')};
function render(){
 const inc=items.filter(x=>x.type==='income').reduce((a,x)=>a+x.amount,0),exp=items.filter(x=>x.type==='expense').reduce((a,x)=>a+x.amount,0);
 $('balance').textContent=money(inc-exp);$('income').textContent=money(inc);$('expense').textContent=money(exp);
 const spent=items.filter(x=>x.type==='expense'&&x.date.startsWith(month)).reduce((a,x)=>a+x.amount,0),pct=budget?Math.round(spent/budget*100):0;
 $('budgetSpent').textContent=money(spent);$('budgetLimit').textContent='of '+money(budget);$('progressBar').style.width=Math.min(pct,100)+'%';$('budgetPercent').textContent=pct+'%';$('budgetMessage').textContent=pct>100?'You are over budget. Review your expenses.':pct>=80?'You are close to your monthly limit.':'You are within your monthly budget.';
 const months=[...new Set(items.map(x=>x.date.slice(0,7)))].sort().slice(-6);while(months.length<6){let d=new Date();d.setMonth(d.getMonth()-(5-months.length));let k=iso(d).slice(0,7);if(!months.includes(k))months.unshift(k)}
 const sums=months.map(mm=>({mm,inc:items.filter(x=>x.type==='income'&&x.date.startsWith(mm)).reduce((a,x)=>a+x.amount,0),exp:items.filter(x=>x.type==='expense'&&x.date.startsWith(mm)).reduce((a,x)=>a+x.amount,0)})),max=Math.max(1,...sums.flatMap(x=>[x.inc,x.exp]));
 $('chart').innerHTML=sums.map(x=>`<div class="month-group"><div class="bar income" title="Income ${money(x.inc)}" style="height:${x.inc/max*125}px"></div><div class="bar expense" title="Expenses ${money(x.exp)}" style="height:${x.exp/max*125}px"></div><small>${new Date(x.mm+'-01T00:00:00').toLocaleDateString('en',{month:'short'})}</small></div>`).join('');
 const q=$('search').value.toLowerCase(),type=$('typeFilter').value,cat=$('categoryFilter').value,list=items.filter(x=>(!q||(x.desc+' '+x.note+' '+x.category).toLowerCase().includes(q))&&(type==='all'||x.type===type)&&(!cat||x.category===cat)).sort((a,b)=>b.date.localeCompare(a.date));
 $('rows').innerHTML=list.map(x=>`<tr><td>${esc(x.desc)}${x.note?`<br><small style="color:#999;font-weight:400">${esc(x.note)}</small>`:''}</td><td>${esc(x.category)}</td><td>${new Date(x.date+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td><td><span class="pill ${x.type}">${x.type}</span></td><td class="amount ${x.type}">${x.type==='income'?'+':'−'}${money(x.amount)}</td><td><div class="actions"><button data-act="edit" data-id="${x.id}">Edit</button><button data-act="del" data-id="${x.id}">Delete</button></div></td></tr>`).join('');$('empty').hidden=!!list.length;
}
function openItem(x){if(!user){toast('Sign in to add transactions');return}$('form').reset();$('itemId').value=x?.id||'';$('formTitle').textContent=x?'Edit transaction':'Add transaction';$('desc').value=x?.desc||'';$('amount').value=x?.amount||'';$('type').value=x?.type||'expense';$('category').value=x?.category||'Food';$('date').value=x?.date||iso(now);$('note').value=x?.note||'';$('dialog').showModal()}
$('addBtn').onclick=()=>openItem();$('close').onclick=()=>$('dialog').close();$('dialog').addEventListener('click',e=>{if(e.target===$('dialog'))$('dialog').close()});
$('form').onsubmit=async e=>{e.preventDefault();if(!user)return;let id=$('itemId').value,payload={user_id:user.id,description:$('desc').value.trim(),amount:Number($('amount').value),type:$('type').value,category:$('category').value,transaction_date:$('date').value,note:$('note').value.trim()};if(!payload.description||payload.amount<=0){$('error').textContent='Enter a description and a valid amount.';return}
 let res=id?await supabase.from('transactions').update(payload).eq('id',id):await supabase.from('transactions').insert(payload);if(res.error){$('error').textContent=res.error.message;return}$('dialog').close();await loadData();toast(id?'Transaction updated':'Transaction saved to Supabase')};
$('rows').onclick=async e=>{let b=e.target.closest('button[data-act]');if(!b)return;let x=items.find(a=>a.id===b.dataset.id);if(!x)return;if(b.dataset.act==='edit')openItem(x);else if(confirm('Delete this transaction?')){let {error}=await supabase.from('transactions').delete().eq('id',x.id);if(error){toast(error.message);return}await loadData();toast('Transaction deleted')}};
['search','typeFilter','categoryFilter'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',render));
$('budgetBtn').onclick=()=>{if(!user){toast('Sign in to manage your budget');return}$('budgetInput').value=budget;$('budgetDialog').showModal()};$('budgetClose').onclick=()=>$('budgetDialog').close();
$('budgetForm').onsubmit=async e=>{e.preventDefault();let amount=Number($('budgetInput').value);if(!amount||amount<=0)return;let {error}=await supabase.from('budgets').upsert({user_id:user.id,monthly_limit:amount,updated_at:new Date().toISOString()});if(error){toast(error.message);return}budget=amount;render();$('budgetDialog').close();toast('Budget synced to Supabase')};
$('exportBtn').onclick=()=>{let data=[['Description','Amount','Type','Category','Date','Note'],...items.map(x=>[x.desc,x.amount,x.type,x.category,x.date,x.note])],csv=data.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv'})),a=document.createElement('a');a.href=url;a.download='smartspend-transactions.csv';a.click();URL.revokeObjectURL(url);toast('CSV downloaded')};
init();
