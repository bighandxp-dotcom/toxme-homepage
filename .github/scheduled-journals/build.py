#!/usr/bin/env python3
"""저널 여섯 묶음을 홈페이지 저장소에 넣는다. 저장소 맨 위에서:
   python3 build.py booster 2026-12-29   (스킨부스터 네 가지, 한·중·영)
   python3 build.py couture 2026-12-30   (스물연기와 스킨 쿠튀르, 중·영 번역판)
   python3 build.py wait 2026-12-31      (권하지 않는 날, 한·중·영)
   python3 build.py contour 2027-01-05   (윤곽주사, 한·중·영)
   python3 build.py both 2027-01-12      (보톡스와 필러, 한·중·영)
   python3 build.py nose 2027-01-21      (코 조각주사, 한·중·영)
   python3 build.py jowl 2027-01-08      (심부볼 조각주사, 문답, 한·중·영)
   python3 build.py light 2027-01-15     (레이저 없는 병원, 편지, 한·중·영)
   python3 build.py rolling 2027-01-19   (롤링주사, 한 바이알 이야기, 한·중·영)
날짜는 실제 올리는 날로. 올리기 전 원장님 '올려'가 필요하다. 사진 두 장은 build.py 옆에 있다."""
import sys,re,json,os,shutil,html,subprocess
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import nx
S='https://toxme.co.kr/journal/';W="https://naver.me/GvWGALz5"
which,date=sys.argv[1],sys.argv[2];dd=date.replace('-','. ')
HERE=os.path.dirname(os.path.abspath(__file__));rd=lambda p:open(p,encoding='utf-8').read()
def wr(p,t):open(p,'w',encoding='utf-8').write(t)
P={}
M='January February March April May June July August September October November December'.split()
DD=lambda l:f'{M[int(date[5:7])-1]} {int(date[8:])}, {date[:4]}' if l=='en' else dd
P['booster']=dict(slug='skin-booster-types',img='media/journal/skin-booster-types.jpg',wh=(1200,750),
ko=dict(t='스킨부스터 종류, 리쥬란·리투오·고우리·셀르디엠은 무엇이 다를까요',h='한 이름 아래, 네 가지',
d='스킨부스터는 한 가지 시술의 이름이 아닙니다. 리쥬란 HB+, 리투오, 고우리, 셀르디엠이 무엇으로 만들어졌는지, 상담에서 무엇을 먼저 여쭙는지 톡스미의원 대표원장이 적었습니다.',
alt='톡스미의원 진료실 앞 천장에 걸린 둥근 조명, 유리문 너머로 본 모습',
b='''<p class="lead">스킨부스터는 한 가지 시술의 이름이 아니라, 피부 속에 나누어 넣는 여러 제품을 함께 부르는 말입니다. 그래서 "스킨부스터 맞아 봤어요"라는 말씀만으로는 무엇을 받으셨는지 알기 어렵습니다. 톡스미의원(TOXME CLINIC)에서 스물연기에 더할 수 있는 네 가지를 재료부터 적어 봅니다.</p>
<h2>재료로 나누면 세 갈래입니다</h2>
<dl>
<dt>리쥬란 HB+</dt><dd>PN(폴리뉴클레오타이드)이 재료입니다. 건조함과 잔주름을 말씀하실 때 먼저 떠올립니다.</dd>
<dt>리투오</dt><dd>인체에서 얻은 세포외기질, 줄여서 ECM이라고 부르는 성분이 재료입니다. 피부가 얇아진 느낌, 예전 같지 않은 탄력이 고민일 때 이야기합니다.</dd>
<dt>고우리</dt><dd>PCL이라는 재료를 액체 상태로 만든 제품입니다. 탄력을 두고 상담할 때 후보에 올립니다.</dd>
<dt>셀르디엠</dt><dd>리투오와 마찬가지로 인체 유래 세포외기질(ECM)이 재료입니다. 피부 두께를 두고 이야기할 때 함께 살핍니다.</dd>
</dl>
<p style="margin-top:22px">네 가지에 순위는 없습니다. 고민에 따라 꺼내는 자리가 다를 뿐입니다.</p>
<h2>이름보다 먼저 여쭙는 것</h2>
<p>제품 이름을 미리 정해 오시는 분도 계십니다. 그럴 때도 이름은 잠시 내려 두고 세 가지를 여쭙니다. 거울에서 가장 먼저 눈이 가는 곳이 어디인지, 지난번에는 무엇을 언제 받으셨는지, 앞으로 두 주 안에 사람을 만나는 날이 있는지입니다.</p>
<p>지난번 제품 이름이 기억나지 않으셔도 괜찮습니다. 받은 병원의 안내 문자나 영수증 사진이 있으면 상담이 한결 또렷해집니다.</p>
<h2>한 번에 하나를 고릅니다</h2>
<p>무엇을 더할지, 더하지 않는 편이 나을지는 얼굴을 직접 본 대표원장이 말씀드립니다. 고른 제품은 앉아 계신 자리에서 포장을 엽니다.</p>
<h2>받기 전과 받은 뒤</h2>
<p>네 가지 모두 얼굴에 여러 번 나누어 주사합니다. 바늘 자국과 붓기, 멍이 생길 수 있고 드물게 염증이나 알레르기 반응이 나타날 수 있습니다. 가라앉는 데 걸리는 시간은 사람마다 다릅니다. 임신·수유 중이거나 드시는 약, 알레르기, 최근 받은 시술이 있으면 미리 알려 주세요. 댁에서 지내실 방법은 <a href="../care/" style="color:#ecdcb2;border-bottom:1px solid #8c7239">시술 후 안내</a>에 모아 두었습니다.</p>''',
q=[('스킨부스터 종류는 어떻게 다른가요?','재료로 나누어 볼 수 있습니다. 리쥬란 HB+는 PN, 고우리는 액상 PCL, 리투오와 셀르디엠은 인체 유래 세포외기질(ECM) 성분입니다.'),
('어떤 스킨부스터를 받을지 정하지 못했는데 가도 되나요?','네. 정하지 않고 오셔도 됩니다. 고민과 지난 시술, 일정을 듣고 대표원장이 맞는 쪽을 말씀드립니다. 맞는 것이 없으면 없다고 말씀드립니다.'),
('톡스미의원에서는 누가 시술하나요?','상담한 대표원장이 마취와 시술까지 직접 합니다. 평일 오전 10시부터 오후 3시 30분까지 예약제로 진료하고, 토요일·일요일·공휴일은 쉽니다.')],
rel='<a href="rejuran.html">리쥬란, 권하기 전에 먼저 살피는 것</a> · <a href="re2o.html">얇아진 피부가 고민일 때, 리투오</a>'),
zh=dict(t='韩国水光再生有哪几种？丽珠兰、RE2O、GOURI、CellREDM 的成分区别',h='同一个名字，四种选择',
d='"水光再生"不是某一个项目的名字。丽珠兰 HB+、RE2O 人源胶原水光、GOURI、CellREDM 的成分有什么不同，来首尔之前要准备什么，由托斯美诊所代表院长说明。',
alt='托斯美诊所诊室前的圆形吊灯，透过玻璃门看到的样子',
b='''<p class="lead">"水光再生"不是某一个项目的名字，而是几种分点注射到皮肤里的产品的统称。所以只说"我做过水光"，其实很难知道做的是哪一种。在托斯美诊所（TOXME CLINIC），可以搭配演绎二十的有四种，我们先从成分说起。</p>
<h2>按成分，可以分成三类</h2>
<dl>
<dt>丽珠兰 HB+</dt><dd>成分是 PN（多聚核苷酸）。在意干燥和细纹时，会先谈到它。</dd>
<dt>RE2O 人源胶原水光</dt><dd>含人源胶原的细胞外基质（ECM）。觉得皮肤变薄、弹性不如从前时，会谈到它。</dd>
<dt>GOURI</dt><dd>液态的 PCL。面诊谈到紧致时的选项之一。</dd>
<dt>CellREDM</dt><dd>与 RE2O 一样，属于人源细胞外基质（ECM）。谈到皮肤厚度时会一起考虑。</dd>
</dl>
<p style="margin-top:22px">四种之间没有排名，只是适合谈到的情况不同。</p>
<h2>来首尔之前，请先准备三件事</h2>
<ol class="sc">
<li>照镜子时最先在意的地方。</li>
<li>上次做了什么、什么时候做的。不记得名字，带上诊所的短信或收据照片也可以。</li>
<li>回国日期，以及两周内有没有重要的见面或拍摄。</li>
</ol>
<h2>选好之后</h2>
<p>选哪一种，或者不加更好，由代表院长看过您的皮肤后告诉您。选定的产品在您面前拆封，从面诊、麻醉到注射都由代表院长完成。</p>
<p>注射后可能出现针眼、肿胀、淤青，少数情况下可能出现炎症或过敏反应，恢复时间因人而异。怀孕、哺乳、正在服药、有过敏史或近期做过其他项目，请提前告知。回去之后的注意事项，都整理在<a href="../care/zh.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">术后须知</a>里。</p>''',
q=[('这四种水光再生有什么区别？','可以按成分来分。丽珠兰 HB+ 是 PN，GOURI 是液态 PCL，RE2O 和 CellREDM 是人源细胞外基质（ECM）。'),
('还没决定做哪一种，可以先来面诊吗？','可以。听完您的困扰、治疗经历和行程后，由代表院长说明。没有适合的，也会直接告诉您。'),
('没有韩国手机号，怎么咨询？','点击本页的“微信咨询”即可复制微信号 toxmeclinic。看诊时间为周一至周五 10:00至15:30，预约制，周六、周日及韩国公休日休诊。')],
rel='<a href="re2o-zh.html">RE2O 人源胶原水光</a> · <a href="seumul-yeongi-zh.html">演绎二十：藏在四个字里的一天</a>'),
en=dict(t='Types of Skin Boosters in Korea: How Rejuran, Re2O, GOURI and CellREDM Differ',h='One Name, Four Options',
d='"Skin booster" is not one treatment. The head doctor of TOXME CLINIC in Seoul explains what Rejuran HB+, Re2O, GOURI and CellREDM are made of, and what we ask before naming a product.',
alt='The round ceiling light outside the consultation room at TOXME CLINIC, seen through the glass door',
b='''<p class="lead">"Skin booster" is not one treatment. It is a shared name for several products placed into the skin in many small injections, so the name alone does not tell us what you had last time. Here are the four that can be added to Seumul Yeongi at TOXME CLINIC, starting with what they are made of.</p>
<h2>Three kinds of material</h2>
<dl>
<dt>Rejuran HB+</dt><dd>PN, or polynucleotide. We think of it first when dryness and fine lines come up.</dd>
<dt>Re2O</dt><dd>Human-derived extracellular matrix (ECM), the collagen-rich framework of the skin. We discuss it when skin feels thinner or less firm than before.</dd>
<dt>GOURI</dt><dd>PCL in liquid form. One of the options when firmness is the concern.</dd>
<dt>CellREDM</dt><dd>Also a human-derived extracellular matrix (ECM). Considered when we talk about skin thickness.</dd>
</dl>
<p style="margin-top:22px">There is no ranking here. Which one we mention depends on your concern.</p>
<h2>What we ask before the product name</h2>
<p>Where your eye goes first in the mirror, what you had last time and when, and whether you are meeting anyone important within two weeks. If you are flying home, tell us the date. A photo of an old receipt or clinic message helps if you cannot remember the name.</p>
<h2>On the day</h2>
<p>The head doctor decides after seeing your skin, and will say so if none of the four suits you. The product is unsealed where you are sitting, and the same doctor gives the anesthesia and the injections.</p>
<p>Needle marks, swelling and bruising can occur, and inflammation or an allergic reaction is possible in rare cases. Recovery time varies. Please tell us about pregnancy, breastfeeding, medication, allergies or recent treatments. What to do afterwards is gathered on our <a href="../care/en.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">aftercare page</a>.</p>''',
q=[('How do the types of skin boosters differ?','By material. Rejuran HB+ is PN, GOURI is liquid PCL, and Re2O and CellREDM are human-derived extracellular matrix (ECM).'),
('Can I come without having chosen one?','Yes. The head doctor decides with you after hearing your concern, history and schedule, and will tell you if none of them fits.'),
('Who gives the treatment, and when are you open?','The head doctor who sees you for the consultation also gives the anesthesia and the treatment. Monday to Friday, 10:00 to 15:30, by appointment. Closed on weekends and Korean public holidays.')],
rel='<a href="rejuran-en.html">Rejuran</a> · <a href="re2o-en.html">Re2O</a>'))
P['couture']=dict(slug='seumul-and-couture',img='media/journal/seumul-and-couture.jpg',wh=(840,1050),
zh=dict(t='演绎二十与肌肤高定，做到脸，还是做到颈线？',h='做到脸，还是做到颈线',
d='演绎二十看的是面部，肌肤高定（SKIN COUTURE）从面部一直看到颈线与肩。两种组合有什么不同，什么样的日子谈哪一种，由托斯美诊所代表院长说明。',
alt='站在窗边的人的肩颈线条，傍晚的光',cap='示意图片，与治疗效果无关。',
b='''<p class="lead">面诊时常被问到："只做演绎二十够吗，要不要连脖子一起？"答案往往不先在皮肤上，而在那天您要穿的衣服和站的位置。</p>
<h2>两种组合，各看到哪里</h2>
<dl>
<dt>演绎二十 · 面部</dt><dd>微滴肉毒 · 水光针 · 三文鱼水光 · 淡斑提亮四项，加上全脸肉毒。肤质、水分、弹力、肤色，在面部一次看完。</dd>
<dt>肌肤高定 · 从面部到颈线</dt><dd>面部与颈部各做一次演绎二十与丽珠兰 HB+ 2cc，再加英式提升与嘴边肉轮廓针、颈线与斜方肌肉毒，以及肉毒制剂升级（400单位）。把衣领以上露出来的地方，当作一件衣服来配。</dd>
</dl>
<h2>什么时候谈哪一种</h2>
<p>先在意的是干燥、粗糙或肤色不均，我们从演绎二十谈起。</p>
<p>要穿露肩的衣服，或有会长久留存的照片和影像，就会谈到肌肤高定。照镜子时只看到脸，照片里却有脖子和肩膀。</p>
<p>无论哪一种，都在面诊之后决定。代表院长亲自听您的皮肤状态和日程，判断不适合时不会推荐。</p>
<h2>不会改变的</h2>
<p>组合变大，方式不变。从面诊到注射由代表院长一人负责，产品在您面前开封，用完的容器也请您过目。因为是全脸注射，会做三重麻醉，并使用33G细针。</p>
<h2>请提前告诉我们</h2>
<p>怀孕、哺乳、服药、过敏、注射部位有炎症或近期做过其他项目，请在面诊时一定告知。从海外来的客人，请在来首尔之前告诉我们日期，我们一起安排。</p>
<p>注射后可能出现针眼、肿胀、淤青，程度和恢复时间因人而异。</p>''',
q=[('演绎二十和肌肤高定有什么不同？','演绎二十是微滴肉毒、水光针、三文鱼水光、淡斑提亮加全脸肉毒，看的是面部。肌肤高定在面部与颈部各做一次演绎二十与丽珠兰 HB+，再加英式提升、轮廓针，以及颈线与斜方肌肉毒。'),
('做哪一种，由谁决定？','面诊之后由代表院长亲自决定。听完您的皮肤状态和日程，判断不适合时不会推荐。'),
('重要的日子之前，提前多久做？','针眼和淤青大多在1至2周内消退，肉毒在2至4周之间稳定下来，所以我们先看一个月左右的时间。面诊时告诉我们日期，我们配合那一天一起安排。')],
rel='<a href="../sumul/zh.html">演绎二十</a> · <a href="seumul-yeongi-zh.html">演绎二十：藏在四个字里的一天</a>'),
en=dict(t='Seumul Yeongi or Skin Couture: Just the Face, or Down to the Neckline?',h='Just the Face, or Down to the Neckline',
d='Seumul Yeongi looks after the face; Skin Couture continues to the neckline and shoulders. The head doctor of TOXME CLINIC explains how the two differ and which one we talk about before which kind of day.',
alt='The shoulders and neckline of a person standing by a window in late afternoon light',cap='Illustrative image. Not a treatment result.',
b='''<p class="lead">"Is Seumul Yeongi enough, or should I include my neck?" We hear this often in consultation. The answer tends to come from what you will wear that day and where you will stand, before it comes from your skin.</p>
<h2>How far each one goes</h2>
<dl>
<dt>Seumul Yeongi · the face</dt><dd>Skin toxin, water-glow, salmon PDRN and melasma tone care, with full-face toxin. Texture, moisture, firmness and tone, looked at together within the face.</dd>
<dt>Skin Couture · face to neckline</dt><dd>Seumul Yeongi and Rejuran HB+ 2cc on the face and again on the neck, with British lifting toxin and jowl contouring along the jawline, neckline and trapezius toxin, and a 400-unit toxin upgrade. Everything that shows above the collar, fitted like one garment.</dd>
</dl>
<h2>Which one we talk about</h2>
<p>If dryness, rough texture or uneven tone bothers you first, we begin with Seumul Yeongi.</p>
<p>If you will wear something off the shoulder, or be in photographs you will keep, we talk about Skin Couture. A mirror shows you a face. A photograph includes the neck and shoulders.</p>
<p>Either way, the decision comes after the consultation. If the head doctor feels it does not suit you, it is not recommended.</p>
<h2>What stays the same</h2>
<p>One doctor sees you from consultation to treatment, opens each product in front of you, and shows you the empty containers. As these cover the whole face, we use three-step anesthesia and a fine 33G needle.</p>
<h2>Please tell us</h2>
<p>Let us know about pregnancy, breastfeeding, medication, allergies, inflammation in the area or recent treatments, and the date you have in mind. If you are travelling to Seoul, tell us before you fly.</p>
<p>Needle marks, swelling and bruising can occur, and how long they last varies by person.</p>''',
q=[('What is the difference between Seumul Yeongi and Skin Couture?','Seumul Yeongi combines skin toxin, water-glow, salmon PDRN and melasma tone care with full-face toxin, for the face. Skin Couture does Seumul Yeongi and Rejuran HB+ on both the face and the neck, with jawline lifting, contouring, and neckline and trapezius toxin.'),
('Who decides which one I have?','The head doctor, after the consultation. If neither suits your skin or schedule, we will say so.'),
('How long before an important day should I come?','Marks and bruising usually settle within one to two weeks, and toxin settles in between two and four weeks, so we first look about a month ahead. Tell us the date and we will plan around it together.')],
rel='<a href="../sumul/en.html">Seumul Yeongi</a> · <a href="seumul-yeongi-en.html">A Day in Four Syllables</a>'))
P['wait']=dict(slug='when-we-wait',img='media/journal/when-we-wait.jpg',wh=(1200,750),
ko=dict(t='피부가 예민할 때 시술받아도 될까요, 미루자고 말씀드리는 세 가지 경우',h='권하지 않는 날도 있습니다',
d='뾰루지가 올라온 날, 지난 보톡스나 필러가 아직 자리를 잡는 중일 때, 떠올린 시술과 원하는 모습이 다를 때. 톡스미의원 대표원장이 시술을 미루자고 말씀드리는 세 가지 경우를 적었습니다.',
alt='톡스미의원 시술실 안쪽에서 본 닫힌 문, 손잡이에 머문 따뜻한 빛',
b='''<p class="lead">미루는 편이 나은 날이 있습니다. 시술할 자리에 염증이 올라와 있을 때, 지난 시술이 아직 자리를 잡는 중일 때, 떠올리신 시술과 원하시는 모습이 서로 다를 때입니다. 톡스미의원(TOXME CLINIC)에서는 그런 날이면 준비를 시작하기 전에 먼저 말씀드립니다.</p>
<h2>피부가 가라앉기를 기다리는 날</h2>
<p>주사는 피부를 지나야 하는 일입니다. 뾰루지가 곪았거나 긁힌 상처가 있거나 얼굴이 넓게 달아올라 있다면, 가라앉은 뒤로 날짜를 옮깁니다. 전날 밤에 갑자기 올라왔다면 오시기 전에 알려 주세요. 걸음을 두 번 하지 않으시도록 날짜부터 다시 봅니다.</p>
<h2>지난 시술이 아직 자리를 잡는 중일 때</h2>
<p>보톡스는 2~4주 사이에, 이마 필러는 3~4주쯤 지나 모양이 자리를 잡습니다. 그 전의 거울은 모자라 보이기도 하고 지나쳐 보이기도 합니다. 이때 서둘러 더하면 무엇이 얼굴을 바꾸었는지 알기 어려워집니다.</p>
<p>그래서 다른 곳에서 받으신 것도 날짜를 여쭙습니다. 아직 이르다면, 더하기보다 기다려 보시기를 권합니다.</p>
<h2>떠올리신 시술이 답이 아닐 때</h2>
<p>"턱을 갸름하게 하고 싶어요." 같은 말씀이어도 <a href="square-jaw.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">씹는 근육</a>이 도드라진 분과 <a href="jawline.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">턱밑과 턱선</a>이 신경 쓰이는 분은 가는 길이 다릅니다. 시술 이름을 정해 오셨더라도, 얼굴을 직접 본 뒤 다른 길이 맞겠다고 판단하면 까닭부터 설명드립니다. 지금 하실 것이 없다면 없다고 말씀드립니다.</p>
<h2>미루기로 한 날, 가져가시는 세 가지</h2>
<ol class="sc">
<li>오늘 하지 않는 까닭</li>
<li>언제쯤이 알맞은지</li>
<li>그때 무엇부터 할지</li>
</ol>
<p style="margin-top:18px">들은 사람이 판단하고, 판단한 사람이 시술합니다. 그래서 다음에 오셔도 처음부터 다시 설명하지 않으셔도 됩니다. 앞둔 약속이 있다면 <a href="planning-around-a-date.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">날짜에서 거꾸로 세어 보는 법</a>을 먼저 읽어 보세요.</p>
<h2>알아 두실 점</h2>
<p>시술 뒤에는 붓기나 멍이 생길 수 있고, 드물게 감염이나 혈관 막힘 같은 부작용이 있을 수 있어 시술 전에 대표원장이 직접 설명드립니다.</p>''',
q=[('뾰루지나 여드름이 있어도 시술받을 수 있나요?','시술할 자리에 염증이 있다면 가라앉은 뒤로 미루시기를 권합니다. 자리와 정도에 따라 다르므로 대표원장이 직접 보고 정합니다.'),
('보톡스를 맞은 지 며칠 안 됐는데 더 맞아도 되나요?','보톡스는 2~4주 사이에 자리를 잡습니다. 그 전이라면 더하기보다 기다려 보시기를 권합니다. 받으신 날짜와 부위를 알려 주시면 상담이 정확해집니다.'),
('상담만 받고 돌아가도 되나요?','네. 그날 정하지 않으셔도 괜찮습니다. 톡스미의원은 평일 오전 10시부터 오후 3시 30분까지 예약제로 진료하고, 토요일·일요일·공휴일은 쉽니다.')],
rel='<a href="before-your-visit.html">상담 전에 알려 주시면 좋은 다섯 가지</a><br>함께 읽을 글: <a href="skin-toxin.html">피부 결을 위한 보톡스, 스킨톡스</a> · <a href="first-visit.html">처음 오시는 날, 흐름 그대로</a>'),
zh=dict(t='皮肤敏感、长痘时能做医美注射吗？院长会建议改期的三种情况',h='有些日子，我们会说"今天先不做"',
d='长痘发炎、上次的肉毒或玻尿酸还没稳定、想做的项目和想要的样子不一致。托斯美诊所代表院长写下会建议改期的三种情况，以及来首尔之前可以先告诉我们的事。',
alt='从托斯美诊所治疗室内看到的门，暖光落在门把手上',
b='''<p class="lead">有些日子，改期更合适：想做的部位正在发炎，上次的项目还没稳定，或者想做的项目和想要的样子并不一致。遇到这样的情况，托斯美诊所（TOXME CLINIC）的代表院长会在开始准备之前先告诉您。</p>
<h2>三种情况</h2>
<dl>
<dt>皮肤还没平静</dt><dd>有化脓的痘痘、抓伤，或脸上大片发红发热时，等平静下来再做。</dd>
<dt>上次的项目还没稳定</dt><dd>肉毒大约2至4周、额头玻尿酸大约3至4周后形态才稳定。在那之前，我们建议先等一等，而不是继续加。</dd>
<dt>想做的项目不是答案</dt><dd>同样是"想让脸小一点"，有人是咬肌，有人是下巴下方。院长看过之后，会先说明原因。现在不需要做的，也会直接告诉您。</dd>
</dl>
<h2>来首尔之前，请先告诉我们</h2>
<ol class="sc">
<li>到达和回国的日期。</li>
<li>最近做过什么、什么时候做的。</li>
<li>出发前皮肤突然发炎或受伤，请先联系我们再调整日程。</li>
</ol>
<h2>决定改期的那天</h2>
<p>为什么今天不做、什么时候合适、到时先做哪一项，院长会一并说明。面诊和注射是同一个人，下次不必从头再讲。</p>
<h2>请了解</h2>
<p>注射后可能出现肿胀或淤青，少数情况下可能出现感染、血管堵塞等不良反应，治疗前由代表院长亲自说明。</p>''',
q=[('脸上长痘，还能做注射项目吗？','如果想做的部位正在发炎，建议等平静之后再做。位置和程度不同，情况也不同，由代表院长看过后决定。'),
('几天前刚打过肉毒，可以再加吗？','肉毒在2至4周之间稳定。在那之前，我们建议先等一等。请告诉我们注射的日期和部位。'),
('可以只面诊，当天不做吗？','可以，当天不做决定也没有关系。看诊时间为周一至周五10:00至15:30，预约制，周六、周日及韩国公休日休诊。')],
rel='<a href="before-your-visit-zh.html">面诊之前，请先告诉我们五件事</a><br>延伸阅读: <a href="square-jaw-zh.html">脸显方：是肉，还是咬肌？</a> · <a href="first-visit-zh.html">初次到访，一步一步</a>'),
en=dict(t='Can I Get Injections with Irritated Skin? Three Times We Suggest Waiting',h='Some Days, We Say Not Today',
d='A breakout where the needle would go, recent toxin or filler that has not settled, or a treatment that does not match what you want. The head doctor of TOXME CLINIC in Seoul on when waiting is the better choice.',
alt='A closed treatment room door at TOXME CLINIC, warm light resting on the handle',
b='''<p class="lead">Some days, waiting is the better choice: when the area is inflamed, when your last treatment has not settled, or when the treatment you pictured does not match the look you want. At TOXME CLINIC, the head doctor tells you so before anything is prepared.</p>
<h2>When your skin needs to calm down</h2>
<p>An injection has to pass through the skin. If there is an infected spot, a scratch, or redness and heat across the face, we move the date until it settles. If it appears the night before, let us know before you set out.</p>
<h2>When your last treatment is still settling</h2>
<p>Toxin settles in between two and four weeks, and forehead filler takes about three to four. Before that, a mirror can make it look like too little or too much. We would rather wait than add. Please tell us the date, even if you were treated elsewhere.</p>
<h2>When the treatment you pictured is not the answer</h2>
<p>"I want a slimmer jaw" can mean the <a href="square-jaw-en.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">chewing muscle</a> for one person and the <a href="jawline-en.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">area under the chin</a> for another. After seeing your face, the head doctor explains why another route may fit better, and says so if you do not need anything now.</p>
<h2>What you take home that day</h2>
<p>Why not today, when would suit you, and what to begin with then. The doctor who listens is the one who treats, so you will not have to start over next time. If you are visiting Seoul, send us your travel dates first and we will look at what fits.</p>
<h2>Good to know</h2>
<p>Swelling or bruising can follow an injection, and in rare cases side effects such as infection or a blocked blood vessel can occur. The head doctor explains these in person before treatment.</p>''',
q=[('Can I have injections if I have acne or a breakout?','If the area to be treated is inflamed, we suggest waiting until it calms down. It depends on where and how much, so the head doctor decides after seeing it.'),
('I had a toxin injection a few days ago. Can I add more?','Toxin settles in between two and four weeks. Before that, we suggest waiting. Tell us the date and the area treated.'),
('Can I come for a consultation only?','Yes. You do not have to decide that day. We are open Monday to Friday, 10:00 to 15:30, by appointment, and closed on weekends and Korean public holidays.')],
rel='<a href="before-your-visit-en.html">Five things to tell us before your consultation</a><br>Read next: <a href="planning-around-a-date-en.html">Counting back from your date</a> · <a href="first-visit-en.html">Your first visit, step by step</a>'))
P.update(json.loads(rd(os.path.join(HERE,'jan.json'))))   # 1월 세 편(contour, both, nose). 문장은 jan.json에서 고친다
P.update(json.loads(rd(os.path.join(HERE,'jan2.json'))))   # 1월 둘째 세 편(jowl, light, rolling). 문장은 jan2.json에서 고친다. 'q'가 없는 글은 자주 묻는 질문·방문 안내 칸을 두지 않는다
JC='.jq{margin:clamp(30px,5vw,44px) 0;padding-left:22px;border-left:1px solid #c5a059;font:400 clamp(20px,3.4vw,27px)/1.65 "Noto Serif KR","Noto Serif SC",Georgia,serif}article .jq{color:#ecdcb2}.js{margin:36px 0 0;text-align:right;font:400 17px/1.7 "Noto Serif KR","Noto Serif SC",Georgia,serif}article .js{color:#ecdcb2}.jp{margin-top:36px;padding-top:24px;border-top:1px solid #24211d;font-size:15px}.jp b{font-weight:400;color:#ecdcb2}.jt i{display:block;margin-bottom:8px;font-style:normal;font-size:13px;letter-spacing:.14em;color:#c5a059}article table{width:100%;margin:clamp(40px,6vw,56px) 0 30px;border-collapse:collapse;font-size:15px;line-height:1.65}article th,article td{padding:14px 12px 14px 0;border-bottom:1px solid #24211d;text-align:left;vertical-align:top;font-weight:300;color:#cbcac5}article th{font-weight:400;color:#ecdcb2}article td:first-child{width:27%;color:#a59f93}article .jm{font-size:14.5px;color:#a59f93}'
L=dict(ko=dict(suf='',hl='ko',at='ko',n='톡스미의원 TOXME CLINIC',c='톡스미의원',idx='index.html',tpl='seumul-yeongi.html',faq='자주 묻는 질문',vis='방문 안내',
 v='톡스미의원은 예약제로 운영합니다. 비용은 <a href="../fees.html" style="color:#ecdcb2;border-bottom:1px solid #8c7239">비급여 진료비용 안내</a>에서, 예약 가능한 시간은 네이버 예약에서 보실 수 있습니다.',lab='한국어',
 rv='의료진 감수 · 톡스미의원 대표원장(의사)이 직접 상담하고 시술하는 내용을 바탕으로 썼습니다. <a href="../#doctor">의료진 소개</a> · '),
 zh=dict(suf='-zh',hl='zh-Hans',at='zh-CN',n='托斯美诊所 TOXME CLINIC',c='托斯美诊所',idx='zh.html',tpl='seumul-yeongi-zh.html',faq='常见问题',vis='来院须知',
 v='托斯美诊所采用预约制。价格可在<a href="../fees.html#zh" style="color:#ecdcb2;border-bottom:1px solid #8c7239">价格表</a>查看，也可以通过微信（toxmeclinic）咨询。',lab='中文',
 rv='<a href="../zh.html#doctor">代表院长介绍</a> · <a href="../fees.html#zh">价格表</a> · '),
 en=dict(suf='-en',hl='en',at='en',n='TOXME CLINIC',c='TOXME CLINIC',idx='en.html',tpl='seumul-yeongi-en.html',faq='Frequently asked questions',vis='Visiting us',
 v='TOXME CLINIC works by appointment. Fees are listed on our <a href="../fees.html#en" style="color:#ecdcb2;border-bottom:1px solid #8c7239">fee page</a>, and open times on Naver Booking.',lab='EN',
 rv='<a href="../en.html#doctor">About the head doctor</a> · <a href="../fees.html#en">Fees</a> · '))
p=P[which];slug=p['slug'];langs=[l for l in('ko','zh','en') if l in p];e=lambda s:html.escape(s,quote=True)
if which!='couture':shutil.copy(os.path.join(HERE,os.path.basename(p['img'])),p['img'])
IMG='https://toxme.co.kr/'+p['img']
alts=''.join(f'<link rel="alternate" hreflang="{L[l]["hl"]}" href="{S}{slug}{L[l]["suf"]}.html">\n' for l in('ko','zh','en'))+f'<link rel="alternate" hreflang="x-default" href="{S}{slug}.html">\n'
def nav(cur):
  o=[]
  for l in('ko','zh','en'):
    x=L[l];o.append(f'<span aria-current="page" lang="{x["at"]}">{x["lab"]}</span>' if l==cur else f'<a href="{slug}{x["suf"]}.html" lang="{x["at"]}" hreflang="{x["hl"]}">{x["lab"]}</a>')
  return ''.join(o)
for l in langs:
  a,x=p[l],L[l];t=rd('journal/'+x['tpl']);url=f'{S}{slug}{x["suf"]}.html';full=a['t']+' | '+x['n']
  one=lambda pat,rep,s:re.subn(pat,lambda m:rep,s,count=1,flags=re.S)
  def sub(pat,rep):
    global T;T,n=one(pat,rep,T);assert n==1,(l,pat)
  T=t
  sub(r'<title>.*?</title>',f'<title>{e(full)}</title>');sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{e(a["d"])}">')
  sub(r'<link rel="canonical"[^>]*>',f'<link rel="canonical" href="{url}">');sub(r'(<link rel="alternate" hreflang[^>]*>\n)+',alts)
  for k,v in(('title',full),('description',a['d']),('url',url),('image',IMG)):sub(rf'<meta property="og:{k}" content="[^"]*">',f'<meta property="og:{k}" content="{e(v)}">')
  org={"@type":"MedicalClinic","@id":"https://toxme.co.kr/#clinic","name":x['c'],"url":"https://toxme.co.kr/"}
  art={"@context":"https://schema.org","@type":"Article","headline":a['t'],"description":a['d'],"inLanguage":x['at'],"datePublished":date,"dateModified":date,"mainEntityOfPage":url,"author":org,"publisher":org,"image":IMG}
  fq={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":r}} for q,r in(a['q'] if 'q' in a else [(u,re.sub('<[^>]+>','',' '.join(re.findall(r'<p[^>]*>(.*?)</p>',v,re.S)))) for u,v in re.findall(r'<h2>([^<]*[?？])</h2>(.*?)(?=<h2|$)',a['b'],re.S)])]}
  hs=dict(ko='',zh='zh.html',en='en.html')[l];jn=dict(ko='저널',zh='诊所手记',en='Journal')[l];U='https://toxme.co.kr/'
  bc={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":v} for i,(n,v) in enumerate([(x['c'],U+hs),(jn,U+'journal/'+hs),(a['h'],url)])]}
  J=''.join(f'<script type="application/ld+json">{json.dumps(o,ensure_ascii=False)}</script>\n' for o in(art,fq,bc) if o.get('mainEntity',1))
  sub(r'(<script type="application/ld\+json">.*?</script>\s*)+',J)
  sub(r'(<nav class="lang"[^>]*>).*?</nav>',re.search(r'<nav class="lang"[^>]*>',T).group(0)+nav(l)+'</nav>')
  cap=f'\n<figcaption style="margin-top:10px;font-size:13px;color:#8f897e">{a["cap"]}</figcaption>' if 'cap' in a else ''
  A=f'''<article>
<p class="eb"><a href="{'./' if l=='ko' else x['idx']}" lang="en">JOURNAL</a><time datetime="{date}">{DD(l)}</time></p>
<h1>{a.get('hh',a['h'])}</h1>
<p class="kick" lang="en">ONE DOCTOR, ONE PATIENT.</p>
<figure>
<img src="../{p['img']}" width="{p['wh'][0]}" height="{p['wh'][1]}" alt="{e(a['alt'])}" fetchpriority="high" decoding="async">{cap}
</figure>
{a['b']}
'''+(f'''<h2>{x['faq']}</h2>
'''+'\n'.join(f'<h3>{q}</h3>\n<p>{r}</p>' for q,r in a['q'])+f'''
<h2>{x['vis']}</h2>
<p>{x['v']}</p>
''' if 'q' in a else '')+f'''<p class="rv">{x['rv']}{a['rel']}</p>
</article>'''
  sub(r'<article>.*</article>',A)
  if '.rv{' not in T:sub(r'</style>\s*(?=<script|</head>)','.rv{margin:48px 0 0;padding-top:20px;border-top:1px solid #24211d;font-size:13px;line-height:1.8;color:#a59f93}.rv a{color:#ecdcb2;border-bottom:1px solid #4a4335}\n</style>\n')
  if 'h3{' not in T:sub(r'\.rv\{','h3{margin:22px 0 6px;font:500 17px/1.5 "Noto Serif KR","Noto Serif SC",Georgia,serif;color:#ecdcb2}\n.rv{')
  if l=='zh':assert 'data-copy="toxmeclinic"' in T   # 위챗 상담 단추는 이제 틀에 들어 있음
  if 'q' not in a:sub(r'\.rv\{',JC+'\n.rv{')
  T=nx.fix(T,l)   # 함께 읽을 글과 집계 스크립트
  wr(f'journal/{slug}{x["suf"]}.html',T)
  i='journal/'+x['idx'];s=rd(i);assert slug+x['suf']+'.html"' not in s
  li=f'<li><a href="{slug}{x["suf"]}.html"><time datetime="{date}">{DD(l)}</time><span class="tt">{html.escape(a["t"],quote=False)}</span><span class="sm">{html.escape(a["d"],quote=False)}</span></a></li>\n'
  s,n=re.subn(r'(<ul class="list">\n)',lambda m:m.group(1)+li,s,count=1);assert n==1;wr(i,s)
if which=='couture':
  f='journal/seumul-and-couture.html';s=rd(f)
  s=re.sub(r'(<link rel="alternate" hreflang[^>]*>\n)+',lambda m:alts,s,count=1)
  s=re.sub(r'(<nav class="lang"[^>]*>).*?</nav>',lambda m:m.group(1)+nav('ko')+'</nav>',s,count=1,flags=re.S);wr(f,s)
sm=rd('sitemap.xml')
sm=re.sub(r'  <url>\n    <loc>'+re.escape(S+slug)+r'(-zh|-en)?\.html</loc>.*?</url>\n','',sm,flags=re.S)
xa=''.join(f'    <xhtml:link rel="alternate" hreflang="{L[l]["hl"]}" href="{S}{slug}{L[l]["suf"]}.html"/>\n' for l in('ko','zh','en'))+f'    <xhtml:link rel="alternate" hreflang="x-default" href="{S}{slug}.html"/>\n'
new=''.join(f'  <url>\n    <loc>{S}{slug}{L[l]["suf"]}.html</loc>\n    <lastmod>{date}</lastmod>\n{xa}    <image:image><image:loc>{IMG}</image:loc></image:image>\n  </url>\n' for l in('ko','zh','en'))
wr('sitemap.xml',sm.replace('</urlset>',new+'</urlset>'))
subprocess.run([sys.executable,'tools/make_rss.py'],check=True)
if which!='couture':
  s=rd('llms.txt');k='- [리쥬란, 권하기 전에 먼저 살피는 것]';assert k in s
  wr('llms.txt',s.replace(k,f'- [{p["ko"]["t"]}]({S}{slug}.html)\n'+k,1))
if which=='contour':   # 첫 화면 윤곽주사 칸의 '이야기 읽기'를 이 글로 바꿈
  for f,u in(('index.html',''),('zh.html','-zh'),('en.html','-en')):
    s=rd(f);k=f'href="journal/jawline{u}.html" data-jr="contour"'
    if s.count(k)==1:wr(f,s.replace(k,f'href="journal/contour-injection{u}.html" data-jr="contour"'))
print('done',which,date)
