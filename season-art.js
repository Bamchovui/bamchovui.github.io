const ink = "#45352a";
const cream = "#fff4dc";
const pink = "#d38d75";
const gold = "#e8b95f";
const mint = "#a7b787";
const blue = "#b4bdca";
const mauve = "#c8afd0";
const tan = "#d8b79a";
const contextLanguages = new WeakMap();
const englishLabels = {
  "MÁY": "PHONE", "CỦA TAO": "MINE", "BỎ": "DONATE", "GIỮ": "KEEP",
  "VIẾT DANH SÁCH": "MAKE A LIST", "VIỆC CẦN LÀM": "TO-DO",
  "GIỮ CHỖ": "RESERVED", "CHÂN": "FEET", "ĐỪNG BẤM": "DO NOT RING",
  "HÔM QUA": "YESTERDAY", "BÍP": "BEEP", "TẬP CUỐI": "THE FINALE", "CUỐI HƠN": "REAL FINALE"
};

function path(ctx, data, fill) {
  const mark = new Path2D(data);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(mark);
  }
  ctx.stroke(mark);
}

function dot(ctx, x, y, size, fill = ink) {
  ctx.beginPath();
  ctx.ellipse(x, y, size, size * .86, -.20, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function text(ctx, label, x = 0, y = 4, width = 88) {
  ctx.font = '700 13px "Segoe UI",system-ui,sans-serif';
  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  const translated = contextLanguages.get(ctx) === "en" && Object.hasOwn(englishLabels, label)
    ? englishLabels[label] : label;
  ctx.fillText(translated, x, y, width);
}

function sketchBox(ctx, w, h, fill) {
  path(ctx, `M${-w / 2 + 5} ${-h / 2} Q0 ${-h / 2 - 2} ${w / 2 - 5} ${-h / 2 + 1}
    Q${w / 2 + 1} ${-h / 2 + 1} ${w / 2} ${-h / 2 + 6}
    L${w / 2 - 1} ${h / 2 - 4} Q${w / 2} ${h / 2 + 1} ${w / 2 - 5} ${h / 2}
    Q0 ${h / 2 + 2} ${-w / 2 + 4} ${h / 2 - 1}
    Q${-w / 2 - 1} ${h / 2} ${-w / 2} ${h / 2 - 6}
    L${-w / 2 + 1} ${-h / 2 + 5} Q${-w / 2} ${-h / 2} ${-w / 2 + 5} ${-h / 2}Z`, fill);
}

function rays(ctx, offset = 0) {
  ctx.save();
  ctx.translate(0, offset);
  path(ctx, "M-41 -26l-8 -8m15 1-3-10m69 15 8-9m-2 18 11-4");
  ctx.restore();
}

function cookie(ctx) {
  path(ctx, "M-24 2Q-29-14-12-22Q7-30 22-15Q32 0 20 17Q7 28-10 23Q-26 18-24 2Z", gold);
  for (const [x, y] of [[-11, -9], [9, -13], [11, 5], [-7, 11], [1, 16]]) dot(ctx, x, y, 2.6, "#76513c");
}

function socks(ctx, color = gold) {
  path(ctx, "M7-38L30-34 23 7Q27 20 10 25L-28 27Q-45 23-35 10L-13 1Q-4-1 7-38Z", color);
  path(ctx, "M5-30Q18-26 28-27m-12 13 9 2");
}

function sockFeet(ctx, variant) {
  path(ctx, "M-77-22q20-8 36 2l-1 16q15 14 6 25-10 9-42 4-15-2-13-14 1-8 14-11Z", "#f5d882");
  path(ctx, "M-86 13q7-8 16 0m-1-2q8-7 15 1");
  if (variant === "cuffs") path(ctx, "M-7-28q23-10 48-3l-1 18-45 1Z", "#f6d47a");
  path(ctx, "M-9-20q24-11 50-4l-1 19q25 4 32 18 5 17-19 20l-48 1q-19-2-20-16Z", "#f5ca67");
  ctx.save();
  ctx.strokeStyle = "#af493f";
  ctx.lineWidth = 5;
  if (variant === "cuffs") path(ctx, "M-4-28q20-7 41-4");
  path(ctx, "M-8-14q22-9 45-4m-46 12q26-8 46-5");
  ctx.restore();

  if (variant === "pulled") {
    ctx.save();
    ctx.translate(108, -28);
    ctx.rotate(.15);
    ctx.scale(-1, 1);
    socks(ctx, "#f5ca67");
    ctx.strokeStyle = "#af493f";
    ctx.lineWidth = 5;
    path(ctx, "M7-30q11 4 20 4m-21 3q8 3 18 4");
    ctx.restore();
  }
}

function phone(ctx, variant) {
  if (variant === "empty") {
    const rim = new Path2D("M-23-32Q-23-41-13-41L14-39Q24-38 24-30L22 32Q22 41 13 41L-15 39Q-25 37-24 29ZM-15-26Q1-30 15-25L14 25Q0 29-15 25Z");
    ctx.fillStyle = pink;
    ctx.fill(rim, "evenodd");
    ctx.stroke(rim);
    text(ctx, "MÁY", 0, 37, 31);
    return;
  }
  sketchBox(ctx, 48, 82, pink);
  if (["off", "count", "2999", "3000", "1%", "shoes", "wave", "video"].includes(variant)) {
    path(ctx, "M-18-27Q0-31 18-27L17 27Q0 30-16 28Z", variant === "off" ? "#534740" : cream);
    if (variant === "shoes") {
      path(ctx, "M-13 4Q-10-5-5-5Q-3 3 2 9Q-2 13-12 11ZM2-3Q6-13 12-13Q12-3 17 1Q15 7 4 5Z", gold);
    } else if (variant === "wave") {
      path(ctx, "M-14 2h5l3-5 5 10 4-20 4 19 2-3h5");
    } else if (variant === "video") {
      path(ctx, "M-11 6q-7-16 4-23q-1-6 5-3q14 0 15 26q-8 6-24 0Z", mauve);
      path(ctx, "M-7-5h2m9-1h2m-8 8 5 1");
      dot(ctx, 9, 19, 4, gold);
    } else if (variant !== "off") text(ctx, variant === "count" ? "…" : variant, 0, 5, 33);
    return;
  }
  path(ctx, "M-16-32Q-7-34-3-31L-2-11Q-8-9-16-12Z", "#5c5153");
  dot(ctx, -9, -26, 2.4, cream);
  dot(ctx, -8, -17, 2.3, cream);
  path(ctx, "M1-4l11-1-7 12 7 2-17 14 4-12-6-1Z", "#ffe39a");
  if (variant === "MÁY") {
    path(ctx, "M-17 27l33-2 1 11-32 1Z", cream);
    text(ctx, "MÁY", 0, 35, 30);
  }
  if (variant === "ring") rays(ctx);
}

function cable(ctx, variant) {
  const data = variant === "straight" ? "M-68 3Q-26-3 62 7" : variant === "knots" ?
    "M-68 6C-61 20-23 36 15 9C51-19-42-23-26 16C-8 48 49 18 26-12C4-39-37 13 63 8" :
    "M-68 7Q-39-32-11 3T33 4Q45-8 62 6";
  path(ctx, data);
  path(ctx, "M-75 1l9 0v9h-9zm136 1 13 3-3 8-11-2Z", cream);
  if (variant === "CỦA TAO") {
    path(ctx, "M-35 10l72-2 1 21-71 2Z", cream);
    text(ctx, variant, 1, 24, 64);
  }
}

function pillow(ctx, variant) {
  path(ctx, "M-49-21Q-22-15-7-22Q25-18 46-23Q40-3 49 17Q24 23 0 19Q-28 27-47 17Q-42-7-49-21Z", mauve);
  path(ctx, "M-35-12l4 5m64 16 6-3");
  if (variant === "shake") rays(ctx, -2);
}

function tin(ctx, variant) {
  path(ctx, "M-48-14Q0-21 47-15L43 28Q2 37-44 27Z", blue);
  path(ctx, "M-50-18Q-10-23 47-19L50-7Q6-1-48-7Z", "#c8cdd0");
  if (variant === "open" || variant === "sewing") {
    path(ctx, "M-45-26L2-54 25-47-42-16Z", blue);
    if (variant === "sewing") {
      path(ctx, "M-13-25l23-1 2 15-26 1Z", pink);
      path(ctx, "M-14-21l25-1m-24 5 24-1m-25 7 27-1m1 0q15 6 18-3");
    } else {
      ctx.save(); ctx.translate(10, -14); ctx.scale(.55, .47); cookie(ctx); ctx.restore();
    }
  } else {
    dot(ctx, 5, 10, 9, gold);
    dot(ctx, 2, 9, 1.7);
    dot(ctx, 8, 13, 1.6);
  }
  if (variant === "spark") rays(ctx);
}

function containers(ctx, variant) {
  path(ctx, "M-64 10l33-4-4 26-24 2Zm78-6 48-2-5 33-39-1Z", blue);
  if (variant === "stack") {
    for (let i = 0; i < 7; i += 1) {
      ctx.save(); ctx.translate((i % 3 - 1) * 6, -i * 11 - 2);
      path(ctx, "M-38-3q38-5 76-1l2 7q-42 6-79 1Z", [cream, mauve, mint, pink][i % 4]);
      ctx.restore();
    }
  } else {
    path(ctx, variant === "jam" ? "M17 4l22-10 9 5-26 14Z" : "M-5-27l58-3 4 9-61 5Z", pink);
    path(ctx, "M-63-1l35 1 1 7-38 2Z", mint);
  }
}

function candle(ctx) {
  path(ctx, "M-5-26l9 0 1 25-11 2Z", pink);
  path(ctx, "M0-28Q-8-33 0-44Q9-33 0-28Z", gold);
}

function carton(ctx, variant) {
  path(ctx, "M-53-26l83-2 25 17-2 47-104 1Z", tan);
  path(ctx, "M-53-26l23 16 84-1m-84 1 1 46");
  if (variant === "open" || variant === "GIỮ") {
    path(ctx, "M-51-27l15-23 18 13 16-15 19 12 15-7 14 24-74 8Z", cream);
  } else path(ctx, "M-15-26l12 2 7 14-12 1Z", gold);
  if (variant && variant !== "open") text(ctx, variant, 14, 16, 42);
}

function pot(ctx) {
  path(ctx, "M-36-6L-30 29Q1 37 29 28L35-7Z", pink);
  path(ctx, "M-39-11Q-2-19 39-12L38-4Q0 5-38-3Z", "#dca389");
}

function plant(ctx, variant) {
  pot(ctx);
  if (variant === "wind") {
    path(ctx, "M1-12Q7-44 46-64M14-38l-2-17m17 7 21 2");
    path(ctx, "M12-55Q-7-78 5-82Q20-83 12-55ZM50-46Q67-56 74-45Q67-31 50-46ZM46-64Q56-85 74-82Q74-67 46-64Z", mint);
    return;
  }
  path(ctx, "M1-12Q-5-34 4-73M0-38l-19-13m21 4 17-15");
  path(ctx, "M-18-51Q-42-63-43-49Q-39-32-18-51ZM18-62Q26-86 39-77Q45-59 18-62ZM4-72Q-10-96 6-96Q24-90 4-72Z", mint);
}

function fan(ctx, variant) {
  path(ctx, "M-3-9l4 39m-21 3q20-9 42-1", undefined);
  path(ctx, "M-37-42Q-36-77 1-75Q38-73 39-38Q37-5 1-6Q-37-7-37-42Z", "#e6d9d3");
  path(ctx, "M4-40Q-5-66 10-63Q25-59 4-40Q31-47 27-34Q21-22 4-40Q3-15-11-22Q-21-31 4-40Q-19-41-17-53Q-12-63 4-40Z", blue);
  dot(ctx, 3, -40, 5, cream);
  if (variant === "on") path(ctx, "M48-51l26-3m-21 14 32 1m-36 10 23 4");
  if (variant === "left") path(ctx, "M-48-51l-26-3m21 14-32 1m36 10-23 4");
}

function closedBook(ctx, variant) {
  if (variant === "open") {
    path(ctx, "M1-13Q-20-32-51-22l2 42q27-12 50 0 25-14 49-3l2-42q-27-3-51 12Z", cream);
    path(ctx, "M1-13L1 19m-37-28 25 3m24 0 22-6");
  } else {
    path(ctx, "M-44-12Q-1-15 45-10L40 14Q5 18-46 14Z", pink);
    path(ctx, "M-39-6l80-1-4 14-79 3Z", cream);
  }
}

function cup(ctx, variant) {
  path(ctx, "M-24-20Q2-27 22-20L18 21Q-1 28-18 21Z", "#ebcd9e");
  if (variant === "water" || variant === "mud") {
    path(ctx, "M-22-20Q1-25 21-20Q1-12-22-20Z", variant === "water" ? blue : "#987352");
  }
  path(ctx, "M22-10q26-5 18 12-5 10-20 8M-22-20Q0-12 20-20");
  path(ctx, "M-4-3q8-4 12 0");
}

function tray(ctx, variant) {
  path(ctx, "M-55-14Q-8-22 51-14L61 19Q9 29-63 21Z", "#c8b3aa");
  if (variant === "bread") {
    path(ctx, "M-47 4Q-50-8-32-13l60-8q25-1 24 10q-2 13-24 17L-20 17Q-42 19-47 4Z", "#e6ac68");
    path(ctx, "M-26-7l9 12m6-16 9 12m7-15 8 13m8-16 8 12");
    return;
  }
  if (variant === "melted") {
    path(ctx, "M-31 3q13-11 25-6l18-3q25-1 23 10q-5 7-22 8l-28 2q-22 0-16-11Z", blue);
    return;
  }
  const count = variant === "full" ? 5 : variant === "few" ? 2 : variant === "empty" ? 0 : 3;
  for (let i = 0; i < count; i += 1) {
    ctx.save(); ctx.translate(-39 + i * 19, i % 2 ? 7 : 0); ctx.scale(.25, .25); cookie(ctx); ctx.restore();
  }
  if (count === 0) for (const [x, y] of [[2, 7], [9, 9], [4, 14]]) dot(ctx, x, y, 1.8, "#76513c");
}

function recipe(ctx, variant) {
  path(ctx, "M-38-43L39-40 36 42-42 38Z", cream);
  if (variant === "clean") return;
  if (variant === "dots") {
    for (let i = 0; i < 5; i++) dot(ctx, -23 + i * 11, -4 + i % 2 * 3, 2.5, ink);
    return;
  }
  if (variant) text(ctx, variant === "done" ? "VIẾT DANH SÁCH" : variant === "blank" ? "VIỆC CẦN LÀM" : variant, -1, -14, 61);
  if (variant === "done") path(ctx, "M-12 6l10 11 25-26");
  else if (variant !== "blank") path(ctx, "M-26 5l51 1m-52 11 46 1m-46 10 33 1");
}

function clock(ctx, variant) {
  path(ctx, "M-30-3C-34-22-17-33 1-32C20-33 32-18 32 1C32 21 13 33-5 31C-24 30-34 16-30-3Z", pink);
  path(ctx, "M-23 1C-23-13-13-23 0-24C15-24 25-11 24 3C23 17 11 24-1 24C-15 25-23 13-23 1Z", cream);
  path(ctx, "M-1-13L1 1-7 11m-10 14-7 9m42-9 7 9");
  if (variant === "alarm") {
    path(ctx, "M-25-19q-18-11-3-21 11-4 16 10m25-1q10-15 23-5 9 7-5 18", pink);
  }
  if (variant === "ring") rays(ctx);
}

function ticket(ctx, variant) {
  path(ctx, "M-49-18Q0-24 50-17l-2 31q-48 4-96 0Z", "#f6db9f");
  text(ctx, variant, 0, 4, 85);
}

function camera(ctx, variant) {
  sketchBox(ctx, 81, 49, "#8f7d78");
  path(ctx, "M-15-25l6-10h17l7 11Z", cream);
  if (variant === "portrait" || variant === "cookie") {
    path(ctx, "M-30-16l57 1-2 29-56 2Z", cream);
    if (variant === "cookie") {
      ctx.save(); ctx.scale(.44, .44); cookie(ctx); ctx.restore();
    } else {
      path(ctx, "M-15 10q-5-22 15-22 22 3 15 22Z", gold);
      path(ctx, "M-7 0l1 0m10 0h1m-9 4q5 6 11 0");
    }
  } else {
    path(ctx, "M-15 2Q-14-15 3-15Q20-15 20 2Q18 17 3 17Q-14 18-15 2Z", "#c2d1d3");
  }
  if (variant === "tripod" || variant === "record") path(ctx, "M0 24v15m0-1-27 39m27-39 25 40m-25-39 2 42");
  if (variant === "record") dot(ctx, 30, -14, 4, "#bf534c");
}

const drawings = {
  phone, cable, pillow, tin, containers, candle, carton, pot, plant, fan, cup, tray, recipe, clock, ticket, camera, cookie, sockFeet,
  growthMark: (ctx) => {
    ctx.strokeStyle = "#a86853";
    path(ctx, "M-72 1l11 1m6-1 11-1m6 1 12 1m7-1 42-2");
    ctx.save();
    ctx.translate(5, -11);
    ctx.scale(1.25, 1.25);
    text(ctx, "HÔM QUA");
    ctx.restore();
  },
  comicStack: (ctx) => {
    for (const [x, y, color] of [[-4, 18, mauve], [3, -2, mint], [-2, -21, pink]]) {
      ctx.save();
      ctx.translate(x, y);
      path(ctx, "M-61-8l111-3 12 7-1 16-117 3-6-6Z", color);
      path(ctx, "M-48-3l107-2-1 10-106 3Z", cream);
      path(ctx, "M-37 2l77-2");
      ctx.restore();
    }
  },
  outlet: (ctx) => { sketchBox(ctx, 33, 39, cream); path(ctx, "M-6-7v11m12-11v11m-6 6v3"); },
  keys: (ctx) => {
    path(ctx, "M-14-6q-20-4-17 11 5 10 16 2l5-3m-1-10 12-9 13 9-12 11-4-4 4-4-5-4-4 4Z", gold);
    path(ctx, "M-13 11l8 15 5-3-2-5 6-2-3-7Z", blue);
  },
  chair: (ctx, variant) => {
    if (variant !== "seat") {
      path(ctx, "M-31 4l-8-53Q-9-59 32-52l-5 55Z", tan);
      path(ctx, "M-15-47l4 42m22-42-3 42");
    }
    path(ctx, "M-41 1q37-10 76-1l9 12q-47 8-89 4Zm4 18-5 39m74-39 4 34", tan);
  },
  shade: (ctx) => {
    ctx.fillStyle = "#2b24459c";
    ctx.fill(new Path2D("M0 0H800V360H0ZM575 217Q604 207 637 218L730 360H400Z"), "evenodd");
  },
  bowl: (ctx, variant) => {
    path(ctx, "M-60-7Q-49 33-3 33Q45 35 59-7Z", mauve);
    path(ctx, "M-60-7Q-62-22 0-22Q59-22 59-7Q59 4-1 5Q-62 4-60-7Z", variant === "empty" ? "#e4d6e1" : cream);
  },
  mixer: (ctx, variant) => {
    path(ctx, "M-35-6l3-24q36-8 60 5l12 30q-42 10-77 4Z", blue);
    path(ctx, "M-14-19q14-5 30 3l5 11q-21 3-36-2Zm-1 30v23m16-23v23m-16 0q-13 9 0 17 13-8 0-17m16 0q-13 9 0 17 13-8 0-17", cream);
    if (variant === "fast") rays(ctx);
  },
  thread: (ctx, variant) => {
    ctx.strokeStyle = "#a64d40";
    path(ctx, variant === "loop" ? "M-64-3C-47 14-20 11-20 1C-12-9 7 12-8 13C-17 11-1 1 22 6Q37 2 43-14" : "M-66 21Q-46 24-36 14T28 4Q47-4 65-22");
  },
  sock: (ctx, variant) => {
    socks(ctx, variant === "blue" ? blue : gold);
    if (variant === "hole") path(ctx, "M-33 17q1-8 10-6q9 4 2 10q-8 5-12-4Z", "#86634b");
  },
  speaker: (ctx) => { sketchBox(ctx, 51, 66, mauve); dot(ctx, 0, 1, 13); dot(ctx, 0, 1, 8, blue); },
  cake: (ctx) => { path(ctx, "M-42-8Q-3-27 39-9l-1 33q-34 15-82 1Z", cream); path(ctx, "M-42-7q6 12 13 4t16 1 19 0 18-1 15-3"); candle(ctx); },
  book: closedBook,
  spray: (ctx) => { path(ctx, "M-14-5l5-16 15 0 13 20 2 26-40 1Z", blue); path(ctx, "M-10-20l-4-14h26v7l-12 2"); },
  ruler: (ctx) => { sketchBox(ctx, 19, 95, gold); for (let i = -36; i < 40; i += 12) path(ctx, `M-8 ${i}h${i % 24 === 0 ? 10 : 6}`); },
  sun: (ctx) => { path(ctx, "M-25-2Q-25-25 1-25Q25-24 25 0Q26 22 1 24Q-25 24-25-2Z", gold); path(ctx, "M-37 1h-10m78-1h15m-46-35v-10m1 77v12m-27-72-7-8m64 7 8-7m-65 66-6 7m63-7 9 5"); },
  umbrella: (ctx) => { path(ctx, "M-65-9Q-42-62 0-62Q49-62 68-9Q43-23 23-8Q1-20-22-7Q-42-21-65-9Z", mauve); path(ctx, "M0-61l2 122q0 17 15 11m-16-130q-14 18-25 50m25-50q17 20 23 48"); },
  drops: (ctx) => path(ctx, "M-15-21q-15 17-6 19t6-19Zm24 13q-11 14-3 17t3-17Z", blue),
  earbuds: (ctx, variant) => {
    if (!["single", "beep", "sealed"].includes(variant)) {
      sketchBox(ctx, 75, 45, "#fff9eb");
      path(ctx, "M-36-9q36-8 70 0");
      path(ctx, "M9-3q10-8 20 0l-3 13-15 1Z", "#c5b8ab");
    }
    path(ctx, "M-10-14q-16 0-14 11 3 8 13 4l-1 13 7 0 2-20q0-7-7-8Z", "#fffcf0");
    if (variant === "sealed") path(ctx, "M-24-7l13 2-2 7-11-1-5 4-3-3Z", blue);
    if (variant === "beep") {
      path(ctx, "M4-14l12-14m-8 20 18-8m-16 16 16 1");
      text(ctx, "BÍP", 38, -23, 34);
    }
  },
  helmet: (ctx, variant) => {
    path(ctx, "M-77 7Q-83-52-11-52Q56-57 76 2Q28 14-77 7Z", gold);
    path(ctx, "M-78 5q87-6 154 0l2 10-151 2Z", cream);
    if (variant === "strap") path(ctx, "M52 15q0 42-22 47");
  },
  switch: (ctx) => { sketchBox(ctx, 50, 58, cream); path(ctx, "M-12-12l24-1 0 23-25 3Z", tan); },
  lamp: (ctx, variant) => {
    path(ctx, "M-33-29l13-32 36 2 18 30Z", variant === "off" ? "#cab488" : gold);
    path(ctx, variant === "off" ? "M1-24v60m-19 3 44-1" : "M1-24v60m-19 3 44-1m-58-58-8 9m70-11 10 11");
  },
  blanket: (ctx, variant) => {
    if (variant === "draped") {
      path(ctx, "M-78 18Q-68-17-38-20Q1-35 33-21Q63-18 79 17Q52 30 24 23Q-8 32-32 25Q-58 31-78 18Z", pink);
      path(ctx, "M-39-14q-6 17-5 33m70-34q9 12 10 27m-40-12 4 12");
      return;
    }
    const layers = variant === "stack" ? 3 : 1;
    for (let i = 0; i < layers; i += 1) {
      ctx.save(); ctx.translate(0, -i * 14);
      path(ctx, "M-76-18Q-8-25 74-17L72 12Q-4 19-75 13Z", [pink, blue, cream][i]);
      path(ctx, "M-57-17l8 28m41-31 6 34m42-33 6 28");
      ctx.restore();
    }
  },
  flour: (ctx, variant) => {
    for (const [x, y, size] of [[-31,-5,5],[-27,8,8],[-15,11,5],[-6,-12,6],[8,8,7],[0,21,5],[11,21,3],[19,-6,4],[24,13,5]]) {
      dot(ctx, x, y, size, variant === "dust" ? "#b9a69a" : "#fff8ec");
      dot(ctx, x + size + 2, y - 3, 1, "#c7a990");
    }
  },
  microwave: (ctx, variant) => {
    sketchBox(ctx, 138, 75, "#c8bcb4");
    path(ctx, "M-57-29l81 2 1 51-84 1Z", variant === "done" ? "#f0c896" : "#a6978d");
    dot(ctx, 46, -12, 8, cream); dot(ctx, 46, 14, 8, cream);
    if (variant === "done") path(ctx, "M-40 12q18 9 37-1m-48-48-8-9m91 12 10-10");
    if (variant === "open") {
      path(ctx, "M-53 8q31-15 72-1l-3 14-66 1Z", cream);
      path(ctx, "M-69-30l-44-13 7 65 37 13Z", "#c8bcb4");
      path(ctx, "M-77-24l-28-9 4 48 24 8Z", "#9a8d85");
    }
  },
  ice: (ctx, variant) => {
    if (variant === "tray") {
      sketchBox(ctx, 89, 44, blue);
      path(ctx, "M-21-20v40m23-40v40m22-40v40m-66-19h85");
    }
    path(ctx, "M-13-8l18-5 12 13-5 15-22 0Z", "#d9e7e6");
  },
  shoes: (ctx, variant) => {
    if (variant === "boot") {
      path(ctx, "M-57-18Q-37-26-17-18L-14 2 32 4Q49 9 48 21Q-10 30-56 21Z", "#bd8977");
      path(ctx, "M-56 16q50 10 103 0m-66-14 11 1m-7 6 12 0");
      path(ctx, "M-54-17q19-9 37-1l-1 8q-18-3-35 1Z", "#725b51");
      path(ctx, "M67-8q11-5 22-2l5 14 18 5q7 3 6 12l-48 4Z", "#c7947c");
      path(ctx, "M70 21q24 0 47-4m-23-8 7 1");
      return;
    }
    path(ctx, "M-51-16l22-1 12 19 22 7 1 12-58-1Z", "#bd8977");
    path(ctx, "M4-19l17 1 12 16 22 7-2 13-46-1Z", "#c7947c");
    path(ctx, "M-50 16h54m4-2 45-1m-30-19 10-3m-60 5 9-4");
  },
  motion: (ctx) => path(ctx, "M-42-4l31-3m-22 13 40-2m-23 12 29-2"),
  pen: (ctx) => path(ctx, "M-39 9l7-8 67-12 2 9-63 14-13 0Z", mint),
  button: (ctx, variant) => {
    path(ctx, "M-31-7q26-12 63-2l-3 18q-29 10-60 1Z", blue);
    path(ctx, "M-22-9q0-22 20-22 19 0 22 20-20 7-42 2Z", pink);
    if (variant === "3") text(ctx, "3", -1, -11, 21);
    if (variant === "on" || variant === "3") rays(ctx, -5);
  },
  paper: (ctx) => {
    path(ctx, "M-47 2l16-16 17 6 11-12 16 11 31-9 8 16-12 17-74 4Z", cream);
    path(ctx, "M-22-5l11 14m23-16-4 15m18-11 6 7");
  },
  clip: (ctx) => path(ctx, "M-7 13q-8-7-2-21l8-8q13 0 10 12l-9 9q-6 3-4-4l5-6"),
  bag: (ctx) => {
    path(ctx, "M-28-22q24-4 56 1l7 53-66-1Z", tan);
    path(ctx, "M-12-23q-5-22 11-22 17 0 13 22");
  }
};

export function supportsProp(kind) {
  return Object.hasOwn(drawings, kind);
}

export function drawSeasonPanel(ctx, drawing, characters, language = "vi") {
  contextLanguages.set(ctx, language);
  for (const person of drawing.actors) characters[person.kind](person);
  for (const { kind, x, y, scale, variant, tilt } of drawing.props) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);
    ctx.lineWidth = 3;
    ctx.strokeStyle = ink;
    drawings[kind](ctx, variant);
    ctx.restore();
  }
}
