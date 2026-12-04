// 6B-11 D entry; UI U retained. Completion remains pending full production QA.
import {clock as M0,professionsQuarter as M1,politicsQuarter as M2,dynasty as M3,systems as M4,eventQueue as M5,engine as M6,storage as M7,officeUi as M8,dynastyUi as M9,systemsUi as M10} from './6b11-core.js?v=6b11-d1';
const queueLog=(...args)=>M5.queueLog(...args);
const queueBusy=(...args)=>M5.queueBusy(...args);
const describeQueue=(...args)=>M5.describeQueue(...args);
const resolveQueue=(...args)=>M5.resolveQueue(...args);
const resumeImmediate=M6.resumeImmediate;
const professionAct=M1.professionAct;
const mountOfficeUI=M8.mountOfficeUI;
const renderOfficeExtras=M8.renderOfficeExtras;
const triggerSiTu=M8.triggerSiTu;
const closeOfficeUI=M8.closeOfficeUI;
const getPeriodLabel=M0.getPeriodLabel;
const inheritClock=M0.inheritClock;
const inheritDynasty=M3.inheritDynasty;
const endLife=M4.endLife;
const renderSystems=M10.renderSystems;
const renderGallery=M10.renderGallery;
const rollBirthData=M6.rollBirthData;
const advance=M6.advance;
const choose=M6.choose;
const choices=M6.choices;
const effectText=M6.effectText;
const labels=M6.labels;
const renderEncounters=M6.renderEncounters;
const saveGame=M7.saveGame;
const loadSavedGame=M7.loadSavedGame;
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state=null;let replacing=false;
const notify=t=>{$('#notice').textContent=t;};
function persist(){if(state)resumeImmediate(state,{siTu:triggerSiTu});if(state?.hp<=0&&!state.dead&&!state.eventQueues?.modal)endLife(state);if(!saveGame(state))notify('Không thể lưu: trình duyệt chặn bộ nhớ hoặc hết dung lượng.');}
function bindProfessionButtons(){for(const el of document.querySelectorAll('#profession-host [onclick]')){const code=el.getAttribute('onclick'),m=code.match(/^window\.(\w+)\((?:'([^']*)')?\)$/);el.removeAttribute('onclick');if(m&&['farmAction','farmEvent','farmJournal','medicalPractice','medicalUpgrade','medicalJournal','ngheChooseSpec','ngheChooseBranch','ngheActivity','ngheJournal','tryPromote'].includes(m[1]))el.addEventListener('click',()=>{if(professionAct(state,m[1],m[2]===undefined?[]:[m[2]],(s,text,type='normal')=>queueLog(s,text,type))){persist();render();}});}}

// 6B-9 U — REBUILD presentation only. Source UI: inline-8 L2999-3089,
// study L3976-4019, career L4159+, modal L13437+. No engine mutations.
const uiOpen=new Map(),uiNotes=new Set();let uiObserver=null,uiBusy=false,uiLife=null,uiEncounterKey=null;
function presentGame(s){if(uiBusy)return;uiBusy=true;uiObserver?.disconnect();try{
 const q=x=>document.querySelector(x),make=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
 if(!q('#play-presentation-style')){const st=make('style');st.id='play-presentation-style';st.textContent='[hidden]{display:none!important}#systems{min-width:0}#systems .sys-head{margin-bottom:12px}#systems details{border:1px solid #80603e;border-radius:12px;margin:8px 0;padding:0 14px;min-width:0}#systems details>summary{padding:13px 0;cursor:pointer;font-weight:700;list-style-position:inside;font-size:1rem}#systems details[open]{padding-bottom:14px}#systems details:not([open]){background:rgba(245,208,97,.05)}#systems #dynasty{border:0;margin:12px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#systems #dynasty>details{margin:0}#systems #dynasty>details[open],#systems #dynasty>style{grid-column:1/-1}#story{min-height:0}.u-task-actions{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.u-task-actions button{flex:1 1 140px}#systems #dynasty>h2{display:none}#systems .u-task{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#systems .u-task p{margin:0;flex:1 1 140px}#systems .art{max-height:160px;object-fit:cover}#systems details p{overflow-wrap:anywhere}#build-info{font-size:.85rem;opacity:.85;margin:24px auto;max-width:1200px;padding:0 18px}#build-info summary{cursor:pointer}#build-info div{max-height:50vh;overflow:auto;overflow-wrap:anywhere}#build-info p{white-space:pre-wrap}#gallery-menu,#online-menu{min-width:0;margin:18px 0}#gallery-menu>summary,#online-menu>summary{padding:14px;cursor:pointer;border:1px solid #80603e;border-radius:12px;font-weight:700}#encounters{margin:0!important;padding:0!important;border:0!important;background:transparent!important;color:inherit!important}#encounters>details{border:1px solid #80603e;border-radius:12px;padding:12px 16px;margin:12px 0}#chance-note{padding:14px;border:1px solid #b88c38;border-radius:12px}#context-call{padding:12px 0;color:#f5d061}#systems button{white-space:normal;max-width:100%}#systems select{max-width:100%}@media(max-width:600px){#systems{padding:16px}#systems details{padding-left:10px;padding-right:10px}#person .portrait{max-height:230px;overflow:hidden}#person .face{object-fit:cover;width:100%}.u-task button{flex:0 1 auto}}';document.head.append(st);}
 let build=q('#build-info');if(!build){build=make('details');build.id='build-info';build.append(make('summary','Thông tin bản dựng'),make('div'));document.querySelector('main').append(build);}
 const archive=e=>{const t=e.textContent.trim();if(t)uiNotes.add(t);e.remove();};
 document.querySelectorAll('footer.footer').forEach(archive);
 const has=!!s;if(uiLife!==s?.lifeId){uiOpen.clear();uiLife=s?.lifeId||null;uiEncounterKey=s?.encounters?.history?.[0]?JSON.stringify(s.encounters.history[0]):null;}
 const wrap=(id,key,title)=>{const el=q(id);if(!el)return null;let d=el.parentElement;if(d.id!==key){d=make('details');d.id=key;d.append(make('summary',title));el.before(d);d.append(el);d.addEventListener('toggle',()=>uiOpen.set(key,d.open));}return d;};
 const gal=wrap('#gallery','gallery-menu','Họa quyển & tiền kiếp');if(gal){gal.hidden=!has;gal.open=!!uiOpen.get('gallery-menu');}
 const online=wrap('#online','online-menu','Lưu trữ & kết nối');if(online){online.open=has?!!uiOpen.get('online-menu'):true;const rank=online.querySelector('details:not(#online-menu)');if(rank)rank.open=!has;}
 if(!has){q('#chance-note')?.remove();q('#context-call')?.remove();return;}
 document.querySelectorAll('#person p,#dynasty p,#profession-host p,#gallery>p,#sys-body>p').forEach(e=>{if(/6B-|6A|rebuild|PARITY|bộ nối|chưa chuyển|chưa port|VERBATIM|Vòng 3:/i.test(e.textContent))archive(e);});
 q('#person .eyebrow').textContent='Một kiếp nhân sinh';
 const system=q('#systems');if(system){const head=system.querySelector('.sys-head .eyebrow');if(head)head.textContent='Việc trong kỳ';const intro=system.querySelector(':scope>p');if(intro)intro.textContent='Mỗi kỳ có một ngã rẽ. Hãy giải quyết chuyện đang chờ trước khi đi tiếp.';
 let salon=system.querySelector('#life-salon');if(!salon){const tabs=system.querySelector('.sys-tabs'),body=system.querySelector('#sys-body');if(tabs&&body){salon=make('details');salon.id='life-salon';salon.append(make('summary','Sinh hoạt & thương lộ'));tabs.before(salon);const rest=tabs.querySelector('[data-action="rest"]');if(rest){let a=make('div');a.className='u-task';a.append(make('p','Dành chút thời gian chăm sóc bản thân.'),rest);salon.before(a);}salon.append(tabs,body);salon.addEventListener('toggle',()=>uiOpen.set('life-salon',salon.open));salon.open=!!uiOpen.get('life-salon');}}
 if(salon&&(s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis))salon.open=true;
 const ds=[...system.querySelectorAll('#dynasty>details')],names=['Ngân sách gia đình',s.office?.path?'Quan trường & học vấn':'Học vấn & khoa cử','Gia môn','Nghề nghiệp','Thiên hạ & chính biến'];
 ds.forEach((d,i)=>{const key='path-'+i;if(!d.dataset.uKey){d.dataset.uKey=key;d.querySelector('summary').textContent=names[i]||'Việc trong đời';d.open=!!uiOpen.get(key);d.addEventListener('toggle',()=>uiOpen.set(key,d.open));}});
 let daily=system.querySelector('.u-task-actions');if(!daily){daily=make('div');daily.className='u-task-actions';daily.setAttribute('aria-label','Hành động trong kỳ');system.querySelector('#life-salon')?.before(daily);}for(const a of ['study','copy','virtue','train']){const b=system.querySelector('#dynasty [data-dyn="'+a+'"]');if(b)daily?.append(b);}
 const career=ds[3];if(career){career.hidden=s.age<15&&!s.career;if(s.career==='merchant')career.querySelector('summary').textContent='Nghề nghiệp · Thương';else if(s.career)career.querySelector('summary').textContent='Nghề nghiệp · '+({y:'Y',nong:'Nông',nghe:'Nghệ',si:'Sĩ'}[s.career]||'');}
 const ph=q('#profession-host');if(ph){const h=ph.querySelector('h3');if(h)h.textContent='Đường nghề';for(const p of ph.querySelectorAll('p'))if(p.textContent.startsWith('Bậc tiếp: {')){try{const r=JSON.parse(p.textContent.slice(10));p.textContent='Bậc tiếp: '+r.title+' · Trí tuệ '+r.reqInt+' · Danh vọng '+r.reqFam+' · Y thuật '+r.reqMed+' · Đã cứu '+r.reqSaved;}catch{}}}
 const targets=[];if(s.professions?.dialog||s.professions?.practice||s.career==='nong'&&s.farm.pending?.some(p=>p.dueTurn<=s.lifetimeTurns))targets.push([career,'Chuyện nghề đang chờ']);if(s.office?.event||s.office?.practice)targets.push([ds[1],'Công vụ đang chờ']);if(s.family?.event||s.kin?.pending?.length)targets.push([ds[2],'Gia môn có việc']);if(s.politics?.event||s.rebellion?.event!=null)targets.push([ds[4],'Thiên hạ có biến']);if(s.merchant?.market||s.merchant?.dialog||s.merchant?.crisis)targets.push([salon,'Thương lộ có việc']);
 let call=q('#context-call');if(!call){call=make('div');call.id='context-call';call.setAttribute('role','status');q('#story').after(call);}call.replaceChildren();for(const [d,t] of targets)if(d){d.hidden=false;d.open=true;let b=make('button',t+' →');b.type='button';b.onclick=()=>{d.open=true;d.scrollIntoView({block:'start',behavior:'smooth'});d.querySelector('button:not([disabled])')?.focus({preventScroll:true});};call.append(b);}call.hidden=!targets.length;
 }
 const enc=q('#encounters');if(enc){enc.hidden=!(s.encounters?.history?.length);const hist=enc.querySelector('details'),totals=hist?.previousElementSibling;for(const p of enc.querySelectorAll(':scope>p.fine'))archive(p);if(hist){hist.querySelector('summary').textContent='Duyên đã gặp';if(totals?.tagName==='P')hist.insertBefore(totals,hist.children[1]||null);enc.replaceChildren(hist);hist.open=!!uiOpen.get('encounters');hist.ontoggle=()=>uiOpen.set('encounters',hist.open);}const entry=s.encounters?.history?.[0],key=entry?JSON.stringify(entry):null;let note=q('#chance-note');if(key&&uiEncounterKey!==key){if(!note){note=make('p');note.id='chance-note';note.setAttribute('role','status');q('#story').after(note);}note.textContent='✨ '+entry.text;}else if(!entry||s.encounters?.lastRollPeriod!==s.periodIndex)note?.remove();uiEncounterKey=key;}
 for(const e of document.querySelectorAll('#journal .entry'))for(const t of [...e.childNodes])if(t.nodeType===3)t.textContent=t.textContent.replace(/Qua 4 quý nội bộ · Đầu năm\./g,'Một năm đã qua.').replace(/Qua 2 quý nội bộ · (Đầu|Giữa) năm\./g,'Nửa năm đã qua.');
 build.querySelector('div').replaceChildren(...[...uiNotes].map(t=>make('p',t)));document.querySelector('main').append(build);
 }finally{uiBusy=false;if(!uiObserver)uiObserver=new MutationObserver(()=>{bindProfessionButtons();presentGame(state);});uiObserver.observe(document.querySelector('main'),{childList:true,subtree:true});}}

function render(){if(state)resumeImmediate(state,{siTu:triggerSiTu});const has=!!state;$('#lobby').classList.toggle('hidden',has);$('#game').classList.toggle('hidden',!has);$('#save').disabled=!has;$('#new').classList.toggle('hidden',!has);renderGallery();$('#gallery').hidden=!has;if(!has){presentGame(null);return;}const s=state;$('#person').innerHTML='<div class="portrait"><img class="face" alt="Dung nhan nhân vật" src="./assets/portraits/clean-'+(s.gender==='Nam'?'m':'f')+'-'+String(s.portrait||1).padStart(2,'0')+'.png"></div><span class="eyebrow">Một kiếp nhân sinh · 6A</span><p class="fine muted">Nhịp quý gốc · Thu nhập nền và ngân sách hộ đã theo quý (6B-2). Thương nghiệp, cơ sở và bậc Thương đã theo quý (6B-3); gia đình/thai sản đã kết toán quý (6B-4); lịch thi/công vụ đã chuyển nhịp quý (6B-5); thi thủ công/đường thi và thực hành quan đã nối theo nguồn (6B-7 A), bộ nối giao diện/save là rebuild. Chính biến đã chuyển nhịp quý (6B-8 B); Y/Nông/Nghệ đã nối nguồn (6B-9 C); thứ tự hàng đợi toàn hệ còn chờ D; xem PARITY.</p><h2>'+esc(s.name)+'</h2><div class="status-line"><span class="age">'+s.age+'</span><span class="muted">tuổi · '+esc(getPeriodLabel(s.age,s.stepInYear))+' · Năm '+s.year+'</span></div><div class="badges"><span class="badge">'+esc(s.bg.tier)+'</span><span class="badge">'+s.gender+'</span></div><p class="fine">'+esc(s.bg.name)+'<br>Quê: '+esc(s.home.name)+'</p><p class="fine muted">'+esc(s.talent?'✨ '+s.talent.name+' · '+s.talent.desc:'Không có thiên phú bẩm sinh — cần cù bù đắp.')+(s.art?'<br>Năng khiếu: '+esc(s.art):'')+'</p><div class="stats">'+Object.entries(labels).filter(([k])=>k!=='money').map(([k,v])=>'<div class="stat"><label><span>'+v+'</span><b>'+s[k]+'</b></label><div class="track"><div class="fill" style="width:'+s[k]+'%"></div></div></div>').join('')+'</div><div class="money"><span>Tài sản · đồng</span><strong>'+s.money.toLocaleString('vi-VN')+'</strong></div>';
$('#world').innerHTML='<span class="world-icon">'+s.phase.icon+'</span><div><span class="eyebrow">Thế sự · '+esc(s.phase.name)+'</span><div class="fine muted">'+esc(s.phase.desc)+'</div></div>';
$('#next').textContent=s.age<14?'⏳ QUA MỘT NĂM':'⏳ QUA 6 THÁNG';$('#next').disabled=s.dead||!!s.office?.event||!!s.kin?.pending?.length||!!s.merchant?.market||!!s.merchant?.dialog||!!s.merchant?.crisis||!!s.pending||!!s.family.event||!!s.politics.event||s.rebellion.event!=null;
$('#next').disabled||=queueBusy(s);const event=s.pending?.event;
$('#story').innerHTML=s.dead?'<div class="end"><span class="eyebrow">Hồi kết một đời</span><h2>'+esc(s.ending?.title||'Phù sinh như mộng')+'</h2><p class="fine">'+esc(s.ending?.rule||'')+'</p><p>'+esc(s.name)+' đã đi qua '+s.age+' mùa xuân.</p><p class="muted">Danh vọng '+s.fam+' · Đức hạnh '+s.vir+' · Tài sản '+s.money.toLocaleString('vi-VN')+' đồng.</p><button id="again" class="primary">Luân hồi · Một đời mới</button></div>':'<span class="eyebrow">'+(event?'Biến cố · '+s.age+' tuổi':'Nhân sinh · Dòng thời gian')+'</span><h2>'+esc(event?event[0]:s.periodIndex===0?'Nhập thế từ bốn tuổi':'Một kỳ đã qua')+'</h2><p class="story">'+esc(event?event[1]:s.periodIndex===0?s.bg.desc+' '+s.home.desc:'Lựa chọn đã được ghi vào niên ký. Hãy nghỉ ngơi trước một ngã rẽ mới.')+'</p><div class="choices">'+choices(s).map((a,i)=>'<button class="choice" data-choice="'+i+'" '+(s.money+(a.money||0)<0?'disabled':'')+'>'+esc(a.label)+'<small>'+esc(effectText(a))+(s.money+(a.money||0)<0?' · Không đủ tiền':'')+'</small></button>').join('')+'</div>';
$('#story').querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{choose(state,Number(b.dataset.choice));persist();render();notify('Hệ quả đã được ghi nhận.');});$('#again')?.addEventListener('click',newLife);
renderEncounters(s);
renderSystems(s,()=>{persist();render();notify('Hoạt động đã ghi nhận và tự lưu.');});
renderOfficeExtras(s);
bindProfessionButtons();
if(s.dead&&s.family.children.some(c=>c.age>=18)){let b=document.createElement('button');b.textContent='Kế nghiệp · nhập vai người con trưởng thành';b.id='inherit';b.onclick=()=>{persist();state=inheritClock(inheritDynasty(s,rollBirthData('Kế nghiệp')),s);persist();render();};$('#story').append(b);}
$('#journal').innerHTML=s.log.map(x=>'<div class="entry"><b>'+x.age+' TUỔI</b>'+esc(x.text)+'</div>').join('');
renderQueue(s);
presentGame(s);
}

function renderQueue(s){
 const section=document.querySelector('#systems');if(section)section.hidden=!!s.eventQueues?.modal;
 const m=describeQueue(s);if(m&&!s.dead){const host=$('#story');host.replaceChildren();let h=document.createElement('h2');h.textContent=m.title.replace(/^[^\p{L}\p{N}]+/u,'').replace(/^(Gia Môn|Nhân Quả|Hồi tiếp|Di Họa Gia Tộc) · /,'');const p=document.createElement('p');p.className='story';p.style.whiteSpace='pre-wrap';p.textContent=m.body;host.append(h,p);const opts=document.createElement('div');opts.className='choices';host.append(opts);let input;if(m.choices.some(a=>a.input)){const label=document.createElement('label');label.textContent='Tên riêng của con';input=document.createElement('input');input.maxLength=40;input.autocomplete='off';input.style.maxWidth='100%';label.append(input);opts.append(label);}const err=document.createElement('p');err.setAttribute('role','alert');
 m.choices.forEach((a,i)=>{const b=document.createElement('button');b.textContent=a.text;b.disabled=a.disabled;b.onclick=()=>{const result=resolveQueue(s,i,a.input?input.value:undefined);if(!result.ok){err.textContent=result.error||'Chưa thể chọn.';return;}persist();render();};opts.append(b);});opts.append(err);}
 if(s.eventQueues?.external==='farm'&&s.professions.notice){const host=$('#story');const p=document.createElement('p');p.textContent=s.professions.notice.title+' — '+s.professions.notice.body;const b=document.createElement('button');b.textContent='Khép lại chuyện điền trang';b.onclick=()=>{s.professions.notice=null;persist();render();};host.append(p,b);}
 $('#next').disabled||=queueBusy(s);
}

function newLife(){if(!state){return;}if(state.dead){state=null;replacing=false;render();notify('Sẵn sàng cho đời mới. Họa quyển được giữ lại.');$('#name').focus();return;}if(!replacing){replacing=true;notify('Bấm Đời mới lần nữa để xác nhận. Bản lưu cũ được giữ đến khi tạo nhân vật mới.');return;}state=null;replacing=false;render();notify('Sẵn sàng nhập thế. Có thể Tải lại để trở về bản lưu cũ.');$('#name').focus();}
$('#birth').onsubmit=e=>{e.preventDefault();let name=$('#name').value.trim().replace(/\s+/g,' ');if(name.length<2||name.length>40){notify('Nhập tên từ 2 đến 40 ký tự.');return;}state=rollBirthData(name);persist();render();notify('Đã nhập thế. Lưu local luôn bật; đăng nhập để sao lưu cloud.');};
$('#next').onclick=()=>{advance(state,{siTu:triggerSiTu});persist();render();notify(state.dead?'Một đời đã khép lại.':'Hãy chọn cách đối diện biến cố trước khi qua năm mới.');};
$('#save').onclick=()=>notify(saveGame(state)?'Đã lưu nhân vật, tuổi, chỉ số và biến cố đang chờ.':'Không thể lưu trong trình duyệt này.');
$('#load').onclick=()=>{const loaded=loadSavedGame();if(!loaded){notify('Không có bản lưu nhịp quý hợp lệ. Bản lưu trước hàng đợi D được từ chối an toàn; chọn Đời mới.');return;}state=loaded;replacing=false;render();notify('Đã tải bản lưu · '+state.age+' tuổi.');};
$('#new').onclick=newLife;
mountOfficeUI(()=>state,persist,render);
render();
window.addEventListener('btps-cloud-loaded',()=>{closeOfficeUI();const s=loadSavedGame();if(s){state=s;replacing=false;}render();});
import('./firebase-backend.js?v=6b9-c1').then(b=>{b.mountOnline();document.querySelector('#save').addEventListener('click',()=>b.flushCloud().catch(()=>{}));}).catch(()=>{const p=document.createElement('p');p.className='fine';p.textContent='Trực tuyến tạm không khả dụng; vẫn chơi và lưu local bình thường.';document.querySelector('main').append(p);});

window.addEventListener('btps-sync-lock',e=>{document.querySelector('#game').inert=!!e.detail;document.querySelector('#lobby').inert=!!e.detail;});
