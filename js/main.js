import {inheritDynasty} from './dynasty.js?v=round3-final';
import {endLife} from './systems.js?v=round3-final';
import {renderSystems,renderGallery} from './systems-ui.js?v=round3-final';
import {rollBirthData,advance,choose,choices,effectText,labels,renderEncounters} from './engine.js?v=round5';
import {saveGame,loadSavedGame} from './storage.js?v=round3-final';
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state=null;let replacing=false;
const notify=t=>{$('#notice').textContent=t;};
function persist(){if(state?.hp<=0&&!state.dead)endLife(state);if(!saveGame(state))notify('Không thể lưu: trình duyệt chặn bộ nhớ hoặc hết dung lượng.');}
function render(){const has=!!state;$('#lobby').classList.toggle('hidden',has);$('#game').classList.toggle('hidden',!has);$('#save').disabled=!has;$('#new').classList.toggle('hidden',!has);renderGallery();$('#gallery').hidden=!has;if(!has)return;const s=state;$('#person').innerHTML='<div class="portrait"><img class="face" alt="Dung nhan nhân vật" src="./assets/portraits/clean-'+(s.gender==='Nam'?'m':'f')+'-'+String(s.portrait||1).padStart(2,'0')+'.png"></div><span class="eyebrow">Một kiếp nhân sinh</span><h2>'+esc(s.name)+'</h2><div class="status-line"><span class="age">'+s.age+'</span><span class="muted">tuổi · Năm '+s.year+'</span></div><div class="badges"><span class="badge">'+esc(s.bg.tier)+'</span><span class="badge">'+s.gender+'</span></div><p class="fine">'+esc(s.bg.name)+'<br>Quê: '+esc(s.home.name)+'</p><p class="fine muted">'+esc(s.talent?'✨ '+s.talent.name+' · '+s.talent.desc:'Không có thiên phú bẩm sinh — cần cù bù đắp.')+(s.art?'<br>Năng khiếu: '+esc(s.art):'')+'</p><div class="stats">'+Object.entries(labels).filter(([k])=>k!=='money').map(([k,v])=>'<div class="stat"><label><span>'+v+'</span><b>'+s[k]+'</b></label><div class="track"><div class="fill" style="width:'+s[k]+'%"></div></div></div>').join('')+'</div><div class="money"><span>Tài sản · đồng</span><strong>'+s.money.toLocaleString('vi-VN')+'</strong></div>';
$('#world').innerHTML='<span class="world-icon">'+s.phase.icon+'</span><div><span class="eyebrow">Thế sự · '+esc(s.phase.name)+'</span><div class="fine muted">'+esc(s.phase.desc)+'</div></div>';
$('#next').disabled=s.dead||!!s.pending||!!s.family.event||!!s.politics.event||s.rebellion.event!=null;
const event=s.pending?.event;
$('#story').innerHTML=s.dead?'<div class="end"><span class="eyebrow">Hồi kết một đời</span><h2>'+esc(s.ending?.title||'Phù sinh như mộng')+'</h2><p class="fine">'+esc(s.ending?.rule||'')+'</p><p>'+esc(s.name)+' đã đi qua '+s.age+' mùa xuân.</p><p class="muted">Danh vọng '+s.fam+' · Đức hạnh '+s.vir+' · Tài sản '+s.money.toLocaleString('vi-VN')+' đồng.</p><button id="again" class="primary">Luân hồi · Một đời mới</button></div>':'<span class="eyebrow">'+(event?'Biến cố · '+s.age+' tuổi':'Nhân sinh · Dòng thời gian')+'</span><h2>'+esc(event?event[0]:s.age===0?'Tiếng khóc chào đời':'Một năm đã qua')+'</h2><p class="story">'+esc(event?event[1]:s.age===0?s.bg.desc+' '+s.home.desc:'Lựa chọn đã được ghi vào niên ký. Hãy nghỉ ngơi trước một ngã rẽ mới.')+'</p><div class="choices">'+choices(s).map((a,i)=>'<button class="choice" data-choice="'+i+'" '+(s.money+(a.money||0)<0?'disabled':'')+'>'+esc(a.label)+'<small>'+esc(effectText(a))+(s.money+(a.money||0)<0?' · Không đủ tiền':'')+'</small></button>').join('')+'</div>';
$('#story').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{choose(state,Number(b.dataset.choice));persist();render();notify('Hệ quả đã được ghi nhận.');});$('#again')?.addEventListener('click',newLife);
renderEncounters(s);
renderSystems(s,()=>{persist();render();notify('Hoạt động đã ghi nhận và tự lưu.');});
if(s.dead&&s.family.children.some(c=>c.age>=18)){let b=document.createElement('button');b.textContent='Kế nghiệp · nhập vai người con trưởng thành';b.id='inherit';b.onclick=()=>{persist();state=inheritDynasty(s,rollBirthData('Kế nghiệp'));persist();render();};$('#story').append(b);}
$('#journal').innerHTML=s.log.map(x=>'<div class="entry"><b>'+x.age+' TUỔI</b>'+esc(x.text)+'</div>').join('');
}
function newLife(){if(!state){return;}if(state.dead){state=null;replacing=false;render();notify('Sẵn sàng cho đời mới. Họa quyển được giữ lại.');$('#name').focus();return;}if(!replacing){replacing=true;notify('Bấm Đời mới lần nữa để xác nhận. Bản lưu cũ được giữ đến khi tạo nhân vật mới.');return;}state=null;replacing=false;render();notify('Sẵn sàng nhập thế. Có thể Tải lại để trở về bản lưu cũ.');$('#name').focus();}
$('#birth').onsubmit=e=>{e.preventDefault();let name=$('#name').value.trim().replace(/\s+/g,' ');if(name.length<2||name.length>40){notify('Nhập tên từ 2 đến 40 ký tự.');return;}state=rollBirthData(name);persist();render();notify('Đã nhập thế. Lưu local luôn bật; đăng nhập để sao lưu cloud.');};
$('#next').onclick=()=>{advance(state);persist();render();notify(state.dead?'Một đời đã khép lại.':'Hãy chọn cách đối diện biến cố trước khi qua năm mới.');};
$('#save').onclick=()=>notify(saveGame(state)?'Đã lưu nhân vật, tuổi, chỉ số và biến cố đang chờ.':'Không thể lưu trong trình duyệt này.');
$('#load').onclick=()=>{const loaded=loadSavedGame();if(!loaded){notify('Không có bản lưu schema 3 hợp lệ (save vòng 1/2 hoặc hỏng được bỏ qua; chọn Đời mới). Chọn Đời mới để nhập thế.');return;}state=loaded;replacing=false;render();notify('Đã tải bản lưu · '+state.age+' tuổi.');};
$('#new').onclick=newLife;
render();
window.addEventListener('btps-cloud-loaded',()=>{const s=loadSavedGame();if(s){state=s;replacing=false;}render();});
import('./firebase-backend.js?v=round4').then(b=>{b.mountOnline();document.querySelector('#save').addEventListener('click',()=>b.flushCloud().catch(()=>{}));}).catch(()=>{const p=document.createElement('p');p.className='fine';p.textContent='Trực tuyến tạm không khả dụng; vẫn chơi và lưu local bình thường.';document.querySelector('main').append(p);});

window.addEventListener('btps-sync-lock',e=>{document.querySelector('#game').inert=!!e.detail;document.querySelector('#lobby').inert=!!e.detail;});
