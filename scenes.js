import { season } from "./season.js?v=100tap4";
import { seasonTwo } from "./season-two.js?v=100tap4";
import { drawSeasonPanel } from "./season-art.js?v=100tap4";
import { english } from "./english.js?v=100tap4";

const cu = (text) => ({ who: "Cục Lười", text });
const mung = (text) => ({ who: "Mừng", text });

export const episodes = [
  { slug: "bao-thuc", title: "Báo thức xa giường", room: 1, panels: [
    { lines: [cu("Để báo thức xa giường. Mai muốn tắt thì phải dậy.")], art: "bed-plan", description: "Cục Lười cười tự đắc trong chăn. Đồng hồ nằm trên bàn, cách giường một khoảng sàn trống." },
    { lines: [mung("Sáu giờ rồi! Mày dậy tắt báo thức chưa?")], art: "bed-ring", description: "Cận hơn vào đồng hồ đang rung và Mừng nghiêng đầu nhìn sang giường." },
    { lines: [cu("Dậy rồi. Tao dậy đẩy giường.")], art: "bed-close", description: "Cả cái giường đã nằm sát bàn. Cục Lười thò tay tắt chuông." }
  ] },
  { slug: "gi-cung-duoc", title: "Gì cũng được", room: 2, panels: [
    { lines: [mung("Trưa ăn gì?"), cu("Gì cũng được.")], art: "duo", description: "Mừng hỏi Cục Lười trước giờ ăn." },
    { lines: [mung("Bún? Cơm tấm? Bánh mì?"), cu("Không. Không. Cũng không.")], art: "lunch-no", description: "Mừng đếm ba món trên ba ngón." },
    { lines: [mung("Tao tìm rồi. Quán Gì Cũng Được hôm nay đóng cửa.")], art: "lunch-phone", description: "Mừng giơ điện thoại có hình cửa cuốn đóng. Cục Lười há miệng và giơ cả hai tay." }
  ] },
  { slug: "ban-cuoi", title: "Bản cuối", room: 3, panels: [
    { lines: [mung("File nào mới nhất vậy?")], art: "files", description: "Cục Lười và Mừng ngồi trước màn hình đầy thư mục." },
    { lines: [cu("Bản CUỐI_thật_v7. Tao đặt tên rõ lắm.")], art: "files-last", description: "Cục Lười chỉ vào một trong nhiều tài liệu trên màn hình." },
    { lines: [mung("Thế CUỐI_thật_v7_sửa_tí là gì?"), cu("Bản cuối hơn.")], art: "files-more", description: "Một tài liệu nữa xuất hiện. Cục Lười bình thản." }
  ] },
  { slug: "phoi-do", title: "Phơi đồ", room: 4, panels: [
    { lines: [mung("Coi chừng mưa. Phơi ít thôi.")], art: "wash", description: "Mừng nhìn ra ban công, bên cạnh dây phơi trống." },
    { lines: [cu("Trời đẹp thế này, tao phơi hết cho đáng công.")], art: "wash-full", description: "Cục Lười đứng tự hào trước dây phơi đầy áo." },
    { lines: [cu("Mưa đợi tao phơi xong mới rơi. Lịch sự ghê.")], art: "wash-rain", description: "Mưa tạt vào ban công. Chiếc khăn ướt rũ trên đầu Cục Lười." }
  ] },
  { slug: "ca-phe-phin", title: "Cà phê phin", room: 5, panels: [
    { lines: [cu("Cho em ly cà phê. Em cần tỉnh ngay.")], art: "coffee-order", description: "Cục Lười ngồi sát bàn và đợi cà phê." },
    { lines: ["Một lúc sau…"], art: "coffee-drop", description: "Cục Lười chống tay nhìn một giọt cà phê đang nhỏ." },
    { lines: [mung("Cà phê của em đây."), cu("Dạ, cho em thêm năm phút. Em đang ngủ.")], art: "coffee-asleep", description: "Cục Lười nằm bẹp bên ly cà phê. Mừng đứng cạnh bàn." }
  ] },
  { slug: "mat-dien-thoai", title: "Mất điện thoại", room: 6, panels: [
    { lines: [cu("Mừng ơi, gọi vào máy tao hộ. Tìm nãy giờ không ra.")], art: "call", description: "Cục Lười áp điện thoại lên tai và lục túi." },
    { lines: [mung("Khoan. Mày đang gọi tao bằng cái gì?")], art: "call-think", description: "Cục Lười đứng đơ, vẫn cầm điện thoại." },
    { lines: [cu("… Bằng sự hoảng loạn.")], art: "call-reveal", description: "Cục Lười nắm chiếc điện thoại ốp đỏ gạch có dấu sét vàng vừa áp vào tai, rồi nhìn chằm chằm vào nó." }
  ] },
  { slug: "doc-sach", title: "Đọc sách cuối tuần", room: 7, panels: [
    { lines: [cu("Hôm nay tao đọc sách cho bớt cầm điện thoại.")], art: "book", description: "Cục Lười cầm cuốn sách trước ghế sofa." },
    { lines: [cu("Đợi tí, tao đăng story cái đã.")], art: "book-photo", description: "Cục Lười cầm điện thoại chụp cuốn sách." },
    { lines: [mung("Đọc đến đâu rồi?"), cu("Mười bảy người xem rồi.")], art: "book-views", description: "Cuốn sách vẫn đóng và đã thành đế lót cốc. Cục Lười cười vào màn hình điện thoại." }
  ] },
  ...season,
  ...seasonTwo
];
for (const episode of episodes) {
  if (Object.hasOwn(english, episode.slug)) episode.english = english[episode.slug];
}

export const WIDTH = 800;
export const HEIGHT = 360;
const ink = "#332922";
const coral = "#cb8771";
const paper = "#f9f3e8";
const rooms = new Map();
const stills = new Map();

function getImage(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

export function loadScene(index) {
  const room = episodes[index].room;
  if (!rooms.has(room)) rooms.set(room, getImage("assets/scene-" + room + ".jpg"));
  if (!stills.size) {
    stills.set(0, getImage("assets/actor-1.png"));
    stills.set(1, getImage("assets/actor-2.png"));
  }
  return Promise.all([rooms.get(room), stills.get(0), stills.get(1)])
    .then(([background, calm, surprised]) => ({ background, calm, surprised }));
}

function shape(ctx, fill, draw) {
  ctx.beginPath();
  draw();
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.stroke();
}

function line(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.stroke();
}

function box(ctx, x, y, w, h, fill, radius = 7) {
  shape(ctx, fill, () => ctx.roundRect(x, y, w, h, radius));
}

function inkBox(ctx, x, y, width, height, fill) {
  const right = x + width;
  const bottom = y + height;
  shape(ctx, fill, () => {
    ctx.moveTo(x + 4, y + 1);
    ctx.quadraticCurveTo(x + width * .48, y - 2, right - 5, y + .5);
    ctx.quadraticCurveTo(right + .5, y, right - 1, y + 6);
    ctx.quadraticCurveTo(right - 2.5, y + height * .52, right, bottom - 5);
    ctx.quadraticCurveTo(right, bottom + .5, right - 6, bottom - 1);
    ctx.quadraticCurveTo(x + width * .54, bottom + .5, x + 5, bottom - .5);
    ctx.quadraticCurveTo(x - 1, bottom, x + 1, bottom - 6);
    ctx.quadraticCurveTo(x + 2, y + height * .48, x, y + 6);
    ctx.quadraticCurveTo(x - 1, y + 1, x + 4, y + 1);
  });
}

function actor(ctx, asset, x, y, width, angle = 0, wide = 1, expression, redrawFeet = false) {
  const height = width * asset.height / asset.width;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(wide, 1 / Math.sqrt(wide));
  if (redrawFeet) {
    // Keep the body outline and remove the two feet baked into actor-1.png.
    ctx.beginPath();
    ctx.rect(-width / 2, -height, width, height * (226 / 250));
    ctx.clip();
  }
  ctx.drawImage(asset, -width / 2, -height, width, height);
  if (expression) {
    ctx.translate(-width / 2, -height);
    ctx.scale(width / asset.width, height / asset.height);
    ctx.drawImage(asset, 131, 136, 32, 17, 131, 116, 32, 17);
    ctx.lineWidth = 3.2;
    if (expression === "realize") {
      ctx.drawImage(asset, 76, 65, 55, 22, 76, 85, 55, 22);
      ctx.drawImage(asset, 169, 65, 55, 22, 169, 85, 55, 22);
      for (const x of [108, 199]) {
        shape(ctx, "#fff8ea", () => ctx.ellipse(x, 95, 14, 13, -.1, 0, Math.PI * 2));
        shape(ctx, ink, () => ctx.ellipse(x + 6, 96, 3, 5, -.2, 0, Math.PI * 2));
      }
      shape(ctx, "#c88268", () => ctx.ellipse(150, 126, 6, 5, .15, 0, Math.PI * 2));
    } else if (expression === "smile") {
      ctx.beginPath();
      ctx.moveTo(136, 121);
      ctx.quadraticCurveTo(150, 136, 162, 120);
      ctx.stroke();
    } else {
      line(ctx, [[132, 130], [146, 124], [161, 128]]);
      line(ctx, [[83, 80], [108, 76]]);
    }
  }
  ctx.restore();
}

function friend(ctx, x, y, scale = 1, tilt = 0, face = "") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.scale(scale, scale);
  shape(ctx, "#e3d6e8", () => {
    ctx.moveTo(-63, -12);
    ctx.bezierCurveTo(-73, -46, -60, -92, -37, -114);
    ctx.bezierCurveTo(-64, -121, -58, -145, -43, -139);
    ctx.quadraticCurveTo(-24, -136, -20, -122);
    ctx.bezierCurveTo(-8, -128, 29, -117, 43, -96);
    ctx.bezierCurveTo(59, -71, 65, -40, 62, -13);
    ctx.quadraticCurveTo(46, 0, 31, -7);
    ctx.quadraticCurveTo(30, 8, 17, 8);
    ctx.quadraticCurveTo(5, 7, 6, -5);
    ctx.quadraticCurveTo(-12, -4, -27, -8);
    ctx.quadraticCurveTo(-38, 8, -46, 4);
    ctx.quadraticCurveTo(-55, 2, -52, -11);
  });
  if (face === "wide") {
    line(ctx, [[-44, -90], [-35, -95], [-23, -91]]);
    line(ctx, [[8, -92], [18, -96], [29, -90]]);
    for (const eye of [-34, 18]) {
      shape(ctx, "#fff7ee", () => ctx.ellipse(eye, -72, 6.5, 8, .1, 0, Math.PI * 2));
      shape(ctx, ink, () => ctx.ellipse(eye + 2, -70, 1.8, 2.2, 0, 0, Math.PI * 2));
    }
    shape(ctx, "#8a698b", () => ctx.ellipse(-8, -52, 5, 6, -.16, 0, Math.PI * 2));
  } else if (face === "laugh") {
    line(ctx, [[-43, -71], [-35, -80], [-26, -73]]);
    line(ctx, [[9, -73], [18, -82], [28, -74]]);
    shape(ctx, "#7f5a75", () => {
      ctx.moveTo(-26, -62);
      ctx.quadraticCurveTo(-11, -56, 5, -64);
      ctx.quadraticCurveTo(-4, -37, -18, -44);
    });
  } else if (face === "doubt") {
    line(ctx, [[-43, -86], [-33, -89], [-19, -81]]);
    line(ctx, [[8, -92], [16, -98], [29, -92]]);
    line(ctx, [[-37, -70], [-27, -70]]);
    line(ctx, [[13, -72], [25, -73]]);
    line(ctx, [[-16, -55], [-4, -57], [7, -55]]);
  } else {
    line(ctx, [[-43, -83], [-33, -88], [-21, -85]]);
    line(ctx, [[6, -85], [18, -89], [28, -84]]);
    line(ctx, [[-37, -69], [-32, -69]]);
    line(ctx, [[13, -70], [19, -70]]);
    line(ctx, [[-21, -57], [-13, -56]]);
  }
  ctx.restore();
}

function book(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-.13);
  shape(ctx, coral, () => {
    ctx.moveTo(-30, -30);
    ctx.quadraticCurveTo(-8, -33, 0, -23);
    ctx.quadraticCurveTo(16, -35, 31, -30);
    ctx.lineTo(30, 14);
    ctx.quadraticCurveTo(14, 10, 0, 19);
    ctx.quadraticCurveTo(-14, 9, -29, 13);
  });
  line(ctx, [[0, -22], [0, 17]]);
  ctx.restore();
}

function phone(ctx, x, y, angle = .16, storefront = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  inkBox(ctx, -18, -35, 36, 68, "#5b5150");
  box(ctx, -13, -27, 26, 47, "#f3e4a8", 2);
  if (storefront) {
    ctx.lineWidth = 1.7;
    box(ctx, -10, -14, 20, 24, "#d7ccb9", 2);
    line(ctx, [[-9, -7], [9, -7]]);
    line(ctx, [[-9, -1], [9, -1]]);
    line(ctx, [[-9, 5], [9, 5]]);
    line(ctx, [[-11, -17], [-5, -22], [6, -22], [11, -17]]);
  }
  line(ctx, [[-4, 27], [4, 27]]);
  ctx.restore();
}

function searchPhone(ctx, x, y, reveal) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(reveal ? .22 : -.12);
  if (reveal) ctx.scale(1.16, 1.16);
  inkBox(ctx, -23, -38, 46, 77, coral);
  ctx.lineWidth = 2.3;
  box(ctx, -16, -31, 15, 22, "#665653", 3);
  shape(ctx, "#ede0c9", () => ctx.ellipse(-9, -25, 3, 2.6, .1, 0, Math.PI * 2));
  shape(ctx, "#ede0c9", () => ctx.ellipse(-8, -17, 2.7, 3.1, -.15, 0, Math.PI * 2));
  shape(ctx, "#ffe497", () => {
    ctx.moveTo(0, -3);
    ctx.lineTo(11, -3);
    ctx.lineTo(4, 9);
    ctx.lineTo(12, 9);
    ctx.lineTo(-3, 24);
    ctx.lineTo(0, 13);
    ctx.lineTo(-7, 13);
  });
  ctx.restore();
}

function heldSearchPhone(ctx, art) {
  const reveal = art === "call-reveal";
  const thinking = art === "call-think";
  const x = thinking ? 488 : 498;
  const y = reveal ? 255 : thinking ? 233 : 199;
  searchPhone(ctx, x, y, reveal);
  ctx.save();
  ctx.translate(x + (reveal ? -25 : -23), y + (thinking ? 25 : 22));
  shape(ctx, "#ffe28d", () => {
    ctx.moveTo(-5, 6);
    ctx.quadraticCurveTo(-8, 0, -5, -4);
    ctx.quadraticCurveTo(2, -10, 7, -5);
    ctx.quadraticCurveTo(11, 2, 4, 6);
    ctx.quadraticCurveTo(0, 9, -5, 6);
  });
  ctx.restore();
}

function alarm(ctx, x, y, ringing) {
  ctx.save();
  ctx.translate(x, y);
  shape(ctx, coral, () => {
    ctx.moveTo(-32, -3);
    ctx.bezierCurveTo(-30, -22, -17, -34, 1, -33);
    ctx.bezierCurveTo(22, -32, 33, -17, 33, 2);
    ctx.bezierCurveTo(32, 22, 16, 34, -3, 32);
    ctx.bezierCurveTo(-23, 31, -34, 13, -32, -3);
  });
  shape(ctx, paper, () => ctx.ellipse(0, -1, 25, 24, -.14, 0, Math.PI * 2));
  line(ctx, ringing ? [[0, -16], [0, 1], [0, 12]] : [[0, -16], [0, 1], [-12, 11]]);
  line(ctx, [[-20, 27], [-26, 34]]);
  line(ctx, [[20, 27], [26, 34]]);
  line(ctx, [[-31, -28], [-22, -35]]);
  line(ctx, [[23, -35], [33, -28]]);
  if (ringing) {
    line(ctx, [[-39, -12], [-48, -18], [-51, -25]]);
    line(ctx, [[40, -14], [49, -21], [50, -28]]);
  }
  ctx.restore();
}

function bed(ctx, x, asset, nearClock, expression) {
  ctx.save();
  ctx.translate(x, 0);
  actor(ctx, asset, nearClock ? 288 : 215, 316, 187, 0, 1, expression);
  box(ctx, 65, 292, 311, 55, "#d4b39a", 10);
  line(ctx, [[82, 342], [80, 355]]);
  line(ctx, [[356, 342], [357, 355]]);
  shape(ctx, paper, () => {
    ctx.moveTo(62, 294);
    ctx.bezierCurveTo(120, 279, 236, 264, 297, 279);
    ctx.quadraticCurveTo(337, 284, 372, 314);
    ctx.quadraticCurveTo(228, 310, 65, 328);
  });
  ctx.save();
  ctx.strokeStyle = coral;
  line(ctx, [[115, 284], [126, 303], [133, 319]]);
  line(ctx, [[177, 276], [190, 295], [198, 317]]);
  line(ctx, [[248, 275], [262, 291], [275, 313]]);
  line(ctx, [[77, 309], [186, 294], [287, 289], [333, 295]]);
  ctx.restore();
  ctx.restore();
}

function hangLaundry(ctx, raining) {
  line(ctx, [[116, 88], [368, 110], [701, 79]]);
  for (let i = 0; i < 4; i += 1) {
    const x = 170 + i * 137;
    const y = [91, 102, 98, 88][i];
    shape(ctx, [coral, "#efe0ba", "#d9d8a8", "#dbc6d9"][i], () => {
      ctx.moveTo(x - 34, y);
      ctx.lineTo(x + 29, y + 3);
      ctx.lineTo(x + 36, y + 65);
      ctx.lineTo(x - 41, y + 62);
    });
    line(ctx, [[x - 28, y - 5], [x - 24, y + 9]]);
    line(ctx, [[x + 24, y - 4], [x + 25, y + 6]]);
  }
  if (raining) {
    ctx.save();
    ctx.strokeStyle = "#726e8e";
    for (let i = 0; i < 18; i += 1) {
      const x = 28 + (i * 143) % 758;
      const y = 22 + (i * 79) % 270;
      line(ctx, [[x, y], [x - 9, y + 16]]);
    }
    ctx.restore();
  }
}

function roomBackdrop(ctx, background, room, hideClock = false) {
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  // Keep the square drawings in proportion and crop from their quiet upper area.
  const sourceTop = room === 1 ? 82 : 155;
  const sourceWidth = background.width;
  const sourceHeight = background.height - sourceTop;
  const scaledWidth = WIDTH;
  const scaledHeight = sourceHeight * scaledWidth / sourceWidth;
  ctx.save();
  if (room === 3) {
    // Keep background strokes from reading as extensions of the character silhouettes.
    const scale = WIDTH / 414;
    const visible = new Path2D();
    visible.rect(0, 0, WIDTH, HEIGHT);
    for (const [x, y, width, height] of [[189, 304, 36, 27], [138, 390, 17, 24], [202, 390, 18, 24], [76, 401, 25, 13]]) {
      visible.rect(x * scale, HEIGHT + (y - 414) * scale, width * scale, height * scale);
    }
    ctx.clip(visible, "evenodd");
    ctx.globalAlpha = .76;
  }
  ctx.drawImage(background, 0, sourceTop, sourceWidth, sourceHeight, 0, HEIGHT - scaledHeight, scaledWidth, scaledHeight);
  if (hideClock) {
    // Replace the baked-in alarm with the quiet wall just above it.
    const left = 648;
    const top = 106;
    const width = WIDTH - left;
    const height = 143;
    const sourceScale = sourceWidth / WIDTH;
    const wallTop = sourceTop + (top - height - (HEIGHT - scaledHeight)) * sourceScale;
    ctx.drawImage(background, left * sourceScale, wallTop, width * sourceScale, height * sourceScale,
      left, top, width, height);
    ctx.strokeStyle = "#75675b";
    line(ctx, [[649, 238], [710, 234], [778, 235], [796, 241]]);
  }
  ctx.restore();
}

const closerViews = {
  "bed-ring": [594, 245, 1.18],
  "lunch-phone": [342, 250, 1.14],
  "files-last": [374, 241, 1.15],
  "coffee-drop": [604, 245, 1.18],
  "call-reveal": [428, 237, 1.17],
  "book-photo": [419, 241, 1.14]
};

export function drawPanel(ctx, index, panelIndex, assets, language = "vi") {
  const { room, slug, panels } = episodes[index];
  const { art, drawing } = panels[panelIndex];
  ctx.save();
  ctx.scale(ctx.canvas.width / WIDTH, ctx.canvas.height / HEIGHT);
  ctx.lineWidth = 3.3;
  ctx.strokeStyle = ink;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const view = drawing?.view ?? closerViews[art];
  if (view) {
    const [x, y, scale] = view;
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.translate(-x, -y);
  }
  if (drawing) {
    if (slug === "mai-gap") {
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 607, HEIGHT);
      ctx.clip();
      roomBackdrop(ctx, assets.background, room);
      ctx.restore();
      inkBox(ctx, 641, 282, 83, 75, "#e7d5bd");
      line(ctx, [[644, 309], [719, 308]]);
    } else {
      roomBackdrop(ctx, assets.background, room,
        ["chuong-cuoi", "den-tu-dong", "ngu-som-mai"].includes(slug));
    }
    drawSeasonPanel(ctx, drawing, {
      lazy: ({ x, y, face, size, tilt }) => actor(ctx, face === "surprised" ? assets.surprised : assets.calm,
        x, y, size, tilt, 1, ["calm", "surprised"].includes(face) ? undefined : face,
        slug === "doi-tat" || (slug === "mang-giay-vua" && panelIndex > 0)),
      friend: ({ x, y, size, tilt, face }) => friend(ctx, room === 3 ? x - 12 : x, room === 3 ? y + 7 : y, size, tilt, face)
    }, language);
    ctx.restore();
    return;
  }

  roomBackdrop(ctx, assets.background, room);

  if (room === 1) {
    // Both props are redrawn once per panel, so the bed can change position cleanly.
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.save();
    ctx.strokeStyle = "#b9a89a";
    ctx.lineWidth = 2;
    line(ctx, [[555, 12], [555, 121], [727, 122], [729, 10]]);
    line(ctx, [[634, 11], [636, 121]]);
    line(ctx, [[554, 68], [729, 68]]);
    ctx.restore();
    inkBox(ctx, 635, 258, 98, 101, "#e7d5bd");
    line(ctx, [[638, 282], [728, 282]]);
    line(ctx, [[675, 294], [692, 294]]);
    const nearClock = art === "bed-close";
    bed(ctx, nearClock ? 260 : 0, assets.calm, nearClock, art === "bed-plan" ? "smile" : undefined);
    alarm(ctx, 673, 225, art === "bed-ring");
    if (art === "bed-ring") friend(ctx, 494, 321, .88, -.16);
    if (nearClock) {
      ctx.save();
      ctx.strokeStyle = "#b9a89a";
      line(ctx, [[178, 341], [293, 342]]);
      line(ctx, [[214, 350], [304, 349]]);
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(601, 266);
      ctx.quadraticCurveTo(625, 263, 643, 245);
      ctx.stroke();
    }
  } else if (room === 2) {
    actor(ctx, art === "lunch-phone" ? assets.surprised : assets.calm, 407, 327, 207, art === "lunch-no" ? .12 : 0, 1, art === "lunch-no" ? "frown" : undefined);
    friend(ctx, 234, 326, 1, art === "lunch-phone" ? -.12 : 0);
    if (art === "lunch-phone") phone(ctx, 307, 229, -.17, true);
    if (art === "lunch-no") {
      line(ctx, [[286, 247], [300, 229], [306, 208]]);
      line(ctx, [[297, 232], [318, 213]]);
      line(ctx, [[301, 233], [327, 227]]);
    }
  } else if (room === 3) {
    actor(ctx, assets.calm, 375, 335, 205, 0, 1, art === "files-last" ? "smile" : art === "files-more" ? "frown" : undefined);
    friend(ctx, 191, 340, .95, art === "files-more" ? .12 : 0);
    const files = art === "files-more" ? 4 : art === "files-last" ? 3 : 2;
    for (let i = 0; i < files; i += 1) box(ctx, 581 + i * 34, 108 + (i % 2) * 38, 21, 23, i === files - 1 ? coral : paper, 2);
  } else if (room === 4) {
    if (art !== "wash") hangLaundry(ctx, art === "wash-rain");
    actor(ctx, art === "wash-full" ? assets.surprised : assets.calm, 443, 338, 203);
    if (art === "wash") friend(ctx, 611, 333);
    if (art === "wash-rain") {
      shape(ctx, "#c0bfdb", () => {
        ctx.moveTo(373, 189);
        ctx.quadraticCurveTo(423, 159, 486, 184);
        ctx.lineTo(513, 252);
        ctx.quadraticCurveTo(481, 243, 465, 214);
        ctx.quadraticCurveTo(418, 214, 376, 226);
      });
      line(ctx, [[504, 259], [501, 269]]);
      line(ctx, [[513, 266], [510, 276]]);
    }
  } else if (room === 5) {
    const sleep = art === "coffee-asleep";
    actor(ctx, art === "coffee-order" ? assets.surprised : assets.calm, 339, 330, 208, sleep ? .22 : .05, sleep ? 1.43 : 1);
    if (sleep) friend(ctx, 514, 327, .92);
    if (art === "coffee-drop") shape(ctx, "#725135", () => ctx.ellipse(633, 280, 5, 8, 0, 0, Math.PI * 2));
  } else if (room === 6) {
    const reveal = art === "call-reveal";
    const thinking = art === "call-think";
    actor(ctx, thinking || reveal ? assets.calm : assets.surprised, 387, 330, 230, thinking ? -.09 : 0, 1, reveal ? "realize" : thinking ? "frown" : undefined);
    heldSearchPhone(ctx, art);
  } else {
    actor(ctx, assets.calm, 391, 329, 187, 0, 1, art === "book-views" ? "smile" : undefined);
    if (art === "book-views") {
      inkBox(ctx, 506, 285, 67, 30, coral);
      line(ctx, [[511, 307], [565, 307]]);
      inkBox(ctx, 527, 258, 30, 26, "#efe0ba");
      ctx.beginPath();
      ctx.arc(558, 270, 7, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    } else {
      book(ctx, 413, 285);
    }
    if (art !== "book") phone(ctx, 460, art === "book-photo" ? 200 : 248);
    if (art === "book-views") friend(ctx, 239, 326, .92);
  }
  ctx.restore();
}
