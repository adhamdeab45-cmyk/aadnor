(function(){
const API='https://adnor-api.onrender.com';
const labels={games:'صدارة الألعاب',lottery:'صدارة اليانصيب'};
const style=document.createElement('style');
style.textContent='.adn-board{direction:rtl;background:linear-gradient(145deg,#102441,#071426);color:#eef4ff;border:1px solid #6f5d32;border-radius:20px;padding:18px;margin:16px 0;font-family:system-ui,Tahoma,sans-serif}.adn-board h2,.adn-board h3{color:#ffdc81;margin:0 0 10px}.adn-board-row{display:flex;align-items:center;gap:12px;padding:10px;border-bottom:1px solid #ffffff20}.adn-board-row small{margin-inline-start:auto;direction:ltr;color:#b4c6e0}.adn-board button{background:#243b59;color:white;border:1px solid #b99a53;border-radius:10px;padding:8px 14px;cursor:pointer}.adn-board button[aria-pressed=true]{background:#ffdc81;color:#182234}.adn-board p{color:#b8c9df;font-size:13px}';
document.head.append(style);
const hosts=[...document.querySelectorAll('[data-adnor-leaderboard]')];
if(!hosts.length)return;
const node=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
let data=null;
function render(host,category){
  host.className='adn-board';host.replaceChildren(node('h2',labels[category]));
  if(!data){host.append(node('p','جارٍ تحميل قائمة الصدارة…'));return;}
  host.append(node('p','آخر 30 يومًا · '+(category==='games'?'حسب مجموع الجوائز المدفوعة في الألعاب':'حسب عدد مرات الفوز في السحوبات المنشورة')));
  const rows=data[category]||[];
  if(!rows.length)host.append(node('p','لا توجد نتائج مسجلة بعد.'));
  for(const row of rows){const line=node('div','');line.className='adn-board-row';line.append(node('b','#'+row.rank),node('span',row.name),node('small',row.id));host.append(line);}
  const picks=(data.featured||[]).filter(x=>x.category===category);
  if(picks.length){host.append(node('h3','تكريمات الإدارة'));for(const p of picks){const line=node('div','');line.className='adn-board-row';line.append(node('span',p.name+' · '+p.gift),node('small',p.id));host.append(line);}}
}
for(const h of hosts)render(h,h.dataset.adnorLeaderboard);
fetch(API+'/leaderboards',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{data=d;for(const h of hosts)render(h,h.dataset.adnorLeaderboard)}).catch(()=>{
  for(const h of hosts){h.replaceChildren(node('h2',labels[h.dataset.adnorLeaderboard]),node('p','تعذر تحميل الصدارة.'));const b=node('button','إعادة المحاولة');b.onclick=()=>location.reload();h.append(b);}
});
})();
