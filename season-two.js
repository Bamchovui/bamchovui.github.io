const l = (vi, en) => ({ who: "Cục Lười", vi, en });
const m = (vi, en) => ({ who: "Mừng", vi, en });
const note = (vi, en) => ({ vi, en });
const L = (x, y, face = "calm", size = 220, tilt = 0) => ({ kind: "lazy", x, y, face, size, tilt });
const M = (x, y, size = 1, tilt = 0, face) => ({ kind: "friend", x, y, size, tilt, face });
const P = (kind, x, y, scale = 1, variant = "", tilt = 0) => ({ kind, x, y, scale, variant, tilt });
const p = (vi, en, dialogue, actors, props, view) => ({ vi, en, dialogue, drawing: { actors, props, view } });
const e = (slug, title, englishTitle, room, panels) => ({
  slug, title, room,
  panels: panels.map(({ vi, dialogue, drawing }) => ({
    description: vi,
    lines: dialogue.map(({ who, vi: text }) => who ? { who, text } : text),
    drawing
  })),
  english: [englishTitle, ...panels.map(({ en, dialogue }) => [en, ...dialogue.map(line => line.en)])]
});

export const seasonTwo = [
  e("ghe-da-dat", "Ghế có người", "Seat Taken", 5, [
    p("Hai cái ghế trống. Cục Lười mang theo túi và mũ bảo hiểm.", "Two empty chairs. Lazy brings a bag and a helmet.", [m("Chọn ghế đi, tao gọi nước.", "Pick a seat. I'll order the drinks.")], [M(188,327), L(647,327)], [P("chair",359,252), P("chair",487,252), P("bag",553,290,.72), P("helmet",609,292,.53)]),
    p("Cục Lười để túi riêng trên một ghế, ghế kia kê cái mũ.", "Lazy reserves one chair for the bag and the other for a helmet.", [l("Tao giữ chỗ cẩn thận lắm.", "I'm very good at saving seats.")], [L(658,328,"smile")], [P("chair",359,252), P("chair",487,252), P("bag",360,222,.9), P("helmet",487,241,.62)]),
    p("Mừng mang hai cốc ra. Cả hai ngồi bệt hai bên ghế, túi và mũ vẫn ở trên.", "Mung brings two drinks. They sit on the floor while the bag and helmet get chairs.", [m("Hai vị trên ghế uống gì ạ?", "And what can I get you two up on the chairs?")], [M(245,341,.86,0, "laugh"), L(610,348,"realize",167)], [P("chair",359,252), P("chair",487,252), P("bag",360,222,.9), P("helmet",487,241,.62), P("cup",172,300,.75), P("cup",700,307,.75)])
  ]),
  e("da-tan", "Để dành cục đá", "Saving an Ice Cube", 2, [
    p("Mừng và Cục Lười nhìn cục đá cuối cùng nằm trên khay.", "Mung and Lazy look at the last ice cube in the tray.", [m("Cục cuối. Mày lấy đi.", "Last one. You take it.")], [M(208,327), L(365,325,"smile")], [P("ice",520,281,1.5,"tray")]),
    p("Cục Lười ngắm cục đá đặt riêng trên đĩa, bên cạnh ly nước.", "Lazy admires the cube on a plate beside the drink.", [l("Lát nóng nhất tao mới bỏ vô.", "I'll put it in when it's hottest.")], [L(373,328,"smile")], [P("tray",543,266,1.17,"empty"), P("ice",540,252,.95), P("cup",660,271,1,"water")], [520,252,1.12]),
    p("Đĩa chỉ còn vũng nước. Cục Lười nghiêng cả đĩa đổ vào ly.", "Only a puddle remains. Lazy tips the plate into the glass.", [l("Tới lúc rồi.", "Now's the time."), m("Chúc mừng mày làm được nước.", "Congratulations. You made water.")], [M(232,327,1,-.1, "laugh"), L(399,323,"realize")], [P("tray",526,223,1,"melted",.30), P("drops",567,247,.65), P("cup",595,277,1.18,"water")])
  ]),
  e("chuong-cuoi", "Chuông cuối", "The Last Alarm", 1, [
    p("Một chiếc đồng hồ đặt cạnh gối.", "One alarm clock sits beside a pillow.", [l("Tao đặt thêm vài cái chuông cho chắc.", "I'll set a few more alarms, just in case.")], [L(337,329,"smile")], [P("pillow",231,292,.75), P("clock",473,283,.93,"alarm")]),
    p("Bốn chiếc đồng hồ đặt xung quanh gối đang rung cùng lúc.", "Four clocks ring around the pillow at once.", [note("Sáng hôm sau.", "The next morning.")], [], [P("pillow",399,251,1.3), P("clock",220,281,1,"ring"), P("clock",343,213,.85,"ring"), P("clock",465,210,.82,"ring"), P("clock",573,278,1,"ring")], [400,245,1.12]),
    p("Bốn đồng hồ vẫn rung. Mừng tỉnh cả ngủ. Cục Lười vẫn ngủ ôm gối.", "The four alarms wake Mung up. Lazy is still asleep with the pillow.", [m("Bốn cái chuông, cái nào cũng gọi tao dậy giùm mày.", "Four alarms. Every single one woke me up for you.")], [M(234,331,1.09,-.12, "doubt"), L(598,319,"calm",198,-.26)], [P("clock",344,299,.86,"ring"), P("clock",436,287,.76,"ring"), P("clock",359,244,.73,"ring"), P("clock",438,223,.74,"ring"), P("pillow",672,293,.7)])
  ]),
  e("tui-trong-tui", "Túi trong túi", "A Bag for the Bag", 6, [
    p("Mừng mang túi nhỏ đến cửa. Cục Lười chọn một túi to hơn.", "Mung heads to the door with a little bag. Lazy picks a bigger one.", [m("Mang một cái túi đi chợ thôi.", "Just take one bag to the market.")], [M(205,327), L(584,328)], [P("bag",294,263,.78), P("bag",462,270,1.29)]),
    p("Túi to phình ra, bên trong ló đỉnh ba túi nhỏ.", "Three spare bags poke out of the big bag.", [l("Tao mang thêm túi đựng túi dự phòng.", "I brought a bag for the spare bags.")], [L(304,327,"smile")], [P("bag",505,211,1.07), P("bag",550,230,.99), P("bag",580,215,.91), P("bag",545,266,1.55)], [484,253,1.08]),
    p("Mừng ôm đồ vừa mua. Cục Lười xách túi căng chỉ toàn túi.", "Mung carries the groceries while Lazy's bag is full of bags.", [m("Mua thêm cái túi đựng đồ ăn được không?", "Can we buy a bag for the actual food?")], [M(230,327,1,.12, "doubt"), L(608,326,"realize")], [P("tray",301,262,.93,"bread"), P("tin",284,223,.72), P("bag",465,264,1.6), P("bag",441,214,.72)])
  ]),
  e("tam-ve-giu-cho", "Vé lấy bánh", "Cookie Claim Ticket", 7, [
    p("Mừng chỉ miếng bánh cuối trên khay. Cục Lười có sẵn một tấm vé.", "Mung points at the last cookie. Lazy has a ticket ready.", [m("Cái cuối ai ăn?", "Who's having the last one?")], [M(235,327), L(613,328)], [P("tray",432,272,1,"empty"), P("cookie",433,253,.7), P("ticket",503,228,.63,"1")]),
    p("Tấm vé số một cắm ngay trên chiếc bánh.", "A number-one ticket is stuck in the last cookie.", [l("Tao đặt chỗ. Lát tao ăn.", "I booked it. I'll eat it later.")], [L(360,330,"smile")], [P("tray",530,269,1.2,"empty"), P("cookie",530,251,.8), P("ticket",532,226,.85,"1",-.10)], [481,249,1.17]),
    p("Khay hết bánh, chỉ còn tấm vé. Mừng lau vụn bánh trên má.", "The cookie is gone. Mung has crumbs on one cheek. The ticket is untouched.", [m("Tao giữ chỗ dùm mày. Nguyên cái vé đây.", "I saved your reservation. The ticket's untouched.")], [M(231,326,1.09,0, "laugh"), L(600,325,"surprised")], [P("cookie",250,267,.25), P("tray",424,274,1.16,"empty"), P("ticket",426,255,.78,"1",.13)])
  ]),
  e("quat-doi-luot", "Xoay qua tí", "Just a Little to the Left", 4, [
    p("Cục Lười ngồi ngay hướng gió, Mừng ở ngoài luồng gió.", "Lazy gets the full breeze. Mung sits just outside it.", [m("Xoay qua tao tí.", "Turn it toward me a bit.")], [M(199,326), L(573,327,"smile")], [P("fan",410,245,1,"on"), P("drops",217,234,.67)]),
    p("Cục Lười xoay quạt sang bên Mừng, nhưng vẫn ôm chân quạt.", "Lazy turns the fan toward Mung, still hugging its stand.", [l("Rồi. Giờ công bằng.", "There. Fair and square.")], [M(225,325,1), L(432,328)], [P("fan",418,231,1.08,"left")], [381,244,1.08]),
    p("Mừng nhìn Cục Lười đã dời chỗ sang bên này, ngồi chắn ngay trước mặt quạt.", "Lazy moves to Mung's side and sits directly in front of the fan.", [m("Tao nhờ mày xoay quạt. Có nhờ mày xoay theo đâu.", "I asked you to turn the fan. You didn't have to move with it.")], [M(176,330,1,-.14, "doubt"), L(347,330,"smile",248)], [P("fan",512,239,1,"left"), P("drops",182,235,.7)])
  ]),
  e("tui-phong-cap", "Nhẹ cái túi", "Light Packing", 6, [
    p("Cục Lười đứng khom vì túi đựng đầy sách. Mừng chỉ khe túi căng.", "Lazy bends under a bag packed with books. Mung points at the strained bag.", [m("Bớt đồ đi. Cái túi sắp bục rồi.", "Take something out. Your bag is about to burst.")], [M(224,328),L(624,324,"frown",221,-.13)], [P("bag",487,266,1.4),P("book",494,224,.74),P("comicStack",519,239,.54)]),
    p("Cục Lười đặt hai chồng truyện xuống, túi giờ phẳng xẹp.", "Lazy sets down two stacks of comics; the bag is empty now.", [l("Rồi. Nhẹ hẳn.", "There. Much lighter.")], [L(349,327,"smile")], [P("bag",510,266,.85),P("comicStack",586,279,.89),P("comicStack",665,276,.73)], [499,256,1.05]),
    p("Ra tới cửa, Cục Lười dùng hai tay bê chồng sách, túi trống treo ngay ngắn bên hông.", "At the door, Lazy carries the books in both hands. The empty bag hangs neatly at one side.", [m("Nhẹ cái túi. Còn mày?", "The bag is lighter. How about you?")], [M(222,329,1,-.12, "wide"),L(575,327,"frown",228,-.12)], [P("bag",670,282,.82),P("comicStack",541,255,1.12),P("comicStack",538,211,1.02)])
  ]),
  e("giu-chiec-cup", "Giữ tách", "Hold My Cup", 5, [
    p("Mừng đưa tách cho Cục Lười rồi cúi lấy cái túi.", "Mung hands Lazy a cup and bends to pick up a bag.", [m("Giữ tách cho tao một chút.", "Hold my cup for a second.")], [M(228,325,1,.1),L(564,328)], [P("bag",229,291,.8),P("cup",452,239,1.18)]),
    p("Cục Lười dùng cả cuốn truyện và một bát úp để kê tách ngang tầm mắt.", "Lazy props the cup at eye level with a comic and an upside-down bowl.", [l("Tao kê chỗ chắc chắn nhất.", "I found the most secure spot.")], [L(332,326,"smile")], [P("bowl",501,278,1.24,"empty",3.14),P("book",499,250,.91),P("cup",500,222,1.08)], [472,254,1.13]),
    p("Mừng quay lại. Tách an toàn trên trụ kê, Cục Lười giữ chặt quai chiếc túi thay vì cốc.", "Mung returns. The cup sits safely on its stand, and Lazy is holding the bag instead.", [l("Mày giữ giùm cái giá đỡ nha. Tao đi lấy nước.", "Hold the cup stand for me, will you? I’m getting some water.")], [M(221,329,1,-.13, "doubt"),L(626,327,"smile")], [P("bowl",429,280,1.17,"empty",3.14),P("book",429,251,.9),P("cup",427,224,1.05),P("bag",676,283,.81)])
  ]),
  e("op-dien-thoai-mua", "Che mưa", "Rain Cover", 4, [
    p("Hai đứa cùng đứng ngoài ban công khi có mưa.", "Both friends are on the balcony when it starts raining.", [m("Mưa rồi. Che cái gì trước?", "It's raining. What do we cover first?")], [M(216,326), L(510,328,"realize")], [P("drops",250,128,1.2), P("drops",558,96,1.2), P("phone",623,269,1,"MÁY")]),
    p("Cục Lười bật ô và nghiêng hẳn về chiếc điện thoại trên bàn thấp.", "Lazy opens the umbrella directly over the phone on a low table.", [l("Cái gì sợ nước nhất chứ.", "Whatever hates water most.")], [L(360,326,"frown")], [P("umbrella",568,153,.97), P("phone",590,277,1.02,"MÁY"), P("drops",349,133,1.15)]),
    p("Cả hai ướt sũng ở ngoài ô. Điện thoại khô cong nằm giữa vùng che.", "Both friends are soaked. The phone is perfectly dry.", [m("Mai nhờ nó phơi đồ giùm luôn.", "It can hang the washing out tomorrow, then.")], [M(208,327,1,-.12, "doubt"), L(374,327,"frown")], [P("umbrella",593,154,1), P("phone",608,277,1,"MÁY"), P("drops",222,173,1.15), P("drops",367,158,1.14), P("drops",339,230,.8)])
  ]),
  e("hop-banh-cai-khau", "Hộp thiếc bí ẩn", "The Cookie Tin Incident", 7, [
    p("Cục Lười khui hộp thiếc có hình bánh dưới đèn.", "Lazy opens a cookie tin under the lamp.", [l("Mừng ơi, hộp bánh còn nặng lắm!", "Mung! The cookie tin is still heavy!")], [L(357,325,"smile")], [P("tin",515,270,1.26), P("lamp",680,220,.87)]),
    p("Nắp bật lên, bên trong là cuộn chỉ và kẹp.", "The lid lifts to reveal thread and clips.", [note("Cạch.", "Click.")], [L(339,325,"surprised",242)], [P("tin",523,283,1.33,"sewing"), P("clip",566,294,.75)], [496,251,1.15]),
    p("Mừng chìa chiếc tất thủng vào cạnh hộp kim chỉ.", "Mung holds up a sock with a hole beside the sewing tin.", [m("Hên quá. Khâu dùm tao cái tất luôn.", "Good timing. You can mend my sock too.")], [M(223,327,1,-.12, "laugh"), L(546,325,"frown")], [P("tin",449,278,1.04,"sewing"), P("sock",332,253,1.15,"hole",-.24)])
  ]),
  e("qua-tang-nhau", "Gói quà", "Gift Wrap", 3, [
    p("Mừng đặt hộp quà nhỏ và một tờ giấy bên cạnh.", "Mung sets down a small gift and a sheet of wrapping paper.", [m("Gói dùm tao. Quà cho mày, đừng có nhìn bên trong.", "Wrap this for me. It's for you, so don't peek.")], [M(218,330),L(627,327,"realize")], [P("carton",382,279,.82),P("paper",522,290,1.14)]),
    p("Cục Lười cúi sát, dán kẹp lên lớp giấy hơi nhăn.", "Lazy bends over the wrinkled paper and clips it shut.", [l("Tao còn làm nơ luôn.", "I even put a bow on it.")], [L(361,325,"smile",241,.1)], [P("carton",495,275,1.14),P("paper",507,245,.72),P("clip",515,227,1.56)], [454,250,1.09]),
    p("Cục Lười giơ tấm giấy gói không, còn Mừng lật chiếc hộp trống.", "Lazy holds up the wrapping by itself. Mung tips over the empty box.", [l("Tao lắc thử. Hộp này trống mà!", "I shook it. This box is empty!"), m("Ừ. Quà là cái hộp. Mày gói quà cho mình đẹp ghê.", "Yes. The box is the gift. You wrapped it beautifully.")], [L(287,327,"frown"),M(663,326,.96,-.1, "laugh")], [P("paper",381,239,1.15,""),P("carton",539,269,1.1,"open",.18)])
  ]),
  e("keo-rem", "Kéo rèm ra", "Let the Sun In", 1, [
    p("Ánh nắng rọi xiên lên giường. Mừng đứng cạnh đèn.", "Sunlight cuts across the bed. Mung stands by the lamp.", [m("Mở rèm cho mày tỉnh ngủ ha.", "I'll open the curtains so you wake up.")], [M(189,327),L(453,316,"calm",213,-.16)], [P("sun",612,74,.91),P("pillow",539,296,.91)]),
    p("Cục Lười nheo mặt. Vệt sáng rơi trúng mắt.", "Lazy squints right into the sunbeam.", [note("Rẹt.", "Swish.")], [L(405,323,"frown",295,-.06)], [P("sun",570,82,1.08)], [474,246,1.18]),
    p("Nắng vẫn đầy phòng. Cục Lười úp cuốn sách đang mở lên mắt.", "The room is still bright. Lazy uses an open book as an eye mask.", [l("Ừ, cứ mở. Tao kéo rèm riêng rồi.", "Leave them open. I have my own curtains.")], [M(217,327,1,-.1, "doubt"),L(507,322,"smile",261,-.03)], [P("book",510,217,1.42,"open",-.03),P("sun",660,79,.8)])
  ]),
  e("keo-xuong-day", "Gọi ngay bên cạnh", "Face to Face", 3, [
    p("Hai đứa ngồi sát nhau. Cục Lười bấm gọi video.", "They sit side by side. Lazy starts a video call.", [m("Sao mày gọi tao? Tao ngồi đây mà.", "Why are you calling me? I'm right here.")], [M(319,324),L(501,324)], [P("phone",441,231,1.09,"video")]),
    p("Cục Lười xoay điện thoại để màn hình bắt được cả hai.", "Lazy angles the phone to fit both faces.", [l("Để tao cho mày coi cái này.", "I want to show you something.")], [M(335,325,1.03,.08),L(480,328,"smile",223,-.08)], [P("phone",405,229,1.22,"video")], [414,252,1.16]),
    p("Cục Lười đưa điện thoại sang sát mặt Mừng. Mừng quay đầu nhìn thẳng Cục Lười.", "Lazy pushes the screen toward Mung, who turns to look at Lazy in person.", [l("Nhìn màn hình chứ. Tao gọi video cho mày để nhìn mày mà.", "Look at the screen. I called you so I could see you.")], [M(296,326,1.15,-.18, "wide"),L(550,325,"smile",240)], [P("phone",415,219,1.28,"video")])
  ]),
  e("sinh-nhat-cay", "Sinh nhật cái cây", "The Plant's Birthday", 4, [
    p("Một chậu cây đặt giữa hai đứa, một cái bánh nhỏ bên cạnh.", "A potted plant sits between them with a tiny cake beside it.", [l("Hôm nay cây tròn một tuổi ở nhà mình.", "Today marks a year since we got this plant.")], [M(205,330),L(609,325,"smile")], [P("plant",399,253,1.1),P("cake",503,278,.71)]),
    p("Cục Lười ghé bánh lại gần lá, đợi cây thổi nến.", "Lazy holds the cake up to the plant, waiting for it to blow out the candle.", [m("Ai thổi nến?", "Who's blowing out the candle?")], [L(346,324,"realize",231)], [P("plant",571,258,1.15),P("cake",482,247,.9)], [483,247,1.1]),
    p("Quạt bật thổi tạt ngọn nến và cây. Cục Lười ăn bánh một mình.", "The fan blows at the candle and plant while Lazy eats the cake.", [l("Tao đại diện cây ăn. Quạt đại diện cây thổi.", "I eat on behalf of the plant. The fan blows on its behalf.")], [L(264,329,"smile"),M(679,325,1,-.11, "wide")], [P("cake",355,265,.65),P("fan",483,251,.84,"on"),P("plant",595,269,.98,"wind")])
  ]),
  e("cam-on-vi-da-nho", "Buộc dây nhắc việc", "A String Reminder", 3, [
    p("Mừng buộc một đoạn chỉ đỏ quanh chùm chìa khóa.", "Mung ties a red string around the keys.", [m("Thấy dây đỏ là nhớ mang chìa khóa.", "When you see the red string, remember your keys.")], [M(255,325),L(612,329)], [P("keys",446,264,1.25),P("thread",457,266,.71,"loop")]),
    p("Cục Lười kéo đoạn chỉ khỏi chùm khóa, bỏ riêng cạnh túi.", "Lazy takes the string off and sets it beside the bag.", [l("Để tao cầm luôn dây cho khỏi quên.", "I'll take the string with me so I don't forget.")], [L(347,328,"smile")], [P("keys",442,276,.91),P("thread",535,277,.58,"loop"),P("bag",606,272,1)], [486,252,1.08]),
    p("Túi đi rồi. Chìa khóa vẫn trên bàn. Cục Lười ló vào cửa, giơ mỗi sợi chỉ.", "The bag is gone. The keys are still on the table. Lazy peeks in holding only the string.", [l("Tao nhớ mang dây nè. Nó nhắc cái gì vậy?", "I remembered the string. What was it supposed to remind me of?")], [M(220,327,1,-.09, "doubt"),L(638,327,"frown")], [P("keys",371,279,1.23),P("thread",504,263,.92,"loop")])
  ]),
  e("quanh-coi-dat", "Dọn bụi vòng tròn", "The Clean Spot", 7, [
    p("Cục Lười nhấc một chồng truyện khỏi bàn để lau.", "Lazy lifts a pile of comics to dust underneath.", [l("Tao lau phần bụi nhất trước.", "I'm starting with the dustiest spot.")], [L(350,325,"smile")], [P("comicStack",491,217,.95),P("flour",489,289,1.5,"dust"),P("spray",631,274,.88)]),
    p("Một khoảng trống sạch hình chữ nhật giữa bụi.", "A clean rectangle sits in the middle of the dust.", [note("Xong một chỗ.", "One spot done.")], [L(309,331,"smile",203)], [P("flour",453,276,.8,"dust"),P("flour",610,275,.81,"dust"),P("comicStack",657,227,.82)], [479,253,1.12]),
    p("Tất cả bụi đã bị Cục Lười lùa thành một đống ngay dưới chồng truyện.", "Lazy has swept all the dust into one pile directly under the comics.", [m("Đống bụi biến đâu rồi?", "Where did the dust go?"), l("Dưới chồng truyện. Tao cho bụi đọc truyện.", "Under the comics. I gave the dust something to read.")], [M(226,327,1,0, "doubt"),L(596,329,"smile")], [P("flour",435,290,1.47,"dust"),P("comicStack",435,239,1.14),P("spray",674,292,.6)])
  ]),
  e("deu-qua", "Chia đều", "Even Split", 2, [
    p("Mừng đặt hai cái bát và một chiếc bánh tròn.", "Mung sets out two bowls and one round cookie.", [m("Chia đều làm hai nha.", "Split it right down the middle.")], [M(233,325),L(579,326)], [P("bowl",358,285,.72),P("bowl",476,285,.72),P("cookie",418,226,1.22)]),
    p("Cục Lười nâng thước sát bên bánh, vẻ tập trung.", "Lazy holds a ruler up to the cookie, concentrating.", [l("Đợi. Tao đo phần không đều trước.", "Hang on. I'll measure the uneven bit first.")], [L(413,324,"frown",230,.06)], [P("cookie",519,241,.99),P("ruler",527,273,.85,"",1.57)], [480,246,1.12]),
    p("Trong hai bát là hai mẩu bánh bé bằng nhau. Vụn bánh dính quanh miệng Cục Lười.", "Both bowls hold matching tiny crumbs. The rest is all around Lazy's mouth.", [l("Đều tới từng mi-li-mét.", "Even to the last millimeter.")], [M(221,324,1,-.17, "wide"),L(615,325,"smile")], [P("bowl",359,277,.85),P("bowl",476,277,.85),P("cookie",359,267,.24),P("cookie",476,267,.24),P("cookie",595,276,.29)])
  ]),
  e("nghi-ngoi-cho-dung", "Giờ nghỉ", "Scheduled Break", 3, [
    p("Cục Lười đặt đồng hồ cạnh cuốn sách mở.", "Lazy sets a timer beside an open book.", [l("Tao học 25 phút, nghỉ 5 phút.", "I'll study for 25 minutes, then rest for five.")], [L(326,326,"smile"),M(662,327)], [P("clock",510,260,1,"alarm"),P("book",418,290,1.02,"open")]),
    p("Chuông reo. Cục Lười đang ôm gối, sách còn nguyên trang.", "The timer goes off. Lazy is hugging a pillow; the book hasn't moved.", [note("25 phút sau.", "25 minutes later.")], [L(394,311,"calm",233,-.21)], [P("pillow",460,299,.97),P("book",241,285,.81,"open"),P("clock",566,272,1.04,"ring")]),
    p("Cục Lười mở sách, Mừng cầm đồng hồ chặn trước.", "Lazy opens the book. Mung holds the timer in the way.", [l("Giờ mới học được nè.", "Now I'm ready to study."),m("Không. Hết giờ rồi. Tới giờ nghỉ.", "Nope. Time's up. It's break time.")], [L(522,328,"realize",233),M(219,326,1,-.09, "laugh")], [P("clock",336,233,1.05),P("book",505,294,1.25,"open")])
  ]),
  e("chup-cham", "Cười tự nhiên", "Smile Naturally", 5, [
    p("Mừng giơ máy. Cục Lười nhe miệng cứng đờ.", "Mung raises the camera. Lazy puts on a stiff grin.", [m("Cười tự nhiên tí.", "Smile a little more naturally.")], [M(222,326),L(625,328,"smile",243,-.04)], [P("camera",299,217,1.04)]),
    p("Cục Lười nhăn mặt. Máy ảnh vẫn chưa chụp.", "Lazy's face scrunches up. The camera still hasn't clicked.", [l("Tự nhiên là sao? Từ nãy tao toàn dùng miệng tao.", "What do you mean, naturally? It's my own mouth.")], [L(453,328,"frown",308,.07)], [P("camera",250,227,.87)], [456,242,1.08]),
    p("Mừng đặt bánh xuống. Cục Lười cười tít mắt. Máy ảnh vẫn chĩa vào bánh.", "Mung puts down a cookie. Lazy beams, but the camera is pointed at the cookie.", [m("Đẹp rồi.", "Perfect."),l("Tao hay cái bánh?", "Me or the cookie?")], [M(217,324,1,0, "laugh"),L(639,326,"smile",247)], [P("cookie",457,263,1.08),P("camera",324,254,1.43,"cookie",.10)])
  ]),
  e("de-coc", "Lót cốc", "The Coaster", 5, [
    p("Mừng trượt một chiếc lót giấy bên dưới tách cà phê.", "Mung slides a paper coaster under a coffee cup.", [m("Kê lót vô cho khỏi ướt bàn.", "Use a coaster so the table stays dry.")], [M(231,328),L(579,326)], [P("paper",432,292,.83),P("cup",429,271,1.11)]),
    p("Cục Lười nhấc cốc lên. Chiếc lót ướt dính dưới đáy.", "Lazy lifts the cup. The damp coaster sticks to its base.", [note("Nhấc lên một cái…", "One lift later…")], [L(359,328,"realize",242)], [P("cup",468,211,1.35),P("paper",472,239,.83)], [447,245,1.12]),
    p("Cục Lười giơ cốc lên, bên dưới dính ba tờ lót. Mừng đang cầm tờ thứ tư.", "Three coasters are stuck to Lazy's cup. Mung holds a fourth.", [l("Cho tao cái thứ tư. Bộ sưu tập sắp đủ rồi.", "Give me the fourth one. I'm nearly done with my collection.")], [L(359,329,"smile"),M(643,327,1,-.1, "wide")], [P("cup",485,228,1.2),P("paper",489,252,.92),P("paper",486,262,.9),P("paper",492,272,.93),P("paper",574,247,.57)])
  ]),
  e("lich-roi", "Xé lịch", "Tear-Off Calendar", 3, [
    p("Mừng nhìn tờ danh sách chưa làm đặt cạnh đồng hồ.", "Mung looks at the unfinished list by the clock.", [m("Việc hôm qua còn nguyên nè.", "Yesterday's chores are still here.")], [M(214,327),L(628,329)], [P("recipe",405,262,1.16,"blank"),P("clock",543,277,.77)]),
    p("Cục Lười xé tờ cũ, để tờ mới trắng tinh vào đúng chỗ.", "Lazy tears off the old sheet and puts a blank one in its place.", [l("Hôm nay mới rồi.", "It's a fresh day.")], [L(356,327,"smile")], [P("paper",463,244,.86,"",-.3),P("recipe",568,266,1.04,"clean")], [480,248,1.10]),
    p("Tờ mới vẫn trắng. Chậu bên cạnh đầy giấy xé từ mấy ngày trước.", "The new sheet is blank. A pot nearby is overflowing with torn pages.", [m("Việc duy nhất làm đều: xé tờ việc cần làm.", "One chore you never miss: tearing up the chore list.")], [M(232,330,1,-.13, "doubt"),L(653,327,"realize")], [P("recipe",362,258,1.12,"clean"),P("paper",497,232,.8,"",.4),P("paper",563,218,1.02,"",-.26),P("paper",609,239,.77),P("pot",552,275,1.35)])
  ]),
  e("muon-nho-gio", "Nhớ khóa cửa", "Lock the Door", 6, [
    p("Mừng giữ chùm chìa khóa cạnh túi.", "Mung holds the keys beside the bag.", [m("Mày đi sau. Nhớ khóa cửa.", "You're leaving last. Remember to lock up.")], [M(228,327),L(586,329)], [P("keys",333,232,.88),P("bag",361,288,1.1)]),
    p("Cục Lười đặt chìa kẹp vào cuốn sách đang đọc dở.", "Lazy uses the keys as a bookmark.", [l("Để đây là nhớ chắc.", "I definitely won't forget them here.")], [L(343,328,"smile")], [P("book",495,279,1.23,"open"),P("keys",496,266,1.18)], [479,251,1.14]),
    p("Cục Lười đã ở ngoài, ôm cuốn sách dày đang gập. Chìa khóa đã rút khỏi sách, nằm ngay cạnh cửa.", "Outside, Lazy holds a closed book while the keys sit by the door, out of the book.", [l("Khóa được rồi. Nhưng giờ tao không biết mình đọc tới đâu.", "I locked the door. Now I've lost my place in the book.")], [L(468,330,"frown",261),M(220,327,1,-.1)], [P("book",480,264,1.3),P("keys",599,260,1.1,"",.78)])
  ]),
  e("tuoi-nho-huong", "Gió mang nước", "Watering by Air", 4, [
    p("Mừng để chai xịt sát chậu cây.", "Mung sets the spray bottle beside the plant.", [m("Xịt nhẹ thôi nha.", "Just give it a little mist.")], [M(212,327),L(461,326)], [P("plant",591,268,1.04),P("spray",526,274,.92)]),
    p("Cục Lười xịt ngay trước mặt quạt. Nước bay ngang.", "Lazy sprays into the fan. The mist flies sideways.", [l("Tao tưới từ xa.", "I'm watering it remotely.")], [L(252,328,"smile")], [P("spray",351,241,.92),P("fan",456,246,1,"on"),P("drops",550,209,.8),P("plant",336,286,.61)]),
    p("Lá cây ở sau quạt vẫn khô. Mừng đứng bên kia, nước chảy trên đầu.", "The plant behind the fan is still dry. Water drips off Mung on the other side.", [m("Tao mọc được lá nào chưa?", "Have I grown any leaves yet?")], [L(216,329,"realize"),M(650,327,1.11,-.08, "wide")], [P("plant",319,278,.79),P("fan",478,245,1,"on"),P("drops",595,174,1.14),P("drops",658,194,.97)])
  ]),
  e("tat-bat-tam", "Đèn ngủ ban ngày", "Daytime Nightlight", 1, [
    p("Nắng chiếu rực vào phòng, cái đèn vẫn sáng bên gối.", "Daylight fills the room, but the lamp is on by the pillow.", [m("Tắt đèn được rồi. Sáng bảnh mắt rồi.", "You can turn the lamp off. It's broad daylight.")], [M(212,327),L(519,329)], [P("sun",599,83,.91),P("lamp",385,241,1.1),P("pillow",620,297,.74)]),
    p("Cục Lười thò đầu sau cái gối, né ánh đèn chiếu vào mắt.", "Lazy peers out from behind a pillow, trying to dodge the glare.", [l("Tao ngủ thêm. Để đèn cho biết đường dậy.", "I'm going back to sleep. Leave the light on so I can find my way up.")], [L(487,324,"frown",238)], [P("lamp",325,233,1.16),P("pillow",492,278,1.2)], [444,246,1.10]),
    p("Cục Lười nằm dưới cái chăn phủ kín cả đèn lẫn gối. Một đốm sáng ló dưới mép.", "Lazy has tucked the lamp under the blanket along with the pillow. A little light spills out.", [m("Tao thấy mày với cái đèn cùng đi ngủ rồi.", "Looks like you and the lamp went to bed together.")], [M(220,327,1,-.12, "doubt"),L(531,313,"calm",191,-.2)], [P("lamp",455,249,.76),P("blanket",493,267,1.51),P("pillow",608,299,.75)])
  ]),
  e("may-nghe-mot-ben", "Nghe chung", "Shared Earbuds", 5, [
    p("Hai đứa nhìn đôi tai nghe trong hộp.", "The friends look at the earbuds in the case.", [l("Một đứa một bên, nghe chung bài này đi.", "One each. Let's listen together.")], [M(231,325),L(603,325,"smile")], [P("earbuds",411,273,1.28)]),
    p("Cục Lười có tai nghe trái. Mừng có tai nghe phải, ngay sát má.", "Lazy wears the left earbud. Mung wears the right, against one cheek.", [note("Nhạc bắt đầu.", "The music starts.")], [M(305,325,1.08),L(509,326,"calm",248)], [P("earbuds",272,254,.64,"sealed"),P("earbuds",567,253,.62,"single")], [435,250,1.16]),
    p("Cục Lười nhún theo nhạc. Mừng đưa bên tai nghe chưa bóc lớp giấy mỏng ra.", "Lazy bobs to the song. Mung holds up an earbud with the little paper seal still stuck to it.", [m("Tai này chưa bóc tem. Nãy giờ tao toàn nghe mày thở.", "The seal’s still on mine. All I heard was you breathing.")], [M(251,329,1.07,-.12, "doubt"),L(597,326,"smile",239,.08)], [P("earbuds",374,243,1.29,"sealed"),P("motion",673,213,.54,"",-.35)])
  ]),
  e("doi-mat-khau", "Đổi mật khẩu", "New Password", 3, [
    p("Cục Lười ghi gì đó lên giấy cạnh điện thoại.", "Lazy writes something down next to the phone.", [l("Tao đổi mật khẩu cho khó đoán.", "I'll change my password to something harder to guess.")], [L(343,327,"smile")], [P("recipe",538,267,1.04),P("pen",449,234,.81),P("phone",643,271,.95,"off")]),
    p("Mừng nhìn một chồng giấy gấp cất quanh điện thoại.", "Mung looks at the folded reminders stacked around the phone.", [m("Đoán thử đi. Chính mày vừa đặt mà.", "Take a guess. You set it yourself.")], [M(224,327),L(597,326,"frown")], [P("phone",417,271,1.05,"off"),P("paper",363,295,.75),P("paper",465,300,.65),P("recipe",501,245,.79)]),
    p("Cục Lười ngồi trước một màn hình tối với cả thái độ khoan khoái.", "Lazy sits serenely in front of the locked phone.", [l("An toàn ghê. Chủ máy cũng vô không được.", "It's really secure. Even the owner can't get in.")], [L(372,326,"smile",264),M(654,326,1,-.13, "wide")], [P("phone",500,263,1.4,"off"),P("paper",468,309,.82)], [494,247,1.10])
  ]),
  e("coc-tuoi-cay", "Cốc có chân", "The Traveling Mug", 4, [
    p("Mừng đặt cốc lên kệ cạnh cây, phía dưới có khe trống rộng.", "Mung puts a mug on a shelf by the plant, leaving room below.", [m("Tao để cốc ở đây. Mày nhớ giùm.", "I'm leaving my mug here. Remember that for me.")], [M(211,325),L(596,328)], [P("plant",427,258,1),P("cup",511,270,1)]),
    p("Cục Lười kê cốc dưới chậu, giọt nước nhỏ ngay vào miệng cốc.", "Lazy puts the mug under the pot to catch drips.", [l("Tao nhớ mà. Nó đang làm việc.", "I remember. It's working right now.")], [L(365,328,"smile")], [P("plant",535,224,1.11),P("drops",542,255,.66),P("cup",538,287,.96,"mud")], [484,245,1.12]),
    p("Mừng mang cái cốc đầy nước đục quay lại. Cục Lười nhìn cái cốc và cười.", "Mung brings back a mug of muddy water. Lazy grins at the mug.", [m("Mày pha cái gì vậy?", "What did you make?"),l("Cà phê chậu rang. Tao lấy cốc hứng dưới chậu.", "Dark pot roast. I caught it under the plant.")], [M(238,325,1,-.12, "wide"),L(600,327,"smile")], [P("cup",366,265,1.42,"mud"),P("drops",386,234,.52)])
  ]),
  e("dan-giay-cho-quen", "Giấy nhắn", "Reminder Notes", 6, [
    p("Cục Lười kẹp một tờ giấy lên túi mang đi.", "Lazy clips a reminder to the bag.", [l("Tao viết nhắc mua bánh mì.", "I wrote a reminder to buy bread.")], [L(369,325,"smile"),M(665,325)], [P("bag",482,265,1.25),P("recipe",492,246,.58,"blank"),P("clip",489,222,.7)]),
    p("Túi kín đặc giấy nhắn. Cục Lười cúi sát tìm một tờ.", "The bag is covered with notes. Lazy leans in to find one.", [l("Giờ thêm tờ nhắc đọc tờ kia.", "Now I need a note to remind me to read the other note.")], [L(332,327,"frown",247,.10)], [P("bag",537,266,1.56),P("recipe",503,253,.48),P("recipe",545,242,.49,"blank"),P("recipe",576,269,.43),P("paper",555,292,.46)], [484,251,1.12]),
    p("Mừng về với bánh trên khay. Cục Lười vẫn ở cửa, tay cầm tờ mới.", "Mung returns with bread on a tray. Lazy is still at the door with a fresh note.", [m("Tao mua giùm rồi. Mày viết tờ nhắc ăn luôn đi.", "I bought it for you. Better write a reminder to eat it.")], [M(227,329,1.05,0, "laugh"),L(642,327,"realize")], [P("tray",383,271,1.12,"bread"),P("bag",517,288,.97),P("recipe",561,235,.75)])
  ]),
  e("den-gio-tat", "Đếm tới ba", "On the Count of Three", 5, [
    p("Mừng và Cục Lười đều nhìn chiếc gối duy nhất trên ghế.", "Mung and Lazy both eye the only cushion on the chair.", [m("Đếm tới ba. Ai nhanh thì được.", "Count to three. Fastest gets it.")], [M(208,327),L(621,327)], [P("chair",421,255,1.05),P("pillow",420,233,.87)]),
    p("Mừng nghiêng người chuẩn bị. Cục Lười vẫn đứng nguyên.", "Mung leans forward ready to go. Lazy hasn't moved.", [m("Một… hai…", "One… two…")], [M(334,325,1.18,.16),L(590,326,"calm")], [P("chair",460,257,.9),P("pillow",459,236,.72)], [457,245,1.1]),
    p("Mừng ôm gối. Cục Lười đã ngồi lên nguyên cái ghế, không cần gối.", "Mung grabs the cushion. Lazy takes the entire chair.", [l("Tao đợi mày lấy gối ra nãy giờ.", "I've been waiting for you to move that cushion.")], [M(248,329,1.08,-.08, "wide"),L(573,303,"smile",182)], [P("pillow",319,277,.94),P("chair",575,267,.91,"seat")])
  ]),
  e("xin-them-da", "Xin thêm đá", "Room for Ice", 5, [
    p("Cục Lười đặt ly đầy tới miệng lên bàn.", "Lazy sets a glass filled to the brim on the table.", [l("Cho tao thêm đá được không?", "Can I have some more ice?")], [L(358,328,"smile"),M(654,328)], [P("cup",501,263,1.2,"water"),P("ice",591,266,.63,"tray")]),
    p("Mừng đưa tay qua ly. Một cục đá lơ lửng ngay trên miệng.", "Mung holds an ice cube directly over the brim.", [m("Đầy vầy là đổ đó.", "It's going to spill.")], [M(293,328,1.07,.11),L(633,327)], [P("cup",465,272,1.32,"water"),P("ice",467,225,.87)], [469,250,1.15]),
    p("Cục Lười đã uống cạn nước để nhường chỗ; ly giờ chỉ đầy đá. Mừng vẫn cầm khay đá.", "Lazy drinks all the liquid to make room. The glass now contains nothing but ice.", [l("Giờ cho tao thêm nước. Khỏi cần đá.", "Now could I get some water? Hold the ice.")], [M(226,329,1,-.12, "doubt"),L(603,327,"smile")], [P("cup",437,275,1.31),P("ice",426,247,.65),P("ice",451,252,.63),P("ice",440,231,.57),P("ice",325,280,.68,"tray")])
  ]),
  e("on-qua-di", "Phòng họp yên tĩnh", "Quiet Meeting", 3, [
    p("Mừng đặt loa xuống, Cục Lười nhìn nút đỏ có vạch.", "Mung sets down the speaker. Lazy eyes its red button.", [m("Họp tới giờ rồi. Nhớ tắt mic.", "Meeting time. Mute your mic.")], [M(226,328),L(592,328)], [P("speaker",438,267,1.1),P("button",501,287,.92)]),
    p("Cục Lười úp nguyên một cái tô lên loa.", "Lazy turns a bowl upside down over the speaker.", [l("Tắt rồi. Im ru.", "Muted. Not a sound.")], [L(346,326,"smile")], [P("speaker",525,253,.84),P("bowl",526,266,1.34,"empty",3.14)], [478,252,1.09]),
    p("Mừng nhấc tô lên, lộ cái loa. Nút đỏ còn nguyên. Cục Lười giật nảy.", "Mung lifts the bowl to reveal the speaker. The mute button was never touched. Lazy jumps.", [m("Tao bảo tắt mic. Mày úp tô lên loa, im được mỗi bên mày.", "I said mute the mic. You covered the speaker. It’s only quiet on your end.")], [M(232,328,1,0, "doubt"),L(641,323,"surprised")], [P("speaker",455,273,1),P("bowl",381,220,1.03,"",2.85),P("button",535,290,.91,"on")])
  ]),
  e("deo-non-cho-qua", "Đội nón cho đồ", "Helmet Required", 6, [
    p("Cục Lười đứng gần cửa với mũ bảo hiểm, Mừng giữ túi.", "Lazy holds a helmet at the door. Mung has a bag.", [m("Nhớ đội cho đàng hoàng nha.", "Make sure the helmet's on properly.")], [M(202,329),L(553,328)], [P("helmet",452,252,.98),P("bag",316,272,1.1)]),
    p("Cục Lười cúi cài quai, nón thấp gần sát sàn.", "Lazy bends down to fasten the chin strap, oddly close to the floor.", [l("Có khóa luôn.", "Strapped in and everything.")], [L(393,323,"frown",241,.19)], [P("helmet",528,258,.97,"strap"),P("bag",533,289,.87)], [491,247,1.13]),
    p("Cái túi đội nón ngay ngắn. Đầu Cục Lười để trần, Mừng chỉ vào nó.", "The bag is wearing the helmet neatly. Lazy's head is bare.", [m("Túi an toàn rồi. Còn người xách túi?", "The bag is safe. What about the one carrying it?")], [M(232,327,1,-.12, "wide"),L(676,328,"realize")], [P("bag",482,284,1.32),P("helmet",477,228,.91,"strap")], [476,250,1.06])
  ]),
  e("anh-ky-niem-chan", "Ảnh gia đình", "Family Portrait", 7, [
    p("Máy ảnh hẹn giờ. Hai đứa đứng thẳng, còn chậu cây ở phía trước.", "A camera is on a timer. They stand upright, with the plant in front.", [l("Cả nhà vô đủ rồi nha.", "The whole family's here.")], [M(278,326),L(520,328,"smile")], [P("plant",406,281,.85),P("camera",646,212,.92,"tripod"),P("clock",673,301,.66,"alarm")]),
    p("Hai đứa nhích lên để lấp chỗ trống. Chậu cây đã che gần hết thấp khung.", "They move forward to fill the frame. The plant takes up the lower half.", [m("Nhích thêm chút nữa.", "A little closer.")], [M(332,324,1.06),L(480,325,"smile",252)], [P("plant",411,277,1.16),P("camera",645,232,.84,"record")], [433,253,1.12]),
    p("Trong bức ảnh, chậu cây nằm ngay giữa; mỗi đứa chỉ được một má hai bên mép.", "In the picture, the plant is centered. Only one cheek of each friend fits at the edges.", [l("Cây lên hình ăn ảnh hơn cả nhà.", "The plant is definitely the most photogenic one.")], [M(94,327,1.36,0, "wide"),L(712,330,"surprised",300)], [P("plant",405,270,1.75)], [405,246,1.22])
  ]),
  e("den-tu-dong", "Đèn tự động", "Automatic Lights", 1, [
    p("Cục Lười khoe cái nút đặt gần giường.", "Lazy shows off a button next to the bed.", [l("Tối khỏi đứng lên tắt đèn nữa.", "No more getting up to turn off the light.")], [L(369,329,"smile")], [P("button",475,287,1.03),P("lamp",568,231,.98)]),
    p("Cục Lười bấm nút. Đèn vẫn sáng. Mừng ngồi bên công tắc.", "Lazy pushes the button. The lamp stays on. Mung sits by the switch.", [note("Tách.", "Click.")], [L(338,327,"frown"),M(620,326)], [P("button",438,283,1.08,"on"),P("switch",554,215,.83),P("lamp",516,255,.72)]),
    p("Cục Lười nằm với chiếc nút. Mừng miễn cưỡng gạt công tắc.", "Lazy reclines with the button while Mung reluctantly flips the real switch.", [m("Ủa rồi tao là phần 'tự động' hả?", "Wait. Am I the 'automatic' part?")], [L(291,314,"smile",211,-.2),M(643,326,1,-.16, "doubt")], [P("pillow",353,282,.91),P("button",389,273,1.12,"on"),P("lamp",510,235,.89,"off"),P("switch",569,230,1.04)])
  ]),
  e("hang-cho-dau-tien", "Xếp hàng", "First in Line", 5, [
    p("Cục Lười đứng cạnh máy ảnh trên chân máy và một cái ghế trống.", "Lazy stands beside a camera on a tripod and an empty chair.", [l("Tao xếp hàng từ sớm lắm.", "I got here to line up really early.")], [L(383,327,"smile")], [P("camera",278,234,.77,"tripod"),P("chair",525,258,.87)]),
    p("Mừng nhìn quanh. Chỉ có hai đứa và một cái ghế.", "Mung looks around. It's only the two of them and one chair.", [m("Xếp hàng mua gì? Ở nhà mình mà.", "What are you lining up for? We're at home.")], [M(213,327,1,-.08),L(551,326)], [P("camera",356,233,.81,"record"),P("chair",670,258,.79)]),
    p("Cục Lười ngồi ghế xem đoạn máy quay vừa ghi lại cảnh mình đứng một mình.", "Lazy sits down to watch footage of standing in line alone.", [l("Tao muốn có video kể hồi đó tao đã chờ khổ cỡ nào.", "I wanted footage of how hard the wait was.")], [L(515,303,"smile",186),M(211,328,1,-.11, "doubt")], [P("chair",518,268,.88,"seat"),P("camera",408,231,1.1,"portrait"),P("ticket",618,267,.65,"1")])
  ]),
  e("mang-giay-vua", "Thử giày", "Trying on Shoes", 6, [
    p("Cục Lười đặt hai chiếc giày cạnh chân, Mừng nhìn sang.", "Lazy puts two shoes next to their feet while Mung watches.", [l("Đôi này nhìn vừa chân tao.", "These look like my size.")], [L(356,326,"smile"),M(663,329)], [P("shoes",489,305,1.22)]),
    p("Hai bàn chân nhỏ của Cục Lười lọt hẳn trong hai chiếc giày. Hai chiếc giày gần bằng cả người.", "Lazy puts on the shoes. They span almost the width of Lazy's body.", [m("Mày đi thử hai bước coi.", "Try walking a couple of steps.")], [L(412,305,"frown",196)], [P("shoes",416,296,1.58)], [438,260,1.08]),
    p("Một chiếc giày nằm nguyên, Cục Lười nằm gọn trong lòng chiếc còn lại như chiếc thuyền.", "One shoe is untouched; Lazy nestles into the other like a little boat.", [l("Vừa. Ngồi nữa còn dư.", "They fit. There's even room to sit down.")], [M(218,327,1,-.14, "laugh"),L(446,305,"smile",153,-.12)], [P("shoes",497,296,1.89,"boot")])
  ]),
  e("trong-cay-rau", "Vườn rau", "A Vegetable Garden", 4, [
    p("Ba chậu rỗng xếp ngay ngắn. Cục Lười cầm một chiếc bát.", "Three empty pots stand in a row. Lazy holds a bowl.", [l("Tao làm vườn rau nhỏ. Từ nay khỏi đi chợ.", "I'm starting a vegetable garden. No more grocery trips.")], [L(299,328,"smile"),M(655,327)], [P("pot",402,287,.7),P("pot",480,286,.7),P("pot",557,284,.7),P("bowl",349,229,.55)]),
    p("Mừng quay lại sau một lúc. Ba chậu đã đầy lá to.", "Mung returns a little later. All three pots are already full of leaves.", [m("Nãy giờ mới năm phút mà?", "It's only been five minutes.")], [M(216,327,1,-.1),L(659,327,"smile")], [P("plant",353,269,.81),P("plant",447,266,.93),P("plant",544,270,.81)]),
    p("Cục Lười lôi cái cây ra. Bên dưới chậu còn nguyên nhãn và túi đi chợ.", "Lazy lifts one plant. The tag and shopping bag are still attached.", [l("Tao trồng bằng phương pháp chạy ra chợ mua.", "I grew them using the tried-and-tested method of buying them.")], [L(376,325,"smile",238),M(207,327,1,-.14, "wide")], [P("plant",494,212,1.2),P("ticket",532,245,.52,"10"),P("bag",594,288,.9),P("pot",493,309,.9)])
  ]),
  e("vo-nau-giup", "Mùi thơm thôi", "Just the Smell", 2, [
    p("Mừng mở lò vi sóng, tay cầm tô.", "Mung opens the microwave with a bowl in hand.", [m("Tao hâm đồ ăn. Mày có ăn không?", "I'm heating up leftovers. Want some?")], [M(220,327),L(627,327)], [P("microwave",447,245,1.13,"open"),P("bowl",321,250,.76)]),
    p("Cục Lười áp mặt sát lò, chuẩn bị ngửi.", "Lazy presses close to the microwave, ready to sniff.", [l("Tao no. Tao đứng đây ngửi mùi thôi.", "I'm full. I'll just stand here and smell it.")], [L(362,327,"smile",240,.12)], [P("microwave",515,246,1.16,"done")], [475,245,1.11]),
    p("Lò mở, cái tô rỗng. Cục Lười vuốt miệng, Mừng cầm đôi đũa quay lại muộn.", "The microwave is open and the bowl is empty. Lazy wipes their mouth as Mung returns too late.", [m("Mùi thơm đâu rồi?", "Where'd the smell go?"),l("Tao hít hơi sâu.", "I took a very deep breath.")], [M(243,328,1,-.13, "wide"),L(612,328,"smile")], [P("bowl",423,282,1.05,"empty"),P("microwave",454,225,.78,"open"),P("pen",307,255,.47,"",.8),P("pen",323,255,.47,"",.8)])
  ]),
  e("danh-roi-but", "Bút dự phòng", "Backup Pens", 3, [
    p("Một cây bút nằm cạnh cuốn sách. Mừng đưa cho Cục Lười.", "Mung offers Lazy a pen next to an open book.", [m("Mượn thì nhớ trả.", "If you borrow it, bring it back.")], [M(217,327),L(623,327)], [P("pen",352,241,1.21),P("book",440,285,1,"open")]),
    p("Cục Lười bày bốn cây bút khác cạnh cây mượn.", "Lazy lays four other pens beside the borrowed one.", [l("Để tao lấy cây dự phòng, lỡ cây này hết mực.", "I'll get a backup in case this one runs out.")], [L(348,328,"smile")], [P("pen",518,225,1.01),P("pen",522,246,.99),P("pen",517,269,.97),P("pen",521,290,1),P("pen",620,275,1,"",.28),P("paper",621,305,.85)]),
    p("Mừng nhìn tờ giấy chỉ có năm dấu chấm, mỗi bút được thử đúng một lần.", "Mung looks at a sheet with five tiny ink marks, one per pen.", [m("Cả năm cây đều viết được.", "All five work."),l("Tao làm xong phần thử bút rồi nha. Bài để mai.", "The pen testing is done. The assignment can wait till tomorrow.")], [M(229,326,1,-.09),L(622,327,"smile")], [P("recipe",426,266,1.21,"dots"),P("pen",543,287,.88),P("pen",543,265,.88)])
  ]),
  e("ngu-som-mai", "Ngủ sớm", "Early Bedtime", 1, [
    p("Cục Lười tắt điện thoại, bày gối ngay ngắn cạnh đèn.", "Lazy turns the phone off and sets the pillow neatly by the lamp.", [l("Ngủ sớm. Mai dậy khỏe.", "Early to bed. I'll feel great in the morning.")], [L(354,326,"smile")], [P("phone",470,279,.88,"off"),P("pillow",551,294,.93),P("lamp",654,233,.81)]),
    p("Cục Lười nằm nhìn chằm chằm đồng hồ sáng. Mừng ghé nhìn.", "Lazy lies wide awake, staring at the clock. Mung peeks in.", [m("Chưa ngủ được à?", "Still awake?")], [L(430,311,"frown",235,-.20),M(203,328)], [P("pillow",484,291,1.14),P("clock",589,241,1.08),P("lamp",673,225,.77)]),
    p("Cục Lười đã che mặt đồng hồ bằng gối. Đầu đặt lên đúng cái điện thoại cạnh đó.", "The pillow covers the clock. Lazy's head is resting on the phone instead.", [l("Tao lấy điện thoại làm gối. Cái gối để bịt chuông.", "My phone is my pillow. The pillow is for muffling the alarm.")], [L(459,302,"calm",191,.27),M(220,328,1,-.08, "doubt")], [P("clock",612,260,.9,"ring"),P("pillow",614,258,1.21),P("phone",520,295,1.12,"off",1.57)])
  ]),
  e("giao-viec-cho-thu", "Họp phân công", "Dividing the Chores", 3, [
    p("Mừng trải hai tờ danh sách, mỗi tờ có mấy dòng.", "Mung lays out two chore lists with several entries each.", [m("Chia việc nhà, mỗi đứa một tờ.", "One chore list each.")], [M(222,328),L(622,327)], [P("recipe",367,267,1.1),P("recipe",471,267,1.09),P("pen",554,290,.69)]),
    p("Cục Lười kê tờ của mình vào giữa cuốn sách đang đọc.", "Lazy slips the chore list into an open book.", [l("Tao có cách biến việc khó thành việc dễ.", "I know how to make the hard part easy.")], [L(356,329,"smile")], [P("book",521,280,1.23,"open"),P("recipe",502,261,.67)], [479,254,1.1]),
    p("Cuốn sách đặt lại lên kệ. Mừng cầm chổi tưởng tượng bằng chiếc thước, nhìn sang.", "The book is back on the shelf. Mung holds up a ruler like a broom.", [l("Phần tao là cất đồ. Xong một việc rồi.", "My job was putting things away. One chore done."),m("Mày vừa cất luôn danh sách.", "You put away the list.")], [M(211,327,1,-.1, "doubt"),L(618,327,"smile")], [P("book",401,271,1.08),P("paper",415,254,.43),P("ruler",290,274,.74,"",-.28)])
  ]),
  e("doi-gio-cua-so", "Đóng cửa cho mát", "Keeping the Cool In", 4, [
    p("Nắng ở xa phía lan can. Cục Lười đứng trong bóng mát với quạt.", "The sun is past the balcony rail. Lazy stands in the shade with a fan.", [l("Đóng cửa lại, giữ hết gió mát trong này.", "Close the door. We'll keep all the cool air in here.")], [L(357,327,"smile"),M(670,327)], [P("fan",483,253,.99,"on"),P("sun",643,80,.84)]),
    p("Cục Lười kéo cái quạt qua ngưỡng cửa, dây cắm căng phía đằng sau.", "Lazy drags the fan across the threshold and the cord goes taut.", [m("Coi cái dây.", "Watch the cord.")], [L(434,327,"frown",225,.1),M(220,327)], [P("outlet",311,279,.84),P("cable",420,277,1.15,"straight"),P("fan",559,244,1.05)], [490,247,1.09]),
    p("Quạt đứng im bên trong. Luồng gió duy nhất đến từ Mừng đang quạt bằng quyển sách.", "The fan is dead indoors. The only breeze comes from Mung waving a book.", [l("Giữ được gió chưa?", "Did we keep the breeze?"),m("Rồi. Tao tự sản xuất.", "Yes. I'm making it myself.")], [M(215,326,1.1,.1, "doubt"),L(637,328,"realize")], [P("book",317,217,1.02,"open",.37),P("motion",371,208,.75),P("fan",494,254,1,""),P("outlet",403,277,.72),P("cable",497,300,.78,"straight",.08)])
  ]),
  e("may-ban-hang-tai-gia", "Máy bán bánh", "Cookie Vending Machine", 2, [
    p("Cục Lười dựng một hộp lên, gắn cái nút màu hồng.", "Lazy stands a box upright and attaches a pink button.", [l("Máy bán bánh tự chế. Muốn ăn thì bấm.", "Homemade cookie machine. Press for a cookie.")], [L(357,327,"smile"),M(685,328)], [P("carton",516,260,1.3),P("button",514,244,.65)]),
    p("Mừng bấm. Một mẩu giấy bé rơi ra thay bánh.", "Mung presses it. A small piece of paper falls out instead of a cookie.", [note("Cạch.", "Clunk.")], [M(282,326,1.1,.1)], [P("carton",464,254,1.44),P("button",463,239,.7,"on"),P("paper",472,295,.49),P("motion",485,290,.53)], [444,246,1.12]),
    p("Mừng vòng ra sau hộp, thấy Cục Lười ngồi ăn cả khay bánh.", "Mung walks around the box and finds Lazy eating an entire tray of cookies.", [m("Máy hết bánh?", "The machine's out of cookies?"),l("Máy đang ăn thử chất lượng.", "The machine is doing quality control.")], [M(217,327,1,-.13, "wide"),L(607,327,"smile")], [P("carton",372,270,1.35),P("tray",528,274,1.24,"full"),P("cookie",590,252,.48)])
  ]),
  e("de-vua-tam-tay", "Để vừa tầm tay", "Within Reach", 7, [
    p("Cục Lười cho xếp cốc, sách và điện thoại quanh gối.", "Lazy arranges a cup, book and phone around a pillow.", [l("Để hết đồ trong tầm tay. Khỏi dậy.", "Everything within reach. Now I won't have to get up.")], [L(426,317,"smile",216,-.12)], [P("pillow",467,297,.91),P("cup",272,275,1),P("book",564,285,.96),P("phone",606,256,.88)]),
    p("Mừng đưa đến cái chăn đã gấp, Cục Lười nhìn nó.", "Mung brings a folded blanket. Lazy eyes it.", [m("Cái chăn cũng để đây luôn ha?", "Where do you want the blanket?")], [M(229,328),L(521,320)], [P("blanket",333,249,1.12,"stack"),P("cup",432,283,.82),P("phone",628,273,.84)]),
    p("Chăn phủ hết mọi thứ, chỉ còn hai mắt Cục Lười lộ trên mép.", "The blanket covers everything. Only Lazy's eyes peek over the edge.", [l("Trong tầm tay hết. Ngoài tầm mắt hết.", "Everything's within reach. I can't see a thing.")], [L(432,315,"realize",251),M(209,328,1,-.1, "laugh")], [P("blanket",437,283,2.01,"draped")])
  ]),
  e("giu-ve-gui-xe", "Giữ vé", "Hold On to the Ticket", 6, [
    p("Mừng đưa một tấm vé cho Cục Lười ở cửa.", "Mung hands Lazy a ticket at the door.", [m("Giữ vé gửi đồ kỹ nha. Lát đưa vé mới lấy được túi.", "Keep the claim ticket. We’ll need it to get the bag back.")], [M(236,327),L(615,325)], [P("ticket",354,232,.96,"28"),P("bag",492,284,.87)]),
    p("Cục Lười nhét vé dưới cuốn sách, cuốn sách vào hộp.", "Lazy hides the ticket beneath a book inside a box.", [l("Muốn mất cũng khó.", "Good luck losing it now.")], [L(359,329,"smile")], [P("carton",537,282,1.23,"open"),P("book",529,243,.86),P("ticket",518,258,.6,"28")], [490,257,1.11]),
    p("Tới lượt lấy đồ, Cục Lười đẩy cả cái hộp ra phía trước. Vé nằm dưới cùng.", "At the pickup, Lazy pushes the entire box forward with the ticket still at the bottom.", [l("Em nhớ cất vé kỹ lắm. Cho em gửi hộp để rảnh tay tìm vé.", "I put the ticket somewhere safe. Can I check this box in while I look for it?")], [M(215,327,1,-.13, "doubt"),L(650,329,"frown")], [P("carton",430,262,1.54,"open"),P("book",428,228,1.08),P("ticket",441,250,.55,"28")])
  ]),
  e("goi-ten-cay", "Gọi tên cái cây", "Name That Plant", 4, [
    p("Mừng chỉ hai chậu cây, một cao một thấp.", "Mung points out two plants, one tall and one short.", [m("Đặt tên dễ phân biệt nha.", "Give them names you can tell apart.")], [M(207,327),L(652,327)], [P("plant",369,253,1.16),P("plant",506,284,.71)]),
    p("Cục Lười treo tấm số 1 lên cây cao, số 2 lên cây thấp.", "Lazy hangs number one on the tall plant and two on the short plant.", [l("To đứng trước, nhỏ đứng sau.", "Big one first, little one second.")], [L(340,328,"smile")], [P("plant",493,249,1.1),P("ticket",522,245,.68,"1"),P("plant",612,283,.72),P("ticket",625,273,.64,"2")], [510,251,1.09]),
    p("Cây số 2 kê trên chồng sách, cao hơn số 1. Cục Lười đang tự tháo vé, Mừng đứng nhìn.", "Number two stands on a stack of books, now taller than number one. Lazy is swapping the tags.", [l("Không phải đổi tên. Tao xếp hạng mỗi sáng.", "These aren't names. They're daily rankings.")], [M(209,327,1,-.09, "doubt"),L(665,328,"realize")], [P("plant",373,260,1.06),P("comicStack",523,291,.96),P("plant",522,202,.88),P("ticket",535,206,.67,"1"),P("ticket",590,254,.64,"2")])
  ]),
  e("loi-moi-tap-the-duc", "Tập tay", "Arm Day", 3, [
    p("Cục Lười đặt hai cuốn sách dày hai bên mình.", "Lazy places a heavy book on either side.", [l("Tao tập tay bằng mấy cuốn sách này.", "I'm using these books for arm day.")], [L(420,329,"smile")], [P("comicStack",265,282,.96),P("comicStack",569,283,1.04)]),
    p("Cục Lười nâng thử một cuốn, nhăn hết mặt.", "Lazy lifts one book and winces.", [note("Lần thứ nhất.", "First rep.")], [L(379,324,"frown",248,.08)], [P("book",496,231,1.26,"",-.19),P("motion",550,239,.63),P("comicStack",620,294,.68)], [473,245,1.1]),
    p("Hai cuốn kê dưới một quyển đang mở. Cục Lười nằm đọc, chỉ nhấc ngón để lật.", "The heavy books prop up an open one. Lazy lies down and only moves to turn pages.", [m("Mỏi tay chưa?", "Are your arms tired?"),l("Tay không. Ngón lật trang thì có.", "Not my arm. My page-turning finger is.")], [M(204,327,1,0, "laugh"),L(448,321,"calm",209,-.22)], [P("pillow",425,294,.83),P("comicStack",570,276,.83),P("book",568,229,1.14,"open")])
  ]),
  e("chay-qua-ban-cong", "Nghe tiếng mưa", "Listening for Rain", 4, [
    p("Một giọt nước rơi cạnh ống cửa. Cục Lười ngoái đầu.", "A drop of water falls near the balcony door. Lazy turns around.", [l("Nghe chưa? Hình như mưa.", "Hear that? I think it's raining.")], [L(399,328,"realize"),M(664,327)], [P("drops",536,161,.75),P("sun",718,71,.60)]),
    p("Cục Lười đem ô ra mở. Trời vẫn nắng, giọt nước rơi đúng một chỗ.", "Lazy opens an umbrella. The sun is still out, and the drip falls in exactly one spot.", [m("Mưa gì mà rơi đúng một nơi?", "What kind of rain falls in one spot?")], [M(220,327,1,-.1),L(546,326,"frown")], [P("umbrella",474,164,.99,"",-.10),P("drops",523,94,.69),P("sun",665,79,.72)]),
    p("Cận góc trên lan can: bình xịt bị kê nghiêng và nhỏ giọt. Cục Lười vẫn ôm ô phía dưới.", "Above the rail, a tipped spray bottle drips. Lazy is still underneath with the umbrella.", [m("Dự báo hôm nay: mưa từ cái bình của mày.", "Today's forecast: rain from your spray bottle.")], [M(246,327,1,-.12, "laugh"),L(516,337,"realize",198)], [P("spray",510,95,1.25,"",1.31),P("drops",527,126,.82),P("umbrella",468,181,.97,"",-.12)], [471,217,1.05])
  ]),
  e("dung-thu-ao", "Thử chỗ sáng", "Find the Light", 5, [
    p("Cục Lười đặt cốc và bánh dưới đèn để chụp.", "Lazy sets a drink and a cookie under the lamp for a photo.", [l("Tao chụp bữa xế trước khi ăn.", "I'm taking a photo of my snack before I eat it.")], [L(348,327,"smile"),M(686,329)], [P("lamp",531,204,1.12),P("cup",489,276,1),P("cookie",562,282,.8),P("camera",413,229,.75)]),
    p("Cục Lười kéo đồ tới lui. Máy ảnh đã trên chân máy, đèn chỉ hơi lệch.", "Lazy keeps shuffling everything. The camera is on the tripod, and the lamp is barely off center.", [l("Chưa. Xoay thêm xíu cho thấy mặt bánh.", "Not yet. Turn it a bit so we can see the cookie.")], [L(356,325,"frown",235,.09)], [P("camera",440,230,.95,"tripod"),P("lamp",588,197,1.14),P("cup",527,288,.89),P("cookie",575,278,.76)], [490,242,1.09]),
    p("Ánh đèn chiếu xuống khay trống. Mừng lộ má đầy bánh ngay sát khung.", "The lamp lights an empty tray. Mung's cookie-stuffed cheek is at the edge of the shot.", [m("Giờ thấy rõ mặt tao chưa?", "Can you see my face clearly now?")], [L(274,326,"surprised"),M(632,327,1.25,-.13, "laugh")], [P("lamp",448,203,1.11),P("tray",452,281,1.14,"empty"),P("camera",344,246,.84,"tripod"),P("cookie",631,272,.26)])
  ]),
  e("ca-hai-nghi", "Nghỉ đọc truyện", "A Break from Reading", 7, [
    p("Hai đứa có hai chồng truyện, trên sàn là một chiếc đồng hồ.", "The two friends have piles of comics and a clock between them.", [m("Đọc thêm hai mẩu rồi nghỉ nhé.", "Two more strips and then a break.")], [M(213,327),L(615,327,"smile")], [P("comicStack",311,278,.8),P("comicStack",524,283,.94),P("clock",421,273,.77)]),
    p("Chồng truyện cao hơn, đồng hồ chạy về phía tối.", "The pile grows while the clock keeps ticking.", [note("Một lúc rất lâu sau.", "Much, much later.")], [M(230,328,.97),L(617,328,"frown")], [P("comicStack",415,285,1.27),P("comicStack",414,224,1.15),P("book",565,266,.85,"open"),P("clock",297,288,.77,"ring")]),
    p("Hai đứa gối đầu trên hai chồng truyện, sách mở như chăn. Cả hai nhắm mắt.", "Each friend uses a stack as a pillow and an open book as a blanket. Both are asleep.", [l("Mai đọc đúng hai mẩu thôi.", "Tomorrow, just two strips."),m("Ừ. Hai mẩu đầu tiên.", "Right. The first two.")], [M(239,314,.91,.16),L(589,311,"calm",184,-.23)], [P("comicStack",266,291,.86),P("comicStack",550,289,.86),P("book",286,276,.80,"open"),P("book",513,270,.83,"open")])
  ])
];
