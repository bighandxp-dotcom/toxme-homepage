/* 번체·일본어·영어 화면: 예약 단추를 누르면 위챗, 인스타그램, 카카오톡, 네이버 가운데 손님이 쓰는 것을 고르게 한다.
   스크립트가 안 돌면 단추는 예전처럼 네이버 예약으로 열린다 */
(function(){
var d=document,g=d.documentElement.getAttribute('data-lang'),
IG='https://www.instagram.com/toxme',KK='https://pf.kakao.com/_USqrl/chat',NV='https://naver.me/GvWGALz5',
T={
tw:{h:'用您習慣的方式聯絡我們',p:'告訴我們想諮詢的項目和來韓日期即可。',x:'關閉',r:[
 ['w','微信','微信號 toxmeclinic'],['i','Instagram','@toxme 私訊'],['k','KakaoTalk','頻道諮詢'],['n','線上預約','自選日期 · 預約頁面需登入帳號']]},
ja:{h:'お使いのアプリでどうぞ',p:'ご希望の施術と来韓日をお知らせください。',x:'閉じる',r:[
 ['i','Instagram','@toxme にメッセージ'],['k','KakaoTalk','チャンネルで相談'],['n','診療予約','日にちを選んで予約 · 予約ページでログインが必要です'],['w','WeChat','ID toxmeclinic']]},
en:{h:'Reach us the way you like',p:'Tell us the treatment you have in mind and your dates in Seoul.',x:'Close',r:[
 ['i','Instagram','Message @toxme'],['k','KakaoTalk','Chat with our channel'],['w','WeChat','ID toxmeclinic'],['n','Book online','Pick a date yourself. The booking page asks you to log in.']]}
}[g];
if(!T||!window.HTMLDialogElement)return;
var s=d.createElement('style');
s.textContent='.ask{border:1px solid #8c7239;background:#0b0a09;color:#f1ebe0;padding:0;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto}'+
'.ask::backdrop{background:rgba(0,0,0,.76)}.ask .in{position:relative;padding:44px clamp(22px,6vw,40px) 30px}'+
'.ask h2{margin:0;font:400 clamp(23px,6vw,28px)/1.4 var(--ks,serif);color:#ecdcb2;letter-spacing:.01em}.ask p{margin:8px 0 20px;font-size:14.5px;line-height:1.7;color:#cbcac5}'+
'.ask ul{margin:0;padding:0;list-style:none;border-top:1px solid #3b362e}.ask li{border-bottom:1px solid #3b362e}'+
'.ask .o{position:relative;display:block;width:100%;min-height:66px;padding:13px 30px 13px 2px;border:0;background:none;text-align:left;color:inherit;font:inherit;cursor:pointer;text-decoration:none}'+
'.ask .o b{display:block;font:400 18px/1.4 var(--ks,serif);color:#f1ebe0}.ask .o span{font-size:13px;color:#a59f93}'+
'.ask .o::after{content:"";position:absolute;right:6px;top:50%;width:8px;height:8px;border:solid #c5a059;border-width:1px 1px 0 0;transform:translateY(-50%) rotate(45deg)}'+
'.ask li:first-child .o b{color:#ecdcb2}@media(hover:hover){.ask .o:hover b{color:#c5a059}}'+
'.ask .x{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;background:none;cursor:pointer}.ask .x::before,.ask .x::after{content:"";position:absolute;left:13px;right:13px;top:50%;height:1px;background:#cbcac5;transform:rotate(45deg)}.ask .x::after{transform:rotate(-45deg)}'+
'@media(max-width:720px){.ask{width:100vw;max-width:100vw;margin:auto 0 0;border-width:1px 0 0}}';
d.head.appendChild(s);
var D=d.createElement('dialog');D.className='ask';D.setAttribute('aria-labelledby','ask-h');
var U={i:IG,k:KK,n:NV};
D.innerHTML='<div class="in"><button type="button" class="x" aria-label="'+T.x+'"></button><h2 id="ask-h">'+T.h+'</h2><p>'+T.p+'</p><ul>'+T.r.map(function(r){
 var t='<b>'+r[1]+'</b><span>'+r[2]+'</span>';
 return '<li>'+(r[0]==='w'?'<button type="button" class="o" data-w>'+t+'</button>':'<a class="o" href="'+U[r[0]]+'" target="_blank" rel="noopener">'+t+'</a>')+'</li>'}).join('')+'</ul></div>';
d.body.appendChild(D);
/* 창보다 먼저 받아서, 고르는 창을 연 것만으로 예약 누름이 세어지지 않게 한다. 맨 끝의 '예약'은 바로 예약 화면이 열리고, '상담'(data-ask)은 고르는 창이 열린다 */
window.addEventListener('click',function(e){
 var t=e.target,a=t.closest&&t.closest('a[href*="naver.me/GvWGALz5"],a[data-ask]');
 if(a&&!D.contains(a)&&(a.classList.contains('btn')||a.hasAttribute('data-ask')||a.closest('.bar'))&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();e.stopImmediatePropagation();D.showModal();return}
 if(!D.open)return;
 if(t===D||(t.closest&&t.closest('.ask .x')))D.close();
 else if(t.closest&&t.closest('[data-w]')){D.close();var w=d.querySelector('[data-copy="toxmeclinic"]:not(a)');if(w)setTimeout(function(){w.click()},0)}
 else if(t.closest&&t.closest('.ask a.o'))setTimeout(function(){D.close()},300)
},true);
})();
