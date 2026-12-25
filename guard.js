/* 사진과 영상을 쉽게 저장하지 못하게: 오른쪽 클릭, 길게 누르기, 끌어가기를 끈다.
   글자 복사, 단추, 링크는 그대로 둔다. 위챗 QR 그림은 길게 눌러 읽어야 하므로 뺀다. */
(function(){
var K='img:not([src*="qr"]),video',s=document.createElement('style');
s.textContent=K+'{-webkit-touch-callout:none;-webkit-user-drag:none}';document.head.appendChild(s);
function media(t){return t&&t.nodeType===1&&t.matches(K)}
function words(t){for(var n=t.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.nodeValue.trim())return true;return false}
document.addEventListener('contextmenu',function(e){var t=e.target;if(media(t)){e.preventDefault();return}
if(!t.closest||t.closest('a,button,input,textarea')||words(t)||t.closest('img'))return;
var l=document.elementsFromPoint(e.clientX,e.clientY);for(var i=0;i<l.length;i++)if(media(l[i])){e.preventDefault();return}},true);
document.addEventListener('dragstart',function(e){if(media(e.target))e.preventDefault()},true);
[].forEach.call(document.querySelectorAll('video'),function(v){v.setAttribute('controlslist','nodownload noplaybackrate')});
var c=document.querySelector('.crr'),n=0;if(c){c.style.touchAction='manipulation';c.style.userSelect=c.style.webkitUserSelect='none';c.addEventListener('click',function(){var d=Date.now();if(d-n<600)location.href='/room/';n=d})}
})();
