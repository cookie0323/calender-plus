const L={
ko:{loc:'ko-KR',hello:'안녕하세요!',name:'사용자 이름',birth:'생일',g:['좋은 아침이에요!','좋은 날이네요!','좋은 저녁이에요!','잘 자세요!'],hb:'생일 축하해요!',user:'님',tabs:['설정','D-Day','홈','달력','카운트다운'],empty:'아무 일정이 없네요..',swipe:'왼쪽으로 밀면 삭제돼요',add:'일정 추가',addC:'카운트다운 추가',title:'이름',memo:'자세한 내용',save:'저장',myHol:'내 공휴일로 지정',hol:'내 공휴일',alarm:'폰 캘린더에 알람 넣기',notif:'알림 켜기',notifOn:'알림이 켜졌어요',notifNo:'알림을 켤 수 없어요. 홈 화면에 추가했는지 확인하세요.',sets:['나라','언어','색상'],country:['대한민국','미국','브라질 (베타)','캐나다 (베타)'],colors:['쿠키','하늘','민트','분홍','라벤더'],today:'오늘이에요',tom:'내일이에요',done:'시간이 다 됐어요',u:['일','시간','분','초']},
en:{loc:'en-US',hello:'Hello!',name:'Your name',birth:'Birthday',g:['Good morning!','Have a nice day!','Good evening!','Good night!'],hb:'Happy birthday!',user:'',tabs:['Settings','D-Day','Home','Calendar','Countdown'],empty:'No plans at all..',swipe:'Swipe left to delete',add:'Add event',addC:'Add countdown',title:'Name',memo:'Details',save:'Save',myHol:'Set as my holiday',hol:'My holiday',alarm:'Add alarm to phone calendar',notif:'Turn on notifications',notifOn:'Notifications are on',notifNo:'Could not turn on. Add the app to your Home Screen first.',sets:['Country','Language','Color'],country:['South Korea','United States','Brazil (beta)','Canada (beta)'],colors:['Cookie','Sky','Mint','Pink','Lavender'],today:'is today',tom:'is tomorrow',done:'Time is up',u:['d','h','m','s']},
pt:{loc:'pt-BR',hello:'Olá!',name:'Seu nome',birth:'Aniversário',g:['Bom dia!','Tenha um ótimo dia!','Boa noite!','Durma bem!'],hb:'Feliz aniversário!',user:'',tabs:['Ajustes','D-Day','Início','Agenda','Contagem'],empty:'Nenhum compromisso..',swipe:'Deslize para a esquerda para excluir',add:'Novo evento',addC:'Nova contagem',title:'Nome',memo:'Detalhes',save:'Salvar',myHol:'Marcar como meu feriado',hol:'Meu feriado',alarm:'Pôr alarme na agenda',notif:'Ativar notificações',notifOn:'Notificações ativadas',notifNo:'Não foi possível. Adicione o app à Tela de Início.',sets:['País','Idioma','Cor'],country:['Coreia do Sul','Estados Unidos','Brasil (beta)','Canadá (beta)'],colors:['Cookie','Céu','Menta','Rosa','Lavanda'],today:'é hoje',tom:'é amanhã',done:'O tempo acabou',u:['d','h','min','s']}};
const NY=['신정',"New Year's Day",'Ano-Novo'],XM=['성탄절','Christmas','Natal'],ID=['독립기념일','Independence Day','Independência'];
const HOL=[
{'1/1':NY,'3/1':['삼일절','Independence Movement Day','Movimento de Independência'],'5/5':['어린이날',"Children's Day",'Dia das Crianças'],'6/6':['현충일','Memorial Day','Dia da Memória'],'8/15':['광복절','Liberation Day','Dia da Libertação'],'10/3':['개천절','Foundation Day','Dia da Fundação'],'10/9':['한글날','Hangeul Day','Dia do Hangul'],'12/25':XM},
{'1/1':NY,'7/4':ID,'11/11':['재향군인의 날','Veterans Day','Dia dos Veteranos'],'12/25':XM},
{'1/1':NY,'4/21':['치라덴치스의 날','Tiradentes Day','Tiradentes'],'5/1':['노동절','Labor Day','Dia do Trabalho'],'9/7':ID,'10/12':['성모의 날','Our Lady of Aparecida','Nossa Senhora Aparecida'],'11/2':['위령의 날',"All Souls' Day",'Finados'],'11/15':['공화국 선포일','Republic Day','Proclamação da República'],'11/20':['흑인 의식의 날','Black Consciousness Day','Consciência Negra'],'12/25':XM},
{'1/1':NY,'7/1':['캐나다의 날','Canada Day','Dia do Canadá'],'12/25':XM}];
const C=[['#ffe9ae','#f3bd45'],['#d6e6ff','#8fb0ee'],['#d5f7e8','#75d1b2'],['#ffe0e9','#f49cb8'],['#ece4ff','#b9a2ee']];
const G=i=>`linear-gradient(135deg,${C[i][0]},${C[i][1]})`;
const KEY='calendar-plus';
let S={lang:'',name:'',birth:'',country:0,color:0,items:[],counts:[],sent:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let V={tab:2,open:false,offset:0,widget:2,key:''},D={stars:3,g:1};
const $=document.getElementById('app');
const t=()=>L[S.lang||'en'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())};
const date=s=>new Date(s+'T00:00');
const diff=s=>Math.round((date(s)-day())/864e5);
const dd=s=>diff(s)?'D-'+diff(s):'D-DAY';
const items=()=>S.items.filter(i=>diff(i.date)>=0).sort((a,b)=>date(a.date)-date(b.date)||b.stars-a.stars);
const counts=()=>S.counts.filter(c=>new Date(c.at)>Date.now()).sort((a,b)=>new Date(a.at)-new Date(b.at));
function left(c){const ms=Math.max(0,new Date(c.at)-Date.now()),l=Math.floor(ms/1000),p=[Math.floor(l/86400),Math.floor(l/3600)%24,Math.floor(l/60)%60,l%60];
return{parts:p.map((v,k)=>v+t().u[k]),f:Math.min(1,ms/(new Date(c.at)-c.from)),big:p[0]?p[0]+t().u[0]:p.slice(1).map(v=>String(v).padStart(2,'0')).join(':')}}
const cone=f=>`conic-gradient(${C[S.color][1]} 0deg,${C[S.color][0]} ${f*360}deg,#e4e4e7 ${f*360}deg)`;
const btn=(a,label,style='',cls='')=>`<button data-a="${a}" class="${cls}" style="${style}">${label}</button>`;
const inp=(k,label,type='text')=>`<label>${label}<input data-d="${k}" type="${type}" value="${esc(D[k])}"></label>`;
const accent=()=>`background:${G(S.color)};font-weight:700`;
const colorBtns=(a,sel)=>`<div class="wrap">${C.map((c,k)=>`<button data-a="${a}:${k}" aria-label="${t().colors[k]}" aria-pressed="${k===sel}" style="width:44px;background:${G(k)};border:3px solid ${k===sel?'#26231c':'transparent'}"></button>`).join('')}</div>`;
function head(){const n=new Date(),m=n.getHours()*60+n.getMinutes(),b=S.birth.slice(5)===`${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;
return`<header style="border-left:5px solid ${C[S.color][1]};padding-left:14px"><h1>${b?t().hb:t().g[m>=360&&m<=540?0:m>540&&m<=900?1:m>900&&m<=1200?2:3]}</h1><b>${esc(S.name)}${S.name?t().user:''}</b></header>`}
function calendar(){const n=day(),v=new Date(n.getFullYear(),n.getMonth()+V.offset,1),y=v.getFullYear(),m=v.getMonth();let cells='<span></span>'.repeat(v.getDay()),list='';
for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const iso=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,h=HOL[S.country][(m+1)+'/'+d],mine=S.items.filter(i=>i.date===iso&&diff(iso)>=0);
const names=[...(h?[{title:h[['ko','en','pt'].indexOf(S.lang)],bg:'none'}]:[]),...mine.map(i=>({title:i.title,bg:G(i.g)}))];
names.forEach(x=>list+=`<div>${d} · ${esc(x.title)}</div>`);
cells+=`<button data-a="date:${iso}"><span style="border-radius:6px;background:${+date(iso)===+n?G(S.color):'none'};color:${h||mine.some(i=>i.holiday)||date(iso).getDay()===0?'#b3261e':'inherit'}">${d}</span>${names.slice(0,2).map(x=>`<small style="background:${x.bg}">${esc(x.title)}</small>`).join('')}${names.length>2?'<small>+</small>':''}</button>`}
return`<div class="row">${btn('month:-1','‹','width:44px')}<b>${v.toLocaleDateString(t().loc,{year:'numeric',month:'long'})}</b>${btn('month:1','›','width:44px')}</div><div class="cal">${cells}</div>${V.tab===3?list:''}`}
function swipe(type,id,html){return`<div class="sw"><div class="card" data-sw="${type}:${id}" tabindex="0">${html}</div></div>`}
function home(){const i=items()[0],c=counts()[0];if(!i&&!c)return`<div class="center" style="padding-top:12vh"><svg width="130" height="130" viewBox="0 0 130 130" fill="none" stroke="#26231c" stroke-width="3"><circle cx="65" cy="65" r="60"/><circle cx="45" cy="60" r="6"/><circle cx="78" cy="58" r="6"/><circle cx="60" cy="88" r="7"/><path d="M100 26q-14 20 0 25q14-5 0-25z" fill="#bfe0ff"/></svg><b>${t().empty}</b></div>`;
const w=V.widget===0&&i?0:V.widget===2&&c?2:1,pill=`<div class="center"><h2 style="font-size:16px;padding:6px 22px;border-radius:24px;background:${G(S.color)}">${['★ D-Day','▦ '+t().tabs[3],'◷ '+t().tabs[4]][w]}</h2></div>`;
if(w===1)return pill+calendar();
if(w===0)return pill+`<div class="center"><div class="ring" style="--s:240px;background:${G(i.g)}"><b style="font-size:48px">${dd(i.date)}</b></div><h2>${esc(i.title)}</h2><span>${i.date}</span><span>${'★'.repeat(i.stars)}</span></div>`;
const l=left(c);return pill+`<div class="center"><h2>${esc(c.title)}</h2><div class="ring" data-ring="${c.id}" style="--s:220px;background:${cone(l.f)}"><b style="font-size:28px">${l.big}</b></div><div class="wrap">${l.parts.map((p,k)=>`<div class="ring" style="--s:70px;background:${G(S.color)}"><span data-part="${k}">${p}</span></div>`).join('')}</div></div>`}
function dday(){const list=items();return`<div class="row"><span>${t().swipe}</span>${btn('open',V.open?'×':'+',accent()+';width:48px;height:48px;border-radius:24px;font-size:26px')}</div>
${V.open?`<div class="card fade">${inp('title',t().title)}${inp('date','D-Day','date')}${inp('memo',t().memo)}<div>${[1,2,3,4,5].map(n=>btn('star:'+n,n<=D.stars?'★':'☆','width:44px;font-size:24px')).join('')}</div>${colorBtns('g',D.g)}<label class="wrap"><input type="checkbox" data-d="holiday" ${D.holiday?'checked':''}>${t().myHol}</label>${btn('add',t().save,accent())}</div>`:''}
<div class="wrap">${list.filter(i=>i.holiday).map(i=>`<div style="flex:1;min-width:140px;border-radius:16px;padding:12px;background:${G(i.g)}"><small>${t().hol}</small><br><b>${esc(i.title)}</b><h2>${dd(i.date)}</h2></div>`).join('')}</div>
${list.map(i=>`<div class="sw"><div class="card" data-sw="items:${i.id}" tabindex="0" style="background:${G(i.g)}"><div class="row"><b>${esc(i.title)}</b><h2 style="white-space:nowrap">${dd(i.date)}</h2></div><span>${i.date} ${esc(i.memo)}</span><span>${'★'.repeat(i.stars)}</span>${btn('ics:items:'+i.id,t().alarm,'background:#fff')}</div></div>`).join('')}`}
function countTab(){return counts().map(c=>{const l=left(c);return swipe('counts',c.id,`<div class="row"><div><b>${esc(c.title)}</b><div data-text="${c.id}">${l.parts.join(' ')}</div></div><div class="ring" data-ring="${c.id}" style="--s:66px;background:${cone(l.f)}"><b style="font-size:12px">${Math.ceil(l.f*100)}%</b></div></div>${btn('ics:counts:'+c.id,t().alarm,'background:#f4f4f5')}`)}).join('')+`<div class="card"><b>${t().addC}</b>${inp('cname',t().title)}${inp('cat','','datetime-local')}${btn('addC',t().save,accent())}</div>`}
function settings(){const g=(a,names,sel)=>`<div class="wrap">${names.map((n,k)=>btn(a+':'+k,n,`padding:0 14px;background:#fff;border:2px solid ${k===sel?'#26231c':'#ddd'}`)).join('')}</div>`;
return`<label>${t().name}<input data-s="name" value="${esc(S.name)}"></label><b>${t().sets[0]}</b>${g('country',t().country,S.country)}<b>${t().sets[1]}</b>${g('lang',['한국어','English','Português (beta)'],['ko','en','pt'].indexOf(S.lang))}<b>${t().sets[2]}</b>${colorBtns('color',S.color)}${btn('notify',window.Notification&&Notification.permission==='granted'?t().notifOn:t().notif,accent())}`}
function render(){let h,key;
if(!S.lang){key='lang';h=`<h1>Choose your language</h1><p>언어를 선택하세요<br>Escolha seu idioma</p>${[['English','en'],['한국어','ko'],['Português (beta)','pt']].map(x=>btn('first:'+x[1],x[0],accent())).join('')}`}
else if(!S.ready){key='first';h=`<h1>${t().hello}</h1>${inp('name',t().name)}${inp('birth',t().birth,'date')}${btn('start','OK',accent())}`}
else{key='tab'+V.tab;h=head()+[settings,dday,home,calendar,countTab][V.tab]()+`<nav>${['✎','D-D','⌂','▦','◷'].map((x,k)=>btn('tab:'+k,`<div style="font-size:19px">${x}</div>${t().tabs[k]}`,k===V.tab?'background:'+G(S.color):'')).join('')}</nav>`}
document.documentElement.lang=S.lang||'en';
$.innerHTML=h;
if(key!==V.key){[...$.children].forEach(e=>{if(e.tagName!=='NAV')e.classList.add('fade')});V.key=key}}
function pick(){const soon=items().some(i=>diff(i.date)<=3),has=[1];if(items().length)has.push(0);if(counts().length)has.push(2);V.widget=soon?0:has[Math.floor(Math.random()*has.length)]}
function ics(type,id){const x=S[type].find(o=>o.id==id),z=s=>String(s||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,'\\$&'),n=s=>s.replace(/[-:]/g,'');
const when=type==='items'?[`DTSTART;VALUE=DATE:${n(x.date)}`,...['-PT15H','PT9H'].flatMap(a=>['BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${z(x.title)}`,`TRIGGER:${a}`,'END:VALARM'])]:[`DTSTART:${n(x.at)}00`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${z(x.title)}`,'TRIGGER:PT0S','END:VALARM'];
const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//cookie//calendar+//KO','BEGIN:VEVENT',`UID:${x.id}@calendar-plus`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`SUMMARY:${z(x.title)}`,...when,'END:VEVENT','END:VCALENDAR'].join('\r\n');
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/calendar'}));a.download='calendar-alarm.ics';a.click()}
async function notify(body){try{const r=await navigator.serviceWorker.ready;await r.showNotification('calendar+',{body,icon:'icon-192.png'})}catch(e){}}
function check(){if(!window.Notification||Notification.permission!=='granted')return;
S.items.forEach(i=>{const n=diff(i.date),k=i.id+':'+n;if((n===0||n===1)&&new Date().getHours()>=9&&!S.sent.includes(k)){S.sent.push(k);notify(i.title+' · '+(n?t().tom:t().today));save()}})}
const acts={
first:v=>S.lang=v,
start:()=>{S.name=D.name||'';S.birth=D.birth||'';S.ready=true;pick()},
tab:v=>{V.tab=+v;V.offset=0;V.open=false;if(V.tab===2)pick()},
open:()=>V.open=!V.open,
star:v=>D.stars=+v,g:v=>D.g=+v,
month:v=>V.offset+=+v,
date:v=>{V.tab=1;V.open=true;D.date=v},
add:()=>{if(!D.title||!D.date||diff(D.date)<0)return;S.items.push({id:Date.now(),title:D.title,date:D.date,memo:D.memo||'',stars:D.stars,g:D.g,holiday:!!D.holiday});D={stars:3,g:D.g};V.open=false},
addC:()=>{if(!D.cname||!D.cat||new Date(D.cat)<=Date.now())return;S.counts.push({id:Date.now(),title:D.cname,at:D.cat,from:Date.now()});D.cname=D.cat=''},
country:v=>S.country=+v,
lang:v=>S.lang=['ko','en','pt'][v],
color:v=>S.color=+v};
$.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const [a,v,id]=b.dataset.a.split(':');
if(a==='ics')return ics(v,id);
if(a==='notify'){let p='denied';try{p=await Notification.requestPermission()}catch(e){}if(p==='granted'){notify(t().notifOn);check()}else alert(t().notifNo)}
else acts[a](v);save();render()});
$.addEventListener('input',e=>{const x=e.target;if(x.dataset.d)D[x.dataset.d]=x.type==='checkbox'?x.checked:x.value;if(x.dataset.s){S[x.dataset.s]=x.value;save()}});
let drag=null;
function remove(key){const [type,id]=key.split(':');S[type]=S[type].filter(o=>o.id!=id);save();render()}
$.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-sw]');if(c&&!e.target.closest('button'))drag={c,x:e.clientX,dx:0}});
addEventListener('pointermove',e=>{if(!drag)return;drag.dx=Math.min(0,e.clientX-drag.x);drag.c.style.transform=`translateX(${drag.dx}px)`});
const end=()=>{if(!drag)return;if(drag.dx<-90)remove(drag.c.dataset.sw);else drag.c.style.transform='';drag=null};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
$.addEventListener('keydown',e=>{if(e.key==='Delete'&&e.target.dataset.sw)remove(e.target.dataset.sw)});
setInterval(()=>{const over=S.counts.filter(c=>new Date(c.at)<=Date.now());
if(over.length){over.forEach(c=>{if(window.Notification&&Notification.permission==='granted')notify(c.title+' · '+t().done)});S.counts=S.counts.filter(c=>!over.includes(c));save();if(!drag)render();return}
counts().forEach(c=>{const l=left(c);document.querySelectorAll(`[data-ring="${c.id}"]`).forEach(r=>{r.style.background=cone(l.f);r.firstChild.textContent=V.tab===2?l.big:Math.ceil(l.f*100)+'%';if(V.tab===2)l.parts.forEach((p,k)=>{const s=document.querySelector(`[data-part="${k}"]`);if(s)s.textContent=p})});const x=document.querySelector(`[data-text="${c.id}"]`);if(x)x.textContent=l.parts.join(' ')});check()},1000);
S.items=S.items.filter(i=>diff(i.date)>=0);pick();render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
