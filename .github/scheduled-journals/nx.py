"""글 맨 아래 '함께 읽을 글'을 한 줄씩 나눈다. 저널 글끼리의 링크만 모으고, 의료진 소개 같은 다른 링크는 작은 글씨 줄에 그대로 둔다."""
import re
LB=dict(ko='함께 읽을 글',zh='延伸阅读',en='Read next',tw='延伸閱讀',ja='あわせて読む')
CSS='.nx{margin:52px 0 0;border-top:1px solid #24211d}.nx p{margin:24px 0 4px;font-size:13px;letter-spacing:.08em;color:#a59f93}.nx a{display:block;padding:17px 0;border-bottom:1px solid #1d1a16;font:400 17px/1.55 "Noto Serif KR","Noto Serif SC",Georgia,serif;color:#ecdcb2;word-break:keep-all;text-wrap:pretty}html[lang^=zh] .nx a,html[lang^=ja] .nx a{word-break:normal}.nx a:hover{color:#fff3d2}.nx+.rv{margin-top:36px;padding-top:0;border-top:0}'
JS='<script src="../read.js?v=261231" defer></script>\n'
def fix(t,l):
  m=re.search(r'<p class="rv">(.*?)</p>',t,re.S)
  if m and 'class="nx"' not in t:
    A=re.findall(r'<a href="[^"]*">.*?</a>',m.group(1),re.S);sib=[];oth=[]
    for a in A:(sib if re.match(r'<a href="[a-z0-9-]+\.html">',a) else oth).append(a)
    sib=list(dict.fromkeys(sib))[:3]
    if sib:
      lead=re.split(r'<a href=',m.group(1),maxsplit=1)[0]
      nx=f'<nav class="nx" aria-label="{LB[l]}"><p>{LB[l]}</p>'+''.join(sib)+'</nav>'
      t=t.replace(m.group(0),nx+'\n<p class="rv">'+lead+' · '.join(oth)+'</p>',1)
  if '.nx{' not in t:t=re.sub(r'(</style>\s*(?=<script|</head>|<link|<noscript))',lambda k:CSS+'\n'+k.group(1),t,count=1)
  if 'read.js' not in t:
    i=t.rindex('</body>');t=t[:i]+JS+t[i:]
  assert '.nx{' in t and t.count('read.js')==1
  return t
