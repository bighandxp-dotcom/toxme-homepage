/* 휴대폰 칸 멈춤 켜고 끄기. 펼치거나 접을 때, 화면 안 이동 때는 꺼 두어 화면이 튀지 않게 하고,
   한 칸이 화면을 다 덮거나 칸 맨 위에 맞춰 가만히 있으면 다시 켬(필러 칸과 시술 칸들은 주소창이 없을 때 화면보다 조금 짧음). 손으로 움직인 뒤 두 칸에 걸쳐 멈추면 가까운 선까지 부드럽게 옮긴 다음 켬 */
(function(){var R=document.documentElement,K=[].slice.call(document.querySelectorAll('.cdk')),t=0,l=0,u=0,f=0;
function P(){return parseFloat(getComputedStyle(R).scrollPaddingTop)||0}
function B(){return K.filter(function(k){return getComputedStyle(k).scrollSnapAlign!=='none'}).map(function(k){return k.getBoundingClientRect()})}
function cov(){var h=innerHeight,p=P();return B().some(function(b){return b.top<=p+1&&b.bottom>=h-1})}
function near(){var h=innerHeight,m=1e9,p=P();B().forEach(function(b){(b.height<h-1?[b.top-p]:[b.top-p,b.bottom-h]).forEach(function(d){if(Math.abs(d)<Math.abs(m))m=d})});return m}
function tick(){if(f||Date.now()-l<260)return;if(cov()||Math.abs(near())<=1||(scrollY+innerHeight>=R.scrollHeight-2)){clearInterval(t);t=0;R.classList.add('sn')}else if(u){u=0;l=Date.now()+300;scrollBy({top:near(),behavior:'smooth'})}}
function off(){R.classList.remove('sn');u=0;l=Date.now();if(!t)t=setInterval(tick,130)}
addEventListener('scroll',function(){if(t)l=Math.max(l,Date.now())},{passive:true});
addEventListener('touchstart',function(){f=1},{passive:true});
['touchend','touchcancel'].forEach(function(n){addEventListener(n,function(e){f=e.touches.length;l=Date.now()},{passive:true})});
['touchmove','wheel','keydown'].forEach(function(n){addEventListener(n,function(){u=1},{passive:true})});
var q=matchMedia('(max-width:720px) and (min-height:480px)');
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('summary,main button,a[href^="#"]'))off()},true);
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.sb');if(c&&q.matches)scrollTo({top:c.closest('.stp').getBoundingClientRect().top+scrollY-P(),behavior:'smooth'})});
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.sc0');if(!c||!q.matches)return;var s=c.closest('.stp'),k=c.closest('.cdk'),b=k.getBoundingClientRect();
if(s===k.lastElementChild&&b.height>innerHeight-40)scrollBy({top:b.bottom-innerHeight,behavior:'instant'});else scrollBy({top:b.top-P(),behavior:'instant'})});
/* 한 컷 칸의 글 높이(--xb), 화면에 맞춘 다섯 칸의 글 높이(--tx), 편지 글 높이(--lh)를 실제로 재서 맞춤. 펼쳐져 있으면 건너뜀 */
var T='.fb,.sg1>.wrap,.st .sc>.wrap,.su2>.sue';
function M(){var o=document.querySelector('.cu2 details');if(o&&q.matches!==o.open&&(q.matches||o.dataset.m)){o.open=q.matches;o.dataset.m=q.matches?1:''}if(!q.matches)return;var c=document.querySelector('#couture video');if(c&&!c.dataset.p){c.dataset.p=1;c.poster='media/couture-m2.jpg?v=261227c'}var v=document.querySelector('.sa'),H=v?v.offsetHeight:0;['trust','contact'].forEach(function(n){var s=document.getElementById(n),w=s&&s.querySelector('.wrap');if(!w)return;if(n==='contact')s.style.setProperty('--tx',w.offsetHeight+'px');s.classList.toggle('ov',H>0&&s.offsetHeight>H+2)});document.querySelectorAll('.one').forEach(function(s){var b=s.querySelector('.fb');if(!s.querySelector('details[open]'))s.style.setProperty('--xb',b.offsetHeight+'px')});document.querySelectorAll('.fit').forEach(function(s){if(s.querySelector('details[open]'))return;var h=0;s.querySelectorAll(T).forEach(function(b){h+=b.offsetHeight});if(h)s.style.setProperty('--tx',h+'px')});var e=document.querySelector('.un1');if(e&&!e.querySelector('details[open]'))e.style.setProperty('--tx',e.querySelector('figcaption').offsetHeight+e.querySelector('.prm').offsetHeight+'px');document.querySelectorAll('.su2,.su3,.cu2,.gd1,.gd2,.un1,.hero').forEach(function(s){if(s.matches('.su3')){if(s.querySelector('details[open]'))return;s.style.setProperty('--tx',s.firstElementChild.offsetHeight+'px')}s.classList.toggle('ov',H>0&&s.offsetHeight>H+2)});var t=document.querySelector('.lt'),a=t&&t.firstElementChild,z=t&&t.lastElementChild;if(t&&!z.open)t.style.setProperty('--lh',Math.round(z.getBoundingClientRect().bottom-a.getBoundingClientRect().top)+'px')}
M();addEventListener('load',M);if(q.addEventListener)q.addEventListener('change',M);if('ResizeObserver' in window){var ro=new ResizeObserver(M);document.querySelectorAll('.one .fb,.fit .fb,.su2>.sue,.su3>div,.cu2 li,.gd1 li,.gd2>*,.un1 figcaption,.un1 .prm,.hero .wrap,.sg1>.wrap,.st .sc>.wrap,#trust>.wrap,#contact>.wrap,.lt>*').forEach(function(e){ro.observe(e)})}else addEventListener('resize',M);
/* 진료 안내를 접으면 그림 칸 맨 위로 부드럽게 */
document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('#info>summary');if(!s||!q.matches||!s.parentNode.open)return;requestAnimationFrame(function(){requestAnimationFrame(function(){scrollTo({top:s.closest('.cdk').getBoundingClientRect().top+scrollY-P(),behavior:'smooth'})})})});
R.classList.add('sn')})();
