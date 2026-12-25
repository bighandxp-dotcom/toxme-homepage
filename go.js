/* 예약·위챗 단추: 늘 떠 있던 아래 막대와 PC 단추는 12-25에 뺌(본문 속 단추만). 가격표만 PC 머리줄에 단추 하나를 둔다.
   위챗 단추를 누르면 아이디를 복사하면서 위챗을 여는 창을 띄운다. data-n 에 적힌 누름(b 네이버, k 카카오톡, w 위챗)만 센다.
   스크립트가 안 돌면 본문 속 단추는 예전 그대로 쓸 수 있다 */
(function(){
var d=document,R=d.documentElement,me=d.currentScript,B=me.src.replace(/go\.js.*$/,''),need=me.getAttribute('data-n')||'',fee=/fees\.html$/.test(location.pathname)||!!d.querySelector('[data-i="k_wx"]');
var NV='https://naver.me/GvWGALz5',inwx=/MicroMessenger/i.test(navigator.userAgent);
var lang=function(){return R.getAttribute('data-lang')||'ko'};
var X=' target="_blank" rel="noopener"';
var WB=function(t,c){return '<button type="button" class="'+(c||'p')+'" data-copy="toxmeclinic">'+t+'</button>'};
var M={ko:function(){return '<a class="p" href="'+NV+'"'+X+'>예약</a>'},zh:function(){return WB('微信咨询')},tw:function(){return WB('微信諮詢')}};
var W={
zh:{t:'微信咨询',id:'微信号',cp:'复制',ok:'已复制微信号',no:'微信号 toxmeclinic，请长按复制',op:'打开微信',s:['在微信右上角点「＋」，选择「添加朋友」','粘贴微信号，搜索并添加','发来想咨询的项目和来韩日期即可'],q:'也可以使用二维码',qi:'长按二维码，识别后添加好友',qp:'请用微信「扫一扫」添加好友',sv:'保存二维码到相册',x:'关闭',alt:'托斯美诊所微信二维码'},
tw:{t:'微信諮詢',id:'微信號',cp:'複製',ok:'已複製微信號',no:'微信號 toxmeclinic，請長按複製',op:'開啟微信',s:['在微信右上角點「＋」，選擇「新增朋友」','貼上微信號，搜尋並加入','傳來想諮詢的項目和來韓日期即可'],q:'也可以使用 QR 碼',qi:'長按 QR 碼，識別後加入好友',qp:'請用微信「掃一掃」加入好友',sv:'儲存 QR 碼到相簿',x:'關閉',alt:'托斯美診所微信 QR 碼'}};
var s=d.createElement('style');
s.textContent='.gop{display:none}@media(min-width:721px){.hd .gop{display:block}.hd .gop>*{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:42px;padding:4px 22px;border:1px solid #e6cf97;cursor:pointer;text-decoration:none;font:600 15px/1.3 "Noto Sans KR","Noto Sans SC","PingFang SC","Malgun Gothic","Microsoft YaHei",sans-serif;letter-spacing:.03em;background:linear-gradient(100deg,#bd9850 0%,#e2c98d 38%,#eedcaf 52%,#dcc083 70%,#c5a059 100%);color:#1a1408}}@media(hover:hover){.gop>*:hover{background:#ecdcb2}}@media print{.gop{display:none!important}}'+
'dialog.gow{box-sizing:border-box;width:min(720px,calc(100vw - 32px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;margin:auto;padding:0;border:1px solid #8c7239;background:#0b0a09;color:#cbcac5;text-align:left;font:300 15px/1.7 "Noto Sans SC","PingFang SC","Microsoft YaHei","Noto Sans KR",sans-serif}dialog.gow::backdrop{background:rgba(0,0,0,.76)}'+
'.gow .gbx{position:relative;display:grid;grid-template-columns:230px minmax(0,1fr);gap:44px;padding:48px}.gow p,.gow ol,.gow h2{margin:0;padding:0;border:0}.gow ol{list-style:none}'+
'.gow .ge{font:400 12px/1 "Marcellus",Georgia,serif;letter-spacing:.3em;color:#c5a059}.gow h2{margin:12px 0 18px;font:400 28px/1.35 "Noto Serif SC","Songti SC",serif;color:#ecdcb2}'+
'.gow .gi{display:flex;white-space:nowrap;align-items:center;gap:14px;padding:12px 0;border:solid #3b362e;border-width:1px 0;color:#a59f93;font-size:14px}.gow .gi b{font:400 22px/1.4 "Marcellus",Georgia,serif;letter-spacing:.05em;color:#ecdcb2;-webkit-user-select:all;user-select:all}.gow .gi button{margin-left:auto;min-height:44px;padding:0 4px;border:0;background:none;color:#ecdcb2;font:inherit;text-decoration:underline;text-decoration-color:#8c7239;text-underline-offset:5px;cursor:pointer}'+
'.gow .go{min-height:1.7em;margin-top:12px;color:#ecdcb2}.gow .gw{display:none;align-items:center;justify-content:center;min-height:58px;margin-top:10px;background:linear-gradient(100deg,#bd9850,#eedcaf 52%,#c5a059);color:#1a1408;font-size:17px;font-weight:600;letter-spacing:.04em;text-decoration:none}'+
'.gow ol{counter-reset:g;display:grid;gap:8px;margin-top:16px}.gow li{counter-increment:g;position:relative;margin:0;padding:0 0 0 28px;border:0}.gow li::before{content:counter(g);position:absolute;left:2px;top:0;font:400 17px/1.5 "Marcellus",Georgia,serif;color:#c5a059;letter-spacing:0}'+
'.gow .gq{text-align:center;font-size:13.5px;color:#a59f93}.gow .gq img{display:block;box-sizing:border-box;width:100%;height:auto;margin:0 0 12px;padding:0;background:none}.gow .gq .gt{display:none}.gow .gq a{display:none;margin-top:8px;color:#ecdcb2;border-bottom:1px solid #8c7239;text-decoration:none;font-size:14px}'+
'.gow .gx{position:absolute;z-index:1;top:6px;right:6px;width:44px;height:44px;border:0;background:none;cursor:pointer}.gow .gx::before,.gow .gx::after{content:"";position:absolute;left:13px;right:13px;top:50%;height:1px;background:#cbcac5;transform:rotate(45deg)}.gow .gx::after{transform:rotate(-45deg)}'+
'@media(max-width:720px){dialog.gow{width:100%;margin:auto 0 0;max-height:92dvh;border-width:1px 0 0}.gow .gbx{grid-template-columns:minmax(0,1fr);gap:26px;padding:34px 20px calc(24px + env(safe-area-inset-bottom))}.gow .gc{order:0}.gow .gq{order:1;padding-top:22px;border-top:1px solid #3b362e}.gow .gq img{width:190px;margin-inline:auto}.gow .gq .gt{display:block;margin-bottom:14px;color:#cbcac5}.gow .gq a{display:inline-block}.gow .gw{display:flex}.gow.inwx .gq{order:0;border:0;padding:0}.gow.inwx .gc{order:1}.gow.inwx .gq .gt,.gow.inwx .gq a,.gow.inwx .gw{display:none}.gow.inwx .gq img{width:220px}}';
d.head.appendChild(s);
/* 가격표의 PC 머리줄 단추 */
var hd=fee&&d.querySelector('.hd .in');
if(hd){var pc=d.createElement('div');pc.className='gop';hd.appendChild(pc);
var draw=function(){var m=M[lang()];pc.style.display=m?'':'none';if(m)pc.innerHTML=m()};
draw();if(window.MutationObserver)new MutationObserver(draw).observe(R,{attributes:true,attributeFilter:['data-lang']})}
/* 위챗 창 */
var D,st;
var build=function(){var t=W[lang()]||W.zh;if(D)D.remove();D=d.createElement('dialog');D.className='gow'+(inwx?' inwx':'');D.setAttribute('aria-labelledby','gow-h');
D.innerHTML='<div class="gbx"><button type="button" class="gx" aria-label="'+t.x+'"></button><div class="gq"><p class="gt">'+t.q+'</p><img src="'+B+'wechat-qr.png?v=261224r2" width="800" height="800" alt="'+t.alt+'"><p>'+(inwx?t.qi:t.qp)+'</p><a href="'+B+'wechat-card.jpg" download="TOXME-wechat.jpg">'+t.sv+'</a></div><div class="gc"><p class="ge" lang="en">WECHAT</p><h2 id="gow-h">'+t.t+'</h2><p class="gi"><span>'+t.id+'</span><b>toxmeclinic</b><button type="button" data-copy="toxmeclinic">'+t.cp+'</button></p><p class="go" role="status" aria-live="polite"></p><a class="gw" href="weixin://">'+t.op+'</a><ol>'+t.s.map(function(v){return '<li>'+v+'</li>'}).join('')+'</ol></div></div>';
d.body.appendChild(D);st=D.querySelector('.go');
D.addEventListener('click',function(e){if(e.target===D||(e.target.closest&&e.target.closest('.gx')))D.close()});return t};
var copy=function(v,cb){var old=function(){var x=d.createElement('textarea'),ok=false;x.value=v;x.readOnly=true;x.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';(D&&D.open?D:d.body).appendChild(x);x.select();x.setSelectionRange(0,v.length);try{ok=d.execCommand('copy')}catch(_){}x.remove();cb(ok)};
if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(v).then(function(){cb(true)},old);else old()};
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-copy="toxmeclinic"]');if(!b)return;var t=W[lang()]||W.zh;
if(!D||!D.open){build();if(D.showModal)D.showModal();else D.setAttribute('open','')}
copy('toxmeclinic',function(ok){st.textContent=ok?t.ok:t.no})});
/* 누름 세기: 방문 집계와 같은 규칙(기기마다 하루 한 번, 개인 정보 없음). 가격표의 방문 수는 전과 같이 세지 않는다 */
try{
var h=location.hostname;if(!need||(h!=='toxme.co.kr'&&h!=='www.toxme.co.kr'))return;
var L=window.localStorage;if(location.hash==='#nocount')L.setItem('tx_nc','1');if(L.getItem('tx_nc'))return;
if(navigator.webdriver||/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|scrap|yeti|daumoa|inspection/i.test(navigator.userAgent))return;
var k=new Date(Date.now()+324e5),f=function(x){return x.toISOString().slice(0,10)},day=f(k),wk=f(new Date(k.getTime()-((k.getUTCDay()+6)%7)*864e5));
var hit=function(c){try{fetch('https://abacus.jasoncameron.dev/hit/toxme-co-kr/'+c,{mode:'no-cors',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(function(){})}catch(_){}};
if(need.indexOf('b')>=0){var q=location.search.match(/[?&]from=([a-z]+)/);if(q&&['share','naver','yt','ig','th','fb','gmap','kakao','wechat','xhs','clip','blog','line','cafe','sms'].indexOf(q[1])>=0)L.setItem('tx_src',q[1])}
var once=function(key,v,c){if(L.getItem(key)!==v){L.setItem(key,v);hit(c)}};
d.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var src=L.getItem('tx_src')||'direct',lg=lang();
if(need.indexOf('b')>=0&&t.closest('a[href*="naver.me/GvWGALz5"]'))once('tx_bd',day+'-'+src,'b-'+wk+'-'+src);
if(need.indexOf('k')>=0&&t.closest('a[href*="pf.kakao.com/_USqrl"]'))once('tx_kd',day+'-'+src,'k-'+wk+'-'+src);
if(need.indexOf('w')>=0&&t.closest('[data-copy="toxmeclinic"],a[href^="weixin:"]'))once('tx_wd',day+'-'+lg,'w-'+wk+'-'+lg)},true)
}catch(_){}
})();
