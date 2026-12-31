/* 저널과 시술 칸 집계 (2026-12-31). 쿠키 없이 기기마다 하루 한 번, 횟수만 센다. 이름, 주소 같은 개인 정보는 보내지 않는다. 읽는 법은 visits.html
   저널 글: jv 본 수(3초 넘게 화면에 있음), je 끝까지 읽은 수(글 끝까지 내려감 + 화면에 20초 넘게 있음), jf 어디서 저널로 들어왔는지
   첫 화면 시술 칸: sv 본 수(칸이 화면 절반 넘게 2초), ss 머문 수(합쳐서 10초 넘게)
   집계를 끈 기기(#nocount)와 검색 로봇은 세지 않는다. 주소 끝에 #txshow 를 붙이면 보내지 않고 무엇을 셀지 화면에만 보여 준다 */
(function(){try{
var h=location.hostname,D=document,L=window.localStorage,show=location.hash==='#txshow';
if(h!=='toxme.co.kr'&&h!=='www.toxme.co.kr')return;
if(window.__txgo||window.__txrd)return;window.__txrd=1;
if(!show&&(L.getItem('tx_nc')||location.hash==='#nocount'||navigator.webdriver||/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|scrap|yeti|daumoa|inspection/i.test(navigator.userAgent)))return;
var B='https://abacus.jasoncameron.dev/hit/toxme-co-kr/',d=new Date(Date.now()+324e5),f=function(x){return x.toISOString().slice(0,10)},day=f(d),mon=day.slice(0,7),wk=f(new Date(d.getTime()-((d.getUTCDay()+6)%7)*864e5));
var Q=[],run=0,box=null;
function next(){var k=Q.shift();if(!k){run=0;return}run=1;try{fetch(B+k,{mode:'no-cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(function(){})}catch(_){}setTimeout(next,350)}
function send(k){if(show){if(!box){box=D.createElement('pre');box.id='txbox';box.style.cssText='position:fixed;left:8px;bottom:8px;z-index:99999;margin:0;padding:8px 10px;background:#fff;color:#000;font:12px/1.5 monospace;max-width:92vw;white-space:pre-wrap';D.body.appendChild(box)}box.textContent+=k+'\n';return}Q.push(k);if(!run)next()}
/* 오늘 이 기기에서 이미 센 것은 다시 세지 않음(날이 바뀌면 비움) */
var S={};try{S=JSON.parse(L.getItem('tx_rd')||'{}')}catch(_){}if(S.d!==day||show)S={d:day,k:{}};
function one(t,id){var n=t+'-'+id;if(S.k[n])return;S.k[n]=1;if(!show)L.setItem('tx_rd',JSON.stringify(S));send(t+'-'+mon+'-'+id);send(t+'-w'+wk+'-'+id)}
function each(fn){setInterval(function(){if(!D.hidden)fn()},1000)}
var ih=function(){return window.innerHeight||D.documentElement.clientHeight};
var m=location.pathname.match(/\/journal\/([a-z0-9-]+)(?:\.html)?$/),a=D.querySelector('main article');
if(m&&a&&!/^(index|zh|en|tw|ja)$/.test(m[1])){
var slug=m[1],t=0,end=0,e=a.querySelector('.nx')||a.querySelector('.rv')||a.lastElementChild,r='';try{r=D.referrer?new URL(D.referrer):''}catch(_){r=''}
var q='',o='';try{q=(L.getItem('tx_src')||'').split('-')[0];o=(performance.getEntriesByType('navigation')[0].name.match(/[?&]from=([a-z]+)/)||[])[1]||''}catch(_){}
var from=r&&/(^|\.)toxme\.co\.kr$/.test(r.hostname)?(/\/journal\/(?:(?:index|zh|en|tw|ja)(?:\.html)?)?$/.test(r.pathname)?'list':/\/journal\//.test(r.pathname)?'next':/^\/(?:(?:index|zh|en|tw|ja)(?:\.html)?)?$/.test(r.pathname)?'home':'page'):o||(r?(q||'etc'):'direct');
each(function(){t++;if(e.getBoundingClientRect().top<ih())end=1;if(t===3){one('jv',slug);one('jf',from)}if(end&&t>=20)one('je',slug)});return}
/* 첫 화면 다섯 언어의 시술 칸 */
var lg=D.documentElement.getAttribute('data-lang');if(['zh','en','tw','ja'].indexOf(lg)<0)lg='ko';
var X=[['sumul','#sumul'],['couture','#couture'],['forehead','#signature .fc'],['lips','#signature .lc'],['skintox','#skintox'],['body','#body'],['contour','#contour'],['bodyline','#bodyline']].map(function(x){return{n:x[0],e:D.querySelector(x[1]),t:0}}).filter(function(x){return x.e});
if(!D.getElementById('stage')||!X.length)return;
each(function(){var H=ih();X.forEach(function(x){var b=x.e.getBoundingClientRect(),v=Math.min(b.bottom,H)-Math.max(b.top,0);if(v<Math.min(H*.5,b.height*.8))return;x.t++;if(x.t===2)one('sv',lg+'-'+x.n);if(x.t===10)one('ss',lg+'-'+x.n)})});
}catch(_){}})();
