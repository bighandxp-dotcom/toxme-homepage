/* 예약 전에 함께 구성하실 수 있는 시술을 한 번 보여 주는 창 (한국어 첫 화면만). 2026-12-25 원장님 "홈페이지에 올리기"
   - 예약 단추를 누르면 열린다. '윤곽주사 예약'처럼 시술이 정해진 단추는 그 짝만, 나머지는 고르는 줄을 보여 준다
   - 맨 끝 예약 · 상담 · 오시는 길 줄의 예약도 고르는 줄을 보여 준다(원장님 2026-12-25 23:34 "맨 끝에서도 열기")
   - 한 번 예약으로 넘어간 단추는 그날 다시 묻지 않는다. 그날 어느 창이든 지나 예약으로 넘어갔다면 고르는 줄은 다시 보이지 않는다
   - 창 안의 단추가 진짜 네이버 링크라서 기존 예약 집계(b-)와 유입 표시는 그대로 동작한다. 창보다 먼저 세지 않게 막는 방식은 ask.js 와 같다
   - 스크립트가 안 돌거나 오래된 브라우저에서는 예전처럼 네이버 예약으로 바로 열린다
   - 시술 이름과 설명은 index.html 과 fitting/index.html 의 말을 따른다. 금액, 할인, 재촉하는 말은 넣지 않는다
   - 단추 글자는 예약 한 낱말, 네이버 이름은 화면에 쓰지 않는다(원장님 2026-12-25 16:17, 16:32)
   - 없애기: index.html 에서 pair.js 한 줄을 지우면 예전처럼 예약 화면으로 바로 간다 */
(function(){
var d=document,R=d.documentElement;if(R.getAttribute('data-lang')!=='ko'||!window.HTMLDialogElement)return;
var NV='https://naver.me/GvWGALz5';
/* V: 열쇠 → [고르는 줄 이름, 큰 이름 위의 말, [시술, 한 줄], [함께 구성할 시술, 한 줄]] */
var SU='스킨톡스, 물광주사, 연어주사, 기미 톤 케어를 하루에 함께',
FO='이마 필러에 이마와 미간 보톡스, 이마 스킨톡스까지',LI='입술 볼륨과 입꼬리 필러, 입꼬리 보톡스를 한 번에',
BO=['승무원주사','팔뚝, 뱃살, 허벅지, 날개살.<br>살이 모인 자리를 만져 보고 정합니다'],
V={
botox:['얼굴 보톡스','얼굴 보톡스를 생각하셨다면',['페이스 스킨톡스','얼굴 보톡스 14부위는 그대로, 피부결까지 함께 살핍니다'],['스물연기','물광주사, 연어주사, 기미 톤 케어까지 하루에 함께']],
contour:['윤곽주사','윤곽주사를 생각하셨다면',['롤링주사','윤곽주사와 같은 자리에, 연어주사 성분을 함께 담습니다'],['사각턱 · 턱라인 리프팅 보톡스','만져 본 뒤, 살과 근육을 나누어 놓습니다']],
skin:['피부결 · 수분 · 톤','결과 톤을 함께 보고 싶으시다면',['스물연기',SU],['스킨부스터 한 가지','제품은 상담에서 함께 고릅니다']],
filler:['이마 · 입꼬리 필러','선을 짓고 싶으시다면',['이마 쿠튀르',FO],['볼륨입꼬리',LI]],
legs:['종아리 · 승모근 보톡스','종아리 · 승모근을 생각하셨다면',BO,['승무원주사 무릎 · 발목','보톡스를 함께 놓는 다리 선 주사']],
day:['중요한 날을 앞두고 있어요','중요한 날을 앞두셨다면',['스킨 쿠튀르','얼굴에서 목선까지, 한 사람의 피부결에 맞춰 짓는 한 벌'],['이마 쿠튀르',FO]],
sumul:[0,'스물연기를 생각하셨다면',['스킨부스터 한 가지','결과 수분을 살핀 뒤, 제품은 상담에서 함께 고릅니다'],['V라인 리프팅','턱라인 리프팅 보톡스와 윤곽주사']],
skintox:[0,'스킨톡스를 생각하셨다면',['스물연기','스킨톡스에 물광주사, 연어주사, 기미 톤 케어를 더해 하루에 함께'],['스킨부스터 한 가지','제품은 상담에서 함께 고릅니다']],
couture:[0,'스킨 쿠튀르를 생각하셨다면',['이마 쿠튀르',FO],['볼륨입꼬리',LI]],
fore:[0,'이마 쿠튀르를 생각하셨다면',['콧대 필러','미간에서 코끝으로 이어지는 옆선까지 함께 봅니다'],['스물연기',SU]],
lips:[0,'볼륨입꼬리를 생각하셨다면',['무턱 필러','입매 아래, 턱끝의 선까지 봅니다.<br>자갈턱 보톡스가 함께 들어 있습니다'],['팔자 필러','접히는 선의 깊이를 보고 놓을 자리를 정합니다']],
body:[0,'승무원주사를 생각하셨다면',['종아리 · 승모근 보톡스','어깨에서 종아리까지, 긴 선 하나로 봅니다'],['목주름 보톡스 + 물광주사','접히는 선과 건조함을 나누어 봅니다']]
},
PICK=['botox','contour','skin','filler','legs','day'],
/* 어느 칸의 단추인지 → 열쇠. 여기 없는 칸(위 메뉴, 원장 소개, 5층의 오후, 맨 끝)은 고르는 줄을 보여 준다 */
AT=[['.fm.fc','fore'],['.fm.lc','lips'],['#sumul','sumul'],['#couture','couture'],['#body','body'],['#contour','contour'],['#bodyline','legs'],['#skintox','skintox']];

var s=d.createElement('style');
s.textContent='.fitd{box-sizing:border-box;width:min(500px,calc(100vw - 32px));max-width:none;max-height:min(860px,calc(100dvh - 40px));margin:auto;padding:0;border:1px solid #5f4d29;background:#080706;color:#f1ebe0;overflow:hidden;font:300 15px/1.7 var(--sans,sans-serif);word-break:keep-all;text-align:center}'+
'.fitd[open]{display:flex;flex-direction:column}.fitd::backdrop{background:rgba(0,0,0,.78)}'+
'.fitd *{box-sizing:border-box}.fitd p,.fitd h2,.fitd h3,.fitd ul,.fitd li{margin:0;padding:0;border:0;list-style:none;text-align:inherit}'+
'.fd-s{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;position:relative;scrollbar-width:none}.fd-s::-webkit-scrollbar{display:none}'+
/* 금실: 고르기 전에는 한 올, 짝을 보여 줄 때 두 올이 만나 한 줄이 된다 */
'.fd-y{position:relative;height:148px;}.fd-y::before{content:"";position:absolute;inset:0 0 -90px;background:radial-gradient(58% 50% at 50% 34%,rgba(158,116,48,.3),rgba(158,116,48,.1) 55%,transparent)}.fd-y canvas{position:absolute;inset:0;width:100%;height:100%;-webkit-clip-path:inset(0);clip-path:inset(0);opacity:1;transition:clip-path 1.5s cubic-bezier(.3,.1,.2,1),-webkit-clip-path 1.5s cubic-bezier(.3,.1,.2,1),opacity .5s}'+
'.fd-y .two{-webkit-clip-path:inset(0 100% 0 0);clip-path:inset(0 100% 0 0)}.fitd.pair .fd-y .two{-webkit-clip-path:inset(0);clip-path:inset(0)}.fitd.pair .fd-y .one{opacity:0}'+
'.fd-x{position:absolute;z-index:2;top:4px;right:4px;width:48px;height:48px;padding:0;border:0;background:none;cursor:pointer}.fd-x::before,.fd-x::after{content:"";position:absolute;left:15px;right:15px;top:50%;height:1px;background:#cbcac5;transform:rotate(45deg)}.fd-x::after{transform:rotate(-45deg)}'+
'.fitd .fd-h,.fd-one{position:relative}.fitd .fd-h{padding:0 24px}.fitd h2{font:400 clamp(27px,7.6vw,33px)/1.36 var(--ks,serif);letter-spacing:-.01em;color:#ecdcb2;outline:0}.fitd .fd-h p{margin-top:8px;color:#cbc6bb;font-size:15px}'+
/* 고르는 줄 */
'.fitd .fd-l{margin-top:20px;border-top:1px solid #6e5a30;text-align:left}.fitd .fd-l>li{border-bottom:1px solid #2a2620}'+
'.fd-b{display:flex;align-items:center;gap:14px;width:100%;min-height:56px;padding:9px 26px;border:0;background:none;color:#f1ebe0;font:400 18.5px/1.4 var(--ks,serif);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .3s}.fd-b span{flex:1}'+
'.fd-b::after{content:"";flex:none;width:8px;height:8px;margin-right:3px;border:solid #c5a059;border-width:0 1px 1px 0;transform:translateY(-3px) rotate(45deg);transition:transform .3s}.on>.fd-b{color:#ecdcb2}.on>.fd-b::after{transform:translateY(2px) rotate(225deg)}'+
'.fd-c{display:grid;grid-template-rows:0fr;visibility:hidden;text-align:center;transition:grid-template-rows .45s cubic-bezier(.2,.7,.2,1),visibility .45s}.on>.fd-c{grid-template-rows:1fr;visibility:visible}.fd-c>div{overflow:hidden;min-height:0;background:linear-gradient(180deg,rgba(197,160,89,.15),rgba(197,160,89,.03))}'+
'.fd-c .fd-p{padding:20px 24px 22px}'+
/* 짝 */
'.fitd h3{font:400 25px/1.4 var(--ks,serif);color:#ecdcb2;letter-spacing:-.005em}.fitd .fd-d{max-width:23em;margin:6px auto 0;color:#d6d0c4;font-size:15.5px;line-height:1.7;text-wrap:balance}'+
'.fitd .fd-k{margin-top:20px;font-size:13.5px;letter-spacing:.02em;color:#c5a059}.fitd .fd-n{margin-top:3px;font:400 18px/1.45 var(--ks,serif);color:#f1ebe0}.fitd .fd-e{max-width:24em;margin:2px auto 0;color:#a59f93;font-size:14px;line-height:1.6;text-wrap:balance}'+
'.fitd .fd-t{font:400 17px/1.6 var(--ks,serif);color:#ddd3bf}.fd-one{padding:0 24px 6px}.fd-one h2{margin-top:6px}.fd-one .fd-k{margin-top:26px}.fd-one .fd-n{font-size:20px}'+
'.fitd .fd-f{margin:22px 0 0;padding:12px 26px 40px;border-top:1px solid #2a2620;color:#cbc6bb;font-size:14px;line-height:1.7;text-wrap:pretty}.fd-one+.fd-f{margin-top:22px}.fitd .fd-l+.fd-f{margin-top:0;border-top:0}.fitd .fd-f p+p{margin-top:6px}.fitd .fd-f a{display:inline-flex;align-items:center;min-height:44px;color:#ecdcb2;text-decoration:underline;text-decoration-color:#8c7239;text-underline-offset:6px}'+
/* 아래 단추: 본문 예약 단추와 같은 검정 바탕의 가는 금색 선 */
'.fd-g{flex:none;position:relative;padding:10px 20px calc(16px + env(safe-area-inset-bottom,0px));background:#080706}.fd-g::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:44px;background:linear-gradient(transparent,#080706);pointer-events:none}'+
'.fd-g a{display:flex;align-items:center;justify-content:center;min-height:58px;padding:6px 16px;border:1px solid #c5a059;background:none;color:#f3e4bd;font:400 20px/1.4 var(--ks,serif);letter-spacing:.06em;text-decoration:none;transition:background .3s,border-color .3s}.fd-g a:active{background:#2a200f;border-color:#ecdcb2}'+
'.fitd :focus-visible{outline:1px solid #ecdcb2;outline-offset:-2px}.fitd h2:focus-visible{outline:0}@media(hover:hover){.fd-b:hover{color:#ecdcb2}.fd-g a:hover{background:#1b150a;border-color:#ecdcb2}}'+
'@media(max-width:720px){html:has(.fitd[open]){overflow:hidden}.fitd{width:100%;max-height:94dvh;margin:auto 0 0;border-width:1px 0 0}}@media(max-height:700px){.fd-y{height:108px}.fd-b{min-height:52px}}'+
'@media(prefers-reduced-motion:no-preference){.fitd[open]{animation:fdin .5s cubic-bezier(.2,.7,.2,1)}@keyframes fdin{from{opacity:0;transform:translateY(26px)}}}@media(prefers-reduced-motion:reduce){.fitd *{transition:none!important}}';
d.head.appendChild(s);

/* 금실 한 올, 그리고 두 올이 만나 한 줄로 꼬이는 모양. 코드로 직접 그린 그림(사진·AI 아님) */
function yarn(c,W,H,two){
 var x=c.getContext('2d');x.clearRect(0,0,W,H);
 var R=W*(two?.0062:.0068),A=H*.12,P=R*9;
 function mid(k){return H*.5+A*Math.sin(k*5.1+.5)}
 function path(s){return function(u){var k=u/W,j=Math.max(0,Math.min(1,(.5-k)/.5));
  /* 왼쪽에서 따로 온 두 올이 가운데로 모여, 오른쪽에서는 단단히 꼬인 한 줄이 된다 */
  var sp=j*j*(3-2*j),t=(u-W*.4)/P*6.2832+1.57,w=Math.min(1,Math.max(0,(k-.4)/.1));w=w*w*(3-2*w);
  return {y:mid(k)+(two?s*(sp*H*.27+w*R*1.02*Math.sin(t)+(1-w)*R*1.02*(1-sp)):0),z:two?s*Math.cos(t):0,w:w}}}
 function seg(P0,a,b,ph){
  var q=P0(a);
  for(var u=a;u<b;u++){var p=P0(u+1),m=Math.hypot(1,p.y-q.y),nx=-(p.y-q.y)/m,ny=1/m,dz=two&&q.w>.4?.72+.28*q.z:1;
   x.globalAlpha=Math.max(0,Math.min(1,Math.min(u,W-u)/(W*.17)));
   for(var i=-5;i<=5;i++){var r=i/5,h=Math.sqrt(1-r*r*.92),tw=.5+.5*Math.sin(u/R*1.6+ph+r*2.4),
    v=Math.pow(Math.max(0,h*(.64-.5*r)),1.5)*(.42+.72*tw)*dz,g=Math.pow(Math.max(0,1-Math.abs(r+.42)*2.6),2)*tw*dz;
    x.fillStyle='rgb('+Math.min(255,34+v*238+g*74|0)+','+Math.min(255,23+v*188+g*80|0)+','+Math.min(255,9+v*106+g*92|0)+')';
    x.fillRect(u+nx*r*R-.6,q.y+ny*r*R-R*.13,1.3,R*.28)}
   q=p}
  x.globalAlpha=1}
 if(!two){seg(path(1),0,W,0);return}
 var S=[path(1),path(-1)],cuts=[0],pz=S[0](0).z;for(var u=1;u<W;u++){var z=S[0](u).z;if(z*pz<0)cuts.push(u);pz=z}cuts.push(W);
 for(var o=0;o<2;o++)for(var i=0;i<cuts.length-1;i++){var f=S[0]((cuts[i]+cuts[i+1])/2).z>0?0:1,n=o?f:1-f;seg(S[n],cuts[i],cuts[i+1],n*2.1)}
}

var D=d.createElement('dialog'),key='',pairT;D.className='fitd';D.setAttribute('aria-labelledby','fd-h');
var pr=function(v){return '<h3>'+v[2][0]+'</h3><p class="fd-d">'+v[2][1]+'</p>'+wi(v)},
wi=function(v){return '<p class="fd-k">함께 구성하실 수 있는 시술</p><p class="fd-n">'+v[3][0]+'</p><p class="fd-e">'+v[3][1]+'</p>'};
var head='<button type="button" class="fd-x" aria-label="닫기"></button><div class="fd-s"><div class="fd-y" aria-hidden="true"><canvas class="one"></canvas><canvas class="two"></canvas></div>',
foot='<div class="fd-f"><p>오시는 날, 마음에 두신 이름만 말씀해 주세요.<br>맞지 않으면 권하지 않습니다.</p><a href="fees.html">비용</a><p>붓기나 멍이 생길 수 있고, 효과는 사람마다 다릅니다.</p></div></div>',
go='<div class="fd-g"><a href="'+NV+'" target="_blank" rel="noopener">예약</a></div>';
function paint(){[['.one',0],['.two',1]].forEach(function(a){var c=D.querySelector(a[0]),r=c.getBoundingClientRect(),z=Math.min(3,window.devicePixelRatio||1);if(!r.width)return;c.width=Math.round(r.width*z);c.height=Math.round(r.height*z);yarn(c,c.width,c.height,a[1])})}
function open(k){key=k;clearTimeout(pairT);D.classList.remove('pair');var v=V[k];
 D.innerHTML=head+(v?'<div class="fd-one"><p class="fd-t">'+v[1]+'</p><h2 id="fd-h" tabindex="-1" autofocus>'+v[2][0]+'</h2><p class="fd-d">'+v[2][1]+'</p>'+wi(v)+'</div>':
 '<div class="fd-h"><h2 id="fd-h" tabindex="-1" autofocus>무엇을 지어 드릴까요?</h2><p>마음에 두신 것을 눌러 보세요.</p></div><ul class="fd-l">'+PICK.map(function(p){return '<li><button type="button" class="fd-b" data-p="'+p+'" aria-expanded="false"><span>'+V[p][0]+'</span></button><div class="fd-c"><div><div class="fd-p">'+pr(V[p])+'</div></div></div></li>'}).join('')+'</ul>')+foot+go;
 if(!D.isConnected)d.body.appendChild(D);if(!D.open)D.showModal();paint();if(v)pairT=setTimeout(function(){D.classList.add('pair')},420)}
/* 고르는 줄: 하나만 펼친다 */
function pick(b){var li=b.parentNode,on=!li.classList.contains('on');[].forEach.call(D.querySelectorAll('.fd-l>li'),function(x){var v=x===li&&on;x.classList.toggle('on',v);x.firstChild.setAttribute('aria-expanded',v)});
 D.classList.toggle('pair',on);
 if(on)setTimeout(function(){var S=D.querySelector('.fd-s'),a=li.getBoundingClientRect(),z=S.getBoundingClientRect();if(a.bottom>z.bottom-8||a.top<z.top)S.scrollBy({top:Math.min(a.top-z.top-10,a.bottom-z.bottom+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},470)}
/* 오늘 이미 이 창을 지나 예약으로 넘어간 단추인지(기기 안에만 적어 둔다) */
var day=function(){return new Date(Date.now()+324e5).toISOString().slice(0,10)},
seen=function(k,put){try{var a=(localStorage.getItem('tx_pr')||'').split('|');if(a[0]!==day())a=[day()];if(put){if(a.indexOf(k)<0)a.push(k);localStorage.setItem('tx_pr',a.join('|'))}return k==='all'?a.length>1:a.indexOf(k)>0}catch(_){return false}};
var DEMO=!!window.TX_PAIR_DEMO;
/* 창이 열린 수(p-주-출처)를 방문 집계와 같은 규칙으로 센다. 예전의 '예약 단추 누름'과 견줄 수 있게. b- 는 이제 네이버로 실제 넘어간 수 */
function tally(){try{var h=location.hostname,L=localStorage;if((h!=='toxme.co.kr'&&h!=='www.toxme.co.kr')||L.getItem('tx_nc')||navigator.webdriver||/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|scrap|yeti|daumoa|inspection/i.test(navigator.userAgent))return;
 var t=day(),w=new Date(Date.now()+324e5),k=new Date(w.getTime()-((w.getUTCDay()+6)%7)*864e5).toISOString().slice(0,10),r=L.getItem('tx_src')||'direct';if(L.getItem('tx_pd')===t+'-'+r)return;L.setItem('tx_pd',t+'-'+r);
 fetch('https://abacus.jasoncameron.dev/hit/toxme-co-kr/p-'+k+'-'+r,{mode:'no-cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(function(){})}catch(_){}}
/* 다른 집계보다 먼저 받아서, 창을 연 것만으로 예약 누름이 세어지지 않게 한다 */
window.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
 var a=t.closest('a[href*="naver.me/GvWGALz5"]');
 if(a&&!D.contains(a)&&!(e.ctrlKey||e.metaKey||e.shiftKey)){
  var k='all';AT.some(function(m){return a.closest(m[0])&&(k=m[1])});if(!DEMO&&seen(k))return;
  try{open(k)}catch(_){if(D.open)D.close();return}e.preventDefault();e.stopImmediatePropagation();tally();return}
 if(!D.open)return;
 var b=t.closest('.fd-b');if(b){pick(b);return}
 if(t===D||t.closest('.fd-x'))D.close();
 else if(a){seen(key,1);setTimeout(function(){D.close()},300)}
},true);
addEventListener('resize',function(){if(D.open)paint()});
if(DEMO)window.txPair=open;
})();
