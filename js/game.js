const $ = (s) => document.querySelector(s),
  app = $("#app"),
  colors = ["#b94d38", "#84904e", "#e9b34f", "#7c94b2", "#ad86b1", "#eba18c"],
  cn = ["красный", "зелёный", "жёлтый", "синий", "сиреневый", "розовый"],
  names = ["Маруся", "Соня", "Варя", "Тася", "Дуняша", "Полина"],
  titles = [
    "Переполох в мастерской",
    "Семейное воссоединение",
    "Мастерская размеров",
  ];
const rand = (n) => Math.floor(Math.random() * n),
  shuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      let j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  read = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  save = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  };
const scriptUrl = document.currentScript.src;
const localMode = location.protocol === "file:";
const route = new URLSearchParams(
  localMode ? location.hash.slice(1) : location.search,
);
let params = route,
  session = read("mh-session", null);
try {
  if (params.has("s")) session = JSON.parse(params.get("s"));
} catch {}
const link = (p, extra = {}) =>
  (localMode
    ? new URL("../index.html", scriptUrl).href + "#"
    : new URL(
        p === "index" ? "../index.html" : "../pages/" + p + ".html",
        scriptUrl,
      ).href + "?") +
  new URLSearchParams({
    ...(localMode ? { page: p } : {}),
    ...extra,
    ...(session ? { s: JSON.stringify(session) } : {}),
  });
const go = (p, e) => {
  const destination = new URL(link(p, e), location.href);
  if (destination.href === location.href) location.reload();
  else location.href = destination.href;
};
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
let uid = 0;
function doll(d = {}, open = false) {
  let c = colors[d.c ?? 0],
    id = "d" + uid++,
    grandma = d.grandma,
    hair = grandma
      ? "#d9d2c6"
      : ["#79472e", "#b16b38", "#51362b"][d.n % 3 || 0];
  let flower = (x, y, r) =>
    `<g transform="translate(${x} ${y}) scale(${r})">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cy="-8" rx="4" ry="7" fill="#fff0c8" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#e8a840"/></g>`;
  let vine = (x, y, a = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${a})" fill="#e9cb83"><path d="M0 0Q-9 -13 0 -22Q8 -13 0 0M0 -5Q-15 -4 -13 -14Q-4 -15 0 -5M0 -10Q14 -9 12 -19Q4 -19 0 -10"/></g>`;
  let top = `<path d="M20 104 C8 78 15 29 38 13 Q60 -2 82 13 C105 29 112 78 100 104 Q60 120 20 104" fill="${c}" stroke="#794b36" stroke-width="1.5"/><path d="M24 51 Q25 10 60 10 Q95 10 96 51" fill="none" stroke="#f6d49b" stroke-width="2"/><ellipse cx="60" cy="54" rx="32" ry="35" fill="#f9d8ad" stroke="#f4c38c" stroke-width="2"/><path d="M29 50 Q26 15 60 19 Q94 15 91 50 Q73 45 60 31 Q47 45 29 50" fill="${hair}"/><path d="M34 45 Q48 42 60 26 M65 28 Q78 43 86 44" stroke="#fff" opacity=".25" fill="none" stroke-width="2"/>${grandma ? '<g fill="none" stroke="#ad7c35" stroke-width="2"><circle cx="47" cy="55" r="12"/><circle cx="73" cy="55" r="12"/><path d="M59 55h2"/></g>' : ""}<path d="M40 46 Q47 42 53 46 M67 46 Q73 42 80 46" stroke="${hair}" stroke-width="1.8" fill="none" stroke-linecap="round"/><g class="eyes" fill="#4c3226"><ellipse cx="47" cy="55" rx="4.5" ry="6"/><ellipse cx="73" cy="55" rx="4.5" ry="6"/></g><g fill="white"><circle cx="48" cy="53" r="1.2"/><circle cx="74" cy="53" r="1.2"/></g><g fill="#e99a87" opacity=".75"><ellipse cx="38" cy="67" rx="7" ry="4"/><ellipse cx="82" cy="67" rx="7" ry="4"/></g><g fill="#a9694d" opacity=".65"><circle cx="39" cy="63" r=".9"/><circle cx="43" cy="65" r=".9"/><circle cx="77" cy="65" r=".9"/><circle cx="81" cy="63" r=".9"/></g><path d="M58 62 Q60 65 63 63" stroke="#c58b68" fill="none" stroke-linecap="round"/><path d="M53 70 Q60 79 67 70" fill="none" stroke="#a34e40" stroke-width="2.5" stroke-linecap="round"/><path d="M21 77 Q39 94 60 90 Q81 94 99 77 L99 103 Q60 116 21 103Z" fill="${c}" stroke="#794b36"/><path d="M60 91 Q32 80 35 100 Q39 114 60 96 Q81 114 85 100 Q88 80 60 91" fill="${c}" stroke="#f5d6a0" stroke-width="1.4"/><circle cx="60" cy="94" r="6" fill="#e6a64c"/>${vine(24, 62, -15)}${vine(96, 62, 15)}${flower(25, 32, 0.48)}${flower(96, 37, 0.45)}${flower(20, 68, 0.4)}${flower(100, 69, 0.4)}`;
  let bottom = `<path d="M20 104 C8 122 1 153 9 179 Q60 200 111 179 C119 153 112 122 100 104 Q60 116 20 104" fill="${c}" stroke="#794b36" stroke-width="1.5"/><path d="M18 117 Q30 108 39 124 L30 151 Q15 154 12 143Z M102 117 Q90 108 81 124 L90 151 Q105 154 108 143Z" fill="#f5dfb9" stroke="#b98a60"/><path d="M32 112 Q60 123 88 112 L99 164 Q60 188 21 164Z" fill="#fff0d0" stroke="#d3a777"/><path d="M23 164 Q60 183 97 164" fill="none" stroke="#c68d64" stroke-dasharray="3 3" stroke-width="3"/><path d="M60 164 V128 M60 154 Q35 155 37 139 Q52 138 60 154 M60 148 Q84 148 83 133 Q68 132 60 148" fill="#83914f" stroke="#83914f"/>${d.n % 3 === 1 ? `<g fill="#b94d38"><circle cx="53" cy="136" r="6"/><circle cx="67" cy="136" r="6"/><circle cx="60" cy="145" r="6"/></g>` : d.n % 3 === 2 ? `<path d="M60 122l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="#e9b34f"/>` : flower(60, 133, 1.1)}<g fill="#f6d9ae">${[29, 39, 49, 60, 71, 81, 91].map((x, i) => `<circle cx="${x}" cy="${174 + Math.sin((i * Math.PI) / 6) * 8}" r="2"/>`).join("")}</g>${vine(15, 169, -20)}${vine(105, 169, 20)}${flower(38, 153, 0.5)}${flower(82, 153, 0.5)}<path d="M14 176 Q60 194 106 176" fill="none" stroke="#f6d29b" stroke-width="2"/>`;
  return `<svg class="matryoshka" viewBox="0 ${open ? -65 : 0} 120 ${open ? 265 : 200}" aria-hidden="true"><defs><linearGradient id="${id}"><stop stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#492713" stop-opacity=".15"/></linearGradient></defs><ellipse cx="60" cy="190" rx="48" ry="6" fill="#6e4225" opacity=".18"/>${bottom}<path d="M20 104 C8 122 1 153 9 179 Q60 200 111 179 C119 153 112 122 100 104" fill="url(#${id})" pointer-events="none"/>${open ? '<ellipse cx="60" cy="106" rx="40" ry="11" fill="#75482d" stroke="#e7bd87" stroke-width="4"/>' : ""}<g class="doll-top ${open ? "lifted" : ""}" transform="translate(0 ${open ? -65 : 0})">${top}${open ? '<ellipse cx="60" cy="104" rx="40" ry="10" fill="#75482d" stroke="#e7bd87" stroke-width="3"/>' : ""}</g></svg>`;
}
const page =
  localMode && route.has("page")
    ? route.get("page") + ".html"
    : location.pathname.split("/").pop() || "index.html";
if (localMode) window.addEventListener("hashchange", () => location.reload());
function home() {
  app.innerHTML = `<section class="hero paper home-hero"><div class="art">${doll({ grandma: true, c: 0 })}<h2>Бабушка Матрёна</h2><p>«Ох, ярмарка уже скоро! Поможешь мне собрать красавиц?»</p></div><div class="stack home-menu"><div class="chapter">❧ МАЛЕНЬКАЯ СКАЗОЧНАЯ МАСТЕРСКАЯ ❧</div><h1>Матрёшкины<br>хлопоты</h1><form id="login"><label>Как тебя зовут?<input required maxlength="30" id="name" placeholder="Введи имя"></label><button>Начать игру →</button></form><button class="secondary" id="rules">Правила игры</button><a href="results.html">★ Рейтинг помощников</a><a href="demo.html">⚙ Режим проверки</a><div id="help"></div></div></section>`;
  $("#login").onsubmit = (e) => {
    e.preventDefault();
    let name = $("#name").value.trim();
    if (!name) return;
    session = {
      name,
      unlocked: 1,
      scores: [0, 0, 0],
      done: [false, false, false],
      id: Date.now(),
    };
    save("mh-session", session);
    go("levels");
  };
  $("#rules").onclick = () =>
    ($("#help").textContent =
      "Выполни минимум 4 из 5 заказов на каждом уровне, набери проходной балл и успей до конца времени. Правила управления всегда рядом с игровым полем.");
}
function map(demo) {
  app.innerHTML = `<h1>${demo ? "Панель проверки" : "Карта мастерской"}</h1><p>${demo ? "Все уровни доступны. Результаты не сохраняются в рейтинг." : session ? "Помощник: " + esc(session.name) : "Сначала введи имя на главной странице."}</p><div class="cards">${titles.map((t, i) => `<section class="paper">${doll({ c: i + 1 }, i === 1)}<div class="chapter">МАСТЕРСКАЯ · 0${i + 1}</div><h2>${i + 1}. ${t}</h2><button data-level="${i + 1}" ${!demo && (!session || session.unlocked < i + 1) ? "disabled" : ""}>${!demo && (!session || session.unlocked < i + 1) ? "🔒 Закрыт" : "Играть →"}</button></section>`).join("")}</div>`;
  document
    .querySelectorAll("[data-level]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          go("game", { level: b.dataset.level, demo: demo ? 1 : 0 })),
    );
}
function results() {
  let rows = read("mh-rating", []).sort((a, b) => b.score - a.score);
  app.innerHTML = `<section class="paper"><div class="chapter">❧ ЯРМАРКА МАСТЕРСКОЙ ❧</div><h1>${session?.done.every(Boolean) ? "Ярмарка открыта!" : "Рейтинг помощников"}</h1>${session?.done.every(Boolean) ? `<div class="celebration">${[0, 1, 2, 3, 4, 5].map((c, i) => doll({ c, n: i })).join("")}</div><p>Все три мастерские готовы! Матрёна благодарит тебя за помощь.</p>` : ""}${session ? `<h2>${esc(session.name)} · ${session.scores.reduce((a, b) => a + b, 0)} баллов</h2><p>Пройдено уровней: ${session.done.filter(Boolean).length}/3</p>` : ""}<table><thead><tr><th>Место</th><th>Имя</th><th>Баллы</th><th>Уровни</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${session && r.id === session.id ? "current-player" : ""}"><td>${i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}</td><td>${esc(r.name)}</td><td>${r.score}</td><td>${r.levels}/3</td></tr>`).join("") || '<tr><td colspan="4">Пока нет результатов.</td></tr>'}</tbody></table><div class="footer"><button id="new-game">Новая игра</button></div></section>`;
  $("#new-game").onclick = () => {
    session = null;
    save("mh-session", null);
    go("index");
  };
}
function game() {
  let L = Number(params.get("level")) || 1,
    D = params.get("demo") === "1";
  if (L < 1 || L > 3 || (!D && (!session || session.unlocked < L))) {
    go("levels");
    return;
  }
  let credited = new Set(),
    q = 0,
    score = 0,
    completed = 0,
    time = [90, 150, 150][L - 1],
    paused = false,
    ended = false,
    items = [],
    picked = [],
    chain = [],
    outer = null,
    opened = false,
    selected = 0,
    slots = [],
    targets = [],
    drag = null,
    raf = 0,
    last = 0,
    award = [100, 150, 200][L - 1],
    pen = [10, 15, 20][L - 1],
    minimum = award * 3;
  app.innerHTML = `${D ? '<div class="demo">Режим проверки · результаты не учитываются <button id="prev">←</button> <button id="next">→</button> <button id="regen">Новый вариант</button> <button id="expire">Истечение времени</button> <a href="demo.html">Все уровни</a></div>' : ""}<div class="hud paper"><h2>${L}. ${titles[L - 1]}</h2><b id="timer"></b><b id="score"></b><b id="count"></b><button id="pause" class="secondary">Пауза</button></div><div class="layout"><aside class="paper"><h3>Карточка заказа</h3><p id="task"></p><hr><h3>Как играть</h3><p>${["Дважды щёлкни по каждой подходящей матрёшке. Имя и размер видны на бирочке.", "Поставь фигурки точно в подписанные ячейки. Открывай любую кнопкой. Вкладывай любую подходящую закрытую фигурку в открытую большую. Пропуск размера допустим, но для готового заказа нужны все размеры подряд. Если внутри уже есть фигурка, используй кнопку «Достать», чтобы перестроить комплект. За неверную ячейку или вложение — штраф. Закрой полный комплект для завершения.", "ЛКМ — увеличить, ПКМ — уменьшить. Стрелки ← → выбирают фигурку, ↑ ↓ меняют размер. Перетащи фигурки на полку от меньшей к большей. Enter — проверить."][L - 1]}</p><p>Заказ: +${award} · ошибка: −${pen}</p><p>Для успеха: 4 заказа и ${minimum} баллов.</p><div class="mentor">${doll({ grandma: true, c: 0 })}<div class="notice" id="notice">Матрёна: За работу!</div></div><div class="progress"><i id="progress"></i></div></aside><section><div class="field" id="field"></div><div class="shelf" id="shelf">Полочка выполненных заказов</div></section></div><div class="footer"><button class="secondary" id="finish">Завершить уровень</button><button class="secondary" id="retry">Начать уровень заново</button></div>`;
  let field = $("#field");
  field.dataset.level = L;
  function fitField() {
    if (innerWidth <= 760) return;
    const footer = $(".footer");
    const shelf = $("#shelf");
    const available =
      innerHeight -
      field.getBoundingClientRect().top -
      shelf.offsetHeight -
      footer.offsetHeight -
      25;
    field.style.setProperty("--play-height", Math.max(300, available) + "px");
    $(".layout").style.setProperty(
      "--play-height",
      Math.max(300, available) + "px",
    );
  }
  window.addEventListener("resize", () => {
    if (!ended && !drag) {
      fitField();
      render();
    }
  });
  function hud() {
    $("#timer").textContent =
      "◷ " + Math.floor(time / 60) + ":" + String(time % 60).padStart(2, "0");
    $("#score").textContent = "★ " + score;
    $("#count").textContent =
      "Заказ: " + Math.min(q + 1, 5) + "/5 · готово: " + completed;
    $("#progress").style.width = completed * 20 + "%";
  }
  function say(s) {
    $("#notice").textContent = "Матрёна: " + s;
    $("#notice").animate?.([{ opacity: 0.4 }, { opacity: 1 }], {
      duration: 250,
    });
  }
  function bad(el) {
    score = Math.max(0, score - pen);
    hud();
    say(
      ["Ой, не совсем так!", "Попробуй ещё раз!", "Проверь записку, дружок!"][
        rand(3)
      ] +
        " −" +
        pen,
    );
    if (el) {
      el.classList.add("bad");
      setTimeout(() => el.classList.remove("bad"), 500);
    }
  }
  function done() {
    if (!credited.has(q)) {
      credited.add(q);
      score += award;
      completed++;
    }
    hud();
    say(
      [
        "Ай да молодец!",
        "Красота какая!",
        "Вот это ловкость!",
        "Заказ готов, умница!",
      ][rand(4)] +
        " +" +
        award,
    );
    q++;
    if (q >= 5) {
      finish();
      return;
    }
    generate();
  }
  function make(c = rand(6), n = rand(6), s = 1 + rand(5)) {
    return { c, n, s, id: uid++ };
  }
  function generate() {
    drag = null;
    items = [];
    picked = [];
    chain = [];
    outer = null;
    opened = false;
    slots = [];
    selected = 0;
    field.innerHTML = "";
    let c = rand(6),
      n = rand(6);
    if (L === 1) {
      let mode = Math.min(q, 3),
        size = q === 4 ? 4 + rand(2) : 1 + rand(2),
        match = (d) =>
          mode === 0
            ? d.c === c
            : mode === 1
              ? d.n === n
              : d.c === c && d.n === n && (mode !== 3 || d.s === size);
      let total = 2 + rand(2);
      for (let i = 0; i < total; i++) {
        let d = make();
        if (mode !== 1) d.c = c;
        if (mode !== 0) d.n = n;
        if (mode === 3) d.s = size;
        items.push(d);
      }
      while (items.length < 8 + q) {
        let d = make();
        if (!match(d)) items.push(d);
      }
      items.forEach((d) => (d.match = match(d)));
      $("#task").textContent =
        (mode === 0
          ? "Найди всех: цвет платочка — " + cn[c]
          : mode === 1
            ? "Найди всех по имени " + names[n]
            : "Найди всех по имени " +
              names[n] +
              ", цвет — " +
              cn[c] +
              (mode === 3 ? ", размер — " + size : "")) +
        ". Всего: " +
        total;
      shuffle(items);
    } else if (L === 2) {
      let count = [3, 3, 4, 4, 5][q];
      let palette = shuffle([0, 1, 2, 3, 4, 5]);
      targets = Array.from({ length: count }, (_, i) =>
        make(
          q === 0 ? c : q === 1 ? palette[Math.min(i, 1)] : palette[i],
          rand(6),
          i + 1,
        ),
      );
      items = targets.map((d) => ({ ...d }));
      for (let i = 0; i < 2 + q; i++) {
        let d = make(rand(6), rand(6), 1 + rand(count));
        if (
          targets.some(
            (t) => t.s === d.s && t.c === d.c && (q < 3 || t.n === d.n),
          )
        )
          d.c = (d.c + 1) % 6;
        items.push(d);
      }
      shuffle(items);
      $("#task").innerHTML =
        'Собери комплект от меньшей к большей:<ol class="recipe">' +
        targets
          .map(
            (t) =>
              `<li><i style="background:${colors[t.c]}"></i>${cn[t.c]}${q >= 3 ? " · " + names[t.n] : ""} · ${t.s}</li>`,
          )
          .join("") +
        "</ol>";
    } else {
      let count = [3, 4, 5, 5, 5][q];
      let sizes = shuffle(Array.from({ length: count }, (_, i) => i + 1));
      items = shuffle(
        sizes.map((s, i) => ({ ...make(rand(6), i, 3), target: s })),
      );
      targets = items.map((d) => d.target);
      slots = Array(count).fill(null);
      let order = [...items].sort((a, b) => a.target - b.target),
        nm = (i) => names[order[i].n];
      let clues =
        q < 3
          ? []
          : q === 3
            ? [
                nm(0) + " — самая маленькая.",
                nm(1) + " на один размер больше " + nm(0) + ".",
                nm(2) + " имеет размер 3.",
                nm(4) + " — самая большая.",
              ]
            : [
                nm(0) + " — самая маленькая.",
                nm(2) + " на два размера больше, чем " + nm(0) + ".",
                nm(4) + " — самая большая.",
                nm(3) + " на один размер меньше, чем " + nm(4) + ".",
              ];
      $("#task").innerHTML =
        (q < 3
          ? items.map((d) => names[d.n] + " — " + d.target).join("<br>")
          : "Все размеры различны (1–5).<ul>" +
            clues.map((t) => "<li>" + t + "</li>").join("") +
            "</ul>") + "<br>Расставь по возрастанию.";
    }
    render();
    hud();
  }
  function renderAssembly() {
    field.innerHTML = "";
    const W = field.clientWidth;
    const H = field.clientHeight;
    const compact = innerWidth > 760;
    const unit = Math.min(
      9,
      (W - 44) / 5 / 8,
      compact
        ? Math.max(
            3,
            Math.min((H * 0.63 - 100) / 17.67, (H * 0.37 - 35) / 13.34),
          )
        : 9,
      compact ? (W - 50) / items.length / 8 : 9,
    );
    const width = (d) => unit * (3 + d.s);
    const attach = (el, d) => {
      el.onpointerdown = (e) => {
        if (paused || ended || e.button !== 0 || e.target.closest("button"))
          return;
        selected = items.indexOf(d);
        drag = { d, el, x: e.clientX, y: e.clientY, moved: false };
        el.setPointerCapture(e.pointerId);
      };
    };
    const draw = (d, assembled) => {
      const el = document.createElement("div");
      el.className = "assembly-doll";
      el.style.setProperty("--dw", width(d) + "px");
      el.innerHTML = `<div class="assembly-art ${d.open ? "is-open" : ""}">${doll(d, !!d.open)}${d.open && d.inside ? `<div class="assembly-inside">${doll(d.inside)}</div>` : ""}</div><span>${names[d.n]} · ${d.s}</span>`;
      if (assembled) {
        el.dataset.assemblyId = d.id;
        const b = document.createElement("button");
        b.className = "assembly-toggle";
        b.textContent = d.open ? "Закрыть" : "Открыть";
        b.onclick = () => toggleAssembly(d);
        el.append(b);
        if (d.inside) {
          const info = document.createElement("span");
          const sizes = [];
          for (let inner = d.inside; inner; inner = inner.inside)
            sizes.push(inner.s);
          info.className =
            "assembly-content" +
            (sizes.some((size, i) => size !== d.s - i - 1) ? " has-gap" : "");
          info.textContent = "Внутри: " + sizes.join(" → ");
          el.append(info);
        }
        if (d.open && d.inside) {
          const take = document.createElement("button");
          take.className = "assembly-toggle";
          take.textContent = "Достать";
          take.onclick = () => {
            if (paused || ended) return;
            const inner = d.inside;
            d.inside = null;
            inner.hidden = false;
            inner.inZone = true;
            say("Можно перестроить комплект без штрафа.");
            render();
          };
          el.append(take);
        }
      }
      attach(el, d);
      return el;
    };
    const pool = document.createElement("div");
    pool.className = "assembly-pool";
    if (compact)
      pool.style.gridTemplateColumns = `repeat(${items.length}, minmax(0, 1fr))`;
    items
      .filter((d) => !d.inZone && !d.hidden)
      .forEach((d) => pool.append(draw(d, false)));
    field.append(pool);
    const z = document.createElement("div");
    z.className = "zone assembly-zone";
    z.innerHTML = `<strong>Зона сборки · ${items.filter((d) => d.inZone || d.hidden).length}/${targets.length}</strong><div class="assembly-row"></div>`;
    const row = z.querySelector(".assembly-row");
    targets.forEach((t) => {
      const cell = document.createElement("div");
      cell.className = "assembly-cell";
      cell.dataset.size = t.s;
      const d = items.find((d) => d.inZone && !d.hidden && d.s === t.s);
      if (d) cell.append(draw(d, true));
      else
        cell.innerHTML = `<span class="assembly-empty">${items.some((d) => d.hidden && d.s === t.s) ? "Внутри" : "Размер " + t.s}</span>`;
      cell.insertAdjacentHTML(
        "beforeend",
        `<div class="assembly-label"><i style="background:${colors[t.c]}"></i>${t.s} · ${cn[t.c]}${q >= 3 ? "<br>" + names[t.n] : ""}</div>`,
      );
      row.append(cell);
    });
    field.append(z);
  }
  function toggleAssembly(d) {
    if (paused || ended || !d || !d.inZone || d.hidden) return;
    d.open = !d.open;
    if (!d.open && d.s === targets.length && assemblyComplete(d)) {
      $("#shelf").insertAdjacentHTML("beforeend", doll(d));
      done();
      return;
    }
    if (!d.open && d.s === targets.length)
      say(
        "Комплект пока неполный. Проверь все размеры внутри. Закрытие без штрафа.",
      );
    render();
  }
  function assemblyComplete(d) {
    for (let size = targets.length; size >= 1; size--) {
      const t = targets[size - 1];
      if (
        !d ||
        d.s !== size ||
        d.c !== t.c ||
        (q >= 3 && d.n !== t.n) ||
        d.open
      )
        return false;
      d = d.inside;
    }
    return !d;
  }
  function assemblyHit(x, y, exclude) {
    return [...field.querySelectorAll("[data-assembly-id]")].find((el) => {
      if (el === exclude) return false;
      const r = el.querySelector(".assembly-art").getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    });
  }
  function sizeWidth(d) {
    const cell =
      (field.clientWidth * 0.94 - (slots.length - 1) * 8) / slots.length - 14;
    const heightLimit =
      innerWidth > 760
        ? (field.clientHeight * 0.48 - 43) / ((103 * 200) / 120)
        : 1;
    return (
      (43 + d.s * 12) *
      Math.min(1, Math.max(1, cell) / 103, Math.max(0.25, heightLimit))
    );
  }
  function render() {
    fitField();
    if (L === 2) {
      renderAssembly();
      return;
    }
    field.innerHTML = "";
    let W = field.clientWidth,
      H = field.clientHeight;
    let active = items.filter(
      (d) =>
        !picked.includes(d) &&
        !chain.includes(d) &&
        d !== outer &&
        !slots.includes(d),
    );
    active.forEach((d, i) => {
      let el = document.createElement("div");
      el.className =
        "doll" + (L === 3 && items[selected] === d ? " selected" : "");
      let w = (L === 2 ? 30 : 43) + d.s * (L === 2 ? 7 : 12);
      if (L === 2) w = Math.min(w, (W - 24) / 5 - 8);
      if (L === 3) w = sizeWidth(d);
      let h = w * (L === 3 ? 200 / 120 : 1.55) + (L === 3 ? 23 : 20);
      el.style.width = w + "px";
      el.style.height = h + "px";
      let cols = Math.min(L === 1 ? 6 : 5, active.length);
      let rows = Math.ceil(active.length / cols),
        usable =
          L === 1
            ? H
            : L === 2
              ? H - 230
              : H - (innerWidth > 760 ? H * 0.48 + 15 : 235),
        cw = W / cols,
        ch = usable / rows;
      if (L !== 1) {
        w = L === 3 ? sizeWidth(d) : Math.min(w, cw - 8, (ch - 24) / 1.55);
        h = w * (L === 3 ? 200 / 120 : 1.55) + (L === 3 ? 23 : 20);
        el.style.width = w + "px";
        el.style.height = h + "px";
      }
      let x = (i % cols) * cw + (d.rx ??= Math.random()) * Math.max(0, cw - w),
        y =
          Math.floor(i / cols) * ch +
          (d.ry ??= Math.random()) * Math.max(0, ch - h);
      d.x = Math.max(0, Math.min(W - w, x));
      d.y = y;
      d.vx = (rand(2) ? 1 : -1) * (25 + q * 15);
      d.vy = (rand(2) ? 1 : -1) * (18 + q * 8);
      el.style.left = d.x + "px";
      el.style.top = d.y + "px";
      el.innerHTML = doll(d) + `<span>${names[d.n]} · ${d.s}</span>`;
      d.el = el;
      field.append(el);
      if (L === 1) {
        el.ondblclick = () => {
          if (paused || ended) return;
          if (!d.match) {
            bad(el);
            return;
          }
          picked.push(d);
          el.remove();
          $("#shelf").insertAdjacentHTML("beforeend", doll(d));
          if (items.filter((x) => x.match).every((x) => picked.includes(x)))
            done();
        };
      } else {
        el.onpointerdown = (e) => {
          if (paused || ended || e.button !== 0) return;
          selected = items.indexOf(d);
          drag = {
            d,
            el,
            x: e.clientX,
            y: e.clientY,
            ox: d.x,
            oy: d.y,
            moved: false,
          };
          el.setPointerCapture(e.pointerId);
        };
        el.oncontextmenu = (e) => {
          e.preventDefault();
          if (L === 3 && !paused) {
            selected = items.indexOf(d);
            resize(-1);
          }
        };
      }
    });
    if (L === 3) {
      let z = document.createElement("div");
      z.className = "slots";
      slots.forEach((d, i) => {
        let s = document.createElement("div");
        s.className = "slot";
        s.dataset.slot = i;
        s.innerHTML =
          (d
            ? `<div class="slot-figure" style="--figure-width:${sizeWidth(d)}px">${doll(d)}<span>${names[d.n]} · ${d.s}</span></div>`
            : "") +
          '<div class="slot-number">' +
          (i + 1) +
          "</div>";
        if (d)
          s.onclick = () => {
            if (!paused && !ended) {
              slots[i] = null;
              render();
            }
          };
        z.append(s);
      });
      field.append(z);
    }
  }
  function resize(v) {
    let d = items[selected];
    if (!d || slots.includes(d)) return;
    let old = d.s;
    d.s = Math.max(1, Math.min(5, d.s + v));
    render();
    if (old !== d.s)
      d.el
        ?.querySelector("svg")
        ?.animate(
          [
            { transform: `scale(${(43 + old * 12) / (43 + d.s * 12)})` },
            { transform: "scale(1.06)" },
            { transform: "scale(1)" },
          ],
          { duration: 260, easing: "ease-out" },
        );
  }
  field.onpointercancel = () => {
    drag = null;
    render();
  };
  field.onpointermove = (e) => {
    if (!drag) return;
    let dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
    if (drag.moved) {
      drag.el.style.zIndex = 10;
      drag.el.style.transform = `translate(${dx}px,${dy}px)`;
      if (L === 2) {
        field
          .querySelectorAll(".assembly-highlight")
          .forEach((el) => el.classList.remove("assembly-highlight"));
        const hit = assemblyHit(e.clientX, e.clientY, drag.el);
        if (hit && hit !== drag.el && hit.querySelector(".is-open"))
          hit.classList.add("assembly-highlight");
      }
    }
  };
  field.onpointerup = (e) => {
    if (!drag) return;
    if (paused) {
      drag = null;
      render();
      return;
    }
    let a = drag;
    drag = null;
    a.el.style.transform = "";
    a.el.style.zIndex = "";
    if (!a.moved) {
      if (L === 3 && !a.inner) resize(1);
      return;
    }
    let rect = field.getBoundingClientRect(),
      x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    if (L === 2) {
      const d = a.d;
      const z = field.querySelector(".assembly-zone").getBoundingClientRect();
      const hit = assemblyHit(e.clientX, e.clientY, a.el);
      const target =
        hit && items.find((t) => t.id === Number(hit.dataset.assemblyId));
      const cell = [...field.querySelectorAll(".assembly-cell")].find((el) => {
        const r = el.getBoundingClientRect();
        return (
          e.clientX >= r.left &&
          e.clientX <= r.right &&
          e.clientY >= r.top &&
          e.clientY <= r.bottom
        );
      });
      const t = targets[d.s - 1];
      const correct = t && d.c === t.c && (q < 3 || d.n === t.n);
      const duplicate = items.some(
        (v) => v !== d && v.s === d.s && (v.inZone || v.hidden),
      );
      const fail = (message) => {
        bad(a.el);
        say(message + " −" + pen);
      };
      if (target && target !== d) {
        if (
          correct &&
          !duplicate &&
          target.open &&
          !d.open &&
          !target.inside &&
          target.s > d.s
        ) {
          target.inside = d;
          d.hidden = true;
          d.inZone = false;
          say(
            target.s > d.s + 1
              ? "Вложено без штрафа. Пропущены размеры: " +
                  Array.from(
                    { length: target.s - d.s - 1 },
                    (_, i) => d.s + i + 1,
                  ).join(", ") +
                  ". Для полного заказа достань фигурку и перестрой комплект."
              : "Вложено! Можно собирать части комплекта в любом порядке.",
          );
        } else if (!correct || duplicate)
          fail("Эта фигурка не подходит к заказу.");
        else if (!target.open) fail("Сначала открой большую матрёшку.");
        else if (d.open) fail("Сначала закрой вкладываемую матрёшку.");
        else if (target.s <= d.s)
          fail("Внутрь помещается только меньшая матрёшка.");
        else fail("Внутри уже есть фигурка. Сначала достань её.");
      } else if (cell) {
        if (Number(cell.dataset.size) === d.s && correct && !duplicate) {
          d.inZone = true;
          say("Верное место!");
        } else fail("Проверь размер, цвет и подпись ячейки.");
      } else if (
        e.clientX >= z.left &&
        e.clientX <= z.right &&
        e.clientY >= z.top &&
        e.clientY <= z.bottom
      ) {
        fail("Поставь фигурку точно в нужную ячейку.");
      }
      render();
    } else if (L === 3) {
      if (
        e.clientY >= field.querySelector(".slots").getBoundingClientRect().top
      ) {
        let hit = [...field.querySelectorAll(".slot")].find((el) => {
          let r = el.getBoundingClientRect();
          return (
            e.clientX >= r.left &&
            e.clientX <= r.right &&
            e.clientY >= r.top &&
            e.clientY <= r.bottom
          );
        });
        let i = hit ? Number(hit.dataset.slot) : -1;
        if (i >= 0 && i < slots.length && !slots[i]) slots[i] = a.d;
        else bad(a.el);
      }
      render();
    }
  };
  function check() {
    if (paused || ended) return;
    if (slots.every((d, i) => d && d.s === d.target && d.s === i + 1)) {
      const order = document.createElement("div");
      order.className = "shelf-order";
      order.setAttribute("aria-label", "Выполненный заказ " + (q + 1));
      order.innerHTML = slots
        .map((d) => `<span style="--doll-size:${d.s}">${doll(d)}</span>`)
        .join("");
      $("#shelf").append(order);
      done();
    } else bad();
  }
  document.addEventListener("keydown", (e) => {
    if (paused || ended || (e.repeat && ["Space", "Enter"].includes(e.code)))
      return;
    if (e.target.closest("button, input, a")) return;
    if (
      [
        "Space",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Enter",
      ].includes(e.code)
    )
      e.preventDefault();
    if (L === 2 && e.code === "Space") {
      toggleAssembly(items[selected]);
    }
    if (L === 3) {
      if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
        selected =
          (selected + (e.code === "ArrowLeft" ? -1 : 1) + items.length) %
          items.length;
        render();
      }
      if (e.code === "ArrowUp") resize(1);
      if (e.code === "ArrowDown") resize(-1);
      if (e.code === "Enter") check();
    }
  });
  function finish() {
    if (ended) return;
    ended = true;
    clearInterval(clock);
    cancelAnimationFrame(raf);
    let pass = completed >= 4 && score >= minimum;
    if (!D) {
      session.scores[L - 1] = Math.max(session.scores[L - 1], score);
      if (pass) {
        session.done[L - 1] = true;
        session.unlocked = Math.max(session.unlocked, Math.min(3, L + 1));
      }
      save("mh-session", session);
      let r = read("mh-rating", []).filter((x) => x.id !== session.id);
      r.push({
        id: session.id,
        name: session.name,
        score: session.scores.reduce((a, b) => a + b, 0),
        levels: session.done.filter(Boolean).length,
      });
      save("mh-rating", r);
    }
    app.innerHTML = `<section class="paper hero finish-card ${pass ? "victory" : ""}"><div class="art">${doll({ grandma: true })}</div><div><h1>${pass ? "Уровень пройден!" : "Попробуем ещё?"}</h1><div class="finish-stats"><span>Заказы <b>${completed}/5</b></span><span>Баллы <b>${score}</b></span><span>Осталось <b>${time} сек.</b></span></div><p>${pass ? "Ай да молодец!" : "Для успеха нужно 4 заказа и " + minimum + " баллов."}</p><div class="stack"><button id="again">Повторить уровень</button>${pass && L < 3 ? '<button id="advance">Следующий уровень</button>' : ""}<button id="back" class="secondary">Карта мастерской</button>${!D ? '<button id="result">Финал и рейтинг</button>' : ""}</div></div></section>`;
    $("#again").onclick = () => go("game", { level: L, demo: D ? 1 : 0 });
    if ($("#advance"))
      $("#advance").onclick = () =>
        go("game", { level: L + 1, demo: D ? 1 : 0 });
    $("#back").onclick = () => go(D ? "demo" : "levels");
    if ($("#result")) $("#result").onclick = () => go("results");
  }
  $("#pause").onclick = () => {
    paused = !paused;
    $("#pause").textContent = paused ? "Продолжить" : "Пауза";
    say(paused ? "Передохнём!" : "Продолжаем!");
  };
  $("#finish").onclick = () => {
    if (confirm("Завершить уровень?")) finish();
  };
  $("#retry").onclick = () => {
    if (confirm("Начать уровень заново?"))
      go("game", { level: L, demo: D ? 1 : 0 });
  };
  if (D) {
    $("#prev").onclick = () => {
      q = Math.max(0, q - 1);
      generate();
    };
    $("#next").onclick = () => {
      q = Math.min(4, q + 1);
      generate();
    };
    $("#regen").onclick = generate;
    $("#expire").onclick = () => {
      time = 0;
      finish();
    };
  }
  if (L === 3) {
    let b = document.createElement("button");
    b.textContent = "Проверить заказ (Enter)";
    b.onclick = () => {
      if (!paused) check();
    };
    $(".footer").append(b);
  }
  generate();
  let clock = setInterval(() => {
    if (!paused && !ended) {
      time--;
      hud();
      if (time <= 0) finish();
    }
  }, 1000);
  function tick(t) {
    let dt = Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    if (!paused && L === 1) {
      items
        .filter((d) => !picked.includes(d))
        .forEach((d) => {
          let e = d.el;
          if (!e) return;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          let mx = field.clientWidth - e.offsetWidth,
            my = field.clientHeight - e.offsetHeight;
          if (d.x < 0 || d.x > mx) {
            d.vx *= -1;
            d.x = Math.max(0, Math.min(mx, d.x));
          }
          if (d.y < 0 || d.y > my) {
            d.vy *= -1;
            d.y = Math.max(0, Math.min(my, d.y));
          }
          e.style.left = d.x + "px";
          e.style.top = d.y + "px";
        });
    }
    if (!ended) raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
}
if (
  localMode &&
  !location.pathname.endsWith("/index.html") &&
  !route.has("page")
) {
  location.replace(
    link(
      page.replace(".html", ""),
      Object.fromEntries(new URLSearchParams(location.search)),
    ),
  );
} else if (page === "game.html") game();
else if (page === "levels.html") map(false);
else if (page === "demo.html") map(true);
else if (page === "results.html") results();
else home();
document.querySelectorAll('a[href$=".html"]').forEach((a) => {
  let p = a.getAttribute("href").replace(".html", "");
  a.href = link(p);
});
try {
  localStorage.setItem("mh-probe", "1");
  localStorage.removeItem("mh-probe");
} catch {
  const warning = document.createElement("p");
  warning.textContent =
    "Браузер запрещает локальное хранение. Игра доступна, но рейтинг может не сохраниться после закрытия страницы.";
  app.prepend(warning);
}
