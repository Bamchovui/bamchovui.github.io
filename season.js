const l = (text) => ({ who: "Cục Lười", text });
const m = (text) => ({ who: "Mừng", text });
const lazy = (x, y, face = "calm", size = 220, tilt = 0) => ({ kind: "lazy", x, y, face, size, tilt });
const friend = (x, y, size = 1, tilt = 0) => ({ kind: "friend", x, y, size, tilt });
const prop = (kind, x, y, scale = 1, variant = "", tilt = 0) => ({ kind, x, y, scale, variant, tilt });
const panel = (description, lines, actors, props, view) => ({
  description,
  lines,
  drawing: { actors, props, view }
});
const episode = (slug, title, room, panels) => ({ slug, title, room, panels });

export const season = [
  episode("dan-nhan", "Dán nhãn", 6, [
    panel("Mừng giơ chiếc điện thoại ốp đỏ lên trước mặt Cục Lười.", [m("Từ nay, cái gì hay mất thì dán nhãn lên.")],
      [friend(229, 322), lazy(427, 327)], [prop("phone", 314, 219)]),
    panel("Trên ốp đỏ có một mảnh băng keo ghi MÁY; Cục Lười ngắm rất hài lòng.", [l("Hay. Giờ có thấy dây sạc của tao không?")],
      [lazy(390, 323, "smile")], [prop("phone", 492, 239, 1.18, "MÁY")], [463, 243, 1.10]),
    panel("Mừng bày ba sợi dây sạc, sợi nào cũng có nhãn CỦA TAO.", [m("Cái nào? Cả dây của tao mày cũng dán ‘CỦA TAO’.")],
      [friend(221, 320, 1, -.10), lazy(642, 319, "realize")], [prop("cable", 423, 212, 1.23, "CỦA TAO"), prop("cable", 419, 260, 1.23, "CỦA TAO"), prop("cable", 430, 307, 1.23, "CỦA TAO")])
  ]),
  episode("op-rong", "Ốp rỗng", 6, [
    panel("Cục Lười giơ ốp đỏ có nhãn MÁY lên như tìm được kho báu.", [l("Lần này tao tìm điện thoại trong đúng ba giây.")],
      [lazy(337, 333, "smile")], [prop("phone", 453, 235, 1.16, "MÁY")]),
    panel("Qua chiếc ốp rỗng, nhìn thấy một mắt và má vàng của Cục Lười.", [m("Mày tìm được cái ốp. Còn điện thoại đâu?")],
      [friend(240, 328, 1.05), lazy(471, 324, "realize", 243)], [prop("phone", 487, 211, 1.7, "empty", -.09)], [455, 236, 1.12]),
    panel("Cục Lười soi ốp rỗng như một khung ảnh; máy thật nằm kế bên.", [l("Ba giây tìm ốp. Kỷ lục vẫn tính.")],
      [lazy(365, 325, "smile")], [prop("phone", 471, 223, 1.1, "empty"), prop("phone", 576, 304, .9, "", 1.2)])
  ]),
  episode("im-lang", "Chế độ im lặng", 7, [
    panel("Mừng gọi máy để giúp Cục Lười, gối còn ngay cạnh họ.", [m("Tao gọi thử. Nhắm mắt nghe xem nó ở đâu.")],
      [friend(218, 327), lazy(440, 325)], [prop("phone", 289, 246)]),
    panel("Chiếc gối bên cạnh rung lắc nhẹ, Cục Lười vẫn chăm chú nghe.", [l("Chả nghe gì. Chắc đang để im lặng.")],
      [lazy(411, 329)], [prop("pillow", 561, 279, 1, "shake")]),
    panel("Chiếc điện thoại rung ló ra dưới gối Cục Lười đang ngồi.", [l("Tìm thấy rồi. Mông tao nghe rõ lắm.")],
      [lazy(427, 261, "surprised")], [prop("phone", 487, 307, .81, "ring", 1.35), prop("pillow", 430, 288, 1.34, "shake")])
  ]),
  episode("chuong-rieng", "Chuông riêng", 6, [
    panel("Cục Lười cầm điện thoại và chỉ cái loa nhỏ trên bàn.", [l("Tao ghi chuông bằng chính giọng tao. Thế mới dễ nhận.")],
      [lazy(353, 330, "smile")], [prop("phone", 468, 229), prop("speaker", 541, 297)]),
    panel("Điện thoại trên sàn phát giọng Cục Lười đã thu sẵn; nó giật mình.", ["Điện thoại: ‘A lô, mày đâu rồi?’"],
      [lazy(345, 331, "surprised")], [prop("phone", 504, 278, 1.22, "ring")]),
    panel("Cục Lười áp máy vào tai trong khi Mừng nhìn sang.", [l("Tao đây!"), m("Mày đừng trả lời nhạc chuông nữa.")],
      [lazy(357, 330), friend(614, 329, 1, -.12)], [prop("phone", 438, 226, 1, "ring")])
  ]),
  episode("hop-de-danh", "Hộp để dành", 2, [
    panel("Mừng đặt một hộp to có hình bánh quy trước mặt Cục Lười.", [m("Hộp này để dành. Ai đói thì lấy một cái thôi.")],
      [friend(251, 327), lazy(476, 329)], [prop("tin", 370, 277)]),
    panel("Cục Lười mở nắp chiếc hộp thật chậm.", [l("Tao lấy đúng một cái.")],
      [lazy(375, 331, "smile")], [prop("tin", 504, 281, 1.14, "open")], [469, 246, 1.12]),
    panel("Cục Lười ôm cả hộp, để lại đúng một chiếc bánh trên bàn.", [m("Cái bánh đâu?"), l("Tao lấy đúng một cái hộp.")],
      [friend(233, 328, 1, -.11), lazy(479, 325)], [prop("tin", 480, 240, 1.12), prop("cookie", 358, 302, .65)])
  ]),
  episode("nap-lac", "Nắp lạc", 2, [
    panel("Cục Lười đứng trước hai hộp và ba chiếc nắp khác cỡ.", [l("Nhà mình có bao nhiêu hộp nhựa?")],
      [lazy(303, 330)], [prop("containers", 516, 279, 1.07)]),
    panel("Cục Lười thử nhấn một chiếc nắp bé lên hộp lớn.", [m("Hai hộp, bảy cái nắp. Có cái nào vừa không?")],
      [friend(222, 327), lazy(402, 330, "frown")], [prop("containers", 521, 272, 1.03, "jam")]),
    panel("Một chồng bảy nắp cao che gần hết Cục Lười. Hai hộp vẫn mở.", [l("Không. Hay lấy cái hộp đựng nắp đi.")],
      [lazy(381, 328)], [prop("containers", 449, 264, 1.2, "stack")])
  ]),
  episode("hop-dep-nhat", "Hộp đẹp nhất", 2, [
    panel("Cục Lười phủi bụi chiếc hộp còn sạch bong.", [l("Hộp đẹp nhất phải để dịp đặc biệt.")],
      [lazy(346, 325, "smile")], [prop("tin", 474, 263, 1, "spark")]),
    panel("Mừng mang một cái bánh sinh nhật nhỏ tới.", [m("Thế sinh nhật mày có đủ đặc biệt không?")],
      [friend(257, 326), lazy(491, 326)], [prop("cake", 378, 281), prop("tin", 592, 279, .8)]),
    panel("Cục Lười đậy hộp lại rồi đặt nến thẳng trên nắp.", [l("Có. Hôm nay hộp được làm bàn.")],
      [lazy(364, 328, "smile"), friend(587, 326, .9, -.1)], [prop("tin", 472, 276), prop("candle", 474, 220)])
  ]),
  episode("thung-bo-di", "Thùng bỏ đi", 7, [
    panel("Mừng đưa tới một thùng ghi BỎ, đặt cạnh chồng sách.", [m("Mỗi đứa bỏ ba món không dùng nữa.")],
      [friend(242, 328), lazy(472, 327)], [prop("carton", 355, 283, 1, "BỎ")]),
    panel("Cục Lười ngồi giữa đống đồ cũ và giơ một chiếc tất.", [l("Cái này còn tốt. Cái kia có kỷ niệm.")],
      [lazy(418, 325, "frown")], [prop("sock", 516, 235, .9), prop("book", 293, 300, .85), prop("carton", 565, 302, .7)]),
    panel("Chiếc thùng BỎ rỗng nằm cạnh một thùng GIỮ đầy tới miệng.", [m("Thế mày bỏ được gì?"), l("Cái ý định dọn nhà.")],
      [friend(228, 329), lazy(429, 325)], [prop("carton", 345, 290, .83, "BỎ"), prop("carton", 569, 273, 1.1, "GIỮ")])
  ]),
  episode("song-xanh", "Sống xanh", 4, [
    panel("Cục Lười mang về một chậu cây nhỏ, vẻ rất nghiêm túc.", [l("Từ nay tao sống xanh.")],
      [lazy(353, 329, "smile")], [prop("plant", 474, 261)]),
    panel("Cục Lười đổ mồ hôi bên quạt. Mừng đặt chậu cây xuống.", [m("Nóng quá, cho tao ké quạt với.")],
      [friend(223, 329), lazy(384, 327, "frown")], [prop("drops", 410, 211, .65), prop("fan", 500, 260, 1, "left"), prop("plant", 641, 266)]),
    panel("Quạt đã xoay sang thổi riêng cho cây; hai đứa đổ mồ hôi.", [l("Xếp hàng nha. Cây đang tới lượt.")],
      [friend(202, 329), lazy(342, 328, "frown")], [prop("drops", 338, 209, .75), prop("fan", 477, 257, 1, "on"), prop("plant", 614, 254, 1, "wind")])
  ]),
  episode("cay-chau-moi", "Chậu mới", 4, [
    panel("Cục Lười đưa một cái chậu lớn tới cạnh cây nhỏ.", [l("Tao mua chậu có dư chỗ, để nó lớn lên.")],
      [lazy(333, 326, "smile")], [prop("plant", 459, 284, .7), prop("pot", 596, 286, 1.35)]),
    panel("Mừng nhìn chậu to nhô quá xa mép kệ.", [m("Thế mày đặt nó đâu?")],
      [friend(214, 327), lazy(450, 325)], [prop("pot", 568, 270, 1.4), prop("ruler", 391, 292, .9)]),
    panel("Cục Lười ngồi trong chậu to. Cây vẫn ở cái chậu nhỏ bên cạnh.", [l("Tao trồng tạm tao. Cây chưa cần chuyển.")],
      [lazy(461, 295), friend(255, 324, .88, -.13)], [prop("pot", 463, 293, 1.55), prop("plant", 610, 286, .66)])
  ]),
  episode("cai-bong", "Cái bóng", 4, [
    panel("Chậu cây đứng dưới một mặt trời nhỏ vẽ bằng mực vàng.", [m("Để cây ngoài nắng một chút.")],
      [friend(258, 327), lazy(441, 327)], [prop("plant", 565, 277), prop("sun", 654, 69)]),
    panel("Cục Lười căng một cái ô ra để che cái chậu.", [l("Nắng gắt quá, nó có chịu nổi không?")],
      [lazy(418, 327, "frown")], [prop("umbrella", 549, 149, 1.12), prop("plant", 554, 276)]),
    panel("Cây và ô ở nguyên chỗ. Cục Lười đứng ngoài nắng toát mồ hôi.", [m("Cây đi phơi nắng hay mày đi phơi nắng?")],
      [friend(218, 325), lazy(404, 328, "realize")], [prop("umbrella", 594, 142), prop("plant", 602, 282), prop("sun", 411, 68), prop("drops", 470, 221, .65)])
  ]),
  episode("do-cay", "Đo chiều cao", 4, [
    panel("Chậu cây nằm trên sàn. Ngọn cây ngang với vạch chì đo hôm qua trên tường.", [m("Hôm qua ngọn cây tới vạch này. Hôm nay cao thêm chưa?")],
      [friend(199, 325), lazy(382, 326)], [prop("growthMark", 658, 176), prop("plant", 565, 282, 1.12)]),
    panel("Ngọn cây vẫn ngang vạch cũ. Cục Lười nhìn chồng truyện tranh bên cạnh.", [l("Vẫn y nguyên… À, đợi tao tí.")],
      [lazy(386, 325, "frown", 248, .11)], [prop("growthMark", 658, 176), prop("plant", 565, 282, 1.12), prop("comicStack", 264, 294, .82)]),
    panel("Cục Lười kê chậu lên ba cuốn truyện. Ngọn cây cao hơn vạch chì, đáy chậu cũng cao hơn trước.", [l("Cao thêm ba cuốn rồi."), m("Kê xuống.")],
      [friend(192, 325, 1, -.08), lazy(372, 327, "smile")], [prop("growthMark", 658, 176), prop("comicStack", 565, 290), prop("plant", 565, 222, 1.12)])
  ]),
  episode("doi-tat", "Một đôi tất", 7, [
    panel("Cục Lười nhìn quanh. Một chân đi tất vàng sọc đỏ, chân kia để trần.", [l("Mất một chiếc tất rồi. Lại tại máy giặt.")],
      [lazy(368, 292, "frown", 245)], [prop("sockFeet", 378, 289, .88)]),
    panel("Mừng cúi nhìn chân đi tất. Hai viền tất vàng sọc đỏ lộ ra, cái này đè lên cái kia.", [m("Khoan. Sao một chân mày có hai cái viền tất?")],
      [friend(231, 321, 1, .12), lazy(437, 292, "realize", 238)], [prop("sockFeet", 449, 291, .94, "cuffs")]),
    panel("Cục Lười kéo một chiếc tất ra. Trên cùng bàn chân đó vẫn còn nguyên chiếc tất giống hệt, chân kia vẫn để trần.", [l("À. Tao mang cả đôi vô một chân.")],
      [lazy(374, 292, "realize", 239)], [prop("sockFeet", 385, 289, 1.03, "pulled")])
  ]),
  episode("day-sac-dai", "Dây sạc dài", 7, [
    panel("Cục Lười kéo ra một sợi dây dài bên ghế sofa.", [l("Tao mua dây ba mét. Giờ nằm đâu cũng sạc được.")],
      [lazy(377, 320, "smile")], [prop("cable", 507, 289, 1.48)]),
    panel("Dây cắm vào ổ, thắt thành một búi; đầu kia chỉ vừa tới điện thoại.", [m("Sao mày vẫn ngồi sát ổ cắm vậy?")],
      [friend(239, 326), lazy(568, 325)], [prop("outlet", 362, 286), prop("cable", 456, 281, 1.12, "knots"), prop("phone", 536, 249, .86)]),
    panel("Cục Lười giơ búi dây rối lên; ổ cắm và điện thoại chỉ cách nhau một gang.", [l("Tao mua dây ba mét. Gỡ được một gang rồi.")],
      [lazy(512, 325, "frown", 229, .12)], [prop("outlet", 317, 286), prop("cable", 422, 280, 1.27, "knots"), prop("phone", 610, 261, .85)])
  ]),
  episode("tai-nghe-trai", "Tai nghe trái", 7, [
    panel("Một ngăn của hộp tai nghe trống; điện thoại đang bật tiếng tìm tai nghe.", [l("Lại mất tai trái. Tao bật tiếng tìm thử.")],
      [lazy(366, 330, "frown")], [prop("earbuds", 499, 281, 1.25), prop("phone", 609, 246, .85, "ring")]),
    panel("Mừng chỉ lên tai Cục Lười, nơi có một chấm trắng nhỏ.", [m("Mày đang đeo nó đó.")],
      [friend(221, 329), lazy(440, 328)], [prop("earbuds", 511, 225, .68, "single")]),
    panel("Tiếng bíp phát ngay từ chiếc tai nghe Cục Lười đang đeo.", [l("Hèn gì nãy giờ nó kêu ngay trong đầu tao.")],
      [lazy(427, 327, "realize", 273, .03)], [prop("earbuds", 510, 225, .87, "beep"), prop("earbuds", 617, 294, .94)], [493, 236, 1.13])
  ]),
  episode("non-bao-hiem", "Nón bảo hiểm", 6, [
    panel("Mừng đứng ở cửa, Cục Lười đội nón vàng đi ra.", [m("Mày đội nón rồi đó hả?")],
      [friend(230, 326), lazy(443, 330)], [prop("helmet", 439, 181)]),
    panel("Cục Lười chỉ vào chiếc nón trên đầu với vẻ chắc chắn.", [l("Ừ. Sáng nay tao chuẩn bị sẵn hết.")],
      [lazy(431, 331, "smile", 245)], [prop("helmet", 432, 168, 1.1)], [436, 228, 1.12]),
    panel("Mừng đã xách túi đi bộ. Cục Lười vẫn đội nón và cầm chìa khóa xe.", [m("Từ từ. Quán bún ở ngay bên kia đường. Mình đi bộ.")],
      [friend(231, 327), lazy(459, 332, "surprised")], [prop("helmet", 459, 168, 1.1, "strap"), prop("bag", 297, 284, .94), prop("keys", 556, 243, 1.13)])
  ]),
  episode("tat-den", "Tiết kiệm điện", 7, [
    panel("Cục Lười đứng cạnh công tắc, giơ ngón như chuẩn bị làm việc lớn.", [l("Từ nay ra khỏi phòng là tắt đèn.")],
      [lazy(396, 328, "smile")], [prop("switch", 532, 236)]),
    panel("Mừng ngồi trên sofa, cuốn sách vẫn đang mở.", [m("Khoan, tao còn trong phòng.")],
      [friend(395, 325)], [prop("book", 474, 267, 1, "open")]),
    panel("Cả phòng tối. Mừng đọc dưới đèn bàn Cục Lười vừa bật.", [l("Tao tắt đèn lớn rồi. Giờ bật cái đèn nhỏ cho mày.")],
      [lazy(246, 329), friend(489, 326, .96)], [prop("shade", 0, 0), prop("book", 514, 307, .87, "open"), prop("lamp", 601, 254, 1.18, "on")])
  ]),
  episode("quat-dung", "Quạt đứng", 7, [
    panel("Mừng quay quạt về phía hai đứa trên sofa.", [m("Cho nó quay qua quay lại đi. Mỗi đứa mát một chút.")],
      [friend(222, 324), lazy(433, 328)], [prop("fan", 590, 257)]),
    panel("Cục Lười ghé sát quạt, chuẩn bị bấm nút.", [l("Tao có cách công bằng hơn.")],
      [lazy(478, 330, "smile")], [prop("fan", 594, 255, 1.13)], [548, 248, 1.12]),
    panel("Hai đứa ngồi một bên. Quạt thổi sang cái ghế trống bên kia.", [m("Mát đều ha. Cái ghế hưởng hết.")],
      [friend(183, 326, .94, -.11), lazy(331, 327, "realize", 190)], [prop("chair", 630, 269, 1.12), prop("fan", 481, 258, 1.1, "on")])
  ]),
  episode("chan-mong", "Chăn mỏng", 1, [
    panel("Cục Lười chỉ chiếc chăn gấp mỏng trên giường.", [l("Trời này cần chăn mỏng thôi.")],
      [lazy(383, 324, "smile")], [prop("blanket", 502, 283, .9)]),
    panel("Cục Lười kéo hai chiếc chăn chồng lên nhau.", [m("Mỏng đến mức nào?")],
      [friend(227, 328), lazy(420, 314)], [prop("blanket", 473, 286, 1, "stack")]),
    panel("Chỉ còn hai mắt Cục Lười nhô ra sau đống chăn.", [l("Mỏng. Nếu nhìn từng cái một.")],
      [lazy(433, 256, "realize")], [prop("blanket", 448, 277, 1.65, "stack")])
  ]),
  episode("goi-du-phong", "Gối dự phòng", 1, [
    panel("Mừng chỉ cái gối duy nhất trên giường.", [m("Còn gối nào không?")],
      [friend(252, 327), lazy(460, 325)], [prop("pillow", 542, 268)]),
    panel("Cục Lười kéo ra một chồng gối to.", [l("Tao có gối dự phòng.")],
      [lazy(365, 328, "smile")], [prop("pillow", 479, 284, 1.08), prop("pillow", 484, 231, 1.02)]),
    panel("Cục Lười đã kê một cái dưới đầu, một cái dưới chân, ôm cái thứ ba.", [m("Dự phòng cho ai?"), l("Cho các bộ phận còn lại của tao.")],
      [friend(214, 326), lazy(453, 273, "calm", 225, -.16)], [prop("pillow", 396, 289, .91), prop("pillow", 560, 288, .84), prop("pillow", 493, 233, .64)])
  ]),
  episode("lo-banh", "Lò bánh đầu tiên", 2, [
    panel("Cục Lười cầm máy đánh bột bên tô và tờ công thức.", [l("Công thức bảo đánh bột từ từ.")],
      [lazy(333, 329)], [prop("bowl", 469, 281), prop("mixer", 433, 209), prop("recipe", 599, 251)]),
    panel("Cục Lười bật máy hết cỡ, bột bốc thành đám mây.", [l("Mà bật số lớn chắc nhanh hơn.")],
      [lazy(396, 330, "surprised")], [prop("bowl", 526, 288, 1.12), prop("mixer", 515, 208, 1.14, "fast", -.12), prop("flour", 511, 211, 2.75)]),
    panel("Tô đã trống. Bột trắng phủ mặt Cục Lười, Mừng đứng nhìn.", [m("Trộn xong rồi à?"), l("Ừ. Bột bám đều lên mặt rồi.")],
      [friend(235, 327, 1, -.10), lazy(446, 331, "realize", 264)], [prop("bowl", 603, 289, 1.05, "empty"), prop("flour", 444, 243, 2.26)])
  ]),
  episode("banh-cho-khach", "Bánh để khách", 2, [
    panel("Mừng để một đĩa bánh còn đầy và giơ tay nhắc.", [m("Chừa bánh cho khách nha.")],
      [friend(236, 327), lazy(459, 325)], [prop("tray", 353, 276, 1, "full")]),
    panel("Cục Lười cúi sát đĩa, bên cạnh vài vụn bánh.", [l("Tao chỉ ăn những cái xấu.")],
      [lazy(424, 330, "smile", 225, .16)], [prop("tray", 543, 280, 1, "few")]),
    panel("Đĩa trống trơn. Cục Lười cau mày nhìn một vụn bánh.", [m("Đều xấu à?"), l("Cái cuối hơi đẹp. Tao đã cân nhắc.")],
      [friend(237, 329, 1, -.1), lazy(479, 328, "frown")], [prop("tray", 384, 285, 1.08, "empty")])
  ]),
  episode("coc-nho", "Cốc nhỏ", 5, [
    panel("Cục Lười chỉ một chiếc cốc nhỏ đang nằm cạnh cốc lớn.", [l("Cho em cốc nhỏ thôi. Em uống ít.")],
      [lazy(361, 328)], [prop("cup", 470, 272, .6), prop("cup", 565, 270, 1.24)]),
    panel("Mừng đẩy chiếc cốc nhỏ qua bàn.", [m("Cốc nhỏ của em đây.")],
      [friend(244, 328), lazy(440, 326)], [prop("cup", 367, 279, .65)]),
    panel("Ba chiếc cốc nhỏ xếp hàng bên Cục Lười.", [l("Dạ, cho em thêm ba lần ít nữa.")],
      [lazy(422, 327, "smile")], [prop("cup", 527, 290, .65), prop("cup", 577, 291, .65), prop("cup", 627, 288, .65)])
  ]),
  episode("lo-vi-song", "Lò vi sóng", 2, [
    panel("Cục Lười nhấn nút lò, bên trong là một đĩa thức ăn.", [l("Tao hâm có ba mươi giây.")],
      [lazy(340, 327, "smile")], [prop("microwave", 544, 258)]),
    panel("Cục Lười ghé mặt sát cửa lò. Đồng hồ còn nhiều thời gian.", [m("Mày đứng nhìn thì nó vẫn chạy vậy thôi.")],
      [friend(230, 329), lazy(431, 328, "frown", 225, .13)], [prop("microwave", 570, 251, 1.08)], [507, 251, 1.10]),
    panel("Chuông lò reo ngay lúc Cục Lười vừa chạm ghế.", [l("Nó đợi đúng lúc tao vừa ngồi.")],
      [lazy(303, 291, "surprised", 220, -.14)], [prop("chair", 325, 301, .91, "seat"), prop("microwave", 597, 252, 1.12, "done"), prop("motion", 417, 280, .8)])
  ]),
  episode("het-da", "Hết nước đá", 5, [
    panel("Cục Lười xoay cái ly về phía Mừng.", [l("Cho tao ly cà phê đá. Nhiều đá.")],
      [lazy(386, 330)], [prop("cup", 528, 274, 1.07)]),
    panel("Mừng nghiêng khay đá rỗng. Một viên ở góc lăn ra.", [m("Còn đúng một viên.")],
      [friend(281, 329), lazy(462, 331, "realize")], [prop("ice", 396, 251, 1, "tray")]),
    panel("Bốn cái ly nhỏ xếp hàng; Cục Lười đã đập viên đá thành bốn mẩu.", [l("Chia ra bốn ly. Vậy là ly nào cũng có đá.")],
      [lazy(289, 328, "smile")], [prop("cup", 454, 289, .75), prop("cup", 522, 293, .75), prop("cup", 590, 289, .75), prop("cup", 658, 292, .75), prop("ice", 454, 272, .34), prop("ice", 522, 276, .29), prop("ice", 590, 272, .4), prop("ice", 658, 275, .27)])
  ]),
  episode("di-bo", "Đi bộ đúng giờ", 6, [
    panel("Cục Lười để giày cạnh cửa và giơ đồng hồ lên.", [l("Sáu giờ sáng mai tao đi bộ.")],
      [lazy(356, 330, "smile")], [prop("shoes", 516, 301), prop("clock", 463, 235, .82)]),
    panel("Mừng nhìn hai chiếc giày vẫn xếp ngay ngắn bên cửa.", [m("Sáu giờ kém. Dậy chưa?")],
      [friend(271, 328), lazy(448, 329)], [prop("shoes", 597, 304, .9)]),
    panel("Cục Lười đẩy đôi giày sát cửa rồi quay vào.", [l("Giày ra cửa đúng giờ rồi. Tao theo sau.")],
      [lazy(350, 332)], [prop("shoes", 525, 307, 1.03), prop("motion", 454, 302, .63)])
  ]),
  episode("ba-nghin-buoc", "Ba nghìn bước", 4, [
    panel("Mừng cầm điện thoại xem số bước bên cửa ban công.", [m("Hôm nay đi được mấy bước?")],
      [friend(238, 328), lazy(479, 329)], [prop("phone", 306, 233, 1.07, "count")]),
    panel("Cục Lười chỉ màn hình ghi 2999, còn một chân lơ lửng.", [l("Hai nghìn chín trăm chín mươi chín.")],
      [lazy(400, 319, "frown", 230, -.10)], [prop("phone", 521, 248, 1.06, "2999")], [450, 254, 1.1]),
    panel("Cục Lười bước đúng một bước tới ghế, ngồi cái bịch.", [l("Tròn số rồi. Giờ tao được nghỉ đúng kế hoạch.")],
      [lazy(471, 310, "smile", 226, .13)], [prop("phone", 569, 254, 1.05, "3000"), prop("motion", 401, 313, .74)])
  ]),
  episode("het-pin", "Hết pin giữa chừng", 4, [
    panel("Cục Lười vui vẻ khoe điện thoại còn ít pin.", [l("Máy còn một phần trăm. Chắc đủ đếm về nhà.")],
      [lazy(389, 326, "smile")], [prop("phone", 501, 234, 1.1, "1%")]),
    panel("Điện thoại chuyển sang màn hình đen; Cục Lười đứng khựng.", [m("Hết pin rồi kìa.")],
      [friend(249, 327), lazy(425, 328, "realize")], [prop("phone", 535, 250, 1, "off")]),
    panel("Cục Lười nhìn xuống hai chân rồi bước tiếp.", [l("May quá. Hai chân vẫn dùng được offline.")],
      [lazy(429, 320, "smile", 224, -.1)], [prop("phone", 521, 252, .88, "off"), prop("motion", 354, 312, .75)])
  ]),
  episode("anh-bang-chung", "Ảnh bằng chứng", 4, [
    panel("Cục Lười cầm máy, chuẩn bị chụp ảnh để chứng minh đã đi bộ.", [l("Tao gửi ảnh chứng minh mình đi bộ nha.")],
      [lazy(381, 329, "smile")], [prop("phone", 508, 220, 1.14)]),
    panel("Điện thoại chiếm gần hết khung. Trong ảnh chỉ thấy đôi giày.", [m("Sao ảnh toàn thấy giày?")],
      [friend(277, 330)], [prop("phone", 485, 243, 1.6, "shoes")], [483, 246, 1.11]),
    panel("Góc rộng cho thấy đôi giày chụp trên ghế, Cục Lười ngồi chân trần bên cạnh.", [l("Tao chưa ra khỏi nhà. Giày lên hình trước.")],
      [lazy(316, 329, "smile")], [prop("chair", 539, 284, 1.25), prop("shoes", 541, 248, 1.13), prop("phone", 410, 246, .99, "shoes")])
  ]),
  episode("danh-sach", "Viết việc cần làm", 3, [
    panel("Cục Lười mở sổ trên bàn, tay cầm bút.", [l("Hôm nay tao sẽ viết một danh sách việc cần làm.")],
      [lazy(365, 329, "smile")], [prop("recipe", 477, 268), prop("pen", 532, 277)]),
    panel("Trên sổ chỉ có một dòng VIẾT DANH SÁCH.", [m("Viết được mấy việc rồi?")],
      [friend(252, 326), lazy(432, 328)], [prop("recipe", 538, 259, 1.3, "VIẾT DANH SÁCH")], [517, 257, 1.13]),
    panel("Dòng VIẾT DANH SÁCH được đánh dấu xong rất to.", [l("Một việc. Hoàn thành một trăm phần trăm.")],
      [lazy(398, 328, "smile")], [prop("recipe", 529, 253, 1.31, "done")])
  ]),
  episode("muoi-phut", "Mười phút", 3, [
    panel("Cục Lười đặt đồng hồ bếp lên bàn làm việc.", [l("Tao đặt mười phút để bắt đầu làm việc.")],
      [lazy(357, 328)], [prop("clock", 482, 258)]),
    panel("Mừng nhìn đồng hồ đang reo và bàn vẫn nguyên.", [m("Hết mười phút rồi. Làm được gì?")],
      [friend(222, 327), lazy(438, 329, "realize")], [prop("clock", 562, 257, 1, "ring")]),
    panel("Cục Lười nhẹ nhàng vặn đồng hồ về lại vị trí cũ.", [l("Làm quen được với tiếng chuông. Giờ tao đặt lượt hai.")],
      [lazy(424, 329, "smile")], [prop("clock", 532, 252, 1.14)])
  ]),
  episode("don-ban", "Dọn bàn", 3, [
    panel("Cục Lười nhìn mặt bàn đầy bút, giấy, cốc.", [l("Bàn gọn thì đầu óc mới thông.")],
      [lazy(328, 329)], [prop("pen", 489, 282), prop("recipe", 573, 276), prop("cup", 658, 261, .76)]),
    panel("Mừng thấy Cục Lười đang đẩy cả đống đồ lệch sang một bên.", [m("Mày xếp đồ vào đâu thế?")],
      [friend(212, 327), lazy(439, 328, "frown")], [prop("recipe", 578, 287, .99, "", .34), prop("cup", 620, 267, .72), prop("motion", 505, 282, .8)]),
    panel("Trước mặt Cục Lười sạch trơn; tất cả đồ đã dồn vào góc Mừng ngồi.", [l("Bên tao thông rồi. Bên mày nhận giúp một ít.")],
      [lazy(356, 328, "smile"), friend(647, 326, 1, -.14)], [prop("recipe", 671, 279, .88, "", -.35), prop("cup", 739, 262, .72), prop("pen", 708, 299)])
  ]),
  episode("nut-hoan-tat", "Nút hoàn tất", 3, [
    panel("Cục Lười đặt một nút lớn cạnh máy tính.", [l("Cái này để tao bấm mỗi khi làm xong một việc.")],
      [lazy(400, 328, "smile")], [prop("button", 525, 280)]),
    panel("Cục Lười đang bấm nút còn Mừng ngơ ngác.", [m("Bắt đầu làm rồi à?")],
      [friend(227, 328), lazy(428, 329)], [prop("button", 534, 276, 1.13, "on")]),
    panel("Tờ VIỆC CẦN LÀM vẫn trống; nút xanh báo đã bấm ba lần.", [l("Chưa. Nhưng tao thử nút xong ba lần rồi.")],
      [lazy(397, 329, "smile")], [prop("button", 521, 271, 1.28, "3"), prop("recipe", 647, 267, .97, "blank")])
  ]),
  episode("ve-giu-cho", "Vé giữ chỗ", 7, [
    panel("Cục Lười đặt một tấm vé lên chỗ yêu thích trên sofa.", [l("Chỗ này tao giữ rồi nha.")],
      [lazy(396, 327, "smile")], [prop("ticket", 535, 246, 1, "GIỮ CHỖ")]),
    panel("Mừng chỉ chỗ ngồi cạnh đó vẫn bỏ trống.", [m("Cả nhà có hai đứa. Cần giữ chỗ làm gì?")],
      [friend(240, 328), lazy(454, 327)], [prop("ticket", 535, 246, 1, "GIỮ CHỖ")]),
    panel("Cục Lười giãn người sang cả hai chỗ. Vé thứ hai nằm dưới chân.", [l("Để chân tao có chỗ riêng.")],
      [lazy(468, 280, "smile", 242, -.08)], [prop("ticket", 590, 252, .87, "CHÂN")])
  ]),
  episode("mo-cua", "Mở cửa giúp", 6, [
    panel("Cục Lười ôm một thùng đồ che gần hết người.", [l("Mừng ơi, mở cửa giúp tao với.")],
      [lazy(385, 328)], [prop("carton", 431, 247, 1.28)]),
    panel("Mừng nắm tay cửa. Cục Lười bắt đầu oằn người dưới thùng.", [m("Rồi, tao mở cửa. Mày bước qua đi.")],
      [friend(520, 327), lazy(312, 324, "frown", 220, .12)], [prop("carton", 347, 265, 1.2)]),
    panel("Cục Lười đã thả thùng, nằm bẹp trước cửa và chìa tay về phía Mừng.", [l("Mở xong thì kéo luôn tao vô. Cái thùng nghỉ ở đây.")],
      [lazy(412, 331, "frown", 190, .34), friend(580, 325, 1, -.1)], [prop("carton", 242, 283, 1.08), prop("motion", 319, 313, .65)])
  ]),
  episode("goi-giao-toi", "Gói giao tới", 6, [
    panel("Một thùng bự đứng trước cửa, Cục Lười đón rất hồ hởi.", [l("Cuối cùng gói đồ nhỏ tao đặt cũng tới.")],
      [lazy(341, 328, "smile")], [prop("carton", 542, 248, 1.45)]),
    panel("Mừng nhấc khỏi thùng một xấp giấy gói lù lù.", [m("Trong này toàn giấy.")],
      [friend(251, 325), lazy(451, 326, "realize")], [prop("carton", 547, 273, 1.29, "open")]),
    panel("Cục Lười khoe chiếc kẹp giấy nhỏ xíu. Sau lưng là thùng to và đống giấy gói.", [l("Kẹp giấy của tao đây. Còn đây là giấy tặng kèm.")],
      [lazy(365, 328, "smile")], [prop("carton", 628, 276, 1.12, "open"), prop("paper", 577, 305, 1.55), prop("clip", 463, 235, 1.85)])
  ]),
  episode("dung-bam-chuong", "Dặn đừng bấm chuông", 6, [
    panel("Cục Lười dán giấy ĐỪNG BẤM CHUÔNG cạnh cửa.", [l("Nhắc nhẹ vậy là được.")],
      [lazy(372, 330, "smile")], [prop("ticket", 531, 227, 1.35, "ĐỪNG BẤM")]),
    panel("Mừng chỉ tấm giấy đặt sát nút chuông.", [m("Mày dán ngay cạnh cái nút để người ta nhìn thấy à?")],
      [friend(242, 327), lazy(456, 329)], [prop("ticket", 546, 212, 1.2, "ĐỪNG BẤM"), prop("button", 632, 243, .6)]),
    panel("Chuông reo. Cục Lười ngó ra trong lúc Mừng nhún vai.", [l("Chắc họ bấm để báo đã đọc.")],
      [friend(231, 328, 1, -.13), lazy(461, 329, "realize")], [prop("button", 630, 244, .77, "on"), prop("motion", 589, 210, .65)])
  ]),
  episode("chan-dung", "Chụp chân dung", 7, [
    panel("Mừng cầm máy ảnh đối diện Cục Lười đang ngồi thẳng.", [m("Cười tự nhiên nha.")],
      [friend(242, 328), lazy(466, 328)], [prop("camera", 320, 238)]),
    panel("Cục Lười nhe một nụ cười hơi quá sức.", [l("Tao đang tự nhiên hết mức.")],
      [lazy(405, 330, "smile", 272)], [prop("camera", 563, 249, .88)], [433, 236, 1.13]),
    panel("Mừng đưa màn hình máy: tấm hình ghi hết vẻ cố gắng.", [m("Tự nhiên như đang được kiểm tra răng.")],
      [friend(246, 328, 1, -.1), lazy(543, 328, "realize")], [prop("camera", 395, 234, 1.35, "portrait")])
  ]),
  episode("ghi-am", "Ghi âm", 3, [
    panel("Cục Lười đặt điện thoại gần miệng, xung quanh rất yên.", [l("Tao thu một đoạn thật im lặng, nghe thử nhé.")],
      [lazy(401, 329)], [prop("phone", 509, 247, 1.02)]),
    panel("Mừng vừa bước vào đã đứng im, trên tay ôm túi giấy.", [m("Tao đứng yên rồi đó.")],
      [friend(230, 327), lazy(458, 329)], [prop("bag", 319, 281, 1.06), prop("phone", 561, 243, .88)]),
    panel("Trên màn hình chỉ hiện một vạch âm thanh lớn. Bụng Cục Lười kêu.", [l("Cắt giúp tao đoạn bụng tham gia ý kiến.")],
      [lazy(436, 330, "realize")], [prop("phone", 552, 249, 1.13, "wave"), prop("motion", 359, 280, .62)])
  ]),
  episode("thu-lam-clip", "Thử làm clip", 7, [
    panel("Máy ảnh đặt trên chân đế, Cục Lười hăm hở vẫy tay.", [l("Xin chào mọi người. Hôm nay tao sẽ…")],
      [lazy(485, 330, "smile")], [prop("camera", 346, 239, 1.2, "tripod")]),
    panel("Mừng chỉ vào máy ảnh đứng yên trên chân đế.", [m("Chưa bấm quay.")],
      [friend(234, 329), lazy(502, 327, "realize")], [prop("camera", 366, 239, 1.12, "tripod")]),
    panel("Cục Lười đã bỏ đi. Đèn đỏ trên chiếc máy quay vẫn sáng, hướng về chiếc ghế trống.", [m("Lần này máy quay rồi. Diễn viên đâu?")],
      [friend(556, 327)], [prop("chair", 455, 280, .92), prop("camera", 308, 243, 1.17, "record")])
  ]),
  episode("khan-gia", "Khán giả", 7, [
    panel("Cục Lười kê điện thoại để chiếu clip cho Mừng xem.", [l("Clip này tao làm riêng cho khán giả nhà mình.")],
      [lazy(375, 330, "smile"), friend(550, 326)], [prop("phone", 459, 264, 1.05)]),
    panel("Mừng xem rất chăm chú, một chậu cây được kê cạnh.", [m("Khán giả có mỗi tao thôi hả?")],
      [friend(350, 329), lazy(537, 330)], [prop("plant", 453, 263, .83)]),
    panel("Cục Lười đặt một chiếc cốc trước chậu cây như phục vụ khách.", [l("Hai. Cây không bỏ ngang giữa chừng.")],
      [lazy(442, 330, "smile"), friend(250, 328, 1, -.12)], [prop("plant", 546, 254), prop("cup", 597, 294, .6)])
  ]),
  episode("tap-cuoi", "Tập cuối", 7, [
    panel("Cục Lười giơ một tấm thẻ TẬP CUỐI đầy tự tin.", [l("Hôm nay là tập cuối.")],
      [lazy(388, 328, "smile")], [prop("ticket", 513, 218, 1.25, "TẬP CUỐI")]),
    panel("Mừng chỉ chiếc máy ảnh đã được cất dở vào thùng.", [m("Thế mai mày làm gì?")],
      [friend(233, 328), lazy(462, 329)], [prop("camera", 562, 261, .89), prop("carton", 593, 293, .91)]),
    panel("Cục Lười lật tấm thẻ. Mặt sau đề TẬP CUỐI HƠN.", [l("Mai quay tập cuối hơn.")],
      [lazy(377, 329, "smile"), friend(660, 327, .98, -.13)], [prop("ticket", 519, 227, 1.74, "CUỐI HƠN")])
  ]),
  episode("mai-gap", "Mai gặp", 1, [
    panel("Cục Lười đặt đồng hồ xa giường như ngày đầu.", [m("Lần này vẫn để xa thế à?")],
      [friend(241, 327), lazy(472, 328)], [prop("clock", 682, 252, 1, "alarm")]),
    panel("Cục Lười buộc một đoạn dây đỏ giữa đồng hồ và giường.", [l("Tao đã rút kinh nghiệm.")],
      [lazy(439, 328, "smile")], [prop("thread", 582, 307, 1.23), prop("clock", 682, 252, 1, "alarm")]),
    panel("Đồng hồ đã ở sát Cục Lười. Chiếc giường nằm yên, sợi dây quấn quanh chân nó.", [l("Giờ không cần đẩy giường. Kéo đồng hồ nhanh hơn.")],
      [lazy(374, 307, "smile", 234), friend(651, 329, .96, -.13)], [prop("thread", 442, 301, 1, "loop"), prop("clock", 485, 261, 1, "alarm")])
  ])
];
