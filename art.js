// Artwork uses a 1200 x 400 logical canvas. Sprite coordinates reference the supplied atlases.
const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
const assets = {};
let spriteSheet;
const imagesReady = Promise.all(
  ["valley", "lake", "materials", "sprites"]
    .map((name) => {
      const image = (assets[name] = new Image());
      image.src = window.embeddedImages?.[name] ?? "assets/" + name + ".webp";
      return image.decode();
    })
    .concat(document.fonts.load("600 24px Inter")),
).then(() => {
  // Treat black as the atlas transparency key to keep foreground sprites opaque.
  const sheet = document.createElement("canvas");
  sheet.width = assets.sprites.naturalWidth;
  sheet.height = assets.sprites.naturalHeight;
  const painter = sheet.getContext("2d");
  painter.drawImage(assets.sprites, 0, 0);
  try {
    const pixels = painter.getImageData(0, 0, sheet.width, sheet.height);
    const data = pixels.data;
    for (let i = 0; i < data.length; i += 4) {
      if (Math.max(data[i], data[i + 1], data[i + 2]) < 26) data[i + 3] = 0;
    }
    painter.putImageData(pixels, 0, 0);
    spriteSheet = sheet;
  } catch (e) {
    // Some browsers restrict pixel reads when opening the source via file://.
    if (e.name !== "SecurityError") throw e;
  }
});
const mint = "#76f4c6",
  gold = "#ffda73",
  white = "#fffdf4",
  blue = "#90bfff",
  pink = "#ff839c",
  ink = "#15152a",
  dim = "#7e83ab";
const colors = [mint, gold, blue, pink, "#bca6ff"];
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const wrap = (fn) => {
  ctx.save();
  fn();
  ctx.restore();
};
const fade = (opacity, fn) =>
  wrap(() => {
    ctx.globalAlpha *= opacity;
    fn();
  });
function rect(x, y, w, h, c, r = 0) {
  ctx.fillStyle = c;
  if (!r) ctx.fillRect(x, y, w, h);
  else {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
}
function dot(x, y, r, c, ry = r) {
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.ellipse(x, y, r, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}
function line(points, c = white, w = 5, dash = []) {
  ctx.strokeStyle = c;
  ctx.lineWidth = w;
  ctx.setLineDash(dash);
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
}
function poly(pts, c) {
  ctx.fillStyle = c;
  ctx.beginPath();
  pts.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.closePath();
  ctx.fill();
}
function head(x, y, a, c, size = 19) {
  poly([[x, y], ...[a - 0.5, a + 0.5].map((t) => [x - size * Math.cos(t), y - size * Math.sin(t)])], c);
}
function arrow(x, y, u, v, c = mint, w = 5, dash = []) {
  const a = Math.atan2(v - y, u - x);
  line(
    [
      [x, y],
      [u - 10 * Math.cos(a), v - 10 * Math.sin(a)],
    ],
    c,
    w,
    dash,
  );
  head(u, v, a, c, w * 4.3);
}
function label(s, x, y, c = white, size = 28, max = 1100, align = "center") {
  ctx.fillStyle = c;
  ctx.font = "620 " + size + "px Inter, Arial";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(s, x, y, max);
}
function tag(s, x, y, c = white, size = 24) {
  ctx.font = "620 " + size + "px Inter, Arial";
  const w = ctx.measureText(s).width + 38;
  rect(x - w / 2, y - size * 0.95, w, size * 1.9, "#0d1025e8", 9);
  label(s, x, y + 1, c, size);
}
function backdrop() {
  let g = ctx.createRadialGradient(600, 390, 10, 600, 350, 800);
  g.addColorStop(0, "#36366a");
  g.addColorStop(1, "#171932");
  rect(0, 0, 1200, 400, g);
  for (let x = 0; x < 1200; x += 30) for (let y = 0; y < 400; y += 30) rect(x, y, 2, 2, "#b8c3ff33");
}
function scene(name = "valley") {
  ctx.drawImage(assets[name], 0, 0, 1200, 400);
}
const spriteNames =
  "coin chest key heart gem star tree mountain tower home sign flag pad pc server clock mail folder cup box bag map lock shoe sun cloud fire leaf drop lamp eye camera gear search note speaker".split(
    " ",
  );
function sprite(name, x, y, size = 120) {
  if (name === "cat") return cat(x, y + size * 0.43, size);
  const i = spriteNames.indexOf(name),
    sx = [122, 326, 529, 733, 933, 1133][i % 6],
    sy = [125, 332, 535, 735, 929, 1128][Math.floor(i / 6)];
  wrap(() => {
    if (!spriteSheet) ctx.globalCompositeOperation = "screen";
    ctx.drawImage(
      spriteSheet || assets.sprites,
      sx - 94,
      sy - 94,
      188,
      188,
      x - size / 2,
      y - size / 2,
      size,
      size,
    );
  });
}
// Pixel courier. Its foot position stays fixed as the pose changes.
const pixels = [
  "........oo......oo..",
  "........owo....owo..",
  "........owwoooowwo..",
  "........owwwwwwwwo..",
  ".......owwwwwwwwwwo.",
  ".......owwwwowwwowo.",
  ".......owwwwowwwowo.",
  ".......owwppwwowwwo.",
  "..oooo..oswwwwwwso..",
  ".orrrrooorrrrrrro...",
  "..oorrrrryyyyyyyo...",
  "....oooooswwwwwooo..",
  ".oo....oswwwowwwwo..",
  ".owo..oswwwwwoooo...",
  "..osoooswwwwwso.....",
  "...ooossssssso......",
  "....owwooooowwo.....",
  "....ooo.....ooo.....",
];
function cat(x, bottom, size = 108, opacity = 1, scarf = "#ff493f") {
  const p = size / 20,
    colors = { o: "#17142f", s: "#bdc4e5", w: "#fffef5", p: "#ff9c92", r: scarf, y: "#b72c4a" };
  fade(opacity, () =>
    pixels.forEach((row, j) =>
      [...row].forEach((v, i) => {
        if (colors[v])
          rect(
            Math.round(x + (i - 11) * p),
            Math.round(bottom + (j - 18) * p),
            Math.ceil(p),
            Math.ceil(p),
            colors[v],
          );
      }),
    ),
  );
}
function spark(x, y, s, c = gold) {
  poly(
    [
      [x, y - s],
      [x + s * 0.24, y - s * 0.2],
      [x + s * 0.8, y],
      [x + s * 0.22, y + s * 0.2],
      [x, y + s],
      [x - s * 0.24, y + s * 0.2],
      [x - s * 0.8, y],
      [x - s * 0.22, y - s * 0.2],
    ],
    c,
  );
}
function arc(x, y, u, v, height, c = white, w = 5) {
  const pts = times(101, (i) => {
    const t = i / 100;
    return [x + t * (u - x), y + t * (v - y) - 4 * height * t * (1 - t)];
  });
  wrap(() => {
    ctx.shadowColor = "#15133d88";
    ctx.shadowBlur = 6;
    line(pts.slice(0, -2), c, w, [13, 12]);
    head(u, v, Math.atan2(v - pts[99][1], u - pts[99][0]), c, w * 5);
  });
}
function draw(card) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  const a = card.art,
    k = a.slice(1);
  canvas.setAttribute("aria-label", card.title + " illustration. " + card.description);
  canvas.classList.toggle(
    "diagram",
    !["@late", "@early", "@stop", "@flash", "@height", "@hang", "@fall"].includes(a) && a[0] !== "%",
  );
  backdrop();
  if (Object.values(assets).some((img) => !img.naturalWidth)) return;
  wrap(() => {
    if (a[0] === "@") example(k);
    else if (a[0] === "%") landscape(k);
    else if (a[0] === "^") lighting(k);
    else if (a[0] === "~") curve(k);
    else if (a[0] === "!") timing(k);
    else if (a[0] === ":") study(k);
    else sequence(a);
  });
}
function sequence(spec) {
  const material = spec.startsWith("*"),
    compare = material || spec.startsWith("="),
    loop = spec.startsWith("+");
  const parts = spec.replace(/^[*+=]/, "").split(","),
    gap = parts.length === 2 ? 446 : 340;
  if (material) rect(0, 0, 1200, 400, "#10112280");
  parts.forEach((part, i) => {
    const [name, ...words] = part.split(" "),
      x = 600 + gap * (i - (parts.length - 1) / 2);
    if (material) {
      const r = parts.length === 1 ? 140 : 120;
      const sx = [130, 379, 628, 874, 1121][name % 5],
        sy = [130, 380, 629, 877, 1126][Math.floor(name / 5)];
      wrap(() => {
        ctx.globalCompositeOperation = "screen";
        ctx.drawImage(assets.materials, sx - 122, sy - 122, 244, 244, x - r, 174 - r, 2 * r, 2 * r);
      });
    } else {
      dot(x, 244, 74, "#10112a88", 10);
      sprite(name, x, loop ? 150 : 171, loop ? 157 : 175);
    }
    label(words.join(" "), x, material ? 336 : loop ? 272 : 303, white, 30, gap - 18);
    if (!compare && i + 1 < parts.length)
      arrow(x + 113, loop ? 150 : 170, x + gap - 113, loop ? 150 : 170, mint, 6);
  });
  if (loop) {
    const half = (gap * (parts.length - 1)) / 2;
    line(
      [
        [600 + half, 306],
        [600 + half, 341],
        [600 - half, 341],
        [600 - half, 318],
      ],
      mint,
      5,
    );
    head(600 - half, 304, -Math.PI / 2, mint, 21);
  }
}
function example(k) {
  const jumps = [
    "late",
    "early",
    "lead",
    "steer",
    "height",
    "hang",
    "fall",
    "momentum",
    "risk",
    "paint",
    "ledge",
    "coins",
    "ghost",
    "heatmap",
  ];
  if (jumps.includes(k)) {
    scene();
    switch (k) {
      case "late":
        cat(336, 244, 97, 0.3);
        cat(487, 258, 111);
        [
          [400, 189, 30],
          [385, 208, 29],
          [418, 224, 13],
        ].forEach(([x, y, w]) => rect(x, y, w, 5, white));
        arc(539, 174, 908, 230, 132, white, 5);
        [
          [435, 278, 459, 265],
          [490, 296, 490, 272],
          [538, 279, 519, 265],
        ].forEach(([x, y, u, v]) =>
          line(
            [
              [x, y],
              [u, v],
            ],
            gold,
            6,
          ),
        );
        break;
      case "early":
        arc(313, 217, 601, 246, 137);
        arc(624, 244, 920, 220, 158, mint);
        rect(523, 251, 186, 16, "#aae661");
        rect(523, 267, 186, 24, "#32224b");
        cat(601, 211, 93);
        arrow(599, 216, 599, 251);
        tag("Press jump", 600, 75);
        tag("Land and jump", 617, 332, mint);
        break;
      case "lead":
        cat(282, 242);
        arrow(395, 163, 922, 163, white, 6);
        sprite("flag", 1020, 184);
        break;
      case "ledge":
        cat(416, 325, 93);
        dot(395, 242, 30, "#76f4c644");
        arrow(533, 175, 410, 233);
        break;
      case "paint":
        cat(290, 243);
        rect(853, 239, 178, 13, gold);
        rect(853, 239, 12, 58, gold);
        arrow(765, 104, 867, 220, white);
        break;
      case "risk":
        cat(286, 243);
        sprite("coin", 190, 190, 79);
        sprite("gem", 957, 166, 138);
        break;
      case "ghost":
        cat(287, 243);
        cat(569, 147, 100, 0.38);
        cat(912, 239, 100, 0.26);
        break;
      case "heatmap":
        fade(0.68, () =>
          times(80, (i) =>
            dot(
              371 + Math.sin(i * 23) * i,
              248 + Math.cos(i * 7) * i * 0.5,
              19,
              i > 48 ? "#ffce35" : "#fc514c",
            ),
          ),
        );
        tag("Missed jumps", 385, 125);
        break;
      case "coins":
        cat(269, 243);
        times(7, (i) => sprite("coin", 373 + i * 88, 199 - 122 * Math.sin((Math.PI * i) / 6), 64));
        break;
      case "fall":
        cat(617, 144);
        arrow(624, 165, 624, 346, gold, 9);
        break;
      case "hang":
        arc(327, 235, 903, 228, 155);
        times(3, (i) => cat(530 + 82 * i, 113, 77, i === 1 ? 1 : 0.39));
        break;
      default:
        cat(315, 243, 88);
        arc(365, 231, 906, 232, 162);
        arc(
          365,
          231,
          k === "height" ? 906 : k === "steer" ? 800 : 650,
          232,
          k === "steer" ? 154 : k === "height" ? 78 : 113,
          gold,
        );
        tag(k === "height" ? "Hold" : k === "steer" ? "Steer right" : "Sprint", 620, 43);
        tag(k === "height" ? "Tap" : k === "steer" ? "No correction" : "Walk", 603, 279, gold);
    }
    return;
  }
  if (
    [
      "stop",
      "flash",
      "aim",
      "warn",
      "box",
      "teach",
      "secret",
      "prompt",
      "story",
      "birds",
      "way",
      "style",
      "gauge",
      "race",
      "snap",
      "juice",
      "trail",
      "stride",
      "pose",
      "reveal",
      "vectors",
      "step",
      "slope",
      "corner",
      "ik",
      "rag",
      "squash",
    ].includes(k)
  )
    return stage(k);
  if (
    [
      "skeleton",
      "debounce",
      "options",
      "score",
      "group",
      "fitts",
      "hick",
      "mini",
      "focus",
      "type",
      "locale",
      "switch",
      "collection",
    ].includes(k)
  )
    return uiDiagram(k);
  if (
    [
      "ticks",
      "jitter",
      "linear",
      "serial",
      "fixed",
      "pacing",
      "interpolate",
      "extrapolate",
      "replica",
      "determinism",
      "total",
      "empty",
      "band",
      "bisect",
    ].includes(k)
  )
    return timeline(k);
  detail(k);
}
function stage(k) {
  scene();
  // Extend the grass across the center for scenes on level ground.
  for (let i = 0; i < 4; i++) ctx.drawImage(assets.valley, 258, 440, 265, 284, 380 + i * 142, 243, 143, 157);
  const block = (x, y, w, h) => {
    rect(x, y, w, h, "#2d2550");
    rect(x, y, w, 10, "#adf270");
    rect(x, y + 10, w, 8, "#618946");
  };
  switch (k) {
    case "stop":
    case "flash": {
      if (k === "flash") rect(0, 0, 1200, 400, "#171331");
      cat(547, 243, 147);
      sprite("box", 686, 180, 159);
      const r = k === "flash" ? 195 : 104;
      poly(
        times(28, (i) => [
          612 + Math.sin((i * Math.PI) / 14) * r * (i % 2 ? 0.22 : 1),
          175 + Math.cos((i * Math.PI) / 14) * r * (i % 2 ? 0.22 : 1),
        ]),
        k === "flash" ? white : gold,
      );
      if (k === "stop") {
        spark(612, 175, 78, white);
        tag("Ⅱ   Hold for 3 frames", 613, 322);
      }
      break;
    }
    case "squash":
      times(5, (i) => {
        let r = [42, 34, 69, 34, 42][i];
        dot(256 + i * 172, [92, 158, 217, 158, 92][i], r, gold, 1764 / r);
      });
      break;
    case "corner":
      block(272, 47, 318, 90);
      cat(556, 243, 87, 0.45);
      cat(642, 153, 88);
      arrow(631, 235, 668, 169);
      break;
    case "slope":
      poly(
        [
          [392, 244],
          [831, 56],
          [831, 244],
        ],
        "#26234b",
      );
      line(
        [
          [392, 244],
          [831, 56],
        ],
        "#acf25e",
        12,
      );
      cat(569, 168, 88);
      arrow(646, 119, 746, 76);
      break;
    case "step":
    case "ik":
      times(4, (i) => block(473 + i * 109, 208 - i * 39, 110, 44 + i * 39));
      if (k === "step") {
        cat(407, 243);
        arrow(490, 176, 761, 73);
      } else {
        line(
          [
            [525, 206],
            [521, 146],
            [600, 67],
            [653, 88],
            [655, 167],
          ],
          white,
          14,
        );
        [
          [525, 206],
          [655, 167],
          [600, 67],
          [521, 146],
          [653, 88],
        ].forEach((p) => dot(...p, 13, gold));
      }
      break;
    case "rag":
      cat(340, 243, 139);
      wrap(() => {
        ctx.translate(838, 190);
        ctx.rotate(1.57);
        cat(0, 63, 139);
      });
      arrow(450, 184, 684, 184);
      tag("Holding a pose", 340, 311);
      tag("Limp", 838, 311);
      break;
    case "aim":
      sprite("star", 762, 157, 147);
      dot(567, 140, 10, white);
      arrow(586, 142, 704, 151);
      line(
        [
          [761, 120],
          [761, 185],
        ],
        ink,
      );
      line(
        [
          [730, 153],
          [792, 153],
        ],
        ink,
      );
      break;
    case "warn":
      cat(361, 243);
      dot(711, 237, 124, "#ff534a99", 23);
      tag("!", 711, 135, gold, 45);
      break;
    case "box":
    case "teach":
      sprite("box", 605, 197, 111);
      cat(k === "box" ? 605 : 402, k === "box" ? 151 : 243, 94);
      if (k === "teach") arc(466, 205, 767, 212, 140);
      break;
    case "secret":
      sprite("chest", 644, 185, 147);
      sprite("tree", 563, 136, 257);
      spark(694, 125, 30);
      cat(335, 243);
      break;
    case "prompt":
      cat(461, 243);
      sprite("chest", 655, 189, 137);
      tag("E   Open", 655, 85);
      break;
    case "story":
      sprite("bag", 508, 184, 140);
      sprite("fire", 685, 201, 102);
      break;
    case "birds":
      cat(404, 243);
      times(6, (i) => {
        const x = 565 + 62 * i,
          y = 85 + Math.sin(i * 14) * 34;
        line(
          [
            [x - 15, y - 5],
            [x, y + 4],
            [x + 16, y - 6],
          ],
          ink,
          6,
        );
      });
      break;
    case "way":
      cat(333, 243);
      sprite("sign", 554, 170, 181);
      sprite("tower", 908, 132, 265);
      break;
    case "style":
      times(4, (i) => cat(345 + 175 * i, 243, 135, 1, colors[i]));
      break;
    case "gauge":
      cat(628, 243, 200);
      sprite("bag", 547, 177, 122);
      rect(510, 159, 72, 31, ink);
      times(4, (i) => rect(516 + i * 16, 165, 12, 19, i === 3 ? dim : mint));
      break;
    case "race":
      cat(366, 243);
      cat(859, 243, 105, 1, blue);
      arrow(430, 184, 711, 184, gold, 8);
      arrow(922, 184, 995, 184, white);
      tag("Catch-up boost", 515, 90);
      break;
    case "snap":
      cat(808, 243, 120, 0.45);
      cat(433, 243, 120);
      arrow(725, 187, 524, 187);
      tag("Server position", 427, 319);
      tag("Predicted", 798, 319);
      break;
    case "juice":
      cat(566, 243, 137);
      sprite("coin", 658, 140, 94);
      tag("+100", 651, 56, gold);
      times(9, (i) => spark(663 + Math.cos(i * 7) * 79, 140 + Math.sin(i * 7) * 61, 12));
      break;
    case "reveal":
      sprite("gem", 464, 191, 100);
      fade(0.4, () => sprite("box", 463, 172, 172));
      sprite("box", 784, 172, 172);
      arrow(551, 164, 686, 164);
      break;
    case "pose":
      cat(354, 244, 83);
      cat(605, 146, 118);
      cat(846, 243);
      tag("Crouch", 354, 327);
      tag("Leap", 605, 327);
      tag("Settle", 846, 327);
      break;
    default:
      times(5, (i) => {
        cat(293 + i * 148, 242, k === "trail" ? 122 : 104, k === "stride" ? 1 : 0.16 + i * 0.21);
        if (i < 4 && k !== "trail") arrow(343 + i * 148, 185, 382 + i * 148, 185);
      });
  }
}
function uiDiagram(k) {
  const icons = ["heart", "gem", "coin", "star", "key"];
  const tile = (x, y, name, active = false, s = 125) => {
    rect(x - s / 2, y - s / 2, s, s, active ? mint : "#686e9a", 15);
    rect(x - s / 2 + 4, y - s / 2 + 4, s - 8, s - 8, active ? "#365270" : ink, 12);
    if (name) sprite(name, x, y, s * 0.74);
  };
  switch (k) {
    case "collection":
    case "focus":
    case "group":
      icons.forEach((name, i) => {
        const x = k === "group" ? [220, 354, 611, 745, 879][i] : 258 + 171 * i;
        if (k === "group") sprite(name, x, 200, 127);
        else tile(x, 185, k === "collection" && i === 3 ? null : name, k === "focus" && i === 2, 144);
      });
      if (k === "focus") {
        arrow(516, 305, 675, 305);
        label("Select", 760, 306);
      }
      if (k === "collection") {
        label("?", 771, 188, dim, 52);
        label("4 of 5", 600, 315);
      }
      break;
    case "skeleton":
      times(2, (i) => {
        let x = 356 + i * 488;
        rect(x - 192, 84, 384, 232, ink, 21);
        if (!i) {
          rect(x - 145, 158, 89, 89, "#343756", 12);
          rect(x - 34, 167, 171, 22, "#484d72", 5);
          rect(x - 34, 214, 118, 17, "#343756", 5);
        } else {
          sprite("bag", x - 97, 198, 116);
          label("Travel bag", x + 55, 178);
          label("12 slots", x + 35, 224, blue, 24);
        }
      });
      arrow(563, 200, 638, 200);
      break;
    case "options":
      tag("Audio   +", 305, 202, white, 34);
      arrow(462, 200, 637, 200);
      ["Music", "Effects", "Voice"].forEach((s, i) => {
        let y = 108 + 92 * i;
        label(s, 744, y);
        rect(830, y - 5, 210, 10, dim, 6);
        rect(830, y - 5, 65 * i + 38, 10, mint, 6);
        dot(868 + 65 * i, y, 12, white);
      });
      break;
    case "score":
      label("12,450", 600, 149, gold, 123);
      label("New high score", 600, 259, white, 35);
      label("Level 3   /   42 coins", 600, 317, blue, 21);
      break;
    case "fitts":
      tile(256, 180, "gem", true, 186);
      tile(968, 180, "gem", false, 60);
      arrow(466, 181, 369, 181, mint);
      arrow(517, 181, 909, 181, gold, 4, [9, 10]);
      label("Faster", 255, 330, mint);
      label("Slower", 971, 330, gold);
      sprite("pad", 493, 181, 84);
      break;
    case "hick":
      times(2, (i) => tile(225 + i * 130, 200, icons[i]));
      times(10, (i) =>
        tile(603 + (i % 5) * 98, 146 + Math.floor(i / 5) * 106, icons[(i * 7) % 5], false, 87),
      );
      break;
    case "mini":
      sprite("map", 381, 183, 276);
      dot(805, 184, 117, ink);
      dot(805, 184, 112, dim);
      dot(805, 184, 107, ink);
      poly(
        [
          [855, 107],
          [828, 199],
          [783, 169],
        ],
        pink,
      );
      poly(
        [
          [756, 261],
          [828, 199],
          [783, 169],
        ],
        white,
      );
      label("N", 805, 99);
      label("Nearby paths", 380, 350);
      label("Heading", 805, 350);
      break;
    case "type":
      scene("lake");
      tag("Find the tower", 600, 135, white, 46);
      label("Find the tower", 600, 266, dim, 16);
      break;
    case "locale":
      tag("Save", 306, 200, white, 42);
      arrow(424, 200, 591, 200);
      tag("Speichern", 797, 200, white, 42);
      break;
    case "switch":
      times(2, (i) => {
        const x = 396 + i * 408;
        rect(x - 115, 110, 230, 116, i ? dim : mint, 60);
        dot(x + (i ? -55 : 55), 168, 46, ink);
        label(i ? "Disabled" : "Enabled", x, 296);
      });
      break;
    case "debounce":
      rails(
        ["Input", "Debounce", "Throttle"],
        [
          [0, 7, 14, 19, 29, 35, 41, 65, 71, 76],
          [54, 89],
          [0, 29, 65],
        ],
      );
      break;
  }
}
function rails(labels, values) {
  labels.forEach((s, i) => {
    const y = 200 + (i - (labels.length - 1) / 2) * 110;
    label(s, 216, y, white, 27, 205, "right");
    line(
      [
        [267, y],
        [1112, y],
      ],
      dim,
      3,
    );
    values[i].forEach((v) => rect(263 + v * 8.3, y - 27, 12, 54, colors[i], 4));
  });
}
function timeline(k) {
  const steady = times(11, (i) => 10 * i),
    uneven = [0, 5, 20, 24, 36, 46, 49, 65, 84, 90, 100];
  switch (k) {
    case "fixed":
    case "jitter":
    case "pacing":
    case "ticks":
      if (k === "ticks") {
        rails(["20 Hz"], [steady]);
        label("0 ms", 270, 274);
        label("250 ms", 682, 274);
        label("500 ms", 1090, 274);
      } else
        rails(
          { fixed: ["Rendering", "Physics"], jitter: ["Arrival", "Playback"], pacing: ["Uneven", "Even"] }[k],
          [uneven, steady],
        );
      break;
    case "linear":
    case "serial": {
      const op = (x, y, w, c, t) => {
        rect(x, y, w, 68, c, 9);
        label(t, x + w / 2, y + 35, ink, 26, w - 14);
      };
      arrow(150, 318, 1060, 318, dim);
      label("Time", 604, 358, white, 23);
      if (k === "linear") {
        op(155, 81, 355, mint, "Write 7");
        op(664, 188, 345, gold, "Read 7");
        line(
          [
            [449, 50],
            [449, 278],
          ],
          white,
          3,
          [9, 8],
        );
        dot(449, 115, 9, ink);
        label("Takes effect", 449, 29);
      } else {
        op(127, 63, 294, mint, "Trade A");
        op(255, 153, 282, gold, "Trade B");
        label("=", 603, 144, white, 50);
        op(687, 110, 180, mint, "A");
        op(882, 110, 180, gold, "B");
      }
      break;
    }
    case "replica":
      times(3, (i) => {
        const x = 280 + i * 320;
        sprite("server", x, 165, 162);
        label(
          i === 1 ? "A  7     B  4" : "A  " + (i ? 7 : 4) + "     B  " + (i ? 7 : 4),
          x,
          287,
          i === 1 ? gold : mint,
        );
        if (i < 2) arrow(x + 98, 165, x + 222, 165);
      });
      break;
    case "interpolate":
    case "extrapolate": {
      const extra = k === "extrapolate";
      line(
        [
          [197, 240],
          [1013, 240],
        ],
        dim,
        3,
      );
      const points = extra ? [270, 560, 850] : [270, 850, 560];
      points.forEach((x, i) => {
        cat(x, 225, 112, i < 2 ? 1 : 0.55);
        dot(x, 240, 10, i === 2 ? gold : mint);
        label(i === 2 ? (extra ? "Predicted" : "Between") : "Known", x, 304, i === 2 ? gold : mint);
      });
      if (extra) arrow(633, 173, 775, 173, gold, 5, [12, 9]);
      break;
    }
    case "determinism":
      times(2, (i) => {
        let y = 118 + 157 * i;
        sprite("pad", 300, y, 131);
        arrow(401, y, 523, y);
        sprite("cat", 600, y, 112);
        arrow(686, y, 805, y);
        sprite("gem", 890, y, 114);
      });
      break;
    case "total":
      times(2, (i) => {
        let y = 128 + i * 143;
        label(i ? "After" : "Before", 203, y);
        times(6, (j) => sprite("coin", 346 + j * 86 + (j > (i ? 3 : 1) ? 85 : 0), y, 74));
        label("= 6", 1001, y, mint, 36);
      });
      break;
    case "empty":
      rect(260, 58, 680, 278, dim, 12);
      rect(265, 63, 670, 268, ink, 9);
      label("0 chests", 600, 162, white, 37);
      label("0 counterexamples", 600, 226, mint, 31);
      break;
    case "band":
    case "bisect":
      if (k === "band") {
        let x = 119;
        [520, 257, 185].forEach((w, i) => {
          rect(x, 140, w - 6, 110, colors[i], 9);
          label(["World updates", "Voice", "Other"][i], x + w / 2, 195, ink, 30);
          x += w;
        });
      } else {
        times(13, (i) => rect(146 + i * 71, 171, 58, 67, i < 7 ? mint : pink, 6));
        label("Working", 349, 289);
        label("Broken", 857, 289);
        arrow(672, 67, 672, 157, gold);
        label("First failure", 671, 42, gold);
      }
      break;
  }
}
function curve(key) {
  const [k, ...words] = key.split(" "),
    sin = Math.sin;
  const functions = {
    shake: (t) => 0.5 + sin(t * 60) * 0.48 * Math.exp(-3 * t),
    damp: (t) => 1 - Math.exp(-4 * t),
    accel: (t) => t * t,
    brake: (t) => (1 - t) ** 3,
    ease: (t) => t * t * (3 - 2 * t),
    filmic: (t) => 1 / (1 + Math.exp(-9 * (t - 0.5))),
    rumble: (t) => 0.5 + sin(t * 98) * (0.07 + 0.36 * Math.exp(-100 * (t - 0.68) ** 2)),
    pull: (t) => 0.11 + 0.89 * t ** 2,
    dead: (t) => Math.max(0, (t - 0.26) / 0.74),
    turn: (t) => 0.13 * t + 0.87 * t ** 3,
    flow: (t) => 0.14 + t * 0.76,
    master: (t) => Math.sqrt(t),
    difficulty: (t) => 0.13 + 0.7 * t + 0.12 * sin(20 * t),
    drift: (t) => t ** 3 * (0.88 + 0.1 * sin(t * 121)),
    heat: (t) => 0.92 - 0.53 / (1 + Math.exp(-36 * (t - 0.57))),
    waves: (t) => 0.5 + 0.26 * sin(22 * t) + 0.11 * sin(57 * t) + 0.07 * sin(96 * t),
    flicker: (t) => 0.5 + 0.4 * Math.sign(sin(46 * t)),
    wind: (t) => 0.5 + 0.26 * sin(7 * t) + 0.1 * sin(32 * t) + 0.067 * sin(126 * t),
    reverb: (t) => 0.5 + 0.44 * sin(126 * t) * Math.exp(-3.3 * t),
    pitch: (t) => 0.52 + 0.18 * sin(17 * t) + 0.06 * sin(35 * t),
  };
  const points = times(401, (i) => [157 + i * 2.23, 314 - 212 * functions[k](i / 400)]);
  times(5, (i) =>
    line(
      [
        [152, 314 - 53 * i],
        [1050, 314 - 53 * i],
      ],
      "#484974",
      2,
    ),
  );
  if (k === "flow") line(points, "#76f4c62b", 58);
  if (k === "dead") rect(157, 102, 232, 212, "#ffda732b");
  if (k === "damp" || k === "brake")
    line(
      [
        [157, k === "damp" ? 102 : 102],
        [1049, k === "damp" ? 102 : 314],
      ],
      gold,
      4,
      [10, 11],
    );
  if (k === "pitch")
    times(14, (i) => rect(154 + 65 * i, points[i * 29][1], 44, 314 - points[i * 29][1], mint, 6));
  else line(points, mint, 5);
  label(words.join(" "), 155, 53, white, 30, 600, "left");
  label(
    {
      turn: "Stick tilt",
      dead: "Stick movement",
      master: "Practice",
      flow: "Skill",
      difficulty: "Progress",
      waves: "Distance",
      filmic: "Scene brightness (stops)",
      pull: "Trigger travel",
      pitch: "Steps",
      flicker: "Frames",
    }[k] || "Time",
    1046,
    359,
    blue,
    25,
    500,
    "right",
  );
  if (k === "filmic") {
    label("Toe", 298, 238, gold);
    label("Midtones", 516, 152, gold);
    label("Shoulder", 892, 181, gold);
  }
  if (k === "dead") label("Ignored", 266, 193, gold);
  if (k === "flow") {
    label("Too hard", 322, 138, pink);
    label("Too easy", 873, 270, gold);
  }
  if (k === "brake") {
    label("Ice", 720, 177, gold);
    label("Grass", 459, 288, mint);
  }
}
function timing(k) {
  const data = {
    budget: [4, 7, 3, 6, 5, 7],
    p99: times(72, (i) => 4 + i / 16 + (i > 70 ? 11 : 0)),
    hitch: [5, 5, 6, 5, 5, 6, 19, 6, 5, 5, 6, 5],
    slice: [7, 7, 7, 7, 7, 7],
  }[k];
  if (data) {
    const width = 916 / data.length;
    data.forEach((v, i) => {
      const top = 323 - v * 12;
      rect(150 + i * width, top, width * 0.84, 323 - top, v > 16.7 ? pink : mint, 4);
      if (k === "slice") rect(150 + i * width, top - 46, width * 0.84, 46, gold, 4);
    });
    line(
      [
        [126, 123],
        [1082, 123],
      ],
      gold,
      3,
      [9, 10],
    );
    label(
      k === "p99" ? "Slowest frames" : k === "slice" ? "Extra work per frame" : "16.7 ms at 60 fps",
      138,
      76,
      gold,
      28,
      500,
      "left",
    );
    label(k === "p99" ? "Fastest to slowest" : "Frames", 601, 361, white, 25);
    return;
  }
  const rows = {
    bound: [
      ["CPU", 0, 49, "8 ms"],
      ["GPU", 0, 91, "15 ms"],
    ],
    async: [
      ["Graphics", 0, 83, "Draw scene"],
      ["Compute", 26, 55, "Simulate particles"],
    ],
    jobs: [
      ["Thread 1", 0, 60, "Animation"],
      ["Thread 2", 0, 72, "Physics"],
      ["Thread 3", 0, 44, "Audio"],
    ],
    profile: [
      ["Shadows", 0, 29, "3 ms"],
      ["Lighting", 29, 41, "5 ms"],
      ["Post FX", 70, 21, "2 ms"],
    ],
  }[k];
  rows.forEach(([name, start, width, s], i) => {
    const y = 200 + (i - (rows.length - 1) / 2) * 102;
    label(name, 242, y, white, 27, 205, "right");
    rect(278 + start * 8.4, y - 34, width * 8.4, 68, colors[i], 6);
    label(s, 278 + (start + width / 2) * 8.4, y, ink, 27, width * 8.4 - 12);
  });
}
function grid(x, y, n, size, color, pad = 1) {
  times(n, (i) => times(n, (j) => rect(x + i * size, y + j * size, size - pad, size - pad, color(i, j))));
}
function detail(k) {
  const tree = (x, y, s = 130) => sprite("tree", x, y, s);
  const caption = (a, b) => {
    label(a, 336, 341);
    label(b, 864, 341);
  };
  const compare = (fn) => times(2, (i) => fn(336 + 528 * i, i));
  const frame = (x, y, w, h, c = mint) =>
    line(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
        [x, y],
      ],
      c,
      4,
    );
  const checker = (i, j) => ((i + j) % 2 ? "#575f93" : "#dde5ff");
  const noise = (i, j = 0) => Math.abs(Math.sin(i * 59.41 + j * 7.28) * 8594) % 1;
  switch (k) {
    case "path":
    case "density":
    case "relevant":
    case "origin":
    case "stream": {
      const spots = [
        [168, 263, "home"],
        [345, 114, "tree"],
        [472, 226, "flag"],
        [643, 110, "chest"],
        [765, 253, "mountain"],
        [988, 138, "tower"],
      ];
      if (k === "path") {
        line([spots[0], spots[2], spots[4], spots[5]], gold, 7, [13, 10]);
        line([spots[1], spots[2], spots[3]], dim, 5, [10, 12]);
      }
      if (k === "relevant") {
        dot(329, 191, 180, "#76f4c625");
        cat(312, 270, 78);
      }
      if (k === "stream") {
        rect(390, 0, 424, 400, "#76f4c622");
        arrow(434, 313, 757, 313);
      }
      if (k === "origin") {
        line(
          [
            [472, 0],
            [472, 400],
          ],
          dim,
        );
        line(
          [
            [0, 226],
            [1200, 226],
          ],
          dim,
        );
        tag("(0, 0)", 473, 340);
        cat(560, 241, 95);
      }
      spots.forEach(([x, y, n], i) =>
        fade((k === "relevant" && i > 2) || (k === "stream" && (i < 2 || i > 4)) ? 0.23 : 1, () =>
          sprite(n, x, y, 118),
        ),
      );
      if (k === "density")
        times(4, (i) => sprite(["gem", "sign", "lamp", "box"][i], 605 + 149 * i, 88 + (i % 2) * 208, 83));
      break;
    }
    case "state":
    case "batch":
    case "lod":
    case "hlod":
    case "impostor":
    case "cull":
    case "bvh":
      if (k === "lod") {
        times(4, (i) => tree(243 + 246 * i, 184, 249 - i * 65));
        label("Near", 243, 347);
        label("Far", 983, 347);
      } else if (k === "hlod" || k === "batch") {
        times(3, (i) => sprite(k === "batch" ? "tree" : "home", 197 + 135 * i, 186, 143));
        arrow(564, 182, 718, 182);
        if (k === "batch") {
          frame(736, 80, 344, 205);
          times(3, (i) => tree(795 + 112 * i, 181, 114));
          caption("Three draws", "One draw");
        } else {
          sprite("tower", 877, 184, 201);
          caption("Individual buildings", "One distant model");
        }
      } else if (k === "state") {
        times(6, (i) => {
          sprite(i % 2 ? "tree" : "box", 215 + i * 157, 100, 100);
          sprite(i < 3 ? "tree" : "box", 215 + i * 157, 265, 100);
        });
        label("Grouped by material", 600, 363, mint);
      } else if (k === "impostor") {
        tree(354, 175, 235);
        frame(750, 54, 210, 239);
        tree(855, 175, 236);
        caption("3D tree", "Flat stand-in");
      } else {
        const pts = [
          [287, 149],
          [431, 159],
          [784, 182],
          [938, 147],
        ];
        pts.forEach(([x, y], i) =>
          fade(k === "cull" && (i === 0 || i === 3) ? 0.18 : 1, () => tree(x, y, 140)),
        );
        if (k === "cull") {
          frame(360, 54, 496, 236);
          label("Camera view", 600, 344);
        } else {
          frame(177, 32, 866, 276, gold);
          frame(212, 65, 294, 196);
          frame(701, 63, 304, 212);
          label("Scene", 600, 350, gold);
        }
      }
      break;
    case "hzb":
    case "mip":
    case "texel":
    case "tiling":
    case "decal":
    case "taa":
    case "aa":
    case "coverage": {
      if (k === "tiling") {
        compare((x, i) =>
          times(12, (j) =>
            wrap(() => {
              ctx.translate(x - 153 + (j % 4) * 101, 77 + Math.floor(j / 4) * 92);
              if (i) ctx.rotate(j * 28.55);
              sprite("leaf", 0, 0, i ? 48 + noise(j) * 40 : 77);
            }),
          ),
        );
        caption("Repeated", "Scattered");
      } else if (k === "decal") {
        compare((x, i) => {
          sprite("box", x, 169, 256);
          if (i) sprite("star", x, 171, 111);
        });
        caption("Base", "With decal");
      } else if (k === "hzb" || k === "mip") {
        [16, 8, 4, 2].forEach((n, i) => {
          const s = (k === "hzb" ? 210 : 256 / (1 + i * 0.66)) / n;
          grid(
            202 + i * 267 - (n * s) / 2,
            182 - (n * s) / 2,
            n,
            s,
            k === "mip"
              ? checker
              : (a, b) => "hsl(225 40% " + (25 + Math.floor(((a + b) / n) * 5) * 7) + "%)",
          );
        });
        label(k === "hzb" ? "Coarser depth levels" : "Smaller texture levels", 600, 351);
      } else if (k === "aa") {
        ["MSAA", "FXAA", "SMAA"].forEach((s, i) => {
          grid(167 + i * 332, 68, 9, 24, (x, y) =>
            x < y ? "#252544" : x === y ? [dim, blue, "#b1b8ef"][i] : white,
          );
          label(s, 271 + i * 332, 332);
        });
      } else {
        compare((x, i) => {
          const n = k === "texel" ? (i ? 16 : 5) : 6,
            d = 240 / n;
          grid(x - 120, 50, n, d, k === "texel" ? checker : () => ink, 3);
          if (k !== "texel")
            times(36, (j) => {
              const xx = x - 100 + (j % 6) * d,
                yy = 70 + Math.floor(j / 6) * d;
              if (k === "taa") dot(xx + i * 10 - 5, yy + 5 - i * 10, 5, colors[i]);
              else if ((j % 6) + Math.floor(j / 6) < (i ? 7 : 3)) rect(xx - 19, yy - 19, 36, 36, mint);
            });
        });
        caption(
          ...{
            taa: ["Frame 1", "Frame 2"],
            texel: ["Low density", "High density"],
            coverage: ["Less coverage", "More coverage"],
          }[k],
        );
      }
      break;
    }
    case "perm":
    case "register":
    case "pool":
    case "cache":
      if (k === "perm") {
        ["Base", "Rain", "Sun", "Both"].forEach((name, i) => {
          const x = 231 + i * 246;
          tree(x, 209, 168);
          if (i & 1) sprite("cloud", x - 51, 85, 101);
          if (i & 2) sprite("sun", x + 52, 85, 94);
          label(name, x, 342);
        });
      } else {
        times(2, (row) =>
          times(12, (i) => {
            const c =
              k === "pool"
                ? i === 3 || i === 7
                  ? row
                    ? mint
                    : dim
                  : mint
                : k === "cache"
                  ? colors[row ? Math.floor(i / 4) : i % 3]
                  : colors[Math.floor(i / (row ? 6 : 3))];
            rect(168 + i * 73, 86 + row * 169, 67, 58, c, 5);
          }),
        );
        label({ pool: "Free slots", cache: "Mixed data", register: "4 groups" }[k], 600, 184);
        label({ pool: "Reused slots", cache: "Adjacent values", register: "2 larger groups" }[k], 600, 355);
      }
      break;
    case "overdraw":
    case "alpha":
    case "oit":
      compare((x, i) => {
        grid(x - 135, 28, 9, 30, checker);
        if (k === "alpha") fade(i ? 0.55 : 1, () => sprite("leaf", x, 163, 240));
        else {
          rect(x - 123, 81, 172, 155, k === "oit" ? "#fc52799c" : pink);
          rect(x - 47, 129, 174, 161, k === "oit" ? "#71f7ccbe" : mint);
          if (k === "overdraw" && i) rect(x - 47, 129, 96, 107, gold);
        }
      });
      caption(
        ...{
          alpha: ["Cutout", "Blended"],
          overdraw: ["Two layers", "Drawn twice"],
          oit: ["Red first", "Green first"],
        }[k],
      );
      break;
    case "linearLight":
      times(3, (i) => {
        dot(270 + 330 * i, 176, 95, i === 2 ? white : "#bcbcbc");
        label(i === 2 ? "100%" : "50%", 270 + 330 * i, 326);
        if (i < 2) label(i ? "=" : "+", 435 + i * 330, 184, white, 49);
      });
      break;
    case "filter":
      poly(
        [
          [125, 345],
          [512, 41],
          [688, 41],
          [1075, 345],
        ],
        "#2b2c54",
      );
      times(15, (i) => {
        let t = i / 15;
        line(
          [
            [512 - 387 * t * t, 41 + 304 * t * t],
            [688 + 387 * t * t, 41 + 304 * t * t],
          ],
          blue,
          2 + i * 0.36,
        );
      });
      times(6, (i) =>
        line(
          [
            [512 + i * 35, 41],
            [125 + 190 * i, 345],
          ],
          blue,
        ),
      );
      dot(600, 224, 145, "#76f4c67a", 32);
      break;
    case "dither":
      times(2, (j) =>
        times(400, (i) =>
          times(40, (v) => {
            const l = 18 + 11 * Math.floor((6 * i) / 400 + j * noise(i, v));
            rect(100 + 2.5 * i, 56 + 167 * j + v * 3, 2.6, 3.1, "hsl(243 60% " + l + "%)");
          }),
        ),
      );
      label("Bands", 602, 31);
      label("Dithered", 602, 370);
      break;
    case "mesh":
    case "cloth":
      times(17, (i) =>
        times(6, (j) => {
          const p = (a, b) => [175 + a * 50 + Math.sin(b * 0.7) * 22, 88 + b * 41 + Math.sin(a * 0.69) * 32];
          const pts = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)];
          fade(0.6, () => poly(pts, k === "mesh" ? colors[Math.floor(i / 4)] : "#626bca"));
          line([...pts, pts[0]], "#171632", 2);
          if (k === "mesh") line([pts[0], pts[2]], ink, 2);
          else dot(...pts[0], 4, white);
        }),
      );
      break;
    case "hair":
    case "grass":
      times(106, (i) => {
        let x = 173 + 8 * i,
          a = noise(i),
          y = 42 + 132 * noise(3, i);
        if (k === "hair")
          line(
            times(22, (j) => [x + Math.sin(j * 0.28 + x * 0.003) * 72, 49 + j * 14]),
            "hsl(28 62% " + (22 + a * 61) + "%)",
            3 + a * 6,
          );
        else
          poly(
            [
              [x, 336],
              [x + 19, 336],
              [x + 115 * a - 44, y],
            ],
            "hsl(" + (77 + a * 64) + " 58% " + (31 + a * 30) + "%)",
          );
      });
      break;
    case "silhouette":
      compare((x, i) =>
        wrap(() => {
          dot(x, 200, 176, "#93a4e8");
          if (i) ctx.filter = "brightness(.09)";
          sprite("tower", x, 193, 301);
        }),
      );
      break;
    case "bevel":
      compare((x, i) => {
        rect(x - 119, 56, 239, 239, blue, i ? 21 : 0);
        if (i) {
          rect(x - 108, 68, 216, 215, "#53589e", 12);
          line(
            [
              [x - 107, 79],
              [x - 103, 63],
              [x + 105, 63],
            ],
            white,
            7,
          );
        } else rect(x - 119, 56, 239, 239, "#53589e");
      });
      caption("Sharp", "Beveled");
      break;
    case "leaf":
    case "scatter":
    case "biome":
    case "growth":
    case "litter":
    case "terrain":
      if (k === "leaf") {
        dot(600, 184, 125, gold);
        wrap(() => {
          ctx.filter = "brightness(1.6)";
          sprite("leaf", 590, 184, 264);
        });
      }
      if (k === "growth") {
        [112, 172, 241, 324].forEach((s, i) => tree(218 + i * 240, 328 - s * 0.4, s));
      }
      if (k === "biome") {
        scene("lake");
        tag("Bare rock", 330, 99);
        tag("Pine forest", 513, 235);
        tag("Lake", 833, 331);
      }
      if (k === "scatter")
        times(31, (i) => tree(146 + noise(i, 6) * 901, 64 + noise(i, 5) * 281, 53 + noise(i) * 92));
      if (k === "litter") {
        tree(602, 157, 255);
        times(31, (i) =>
          wrap(() => {
            ctx.translate(180 + noise(i) * 850, 278 + noise(i, 2) * 74);
            ctx.rotate(29 * i);
            ctx.filter = "hue-rotate(-60deg)";
            sprite("leaf", 0, 0, 48);
          }),
        );
      }
      if (k === "terrain") {
        sprite("mountain", 600, 173, 398);
        rect(0, 283, 1200, 119, "#335351");
        times(27, (i) => sprite("leaf", 240 + 27 * i, 289 + noise(i) * 35, 88));
      }
      break;
    case "hrtf":
    case "muffle":
    case "doppler":
      if (k === "doppler") {
        sprite("speaker", 593, 191, 136);
        arrow(533, 63, 656, 63);
        times(6, (i) => {
          line(
            [
              [464 - 65 * i, 123],
              [464 - 65 * i, 251],
            ],
            blue,
          );
          line(
            [
              [730 + 23 * i, 123],
              [730 + 23 * i, 251],
            ],
            gold,
          );
        });
        caption("Lower pitch", "Higher pitch");
      } else {
        sprite("speaker", 252, 179, 185);
        cat(892, 264, 172);
        if (k === "muffle") {
          rect(545, 51, 107, 312, dim);
          times(4, (i) => {
            line(
              [
                [362 + 40 * i, 104],
                [362 + 40 * i, 265],
              ],
              mint,
              9,
            );
            line(
              [
                [681 + 32 * i, 149],
                [681 + 32 * i, 221],
              ],
              mint,
              4,
            );
          });
        } else {
          arrow(343, 152, 862, 121, gold);
          arrow(342, 216, 942, 135, mint, 5, [12, 10]);
          tag("Different arrival times", 606, 320);
        }
      }
      break;
    case "music":
    case "voices":
      times(3, (i) => {
        sprite(["note", "speaker", "pad"][i], 198, 95 + i * 102, 98);
        times(57, (j) => {
          const h = noise(i, j) * 61 + 8;
          rect(
            303 + j * 13,
            95 + i * 102 - h / 2,
            8,
            h,
            k === "voices" ? (i === 2 ? dim : colors[i]) : j > i * 14 ? colors[i] : ink,
          );
        });
      });
      break;
    case "diff":
      times(2, (i) => {
        const x = 336 + 528 * i;
        tree(x - 93, 181, 169);
        sprite("home", x + 70, 171, 226);
        if (i) {
          sprite("star", x - 96, 75, 76);
          frame(x - 139, 34, 87, 82, pink);
        }
      });
      caption("Baseline", "New capture");
      break;
    default:
      throw Error("Unknown example " + k);
  }
}
function lighting(k) {
  const floor = () => {
    rect(111, 320, 978, 18, "#8a82cb");
    rect(111, 338, 978, 36, "#28274c");
  };
  const beam = (a, b, c = gold) => arrow(...a, ...b, c, 5);
  const light = [279, 78],
    hit = [593, 317],
    eye = [946, 93];
  const lamp = () => sprite("sun", ...light, 111);
  const wall = () => {
    rect(142, 86, 22, 250, pink);
    rect(164, 86, 38, 234, "#9b497b");
  };
  const glow = (x, y, r, c) => {
    let g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, c);
    g.addColorStop(1, "transparent");
    dot(x, y, r, g);
  };
  switch (k) {
    case "gi":
    case "multi":
    case "path":
    case "trace":
    case "reflect":
    case "brdf":
    case "next":
    case "roulette":
    case "box":
      floor();
      if (k === "gi" || k === "multi") {
        wall();
        sprite("sun", 660, 68, 120);
        beam([599, 72], [204, 169]);
        beam([204, 169], [520, 317], pink);
        glow(520, 300, 133, "#ff88a4aa");
        if (k === "multi") {
          beam([523, 317], [871, 190], pink);
          rect(873, 139, 104, 181, "#d0c5f1", 7);
          glow(874, 185, 124, "#ff8ab4b0");
        } else label("Reflected light", 719, 238, pink, 30);
      } else if (k === "trace") {
        sprite("eye", 233, 114, 147);
        rect(806, 79, 97, 241, dim);
        beam([309, 140], [803, 233], mint);
        dot(803, 233, 13, gold);
        label("Hit", 849, 236);
      } else if (k === "box") {
        line(
          [
            [268, 315],
            [268, 50],
            [933, 50],
            [933, 315],
          ],
          blue,
          6,
        );
        sprite("camera", 600, 179, 126);
        times(8, (i) => {
          const a = (i * Math.PI) / 4;
          arrow(
            600 + 83 * Math.cos(a),
            181 + 58 * Math.sin(a),
            600 + 329 * Math.cos(a),
            181 + 127 * Math.sin(a),
            mint,
            4,
          );
        });
      } else {
        sprite("eye", ...eye, 135);
        if (k === "reflect") sprite("tree", ...light, 149);
        else lamp();
        if (k === "path" || k === "next" || k === "roulette") {
          beam([882, 127], hit, mint);
          beam(hit, [159, 194], mint);
          wall();
          if (k === "next") {
            beam(hit, [305, 110]);
            label("Sample light", 541, 142, gold);
          }
          if (k === "path") beam([203, 191], [249, 122]);
          if (k === "roulette") {
            line(
              [
                [452, 270],
                [488, 302],
              ],
              pink,
              10,
            );
            line(
              [
                [488, 270],
                [452, 302],
              ],
              pink,
              10,
            );
            beam(hit, [620, 71]);
            label("Survives", 724, 70, gold);
          }
        } else {
          beam([331, 116], hit);
          beam(hit, [888, 127], mint);
          if (k === "brdf") {
            line([hit, [593, 68]], dim, 4, [11, 10]);
            label("Incoming", 347, 231, gold);
            label("Reflected", 868, 233, mint);
          }
        }
      }
      break;
    case "cache":
    case "ddgi":
    case "surfels":
    case "voxel":
    case "ssgi":
    case "restir":
    case "tile":
      if (k === "ssgi") {
        scene("lake");
        rect(0, 0, 243, 400, "#111222cf");
        rect(955, 0, 245, 400, "#111222cf");
        line(
          [
            [246, 0],
            [246, 400],
          ],
          mint,
        );
        line(
          [
            [954, 0],
            [954, 400],
          ],
          mint,
        );
        tag("Available image data", 600, 315);
        break;
      }
      if (k === "surfels") {
        times(31, (i) => {
          let x = 130 + i * 31,
            y = 206 + Math.sin(i * 0.3) * 65;
          dot(x, y, 14, colors[Math.floor(i / 8)], 9);
          arrow(x, y - 6, x + Math.cos(i * 0.3) * 24, y - 52, white, 2);
        });
      } else if (k === "restir") {
        compareSamples();
      } else {
        const cell = k === "voxel" ? 30 : 72;
        times(Math.floor(934 / cell), (i) =>
          times(Math.floor(335 / cell), (j) => {
            const x = 143 + i * cell,
              y = 39 + j * cell,
              dist = Math.hypot(x - 476, y - 149),
              c = dist < 116 ? gold : dist < 236 ? pink : dim;
            if (k === "ddgi" || k === "cache") {
              glow(x + 40, y + 43, 36, c + "80");
              dot(x + 40, y + 43, k === "cache" ? 11 : 7, c);
            } else rect(x, y, cell - 4, cell - 4, c + "70");
          }),
        );
        sprite("lamp", 471, 143, 107);
        if (k === "cache") {
          sprite("cat", 857, 205, 137);
          arrow(639, 153, 774, 196);
        }
        if (k === "tile") sprite("fire", 875, 251, 127);
        if (k === "ddgi")
          line(
            [
              [139, 335],
              [1052, 335],
            ],
            blue,
            12,
          );
      }
      break;
    case "importance":
    case "area":
    case "ies":
    case "caustics":
    case "media":
    case "refract":
    case "scatter":
    case "pom":
    case "tri":
      if (k === "tri") {
        sprite("box", 603, 211, 272);
        beam([600, 35], [600, 103]);
        beam([232, 214], [487, 214], mint);
        beam([950, 218], [713, 218], blue);
        break;
      }
      if (k === "refract" || k === "caustics" || k === "media") {
        rect(0, 177, 1200, 223, "#339fe064");
        line(
          [
            [0, 177],
            [1200, 177],
          ],
          blue,
          4,
        );
        if (k === "refract") {
          line(
            [
              [365, 36],
              [601, 177],
              [704, 373],
            ],
            gold,
            13,
          );
          line(
            [
              [601, 177],
              [951, 384],
            ],
            dim,
            4,
            [11, 11],
          );
          label("Air", 862, 104);
          label("Water", 378, 267);
        } else if (k === "caustics") {
          times(15, (i) => {
            let x = 238 + i * 51;
            line(
              [
                [x - 40, 36],
                [x, 177],
                [340 + Math.floor(i / 5) * 262, 342],
              ],
              gold,
              3,
            );
          });
          times(3, (i) => glow(340 + i * 262, 342, 83, gold));
          floor();
        } else {
          beam([273, 50], [599, 214]);
          times(7, (i) => {
            let a = i * 0.9;
            arrow(599, 214, 599 + 178 * Math.cos(a), 214 + 143 * Math.sin(a), blue, 4);
          });
          glow(599, 214, 105, white);
        }
        break;
      }
      if (k === "scatter" || k === "pom") {
        const pts = times(13, (i) => [128 + 79 * i, i % 2 ? 330 : 212]);
        poly([...pts, [1076, 377], [128, 377]], "#65598c");
        line(pts, white, 4);
        if (k === "scatter") {
          beam([256, 44], [468, 252]);
          beam([468, 252], [562, 274]);
          beam([562, 274], [749, 62], mint);
        } else {
          line(
            [
              [128, 210],
              [1076, 210],
            ],
            mint,
            4,
            [12, 9],
          );
          sprite("eye", 281, 64, 129);
          beam([344, 90], [558, 275]);
          dot(558, 275, 9, gold);
        }
        break;
      }
      floor();
      if (k === "importance") {
        sprite("lamp", 814, 86, 116);
        times(20, (i) =>
          arrow(
            600,
            317,
            i < 5 ? 143 + i * 143 : 780 + (i % 5) * 22,
            105 + Math.sin(i) * 29,
            i < 5 ? dim : gold,
            2,
          ),
        );
      } else if (k === "area") {
        rect(348, 53, 503, 22, white);
        times(10, (i) =>
          line(
            [
              [355 + 54 * i, 75],
              [835 - 52 * i, 318],
            ],
            gold,
            3,
          ),
        );
        rect(532, 173, 141, 147, dim);
      } else {
        sprite("lamp", 600, 70, 112);
        poly(
          [
            [586, 108],
            [615, 108],
            [952, 316],
            [249, 316],
          ],
          "#ffda7540",
        );
        poly(
          [
            [586, 108],
            [615, 108],
            [768, 316],
            [423, 316],
          ],
          "#ffda7540",
        );
        times(9, (i) => arrow(600, 109, 300 + 75 * i, 314, gold, 2));
      }
      break;
    case "map":
    case "shadow":
    case "soft":
    case "bias":
    case "contact":
    case "ao":
    case "spec":
    case "bent":
    case "capsule":
      floor();
      if (["bias", "contact", "soft"].includes(k)) {
        times(2, (i) => {
          const x = 346 + 512 * i;
          wrap(() => {
            ctx.filter = "blur(" + (k === "soft" ? (i ? 20 : 8) : 5) + "px)";
            dot(x + (i && k === "bias" ? 111 : 49), 307, 118, ink, 14);
          });
          sprite("box", x, k === "bias" && i ? 198 : 232, 205);
          if (k === "contact" && i) dot(x, 311, 83, "#090817", 10);
          label(
            {
              bias: ["Small offset", "Detached shadow"],
              contact: ["Without contact", "With contact"],
              soft: ["PCF", "PCSS"],
            }[k][i],
            x,
            48,
          );
        });
      } else if (k === "capsule") {
        dot(605, 300, 165, "#131327", 16);
        cat(381, 301, 233);
        [
          [779, 104, 779, 183],
          [778, 198, 715, 280],
          [805, 198, 872, 280],
          [766, 126, 678, 168],
          [815, 124, 889, 102],
        ].forEach(([x, y, u, v]) =>
          wrap(() => {
            ctx.lineCap = "round";
            line(
              [
                [x, y],
                [u, v],
              ],
              blue,
              45,
            );
          }),
        );
        dot(795, 58, 37, gold);
      } else if (["ao", "spec", "bent"].includes(k)) {
        rect(358, 54, 125, 267, "#686496");
        glow(490, 310, 170, "#050518");
        if (k === "ao") {
          rect(483, 274, 434, 46, "#9996bd");
          glow(483, 274, 151, "#07071b");
          label("Less sky light", 729, 153);
        } else {
          times(6, (i) => arrow(517, 314, 564 + i * 77, 99 + 8 * i * i, dim, 3));
          if (k === "bent") beam([517, 314], [813, 79], mint);
          else {
            beam([518, 309], [484, 174], pink);
            sprite("sun", 296, 107, 109);
            label("Blocked", 505, 46, pink);
          }
        }
      } else {
        lamp();
        rect(551, 124, 106, 197, dim);
        poly(
          [
            [657, 198],
            [1008, 318],
            [657, 318],
          ],
          "#111128b0",
        );
        if (k === "map") {
          beam([329, 101], [549, 183]);
          line(
            [
              [657, 222],
              [912, 318],
            ],
            pink,
            5,
            [9, 9],
          );
          label("Nearest depth", 598, 78);
        } else {
          beam([906, 317], [660, 219], pink);
          beam([424, 318], [300, 124], mint);
          label("Blocked", 890, 215, pink);
        }
      }
      break;
    default:
      throw Error("Unknown light " + k);
  }
}
function compareSamples() {
  times(2, (i) => grid(203 + i * 514, 53, 6, 45, (a, b) => (a === 2 && b === 3 ? gold : "#484b76")));
  sprite("sun", 317, 209, 51);
  arrow(501, 190, 692, 190);
  label("Previous frame", 331, 366);
  label("Reuse sample", 853, 366);
}
function landscape(k) {
  const crop = (x, y, w, h, fn) =>
    wrap(() => {
      ctx.beginPath();
      ctx.rect(x, y, w, h);
      ctx.clip();
      fn();
    });
  const effect = (filter, alpha = 1) =>
    wrap(() => {
      ctx.filter = filter;
      ctx.globalAlpha = alpha;
      scene("lake");
    });
  const small = (w, x = 0, y = 0, width = 1200, height = 400) => {
    const tile = document.createElement("canvas");
    tile.width = w;
    tile.height = Math.round(w / 3);
    tile.getContext("2d").drawImage(assets.lake, 0, 0, w, tile.height);
    wrap(() => {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tile, x, y, width, height);
    });
  };
  const split = (left, right, a, b) => {
    crop(0, 0, 600, 400, left);
    crop(600, 0, 600, 400, right);
    line(
      [
        [600, 0],
        [600, 400],
      ],
      white,
      3,
    );
    tag(a, 355, 336);
    tag(b, 845, 336);
  };
  const gradient = (y, z, c, d) => {
    const g = ctx.createLinearGradient(0, y, 0, z);
    g.addColorStop(0, c);
    g.addColorStop(1, d);
    rect(0, y, 1200, z - y, g);
  };
  const grain = (x, w, n) => {
    let seed = 42;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    times(n, () => rect(x + random() * w, random() * 400, 2, 2, random() > 0.5 ? "#fff9" : "#151428a6"));
  };
  const box = (x, y, w, h, c = white) =>
    line(
      [
        [x, y],
        [x + w, y],
        [x + w, y + h],
        [x, y + h],
        [x, y],
      ],
      c,
      3,
    );
  scene("lake");
  switch (k) {
    case "landmark":
      arrow(757, 45, 661, 101, white, 7);
      break;
    case "photo":
    case "safe":
    case "stable":
      if (k === "photo") {
        times(2, (i) => {
          let x = (i + 1) * 400,
            y = 133 * (i + 1);
          line(
            [
              [x, 0],
              [x, 400],
            ],
            "#ffffffab",
            2,
          );
          line(
            [
              [0, y],
              [1200, y],
            ],
            "#ffffffab",
            2,
          );
        });
        tag("1/250 s    ƒ/4", 598, 349);
      }
      if (k === "safe") {
        box(148, 54, 904, 292, mint);
        times(3, (i) => sprite("heart", 197 + i * 53, 97, 54));
        tag("Safe area", 600, 345);
      }
      if (k === "stable") {
        line(
          [
            [0, 253],
            [1200, 253],
          ],
          mint,
          4,
          [16, 12],
        );
        tag("Level horizon", 601, 210);
      }
      break;
    case "waypoint":
      poly(
        [
          [632, 82],
          [615, 57],
          [649, 57],
        ],
        mint,
      );
      tag("120 m", 632, 32);
      break;
    case "resolution":
    case "taau":
      split(
        () => small(k === "taau" ? 98 : 161),
        () => scene("lake"),
        k === "taau" ? "Current frame" : "Lower resolution",
        k === "taau" ? "With history" : "Display size",
      );
      break;
    case "vrs":
    case "pages":
    case "tiles":
    case "cascades":
      if (k === "cascades") {
        [115, 183, 264].forEach((y, i) => {
          line(
            [
              [0, y],
              [1200, y],
            ],
            white,
            3,
            [10, 11],
          );
          tag(["Far", "Middle", "Near"][i], 491 + 111 * i, y + 29);
        });
      } else {
        const s = k === "vrs" ? 40 : 50;
        times(1200 / s, (i) =>
          times(400 / s, (j) => {
            const x = i * s,
              y = j * s,
              center = x >= 450 && x < 735 && y >= 70 && y < 255;
            if (k === "vrs" && center) {
              grid(x, y, 4, s / 4, () => "#e5fcff2b", 1);
              return;
            }
            if (k === "tiles" && !center) rect(x, y, s, s, "#101432a4");
            if (k !== "pages" || center || i === j) {
              box(x, y, s, s, center ? mint : "#eeeeee77");
              if (k === "pages") rect(x, y, s, s, "#76f4c640");
            }
          }),
        );
      }
      break;
    case "hdr":
    case "exposure":
    case "grade":
    case "tone":
    case "balance":
    case "ab":
    case "blind": {
      const [a, b, t, u] = {
        hdr: ["brightness(1.65)", "none", "Clipped highlights", "Detail retained"],
        exposure: ["brightness(.38)", "brightness(1.08)", "In the dark", "After adaptation"],
        grade: ["hue-rotate(-26deg) saturate(.75)", "sepia(.48) saturate(1.5)", "Cool", "Warm"],
        tone: ["contrast(1.9) brightness(1.4)", "contrast(.93)", "Clipped", "Compressed range"],
        balance: ["sepia(.78)", "none", "Warm cast", "Corrected"],
        ab: ["none", "blur(6px)", "A   Sharp", "B   Blur"],
        blind: ["saturate(.6)", "saturate(1.3)", "A", "B"],
      }[k];
      split(
        () => effect(a),
        () => effect(b),
        t,
        u,
      );
      break;
    }
    case "sun":
    case "sky":
    case "clouds":
    case "shore":
      if (k === "sun") {
        tag("Sunlight", 401, 127);
        tag("Skylight in shadow", 792, 225);
      }
      if (k === "sky") {
        tag("Longer path through air", 591, 319);
        arrow(581, 287, 576, 161, gold);
      }
      if (k === "clouds") {
        tag("Sunlit rim", 462, 131);
        arrow(427, 101, 352, 50, white);
      }
      if (k === "shore") {
        line(
          [
            [374, 256],
            [839, 256],
          ],
          "#130d28bd",
          12,
        );
        arrow(690, 341, 660, 262, white);
      }
      break;
    case "ssr":
    case "planar":
    case "gloss":
      if (k === "planar") {
        line(
          [
            [0, 254],
            [1200, 254],
          ],
          white,
          3,
          [15, 12],
        );
        arrow(683, 135, 706, 239);
        arrow(683, 372, 705, 272);
      }
      if (k === "gloss") crop(0, 257, 1200, 150, () => effect("blur(15px)"));
      if (k === "ssr") {
        rect(0, 0, 608, 400, "#10162ac9");
        rect(607, 255, 123, 145, "#304b98bc");
        tag("Off screen", 436, 173);
        tag("Missing detail", 774, 325);
        line(
          [
            [608, 0],
            [608, 400],
          ],
          mint,
        );
      }
      break;
    case "fog":
    case "low":
    case "distance":
    case "underwater":
      if (k === "underwater") {
        effect("saturate(.25) blur(5px)");
        gradient(0, 400, "#40bad780", "#062966ea");
      } else {
        let y = k === "low" ? 214 : k === "distance" ? 148 : 252;
        gradient(k === "low" ? 111 : 0, y, "#bdd4ff00", k === "distance" ? "#b5d6ff88" : "#c5dcfff2");
        gradient(y, 400, k === "distance" ? "#b5d6ff88" : "#c5dcfff2", "#c6d8ff00");
      }
      break;
    case "rays":
      times(8, (i) =>
        poly(
          [
            [520, 122],
            [540, 122],
            [133 + i * 136, 399],
            [46 + i * 136, 399],
          ],
          "#fff4be60",
        ),
      );
      break;
    case "rain":
    case "foam":
      if (k === "rain") {
        effect("brightness(.63) saturate(.54)");
        times(180, (i) => {
          let x = (i * 331) % 1199,
            y = (i * 91) % 401;
          line(
            [
              [x, y],
              [x - 7, y + 24],
            ],
            "#c5ebff80",
            2,
          );
          if (y > 268) dot(x, y, 8, "#d5efffaf", 2);
        });
      } else
        times(170, (i) => {
          let x = (i * 47) % 1200,
            y = 304 + Math.sin(x / 41) * 16 + Math.cos(i) * 5 + (i % 2) * 53;
          dot(x, y, 7, "#f5ffffbe", 3);
        });
      break;
    case "focus":
      effect("blur(15px)");
      crop(465, 71, 281, 189, () => scene("lake"));
      times(16, (i) => dot(250 + Math.sin(i * 78) * 167, 100 + i * 13, 10 + (i % 6), "#ffeaa669"));
      break;
    case "blur":
      times(26, (i) => fade(0.098, () => ctx.drawImage(assets.lake, 4 * i - 48, 0, 1200, 400)));
      break;
    case "flare":
      times(5, (i) => dot(688 + i * 70, 164 + i * 46, 13 + 10 * i, "#ffcf6888"));
      line(
        [
          [183, 138],
          [1004, 138],
        ],
        "#ffdfb988",
        4,
      );
      break;
    case "bloom":
    case "halo":
    case "chroma":
      wrap(() => {
        ctx.globalCompositeOperation = "screen";
        if (k === "chroma") {
          ctx.fillStyle = "#f12";
          ctx.globalCompositeOperation = "multiply";
          rect(0, 0, 1200, 400, "red");
          ctx.globalCompositeOperation = "screen";
          const tmp = document.createElement("canvas");
          tmp.width = 1200;
          tmp.height = 400;
          const t = tmp.getContext("2d");
          t.drawImage(assets.lake, 0, 0, 1200, 400);
          t.globalCompositeOperation = "multiply";
          t.fillStyle = "cyan";
          t.fillRect(0, 0, 1200, 400);
          ctx.drawImage(tmp, 7, 0);
        } else
          effect(
            k === "bloom"
              ? "contrast(2.5) brightness(.7) blur(33px)"
              : "sepia(1) saturate(10) hue-rotate(-35deg) contrast(2) blur(8px)",
            0.72,
          );
      });
      break;
    case "vignette": {
      const g = ctx.createRadialGradient(600, 204, 90, 600, 204, 622);
      g.addColorStop(0, "transparent");
      g.addColorStop(1, "#000000f7");
      rect(0, 0, 1200, 400, g);
      break;
    }
    case "noise":
      grain(0, 596, 19500);
      split(
        () => {},
        () => scene("lake"),
        "Noisy",
        "Denoised",
      );
      break;
    case "grain":
      grain(0, 1200, 32913);
      break;
    case "lens":
      times(600, (i) => {
        let h = 400 + 123 * (1 - ((i - 300) / 300) ** 2);
        ctx.drawImage(
          assets.lake,
          (i * assets.lake.width) / 600,
          0,
          assets.lake.width / 600,
          assets.lake.height,
          i * 2,
          200 - h / 2,
          2.1,
          h,
        );
      });
      break;
    case "glint":
      times(26, (i) => spark(279 + 29 * i, 302 + 49 * Math.sin(i * 228), 6 + (i % 10), white));
      break;
    case "ambience":
      tag("Wind in the pines", 371, 188);
      tag("Water lapping", 776, 318);
      break;
    default:
      throw Error("Unknown landscape " + k);
  }
}

// Diagrams use the same 1200 × 400 coordinates as the original deck.
function study(k) {
  const row = (n, fn, width = 760) => times(n, (i) => fn(600 + width * (i / (n - 1) - 0.5), i));
  const trace = (fn, color, width = 6) =>
    line(
      times(181, (i) => fn(i / 180)),
      color,
      width,
    );
  const floor = () =>
    line(
      [
        [120, 300],
        [1080, 300],
      ],
      dim,
      5,
    );
  const captions = (...words) =>
    row(words.length, (x, i) => label(words[i], x, 347, white, 30, 310), words.length === 2 ? 560 : 740);
  switch (k) {
    case "jitter":
      row(3, (x, i) => {
        rect(x - 109, 58, 218, 218, dim);
        rect(x - 104, 63, 208, 208, ink);
        poly([[x - 104, 63], [x + 104, 271], [x - 104, 271]], blue);
        if (i !== 1) dot(x - 45, 197, 14, gold);
        if (i !== 0) dot(x + 39, 129, 14, pink);
      }, 740);
      captions("Frame 1", "Frame 2", "Same pixel");
      break;
    case "parallel":
      floor();
      row(6, (x) => arrow(x - 80, 54, x + 80, 289, gold));
      row(
        2,
        (x) => {
          line(
            [
              [x, 294],
              [x + 98, 294],
            ],
            ink,
            11,
          );
          sprite("tree", x, 221, 170);
        },
        490,
      );
      captions("Same direction", "Same shadow angle");
      break;
    case "cookie":
      sprite("lamp", 168, 187, 125);
      for (let i = -3; i <= 3; i++) {
        const y = 185 + 38 * i;
        poly(
          [
            [221, 185],
            [590, y - 13],
            [590, y + 13],
          ],
          "#ffda7355",
        );
        if (i % 2) rect(580, y - 17, 26, 34, dim);
        else {
          poly(
            [
              [590, y - 13],
              [994, y - 13],
              [994, y + 13],
              [590, y + 13],
            ],
            "#ffda7377",
          );
          rect(986, y - 13, 17, 26, gold);
        }
      }
      captions("Lamp", "Slits", "Lit stripes");
      break;
    case "three":
      cat(600, 290, 175);
      [
        [240, 76, "Key", gold, 12],
        [930, 218, "Fill", blue, 5],
        [700, 45, "Back", mint, 6],
      ].forEach(([x, y, s, c, w]) => {
        tag(s, x, y, c, 30);
        const a = Math.atan2(210 - y, 600 - x);
        arrow(
          x + 75 * Math.cos(a),
          y + 40 * Math.sin(a),
          600 - 118 * Math.cos(a),
          210 - 118 * Math.sin(a),
          c,
          w,
        );
      });
      break;
    case "rim":
      row(
        2,
        (x, i) => {
          sprite("tree", x - 140, 174, 212);
          sprite("tree", x + 143, 181, 246);
          if (i) {
            ctx.shadowColor = gold;
            ctx.shadowBlur = 17;
            ctx.shadowOffsetX = 13;
          }
          dot(x, 190, 94, ink);
          if (i) {
            ctx.shadowBlur = ctx.shadowOffsetX = 0;
            trace((t) => [x + 94 * Math.cos(2 * t - 1), 190 + 94 * Math.sin(2 * t - 1)], gold, 9);
          }
        },
        560,
      );
      captions("In shadow", "Backlit edge");
      break;
    case "kelvin":
      row(3, (x, i) => {
        const c = ["#ffb057", "#ffdec2", "#fffefa"][i];
        dot(x, 170, 97, c + "26");
        dot(x, 170, 74, c);
        dot(x, 170, 54, c);
      });
      captions("2700 K", "4000 K", "6500 K");
      break;
    case "cascade":
      rect(140, 90, 920, 165, blue, 8);
      const g = ctx.createLinearGradient(480, 0, 720, 0);
      g.addColorStop(0, mint);
      g.addColorStop(1, mint + "00");
      rect(140, 90, 920, 165, g, 8);
      for (const x of [480, 720])
        line(
          [
            [x, 67],
            [x, 277],
          ],
          white,
          4,
          [10, 8],
        );
      label("Near", 313, 170, ink, 37);
      label("Far", 870, 170, ink, 37);
      label("Blend both maps", 600, 325);
      break;
    case "march":
      line(
        [
          [135, 235],
          [1065, 235],
        ],
        gold,
        4,
        [12, 8],
      );
      // A sloped blocker gives progressively shorter perpendicular distances.
      poly(
        [
          [721, 235],
          [938, 97],
          [938, 346],
          [546, 346],
        ],
        pink,
      );
      for (let x = 220; x < 719; ) {
        const r = ((721 - x) * 111) / Math.hypot(175, 111);
        dot(x, 235, r, "#76f4c625");
        dot(x, 235, 7, mint);
        x += r;
      }
      sprite("sun", 1000, 235, 114);
      tag("Shorter steps", 550, 60);
      break;
    case "cloud":
      scene();
      sprite("sun", 300, 71, 116);
      poly(
        [
          [421, 121],
          [631, 121],
          [933, 370],
          [585, 370],
        ],
        "#15152a99",
      );
      sprite("cloud", 531, 110, 234);
      tag("Moving shade", 734, 305);
      break;
    case "horizon":
      floor();
      for (const [x, y, c] of [
        [400, 60, pink],
        [930, 60, blue],
      ]) {
        rect(x, y, 40, 240, c);
        line(
          [
            [200, 300],
            [x, y],
          ],
          c,
          5,
          [12, 8],
        );
      }
      dot(200, 295, 13, white);
      captions("Higher angle", "Lower angle");
      break;
    case "atlas":
      times(8, (i) => {
        const x = 276 + (i % 4) * 216,
          y = 117 + 166 * Math.floor(i / 4);
        rect(x - 101, y - 77, 202, 154, i === 2 ? mint : dim, 9);
        rect(x - 95, y - 71, 190, 142, ink, 7);
        sprite(spriteNames[i], x, y, 133);
      });
      break;
    case "trim":
      row(
        2,
        (x, i) => {
          rect(x - 205, 71, 410, 215, dim, 6);
          for (let j = 0; j < 3; j++) {
            const y = 80 + 69 * j;
            rect(x - 195, y, 390, 59, ink);
            times(6, (n) => sprite(["star", "gem", "coin"][i ? 1 : j], x - 163 + 65 * n, y + 30, 55));
          }
        },
        560,
      );
      captions("Three strips", "Reuse one border");
      break;
    case "tile":
      times(18, (i) => {
        const x = 192 + (i % 6) * 136,
          y = 19 + Math.floor(i / 6) * 118;
        rect(x, y, 136, 118, "#30586a");
        line(
          [
            [x, y + 38],
            [x + 46, y + 76],
            [x + 80, y + 23],
            [x + 136, y + 38],
          ],
          mint,
          6,
        );
        dot(x + 96, y + 88, 10, gold);
      });
      break;
    case "modular":
      row(5, (x, i) => {
        rect(x - 93, 100, 186, 185, dim, 5);
        rect(x - 81, 113, 162, 172, ink, 4);
        sprite(i === 2 ? "home" : "lamp", x, 202, 125);
      });
      label("Shared width and snap points", 600, 344);
      break;
    case "fog":
      scene();
      times(200, (i) => rect(0, 398 - 2 * i, 1200, 2, "rgba(222,232,255," + Math.pow(0.5, i / 51) + ")"));
      ["25%", "50%", "100%"].forEach((s, i) => tag(s, 218, 155 + i * 102));
      break;
    case "dome":
      poly(
        [
          [142, 319],
          ...times(101, (i) => [
            600 - 458 * Math.cos((Math.PI * i) / 100),
            319 - 279 * Math.sin((Math.PI * i) / 100),
          ]),
        ],
        "#476597",
      );
      sprite("cloud", 412, 146, 155);
      sprite("sun", 821, 156, 104);
      sprite("camera", 600, 262, 108);
      label("Sky around the viewer", 600, 360);
      break;
    case "stars":
    case "moon":
      scene();
      rect(0, 0, 1200, 151, "#111433");
      rect(0, 0, 1200, 400, "#080c29b8");
      times(k === "moon" ? 40 : 150, (i) =>
        spark((i * 137) % 1193, 14 + ((i * i * 41) % 152), 2 + (i % 6), white),
      );
      if (k === "moon") {
        dot(820, 105, 62, white);

        arrow(734, 138, 501, 302, blue, 5);
      }
      break;
    case "wave":
      trace(
        (t) => [100 + t * 1000 - 28 * Math.sin(6 * Math.PI * t), 196 - 81 * Math.cos(6 * Math.PI * t)],
        blue,
        8,
      );
      row(
        3,
        (x) => {
          trace((t) => [x + 48 * Math.cos(t * 6.28), 185 + 48 * Math.sin(t * 6.28)], mint, 3);
          head(x, 137, 0, mint);
        },
        666,
      );
      label("Surface points move in loops", 600, 343);
      break;
    case "shore":
      poly(
        [
          [100, 302],
          [1100, 142],
          [1100, 330],
          [100, 330],
        ],
        "#c19767",
      );
      trace((t) => [100 + t * 1000, 140 - (21 + 25 * t) * Math.sin(19 * t + 19 * t * t)], blue, 7);
      captions("Deep water", "Shallow water");
      break;
    case "flow":
      times(7, (j) =>
        row(
          13,
          (x) => {
            const y = 200 + (j - 3) * 47;
            const r = Math.hypot(x - 600, y - 200);
            if (r < 120) return;
            const dy = (600 - x) * Math.sign(y - 199) * Math.exp(-r / 105);
            arrow(x - 20, y - dy, x + 20, y + dy, blue, 4);
          },
          964,
        ),
      );
      sprite("mountain", 600, 200, 176);
      break;
    case "dither":
      row(3, (x, j) => {
        times(144, (i) =>
          rect(
            x - 131 + (i % 12) * 22,
            47 + Math.floor(i / 12) * 22,
            20,
            20,
            (i * 47) % 145 < [36, 72, 108][j] ? mint : blue,
          ),
        );
      });
      captions("25% new", "50% new", "75% new");
      break;
    case "ev":
      row(3, (x, i) => rect(x - 138, 58, 276, 232, ["#ffffff", "#bcbcbc", "#898989"][i], 15));
      captions("EV 8 · full", "EV 9 · half", "EV 10 · quarter");
      break;
    case "streak":
      scene();
      rect(0, 0, 1200, 400, "#111633aa");
      dot(600, 180, 555, "#76caff38", 12);
      dot(600, 180, 474, blue, 4);
      dot(600, 180, 65, "#76caff55");
      spark(600, 180, 56, white);
      break;
    case "sharp":
      row(3, (x, i) => {
        const v = [0, 0, -i * 18, 42 - i * 21, 79 + i * 20, 122 + i * 18, 122, 122];
        v.forEach((a, j) => rect(x - 144 + j * 36, 76, 36, 206, "hsl(215,35%," + (30 + a * 0.4) + "%)"));
      });
      captions("Soft edge", "Sharpened", "Halo");
      break;
    case "fov":
      poly(
        [
          [190, 200],
          [990, 26],
          [990, 374],
        ],
        "#90bfff55",
      );
      poly(
        [
          [190, 200],
          [990, 133],
          [990, 267],
        ],
        "#76f4c699",
      );
      sprite("camera", 158, 200, 132);
      tag("Wide", 868, 91, blue);
      tag("Long lens", 865, 200, mint);
      break;
    case "frames":
    case "blend":
      row(
        3,
        (x, i) => {
          rect(x - 161, 59, 322, 230, i === 1 ? "#76f4c639" : "#15152a99", 15);
          if (k === "frames") sprite("star", x + (i - 1) * 84, 174, 115);
          else {
            const d = 27 + i * 36;
            line(
              [
                [x - d, 260],
                [x, 158],
                [x + d, 260],
              ],
              mint,
              13,
            );
            line(
              [
                [x, 158],
                [x + 10 * i, 109],
              ],
              white,
              14,
            );
            dot(x + 10 * i, 96, 24, gold);
          }
        },
        728,
      );
      if (k === "frames") captions("Rendered", "Estimated", "Rendered");
      else captions("Pose A", "50 / 50", "Pose B");
      break;
    case "space":
      arrow(249, 307, 249, 49);
      arrow(249, 307, 977, 307);
      label("Speed", 168, 108);
      label("Direction", 614, 351);
      for (const x of [370, 610, 850]) {
        dot(x, 247, 15, blue);
        dot(x, 88, 15, blue);
      }
      line(
        [
          [370, 88],
          [438, 156],
          [610, 88],
          [370, 88],
          [370, 247],
          [438, 156],
        ],
        gold,
        4,
      );
      dot(438, 156, 15, gold);
      tag("Current mix", 622, 165);
      break;
    case "eye":
      dot(600, 200, 278, white, 146);
      dot(600, 200, 143, ink);
      dot(600, 200, 126, "#297a89");
      times(64, (i) => {
        const a = (i * Math.PI) / 32;
        line(
          [69, 116 - (i % 9)].map((r) => [600 + r * Math.cos(a), 200 + r * Math.sin(a)]),
          i % 2 ? mint : blue,
          4,
        );
      });
      dot(600, 200, 69, ink);
      dot(667, 137, 33, white);
      line(
        [
          [689, 119],
          [826, 58],
          [903, 58],
        ],
        white,
      );
      label("Glint", 966, 58);
      break;
    case "sparks":
    case "chips":
      times(32, (i) => {
        const v = 110 + ((i * 43) % 178),
          dx = (2 * (i - 16) * v) / 22;
        trace((t) => [600 + t * dx, 339 - v * 4 * t * (1 - t)], "#ffda7338", 3);
        const t = 0.22 + ((i * 13) % 55) / 100;
        const x = 600 + t * dx,
          y = 339 - v * 4 * t * (1 - t);
        if (k === "sparks") spark(x, y, 6 + (i % 12), i % 2 ? gold : pink);
        else
          poly(
            [
              [x - 13, y],
              [x + 13, y - 11],
              [x + 8, y + 18],
            ],
            i % 2 ? dim : blue,
          );
      });
      floor();
      sprite(k === "sparks" ? "fire" : "box", 600, 308, 127);
      break;
    case "flip":
      row(
        5,
        (x, i) => {
          rect(x - 90, 93, 180, 180, ink, 8);
          fade(1 - i * 0.18, () => {
            const r = 18 + 11 * i;
            dot(x, 183, r, white);
            dot(x - r * 0.67, 196, r * 0.6, white);
            dot(x + r * 0.67, 196, r * 0.6, white);
          });
        },
        940,
      );
      arrow(140, 323, 1060, 323);
      break;
    case "soft":
      row(
        2,
        (x, i) => {
          const g = ctx.createLinearGradient(0, 142, 0, 257);
          g.addColorStop(0, white);
          g.addColorStop(1, i ? "#fffdf400" : white);
          dot(x, 195, 136, g);
          rect(x - 194, 257, 388, 44, dim);
        },
        560,
      );
      captions("Hard cut", "Depth fade");
      break;
    case "fracture":
      row(
        2,
        (x, i) => {
          const corners = [
            [-161, -100],
            [12, -100],
            [161, -100],
            [161, 78],
            [161, 100],
            [-73, 100],
            [-161, 100],
            [-161, -21],
          ];
          corners.forEach(([u, v], j) => {
            const [a, b] = corners[(j + 1) % 8],
              dx = (u + a) * i * 0.09,
              dy = (v + b) * i * 0.1;
            poly(
              [
                [x + dx, 174 + dy],
                [x + u + dx, 174 + v + dy],
                [x + a + dx, 174 + b + dy],
              ],
              i ? colors[j % 5] : blue,
            );
          });
        },
        560,
      );
      captions("Solid", "Separated pieces");
      break;
    case "rigid":
      sprite("box", 600, 201, 254);
      arrow(164, 143, 489, 143, gold, 9);
      trace((t) => [600 + 183 * Math.cos(3 * t - 1.5), 201 + 170 * Math.sin(3 * t - 1.5)], mint, 7);
      head(613, 371, 3.06, mint, 29);
      label("Impulse", 303, 92, gold);
      label("Rotation", 928, 217, mint);
      break;
    case "grip":
      dot(600, 198, 165, "#90bfff44");
      line(
        [
          [600, 48],
          [600, 353],
        ],
        dim,
      );
      line(
        [
          [446, 198],
          [751, 198],
        ],
        dim,
      );
      arrow(600, 198, 600, 70, gold);
      arrow(600, 70, 686, 70, mint);
      arrow(600, 198, 686, 70, white);
      label("Braking", 339, 127, gold);
      label("Turning", 830, 70, mint);
      label("Grip limit", 890, 280, blue);
      break;
    case "squish":
      floor();
      row(
        3,
        (x, i) => {
          const y = [148, 245, 179][i];
          dot(x, y, i === 1 ? 122 : 82, mint, i === 1 ? 51 : 82);
          if (i !== 1) arrow(x + 123, y + (i === 0 ? -63 : 63), x + 123, y + (i === 0 ? 63 : -63), gold);
        },
        703,
      );
      captions("Fall", "Compress", "Rebound");
      break;
    case "mix":
      rect(400, 46, 400, 242, "#15152a77");
      trace(
        (t) => [110 + 980 * t, 94 + 155 * Math.min(1, Math.max(0, (0.28 - Math.abs(t - 0.5)) * 8))],
        mint,
        9,
      );
      times(43, (i) =>
        rect(405 + i * 9, 129 - 43 * Math.abs(Math.sin(i * 11)), 5, 86 * Math.abs(Math.sin(i * 11)), gold),
      );
      label("Dialogue", 600, 67, gold);
      label("Music", 223, 145, mint);
      arrow(104, 333, 1096, 333);
      break;
    case "spline":
    case "road":
      {
        const path = (t) => [103 + 994 * t, 204 + 98 * Math.sin(t * 6.28)];
        if (k === "road") {
          trace(path, white, 97);
          trace(path, ink, 86);
          for (let i = 0; i < 30; i++) line([path(i / 30), path((i + 0.5) / 30)], gold, 5);
        } else {
          trace(path, mint, 7);
          for (const t of [0.125, 0.5, 0.875]) {
            const [x, y] = path(t),
              d = 58 * Math.cos(t * 6.28);
            line(
              [
                [x - 94, y - d],
                [x + 94, y + d],
              ],
              white,
              4,
            );
            dot(x, y, 15, gold);
            dot(x - 94, y - d, 9, blue);
            dot(x + 94, y + d, 9, blue);
          }
        }
      }
      break;
    case "frame":
    case "lines":
    case "value":
      if (k !== "value") scene();
      else {
        rect(0, 0, 1200, 400, "#222");
        row(9, (x, i) => rect(x - 64, 241 - (i % 4) * 41, 128, 281, "#494949"), 1064);
        dot(600, 168, 112, "#fff");
        ctx.filter = "grayscale(1)";
      }
      if (k === "lines")
        poly(
          [
            [569, 199],
            [631, 199],
            [944, 400],
            [256, 400],
          ],
          "#ffda73cf",
        );
      sprite("tower", 600, 146, 185);
      if (k === "frame") row(2, (x) => sprite("tree", x, 174, 515), 838);
      break;
    case "palette":
      row(3, (x, i) => {
        ["#833747 #da6b54 #ffc283", "#263659 #3875aa #a1def1", "#bf5c38 #f89636 #ffdf7c"][i]
          .split(" ")
          .forEach((c, j) => rect(x - 165, 49 + 80 * j, 330, 80, c));
      });
      captions("Home", "Journey", "Return");
      break;
    case "scale":
      floor();
      sprite("tower", 610, 154, 332);
      cat(422, 299, 50);
      label("Known height", 403, 344);
      break;
    default:
      throw Error("Unknown study " + k);
  }
}
