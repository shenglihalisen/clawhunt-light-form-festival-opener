(function () {
  "use strict";

  var W = 1280, H = 720, DUR = 8000;

  var COL = {
    bg: "#0b0d0c", panel: "#161b18", paper: "#f2f5ee", muted: "#8fa0a6",
    accent: "#c8ff3d", accent2: "#7ce0b0", line: "#34403a"
  };

  var CHAPTERS = [
    { id: "s1", name: "光栅入场", start: 0, end: 1600, headline: "2027 · 光影建筑节", sub: "光栅与引题" },
    { id: "s2", name: "主标题", start: 1600, end: 3600, headline: "光影建筑节", sub: "LIGHT & FORM · 2027" },
    { id: "s3", name: "色带横扫与日期", start: 3600, end: 5600, headline: "09.18 — 09.26", sub: "上海 · 西岸艺术中心" },
    { id: "s4", name: "落版", start: 5600, end: 8000, headline: "LIGHT & FORM", sub: "以光塑形 · SHAPE WITH LIGHT" }
  ];

  var cv = document.getElementById("cv");
  var ctx = cv.getContext("2d");

  function clamp01(x) { return x < 0 ? 0 : (x > 1 ? 1 : x); }
  function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
  function easeOutCubic(x) { x = clamp01(x); return 1 - Math.pow(1 - x, 3); }
  function easeInOutCubic(x) {
    x = clamp01(x);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function rgba(hex, a) {
    var h = hex.replace("#", "");
    return "rgba(" + parseInt(h.substr(0, 2), 16) + "," + parseInt(h.substr(2, 2), 16) + "," + parseInt(h.substr(4, 2), 16) + "," + a + ")";
  }
  function sceneIndexAt(t) {
    for (var i = 0; i < CHAPTERS.length; i++) if (t < CHAPTERS[i].end) return i;
    return CHAPTERS.length - 1;
  }
  function sceneAt(t) { return CHAPTERS[sceneIndexAt(t)]; }

  function text(str, x, y, size, weight, color, alpha, align, spacing) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = clamp01(alpha);
    ctx.fillStyle = color;
    ctx.textAlign = align || "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = weight + " " + size + "px 'Microsoft YaHei', 'PingFang SC', system-ui, sans-serif";
    if (spacing && "letterSpacing" in ctx) ctx.letterSpacing = spacing + "px";
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  function sceneTag(idx, label) {
    text("0" + (idx + 1) + " / 04", 1200, 62, 15, "400", COL.muted, 0.9, "right");
    if (label) text(label, 80, 62, 15, "400", COL.muted, 0.75, "left", 3);
  }

  // ---------- scene 1: frame corners + kicker ----------
  function drawS1(t) {
    var p = easeOutCubic(seg(t, 0, 800));
    var inset = 64, len = 104, d = (1 - p) * 34;
    var corners = [
      [inset, inset, 1, 1], [W - inset, inset, -1, 1],
      [inset, H - inset, 1, -1], [W - inset, H - inset, -1, -1]
    ];
    ctx.save();
    ctx.strokeStyle = rgba(COL.muted, 0.85 * p);
    ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      var c = corners[i];
      var cx = c[0] + c[2] * d, cy = c[1] + c[3] * d;
      ctx.beginPath();
      ctx.moveTo(cx + c[2] * len, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + c[3] * len);
      ctx.stroke();
    }
    ctx.restore();

    text("2027 · 光影建筑节", 640, 348, 24, "400", COL.muted, easeOutCubic(seg(t, 700, 1300)), "center", 6);
    var ul = easeOutCubic(seg(t, 900, 1500));
    if (ul > 0) {
      ctx.save();
      ctx.strokeStyle = COL.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(640 - 260 * ul, 382);
      ctx.lineTo(640 + 260 * ul, 382);
      ctx.stroke();
      ctx.restore();
    }
  }

  // ---------- scene 2: kinetic main title ----------
  function drawS2(t) {
    sceneTag(1, "主标题");
    var chars = ["光", "影", "建", "筑", "节"];
    for (var i = 0; i < 5; i++) {
      var p = easeOutCubic(seg(t, 1650 + i * 110, 2150 + i * 110));
      if (p > 0) text(chars[i], 640 + (i - 2) * 152, 392 + (1 - p) * 84, 132, "700", COL.paper, p, "center");
    }
    var sp = easeOutCubic(seg(t, 2650, 3300));
    text("LIGHT & FORM · 2027", 640, 468, 26, "400", COL.accent, sp, "center", 8);
    var ul = easeOutCubic(seg(t, 2900, 3450));
    if (ul > 0) {
      ctx.save();
      ctx.strokeStyle = rgba(COL.muted, 0.6);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(640 - 300 * ul, 500);
      ctx.lineTo(640 + 300 * ul, 500);
      ctx.stroke();
      ctx.restore();
    }
  }

  // ---------- scene 3: accent band sweep + dates ----------
  function drawS3(t) {
    sceneTag(2, "时间 · 地点");
    var band = easeInOutCubic(seg(t, 3600, 4650));
    if (band > 0 && band < 1) {
      var bx = -360 + (W + 720) * band;
      ctx.save();
      ctx.fillStyle = COL.accent;
      ctx.fillRect(bx, 0, 300, H);
      ctx.strokeStyle = rgba(COL.bg, 0.22);
      ctx.lineWidth = 10;
      for (var x = -400; x < 300; x += 44) {
        ctx.beginPath();
        ctx.moveTo(bx + x, H);
        ctx.lineTo(bx + x + 260, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
    var a1 = easeOutCubic(seg(t, 4400, 5100));
    if (a1 > 0) {
      ctx.save();
      ctx.strokeStyle = COL.accent2;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(640 - 90 * a1, 250);
      ctx.lineTo(640 + 90 * a1, 250);
      ctx.stroke();
      ctx.restore();
      text("09.18 — 09.26", 640, 352 + (1 - a1) * 26, 88, "700", COL.paper, a1, "center");
      text("上海 · 西岸艺术中心", 640, 426 + (1 - a1) * 18, 38, "400", COL.muted, easeOutCubic(seg(t, 4700, 5400)), "center");
    }
  }

  // ---------- scene 4: end lockup ----------
  function drawS4(t) {
    var a0 = easeOutCubic(seg(t, 5650, 6300));
    if (a0 > 0) {
      ctx.save();
      ctx.globalAlpha = a0;
      ctx.fillStyle = COL.accent;
      var s = 34;
      ctx.fillRect(640 - s / 2, 236 - (1 - a0) * 10, s, s);
      ctx.restore();
    }
    text("LIGHT & FORM", 640, 360, 34, "700", COL.paper, easeOutCubic(seg(t, 5850, 6500)), "center", 8);
    text("光影建筑节 2027", 640, 434, 56, "700", COL.paper, easeOutCubic(seg(t, 6000, 6700)), "center");
    var ul = easeOutCubic(seg(t, 6200, 6900));
    if (ul > 0) {
      ctx.save();
      ctx.strokeStyle = COL.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(640 - 180 * ul, 472);
      ctx.lineTo(640 + 180 * ul, 472);
      ctx.stroke();
      ctx.restore();
    }
    text("以光塑形 · SHAPE WITH LIGHT", 640, 524, 20, "400", COL.muted, easeOutCubic(seg(t, 6500, 7150)), "center", 4);
    // small corner footer inside lockup
    text("2027.09.18 — 09.26", 640, 690, 14, "400", COL.muted, easeOutCubic(seg(t, 6900, 7400)) * 0.8, "center", 3);
  }


  // ---------- art pass (deterministic, depends only on t) ----------
  function polish(idx, t) {
    var vg = ctx.createRadialGradient(640, 360, 300, 640, 360, 820);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    text("光影建筑节 2027 · 开场片头", 64, 688, 11, "400", COL.muted, 0.55, "left", 2);
    var sec = t / 1000, mm = Math.floor(sec / 60), ss = sec - mm * 60;
    var tc = "00:0" + mm + ":" + (ss < 10 ? "0" : "") + ss.toFixed(1) + " / 00:08.0";
    text(tc, 1216, 688, 11, "400", COL.muted, 0.55, "right", 1);

    if (idx === 0) {
      var ga = easeOutCubic(seg(t, 0, 1200));
      var gg = ctx.createRadialGradient(640, 350, 30, 640, 350, 520);
      gg.addColorStop(0, rgba(COL.accent, 0.10 * ga));
      gg.addColorStop(1, rgba(COL.accent, 0));
      ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.fillStyle = i === 0 ? COL.accent : rgba(COL.muted, 0.35);
        ctx.arc(610 + i * 20, 640, 3, 0, Math.PI * 2); ctx.fill();
      }
      // architectural facade silhouette (thin vertical fins)
      ctx.save(); ctx.globalAlpha = ga * 0.22; ctx.strokeStyle = COL.muted; ctx.lineWidth = 1;
      var towers = [[120, 520, 90], [230, 460, 120], [380, 540, 80], [880, 480, 110], [1020, 530, 90], [1130, 500, 100]];
      for (var ti = 0; ti < towers.length; ti++) {
        var tw = towers[ti];
        ctx.strokeRect(tw[0], tw[1], tw[2], 680 - tw[1]);
        for (var fx = tw[0] + 12; fx < tw[0] + tw[2] - 6; fx += 14) {
          ctx.beginPath(); ctx.moveTo(fx, tw[1] + 8); ctx.lineTo(fx, 680); ctx.stroke();
        }
      }
      ctx.restore();
    } else if (idx === 1) {
      var a2 = easeOutCubic(seg(t, 1650, 2300));
      if (a2 > 0) {
        ctx.save(); ctx.globalAlpha = a2 * 0.9;
        ctx.strokeStyle = COL.accent; ctx.lineWidth = 2;
        var x1 = 250, x2 = 1030, y1 = 236, y2 = 420, L = 26;
        [[x1, y1, 1, 1], [x2, y1, -1, 1], [x2, y2, -1, -1], [x1, y2, 1, -1]].forEach(function (c) {
          ctx.beginPath(); ctx.moveTo(c[0] + c[2] * L, c[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0], c[1] + c[3] * L); ctx.stroke();
        });
        ctx.fillStyle = COL.accent; ctx.fillRect(286, 442, 8, 8);
        ctx.restore();
      }
      // light scan bar + fine grid
      var scan = easeOutCubic(seg(t, 1700, 3400));
      ctx.save(); ctx.globalAlpha = 0.28 * scan; ctx.strokeStyle = COL.muted; ctx.lineWidth = 0.8;
      for (var gx = 80; gx < W; gx += 80) { ctx.beginPath(); ctx.moveTo(gx, 120); ctx.lineTo(gx, 600); ctx.stroke(); }
      ctx.globalAlpha = 0.65 * scan; ctx.strokeStyle = COL.accent; ctx.lineWidth = 2;
      var sy = 180 + 340 * scan;
      ctx.beginPath(); ctx.moveTo(180, sy); ctx.lineTo(1100, sy); ctx.stroke();
      ctx.restore();
    } else if (idx === 2) {
      var a3 = easeOutCubic(seg(t, 4300, 5100));
      if (a3 > 0) {
        ctx.save(); ctx.globalAlpha = a3 * 0.9;
        ctx.strokeStyle = COL.accent2; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(132, 232); ctx.lineTo(212, 232); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(1068, 232); ctx.lineTo(1148, 232); ctx.stroke();
        for (var k = 0; k < 24; k++) {
          ctx.fillStyle = k % 6 === 0 ? COL.accent : "rgba(143,160,166,0.5)";
          ctx.beginPath(); ctx.arc(212 + k * 36, 560, k % 6 === 0 ? 3 : 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    } else if (idx === 3) {
      // architectural outline accent beside the sweeping band
      ctx.save(); ctx.globalAlpha = easeOutCubic(seg(t, 3800, 4800)) * 0.5;
      ctx.strokeStyle = COL.accent; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(176, 540); ctx.lineTo(176, 180); ctx.lineTo(256, 140); ctx.lineTo(256, 540); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(1024, 540); ctx.lineTo(1024, 140); ctx.lineTo(1104, 180); ctx.lineTo(1104, 540); ctx.stroke();
      ctx.restore();
      var a4 = easeOutCubic(seg(t, 5650, 6300));
      if (a4 > 0) {
        ctx.save(); ctx.globalAlpha = a4 * 0.55;
        for (var yy = 0; yy < 6; yy++) for (var xx = 0; xx < 16; xx++) {
          ctx.fillStyle = "rgba(143,160,166,0.35)";
          ctx.beginPath(); ctx.arc(226 + xx * 52, 120 + yy * 22, 1.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      // soft central glow behind the lockup
      var lg = easeOutCubic(seg(t, 5800, 6600));
      if (lg > 0) {
        ctx.save(); ctx.globalAlpha = lg * 0.14;
        var rg = ctx.createRadialGradient(640, 400, 20, 640, 400, 420);
        rg.addColorStop(0, COL.accent); rg.addColorStop(1, rgba(COL.accent, 0));
        ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); ctx.restore();
      }
    }
  }

  var SCENES = [drawS1, drawS2, drawS3, drawS4];

  function drawFrame(t) {
    t = Math.max(0, Math.min(DUR, t));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = COL.bg;
    ctx.fillRect(0, 0, W, H);
    var idx = sceneIndexAt(t);
    var sc = CHAPTERS[idx];
    var fin = idx === 0 ? 1 : easeOutCubic(seg(t, sc.start, sc.start + 260));
    ctx.save();
    ctx.globalAlpha = fin;
    SCENES[idx](t);
    polish(idx, t);
    ctx.restore();
    var tail = easeOutCubic(seg(t, sc.end - 240, sc.end));
    if (tail > 0.001) {
      ctx.save();
      ctx.globalAlpha = tail;
      ctx.fillStyle = COL.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    return idx;
  }

  // ---------- state / UI ----------
  var q = new URLSearchParams(location.search);
  var S = { t: 0, playing: false, speed: 1, clean: q.get("clean") === "1" };
  var freezeT = q.has("t") ? parseFloat(q.get("t")) : null;
  if (freezeT !== null && isFinite(freezeT)) { S.t = Math.max(0, Math.min(DUR, freezeT)); S.playing = false; }
  if (S.clean) document.body.classList.add("clean");

  function $(id) { return document.getElementById(id); }

  function buildChapters() {
    var ol = $("chapterList");
    for (var i = 0; i < CHAPTERS.length; i++) {
      (function (i) {
        var c = CHAPTERS[i];
        var li = document.createElement("li");
        var b = document.createElement("button");
        b.className = "chap";
        b.setAttribute("data-start", String(c.start));
        b.setAttribute("data-id", c.id);
        b.innerHTML = '<span class="no">0' + (i + 1) + '</span><span class="nm">' + c.name +
          '</span><span class="tm">' + (c.start / 1000).toFixed(1) + '–' + (c.end / 1000).toFixed(1) + ' s</span>';
        b.addEventListener("click", function () { setTime(c.start); });
        li.appendChild(b);
        ol.appendChild(li);
      })(i);
    }
  }

  function updateChrome() {
    var idx = sceneIndexAt(S.t);
    $("timecode").textContent = (S.t / 1000).toFixed(2) + " / 8.00 s";
    $("scrub").value = String(Math.round(S.t));
    $("btn-play").textContent = S.playing ? "⏸ 暂停" : "▶ 播放";
    $("nowScene").textContent = CHAPTERS[idx].id.toUpperCase() + " · " + CHAPTERS[idx].name;
    var btns = document.querySelectorAll("#chapterList .chap");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("active", i === idx);
    var sp = document.querySelectorAll("#speedRow button");
    for (var j = 0; j < sp.length; j++) sp[j].classList.toggle("active", parseFloat(sp[j].getAttribute("data-speed")) === S.speed);
    syncDiag();
  }

  function frame() { drawFrame(S.t); updateChrome(); }

  var last = 0;
  function setTime(t) {
    S.t = Math.max(0, Math.min(DUR, t));
    S.playing = false;
    last = 0;
    frame();
  }

  function togglePlay() {
    if (!S.playing && S.t >= DUR) S.t = 0;
    S.playing = !S.playing;
    last = 0;
    frame();
  }

  function tick(ts) {
    if (S.playing) {
      if (!last) last = ts;
      var dt = Math.min(120, ts - last);
      last = ts;
      S.t += dt * S.speed;
      if (S.t >= DUR) { S.t = DUR; S.playing = false; }
      drawFrame(S.t);
      updateChrome();
    } else {
      last = 0;
    }
    window.requestAnimationFrame(tick);
  }

  $("btn-play").addEventListener("click", togglePlay);
  $("btn-reset").addEventListener("click", function () { setTime(0); });
  $("scrub").addEventListener("input", function () { setTime(parseFloat($("scrub").value) || 0); });
  Array.prototype.forEach.call(document.querySelectorAll("#speedRow button"), function (b) {
    b.addEventListener("click", function () { S.speed = parseFloat(b.getAttribute("data-speed")); updateChrome(); });
  });
  $("btn-export").addEventListener("click", function () {
    var url = cv.toDataURL("image/png");
    window.__app.lastExport = { t: S.t, len: url.length, head: url.slice(0, 30) };
    try {
      var a = document.createElement("a");
      a.href = url;
      a.download = "opener-frame-" + String(Math.round(S.t)).padStart(4, "0") + ".png";
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    $("status").textContent = "已导出帧 t=" + Math.round(S.t) + " ms（PNG，" + url.length + " 字符）";
  });
  window.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" && e.target.type !== "range") return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.code === "ArrowLeft") { e.preventDefault(); setTime(S.t - 250); }
    else if (e.code === "ArrowRight") { e.preventDefault(); setTime(S.t + 250); }
  });

  function diag() {
    return {
      t: S.t, playing: S.playing, speed: S.speed, scene: sceneIndexAt(S.t), sceneId: CHAPTERS[sceneIndexAt(S.t)].id,
      clean: S.clean, scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      errors: window.__consoleErrors || 0
    };
  }
  function syncDiag() {
    if (q.get("diag") === "1" && $("diagFlag")) $("diagFlag").textContent = JSON.stringify(diag());
  }

  window.__app = {
    ready: true, W: W, H: H, DURATION: DUR,
    chapters: function () { return CHAPTERS.map(function (c) { return { id: c.id, name: c.name, start: c.start, end: c.end }; }); },
    sceneIndexAt: sceneIndexAt,
    sceneAt: function (t) { var c = sceneAt(t); return { id: c.id, name: c.name, start: c.start, end: c.end }; },
    easeOutCubic: easeOutCubic,
    easeInOutCubic: easeInOutCubic,
    state: function () { return { t: S.t, playing: S.playing, speed: S.speed, clean: S.clean }; },
    setTime: setTime,
    setSpeed: function (s) { S.speed = s; updateChrome(); },
    play: function () { if (!S.playing) togglePlay(); },
    pause: function () { if (S.playing) togglePlay(); },
    drawAt: function (t) { drawFrame(t); },
    diag: diag, lastExport: null
  };

  buildChapters();
  drawFrame(S.t);
  updateChrome();
  window.requestAnimationFrame(tick);
})();
