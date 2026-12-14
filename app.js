"use strict";
const $ = (s) => document.querySelector(s);
const teams = [
  [
    "gpt",
    "สำนักจีพีที",
    "ChatGPT",
    "#68ffcf",
    "คำนวณครบทุกสูตร เหลือแค่ลุ้น!|ข้าขอทบทวนอีกสักรอบ|ตำราพร้อม คนเชียร์พร้อมไหม|ลองเทียบกับเจ้าแมวดูสิ|ข้าชอบเลขที่มีเหตุผล|อย่าเพิ่งเปิดหน้าสุดท้าย!|อ่านมาทั้งคืน ยังแพ้ความง่วง|คัมภีร์ข้าหนักกว่าแมวอีก|เลขศูนย์ก็สำคัญนะ|คิดมาดีแล้ว ที่เหลือรอดู",
  ],
  [
    "gemini",
    "สำนักเจมิไน",
    "Gemini",
    "#9ccaff",
    "คืนนี้ดาวคู่กระซิบอะไรบางอย่าง|ขอเช็ดลูกแก้วแป๊บนะ|ดาวตกแล้ว อธิษฐานเร็ว|เมฆบังดาวแต่ไม่บังใจ|ข้าเห็นเงาแมวในลูกแก้ว|คืนนี้ฟ้าเป็นใจ|สองดาว สองแรงเชียร์|ขอแสงจันทร์อีกนิด|ดาวเต็มฟ้า เลือกไม่ถูกเลย|เปิดซองดูด้วยกันนะ",
  ],
  [
    "claude",
    "สำนักคลอด",
    "Claude",
    "#ffad62",
    "ตำราพันเล่ม ยังต้องลุ้นอยู่ดี|ขอชาสักถ้วยก่อนเปิดซอง|พัดนี้พัดความเครียดออกไป|ข้าท่องสูตรจนเคราขาว|เตรียมพัดไว้ฉลองแล้ว|งวดนี้เอาใจช่วยข้าที|ไฟในใจยังแรงเสมอ|อย่าให้แมวเห็นตำรานะ|ตำราอยู่ไหน ใครเห็นบ้าง|ตื่นเต้นจนหนวดกระดิก",
  ],
  [
    "grok",
    "สำนักกร็อก",
    "Grok",
    "#d6b5ff",
    "งวดหน้าขอยืมลูกเต๋าหน่อยดิ!|แว่นดำพร้อม สายฟ้าพร้อม|เปิดเลย อย่าลีลา|แสงแรงหน่อย ใส่แว่นก่อน|อย่าลืมเชียร์คนหล่อ|แอบดูแมวแป๊บ|ขอเสียงหน่อยสำนักกร็อก|แพ้ได้ แต่ทรงผมต้องเป๊ะ|เท่ไว้ก่อน คะแนนค่อยว่ากัน|เห็นสายฟ้านั่นไหม ฝีมือข้าเอง",
  ],
  [
    "random",
    "เจ้าดวงดี",
    "เครื่องสุ่ม",
    "#ffda78",
    "พวกเจ้าคิดกันไป ข้าขอโยนลูกเต๋าก่อนนะ|ขอปลาทูก่อนเปิดซอง|ไม่ต้องคิดมาก ข้าสุ่มล้วน ๆ|เหมียว! พร้อมลุ้นหรือยัง|วันนี้นอนครบสิบหกชั่วโมง|ขอเกาคางหน่อย|ลูกเต๋าข้าหายไปไหน|ข้าเป็นกรรมการชิมปลา|เจ้าจะเชียร์แมวไหม|ขอพื้นที่งีบข้างถ้วยรางวัล",
  ],
];
const keys = teams.map((t) => t[0]),
  labels = ["รางวัลที่ 1", "หน้า 3 ตัว", "ท้าย 3 ตัว", "ท้าย 2 ตัว"];
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const image = (i) => '<img src="assets/' + keys[i] + '.webp" alt="">';
const color = (i) => "--c:" + teams[i][3];
const who = (i) =>
  '<span class="who" style="' +
  color(i) +
  '">' +
  image(i) +
  teams[i][1] +
  "</span>";
const icons = {
  sound: "M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14",
  mute: "M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5-5 5",
  motion:
    "M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2 M19 2v5m-2.5-2.5h5",
  pause: "M8 5v14M16 5v14",
  mail: "M2 5h20v14H2z M2 5l10 8L22 5",
  heart: "M12 21 3 12C-2 4 8 0 12 7C16 0 26 4 21 12Z",
};
const icon = (id) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' +
  icons[id] +
  '"/></svg>';
let sound = false,
  ctx,
  still = matchMedia("(prefers-reduced-motion: reduce)").matches,
  fav = -1;
try {
  fav = keys.indexOf(localStorage.getItem("fourbrains-fav"));
} catch {}
function tone() {
  if (!sound || !window.AudioContext) return;
  ctx ??= new AudioContext();
  [523, 659, 784].forEach((f, i) => {
    const o = ctx.createOscillator(),
      v = ctx.createGain(),
      t = ctx.currentTime + 0.08 * i;
    o.frequency.value = f;
    v.gain.setValueAtTime(0.045, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(v).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.34);
  });
}
function controls() {
  document.documentElement.classList.toggle("still", still);
  $("#motion").innerHTML = icon(still ? "pause" : "motion");
  $("#audio").innerHTML = icon(sound ? "sound" : "mute");
  $("#motion").setAttribute("aria-pressed", !still);
  $("#audio").setAttribute("aria-pressed", sound);
}
controls();
$("#motion").onclick = () => {
  still = !still;
  controls();
};
$("#audio").onclick = () => {
  sound = !sound;
  controls();
  tone();
};
$(".dust").innerHTML = Array.from(
  { length: 48 },
  () =>
    '<i style="left:' +
    Math.random() * 100 +
    "%;top:" +
    Math.random() * 100 +
    "%;width:3px;height:3px;animation-delay:-" +
    Math.random() * 7 +
    's"></i>',
).join("");
$(".hero").onpointermove = (e) => {
  if (still || e.pointerType !== "mouse") return;
  $(".sky").style.setProperty("--x", 6 - (12 * e.clientX) / innerWidth + "px");
  $(".sky").style.setProperty("--y", 6 - (12 * e.clientY) / innerHeight + "px");
};
const links = [...document.querySelectorAll("nav a")];
function active() {
  let a =
    links.filter((l) => $(l.hash).getBoundingClientRect().top < 135).pop() ||
    links[0];
  if (innerHeight + scrollY >= document.body.scrollHeight - 3) a = links.at(-1);
  links.forEach((l) => l.classList.toggle("active", a === l));
}
addEventListener("scroll", active, { passive: true });
const modal = $("dialog"),
  content = $("#content");
let reveal;
$(".close").onclick = () => modal.close();
modal.onclose = () => clearTimeout(reveal);
modal.onclick = (e) => {
  const r = modal.getBoundingClientRect();
  if (
    e.target === modal &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    modal.close();
};
function show(html, i = 4) {
  clearTimeout(reveal);
  modal.style.setProperty("--c", teams[i][3]);
  content.innerHTML = html;
  modal.setAttribute(
    "aria-label",
    content.querySelector("h2")?.textContent || "เปิดซอง",
  );
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $(".close").focus({ preventScroll: true });
}
function picks(p) {
  if (!p) return "<p>ยังไม่เปิดเผยคำทาย</p>";
  const v = p.map(esc);
  return (
    '<div class="picks">' +
    [v[0], v[1] + "<br>" + v[2], v[3] + "<br>" + v[4], v[5]]
      .map(
        (x, j) =>
          '<b style="--delay:' +
          j * 0.09 +
          's"><small>' +
          labels[j] +
          "</small>" +
          x +
          "</b>",
      )
      .join("") +
    "</div>"
  );
}
function list(map) {
  return keys
    .map(
      (k, i) =>
        '<div class="list" style="' +
        color(i) +
        '">' +
        who(i) +
        picks(map[k]?.picks) +
        "</div>",
    )
    .join("");
}
const pad = (n) => String(n).padStart(2, "0");
function render(d) {
  const team = (i) => d.teams[keys[i]];
  // Only public data belongs here. Never reconstruct or modify a sealed prediction.
  const validPicks = (p) =>
    p == null ||
    (Array.isArray(p) &&
      p.length === 6 &&
      p.every(
        (n, j) =>
          typeof n === "string" &&
          /^\d+$/.test(n) &&
          n.length === [6, 3, 3, 3, 3, 2][j],
      ));
  const count = (n) => Number.isSafeInteger(n) && n >= 0;
  if (
    ![d.round, d.season, d.total, d.completed].every(count) ||
    d.total > 100 ||
    !validPicks(d.results) ||
    !keys.every((k) => {
      const t = d.teams[k];
      return (
        validPicks(t.picks) &&
        t.stats.length === 4 &&
        [t.points, t.hits, ...t.stats].every(count)
      );
    })
  )
    throw Error("Invalid league data");
  $("#season").textContent =
    "ฤดูกาล " + pad(d.season) + "   •   งวดที่ " + pad(d.round);
  $("#date").innerHTML =
    "งวด " +
    esc(d.date) +
    ' <span class="status">' +
    (d.results ? "ประกาศผลแล้ว" : d.hash ? "ปิดซองแล้ว · รอผล" : "รอปิดซอง") +
    "</span>";
  function tick() {
    const t = Math.ceil((Date.parse(d.deadline) - Date.now()) / 1000);
    if (d.results) {
      $("#timer").innerHTML = '<a href="#result">ดูผลรางวัล ↓</a>';
      return;
    }
    if (!(t > 0)) {
      $("#timer").textContent = "รออัปเดตผลรางวัล";
      return;
    }
    $("#timer").innerHTML = [
      Math.floor(t / 86400),
      Math.floor(t / 3600) % 24,
      Math.floor(t / 60) % 60,
      t % 60,
    ]
      .map(
        (n, i) =>
          "<span>" +
          pad(n) +
          "<small>" +
          ["วัน", "ชั่วโมง", "นาที", "วินาที"][i] +
          "</small></span>",
      )
      .join(":");
    setTimeout(tick, 1000);
  }
  $("#timer").title = "นับถอยหลังตามเวลาไทย " + d.deadline.slice(11, 16) + " น.";
  tick();
  $("#cast").innerHTML = teams
    .map(
      ([key, name, alias], i) =>
        '<button class="actor" style="' +
        color(i) +
        ";--delay:-" +
        i * 0.84 +
        's" aria-label="เปิดซอง ' +
        name +
        '"><span class="portrait">' +
        image(i) +
        '</span><span class="label">' +
        name +
        "<small>" +
        alias +
        "</small></span></button>",
    )
    .join("");
  const actors = [...document.querySelectorAll(".actor")];
  function mark() {
    actors.forEach((el, i) => (el.dataset.fav = fav === i));
    $("#choose").innerHTML =
      icon("heart") + (fav < 0 ? "เลือกทีมเชียร์" : "เชียร์" + teams[fav][1]);
  }
  function save(i) {
    fav = fav === i ? -1 : i;
    try {
      localStorage.setItem("fourbrains-fav", keys[fav] || "");
    } catch {}
    mark();
    tone();
  }
  mark();
  $("#choose").onclick = () => {
    show(
      "<h2>เลือกทีมเชียร์</h2><small>จำทีมโปรดในอุปกรณ์นี้ · แตะทีมเดิมเพื่อยกเลิก</small>" +
        teams
          .map(
            (t, i) =>
              '<button class="option">' +
              who(i) +
              "<b>" +
              (fav === i ? "♥" : "♡") +
              "</b></button>",
          )
          .join(""),
    );
    content.querySelectorAll("button").forEach(
      (b, i) =>
        (b.onclick = () => {
          save(i);
          modal.close();
        }),
    );
  };
  function profile(i) {
    const t = team(i),
      quotes = teams[i][4].split("|");
    const mood = d.winners?.includes(keys[i])
      ? "ขอบคุณที่เชียร์กัน งวดนี้ฉลองได้เลย!"
      : d.results && d.winners?.length
        ? "งวดหน้ามาลุ้นกันใหม่นะ"
        : quotes[Math.floor(Math.random() * quotes.length)];
    show(
      image(i) +
        '<h2 style="color:var(--c)">' +
        teams[i][1] +
        "</h2><p>“" +
        mood +
        "”</p>" +
        picks(t.picks) +
        "<p>" +
        esc(d.date) +
        " · " +
        t.points +
        " แต้มสะสม · ถูก " +
        t.hits +
        ' ชุด</p><div class="actions"><button id="support" class="gold">' +
        (fav === i ? "♥ เชียร์อยู่ · ยกเลิก" : "เชียร์ทีมนี้") +
        '</button><button id="download">บันทึกภาพทีม</button></div>',
      i,
    );
    $("#support").onclick = () => {
      save(i);
      $("#support").textContent = fav === i ? "♥ เชียร์อยู่ · ยกเลิก" : "เชียร์ทีมนี้";
    };
    $("#download").onclick = async () => {
      try {
        const c = document.createElement("canvas");
        c.width = 1080;
        c.height = 1080;
        const a = c.getContext("2d"),
          bg = new Image();
        bg.src = getComputedStyle($(".sky")).backgroundImage.slice(5, -2);
        await Promise.all([bg.decode(), document.fonts.ready]);
        a.drawImage(bg, -540, 0, 2160, 1080);
        a.textAlign = "center";
        a.fillStyle = "#fff";
        a.shadowColor = "#06071a";
        a.shadowBlur = 15;
        a.font = "800 58px Thai,Arial";
        a.fillText("4 สมองลองดวง • หวยใครแม่น", 540, 115);
        a.drawImage(actors[i].querySelector("img"), 250, 165, 580, 580);
        a.fillStyle = teams[i][3];
        a.font = "900 75px Thai,Arial";
        a.fillText(teams[i][1], 540, 845);
        a.fillStyle = "#fff";
        a.font = "600 39px Thai,Arial";
        a.fillText(
          d.date + "  •  " + t.points + " แต้มสะสม  •  ถูก " + t.hits + " ชุด",
          540,
          935,
        );
        a.font = "500 27px Thai,Arial";
        a.fillText("เพื่อความบันเทิงเท่านั้น", 540, 1020);
        const link = document.createElement("a");
        link.href = c.toDataURL();
        link.download = keys[i] + ".png";
        link.click();
      } catch {
        if ($("#download"))
          $("#download").textContent = "บันทึกไม่ได้ ลองเปิดในเบราว์เซอร์";
      }
    };
  }
  function open(i) {
    tone();
    const finish = () =>
      i === undefined
        ? show(
            "<h2>คำทายทุกสำนัก</h2><small>งวด " +
              esc(d.date) +
              "</small>" +
              list(d.teams),
          )
        : profile(i);
    if (still) return finish();
    show('<div class="mail">' + icon("mail") + "</div><button>ข้าม</button>", i);
    content.querySelector("button").onclick = finish;
    reveal = setTimeout(finish, 720);
  }
  actors.forEach((el, i) => (el.onclick = () => open(i)));
  $("#openAll").innerHTML = icon("mail") + "เปิดซองทุกสำนัก";
  $("#openAll").onclick = () => open();
  $("#seal").hidden = !d.hash;
  $("#seal p").textContent = d.sealed;
  $("#seal code").textContent = d.hash;
  $("#rules").textContent = d.rules;
  $("#seal summary").title = "ข้อมูลที่เผยแพร่แล้ว";
  $("#board").setAttribute("aria-label", "อันดับสี่สำนัก เทียบกับเจ้าดวงดี");
  $("#progress").textContent =
    "จบแล้ว " + d.completed + " / " + d.total + " งวด";
  $("#track").innerHTML = Array.from(
    { length: d.total },
    (_, i) => '<i class="' + (i < d.completed ? "done" : "") + '"></i>',
  ).join("");
  const compare = (i, j) =>
    team(j).points - team(i).points || team(j).hits - team(i).hits;
  const order = [0, 1, 2, 3].sort(compare);
  const rank = (i) =>
    i === 4 || !d.completed
      ? "–"
      : 1 + order.findIndex((j) => compare(i, j) === 0);
  if (d.results) {
    $("#result").innerHTML = "<h2>ผลรางวัล</h2>" + picks(d.results);
    if (!still && d.winners?.length)
      for (let j = 0; j < 42; j++) {
        const e = document.createElement("i");
        e.style =
          "position:fixed;top:-15px;width:8px;height:13px;z-index:12;pointer-events:none;left:" +
          Math.random() * 100 +
          "%;background:" +
          teams[j % 5][3];
        document.body.append(e);
        e.animate(
          [
            { transform: "none" },
            { transform: "translateY(105vh) rotate(630deg)" },
          ],
          { duration: 2500 + Math.random() * 1600, delay: j * 35 },
        ).onfinish = () => e.remove();
      }
  }
  if (d.completed)
    $("#podium").innerHTML = order
      .map(
        (i) =>
          '<div style="' +
          color(i) +
          ";--rank:" +
          rank(i) +
          '">' +
          image(i) +
          "<strong>อันดับ " +
          rank(i) +
          "</strong><br>" +
          teams[i][1] +
          "</div>",
      )
      .join("");
  $("#board").innerHTML =
    '<div class="line"><span>อันดับ</span><span>สำนัก</span><span>ถูก (ชุด)</span><span>แต้ม</span></div>' +
    [...order, 4]
      .map(
        (i) =>
          '<button class="rowbtn" data-i="' +
          i +
          '"><span>' +
          rank(i) +
          "</span>" +
          who(i) +
          "<span>" +
          team(i).hits +
          "</span><b>" +
          team(i).points +
          "</b></button>",
      )
      .join("");
  document
    .querySelectorAll(".rowbtn")
    .forEach((b) => (b.onclick = () => profile(+b.dataset.i)));
  let pair = [0, 1];
  function duel(side) {
    $("#duel").innerHTML = pair
      .map(
        (i, j) =>
          '<div style="' +
          color(i) +
          '">' +
          image(i) +
          '<select aria-label="ทีม' +
          (j ? "ขวา" : "ซ้าย") +
          '">' +
          teams
            .map(
              (t, k) =>
                '<option value="' +
                k +
                '" ' +
                (k === i ? "selected" : "") +
                ">" +
                t[1] +
                "</option>",
            )
            .join("") +
          "</select></div>",
      )
      .join("<strong>VS</strong>");
    const selects = document.querySelectorAll("#duel select");
    selects.forEach(
      (s, j) =>
        (s.onchange = () => {
          if (+s.value === pair[1 - j]) pair[1 - j] = pair[j];
          pair[j] = +s.value;
          duel(j);
          tone();
        }),
    );
    if (side !== undefined) selects[side].focus({ preventScroll: true });
    const canShowWins = pair.every((i) => Number.isSafeInteger(team(i).wins));
    const values = pair.map((i) => [
      team(i).points,
      team(i).hits,
      ...team(i).stats,
      ...(canShowWins ? [team(i).wins] : []),
    ]);
    $("#stats").innerHTML =
      [
        "คะแนนสะสม",
        "ถูกทั้งหมด (ชุด)",
        ...labels,
        ...(canShowWins ? ["ชนะ (งวด)"] : []),
      ]
        .map((l, j) => {
          const [a, b] = values.map((v) => v[j]);
          return (
            '<div class="stat"><b class="' +
            (a > b ? "win" : "") +
            '">' +
            a +
            "</b>" +
            l +
            '<b class="' +
            (b > a ? "win" : "") +
            '">' +
            b +
            "</b></div>"
          );
        })
        .join("") + (!d.completed ? "<small>รอผลการแข่งขันงวดแรก</small>" : "");
  }
  duel();
  const criteria = [
    "คะแนนสะสมสูงสุดเมื่อครบฤดูกาล",
    "ทายรางวัลที่ 1 ถูกมากที่สุด",
    "ทายเลขสามตัวถูกมากที่สุด",
    "ทายเลขท้ายสองตัวถูกมากที่สุด",
    "ชนะเครื่องสุ่มมากงวดที่สุด",
    "อันดับสุดท้ายเมื่อครบฤดูกาล",
  ];
  $("#cups").innerHTML = d.awards
    .map(
      (a, i) =>
        '<button class="' +
        (/^(รอ|ยัง)/.test(a.status) ? "pending" : "") +
        '"><img style="--h:' +
        i * 53 +
        'deg" src="assets/cup.webp" alt="">' +
        esc(a.name) +
        "<small>" +
        esc(a.status) +
        "</small></button>",
    )
    .join("");
  document
    .querySelectorAll("#cups button")
    .forEach(
      (b, i) =>
        (b.onclick = () =>
          show(
            '<img class="prize" style="--h:' +
              i * 53 +
              'deg" src="assets/cup.webp" alt=""><h2>' +
              esc(d.awards[i].name) +
              "</h2><p>" +
              criteria[i] +
              "</p>" +
              esc(d.awards[i].status),
          )),
    );
  function page(i) {
    const h = d.history[i];
    $("#book").innerHTML = h
      ? '<div class="page"><h3>' +
        esc(h.date) +
        "</h3>ผลรางวัล" +
        picks(h.results) +
        list(h.teams) +
        '</div><div class="actions"><button ' +
        (!i ? "disabled" : "") +
        ">ใหม่กว่า</button><button " +
        (i === d.history.length - 1 ? "disabled" : "") +
        ">เก่ากว่า</button></div>"
      : "ยังไม่มีงวดก่อนหน้า";
    $("#book")
      .querySelectorAll("button")
      .forEach((b, j) => (b.onclick = () => page(i + (j ? 1 : -1))));
  }
  page(0);
  active();
}
(window.previewData
  ? Promise.resolve(window.previewData)
  : fetch("data/league.json", { cache: "no-cache" }).then((r) => r.json())
)
  .then(render)
  .catch((e) => {
    console.error(e);
    $("#date").textContent = "โหลดข้อมูลไม่สำเร็จ กรุณาเปิดหน้าเว็บอีกครั้ง";
    $(".actions").hidden = true;
  });
