/* InteractUp reimagined */
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  root = document.documentElement;
root.classList.add("js");
const RM = matchMedia("(prefers-reduced-motion:reduce)").matches,
  dpr = Math.min(devicePixelRatio || 1, 2);
try {
  const t = localStorage.getItem("iu-theme");
  if (t) root.dataset.theme = t;
} catch (e) {}
$("#theme").onclick = () => {
  const d = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches,
    n = d ? "light" : "dark";
  root.dataset.theme = n;
  try {
    localStorage.setItem("iu-theme", n);
  } catch (e) {}
};
const col = (v) => getComputedStyle(root).getPropertyValue(v).trim();
function size(c) {
  const r = c.getBoundingClientRect();
  c.width = r.width * dpr;
  c.height = r.height * dpr;
  return [r.width, r.height];
}

/* rotating headline word */
const W = [
  "nervous talkers",
  "first-time speakers",
  "quiet thinkers",
  "shy founders"
];
let wi = 0;
const w = $("#w");
if (!RM)
  setInterval(() => {
    w.style.opacity = 0;
    setTimeout(() => {
      wi = (wi + 1) % W.length;
      w.textContent = W[wi];
      w.style.opacity = 1;
    }, 300);
  }, 2800);

/* hero: voice ripples */
const hc = $("#hc"),
  hx = hc.getContext("2d");
let R = [],
  hw,
  hh,
  lastT = 0;
const ring = (x, y) => R.push({ x, y, r: 0, a: 0.55 });
$(".hero").addEventListener("pointermove", (e) => {
  if (e.timeStamp - lastT > 130) {
    lastT = e.timeStamp;
    const b = hc.getBoundingClientRect();
    ring(e.clientX - b.left, e.clientY - b.top);
  }
});
$(".hero").addEventListener("pointerdown", (e) => {
  const b = hc.getBoundingClientRect();
  for (let i = 0; i < 3; i++)
    setTimeout(() => ring(e.clientX - b.left, e.clientY - b.top), i * 120);
});
if (!RM)
  setInterval(
    () =>
      ring(
        hw * (0.55 + Math.random() * 0.4),
        hh * (0.15 + Math.random() * 0.5)
      ),
    1500
  );
function hdraw() {
  hx.setTransform(dpr, 0, 0, dpr, 0, 0);
  hx.clearRect(0, 0, hw, hh);
  const C = [col("--a"), col("--b"), col("--c")];
  R = R.filter((o) => o.a > 0.012);
  R.forEach((o) => {
    o.r += 2.2;
    o.a *= 0.972;
    hx.beginPath();
    hx.arc(o.x, o.y, o.r, 0, 6.283);
    hx.strokeStyle = C[Math.floor(o.r / 70) % 3];
    hx.globalAlpha = o.a;
    hx.lineWidth = 2;
    hx.stroke();
  });
  hx.globalAlpha = 1;
  requestAnimationFrame(hdraw);
}
function hsz() {
  [hw, hh] = size(hc);
}
hsz();
hdraw();

/* reveal + counters + scrollspy */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      el.classList.add("in");
      if (el.dataset.n) {
        const n = +el.dataset.n,
          t0 = performance.now(),
          f = (t) => {
            const p = RM ? 1 : Math.min((t - t0) / 1400, 1);
            el.textContent = Math.round(
              n * (1 - Math.pow(1 - p, 3))
            ).toLocaleString("en-IN");
            if (p < 1) requestAnimationFrame(f);
          };
        f(t0);
      }
    }),
  { threshold: 0.15 }
);
$$("[data-n],.rv").forEach((e) => io.observe(e));
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        $$(".links a").forEach((a) =>
          a.setAttribute("aria-current", a.hash === "#" + e.target.id)
        );
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
$$("main section.s").forEach((x) => spy.observe(x));

/* path builder */
const L = [
  [
    "Warm-up",
    "10 min a day",
    "Week 1 · Just listen. Sit in on a peer circle as an observer and introduce yourself with only your name."
  ],
  [
    "Finding rhythm",
    "15 min a day",
    "Week 1 · Take the 30-second challenge. One random topic, one breath, one take. Notice your first ten seconds."
  ],
  [
    "Stage-ready",
    "20 min a day",
    "Week 1 · Volunteer first. Open a session with a 60-second introduction and ask for blunt feedback."
  ]
];
const G = {
  speak: {
    n: "Speak up",
    w: [
      "Week 2 · Daily reps. Answer one random prompt in 30 seconds every day and count your filler words.",
      "Week 3 · Step into a debate or showcase. Aim for one clear point, not a perfect speech.",
      "Week 4 · Teach a five-minute idea to a small circle and collect three notes."
    ]
  },
  lead: {
    n: "Lead",
    w: [
      "Week 2 · Shadow a committee. See how national initiatives run, from outreach to follow-up.",
      "Week 3 · Own one small task: host a session, run a poll or welcome new members.",
      "Week 4 · Pitch an initiative you’d run. Five minutes, one measurable goal."
    ]
  },
  net: {
    n: "Connect",
    w: [
      "Week 2 · Say hello to three members from other colleges. Ask what they’re learning, not what they do.",
      "Week 3 · Join a peer circle meet-up and bring one question you can’t answer yet.",
      "Week 4 · Introduce two people who should know each other."
    ]
  },
  build: {
    n: "Build",
    w: [
      "Week 2 · Write your idea in one sentence and test it on five peers.",
      "Week 3 · Share an early prototype and ask for the hardest question.",
      "Week 4 · Pitch for two minutes, then ask for a co-founder, mentor or beta users."
    ]
  }
};
let lv = 4,
  gl = "speak";
function plan() {
  const i = lv < 4 ? 0 : lv < 8 ? 1 : 2,
    [nm, min, w1] = L[i];
  $("#dial").style.setProperty("--p", lv * 10);
  $("#lv").textContent = lv;
  $("#lvn").textContent = nm + " · " + min;
  $("#plan").innerHTML = [w1, ...G[gl].w]
    .map((t) => {
      const [a, b] = t.split(" · ");
      return `<li class="card"><b>${a}</b><p>${b}</p></li>`;
    })
    .join("");
  jn();
}
$("#rng").oninput = (e) => {
  lv = +e.target.value;
  plan();
};
$$("[data-g]").forEach(
  (b) =>
    (b.onclick = () => {
      gl = b.dataset.g;
      $$("[data-g]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      plan();
    })
);

/* tracks */
const T = [
  [
    "🎤",
    "Speak",
    "Public speaking, communication practice and debates. Short, low-pressure reps rather than rehearsed performances.",
    "Anyone who goes quiet when all eyes turn to them."
  ],
  [
    "🧭",
    "Lead",
    "National Core Committees where volunteers own real work in skill development, corporate outreach, partnerships and social media.",
    "Students ready to run something and learn from mentors."
  ],
  [
    "🤝",
    "Connect",
    "Networking meet-ups and peer circles built on genuine friendships, not business cards.",
    "Newcomers who want people, not just contacts."
  ],
  [
    "🚀",
    "Build",
    "A circle for student founders with peer check-ins, feedback on early ideas and co-founder conversations.",
    "Builders with an idea and no audience yet."
  ],
  [
    "💛",
    "Give",
    "Social-impact, mental-wellness and education initiatives that put the community’s energy to work for others.",
    "People who want their skills to matter beyond a certificate."
  ],
  [
    "🏫",
    "Campus",
    "Institutional partnerships, from co-hosted events to immersion programmes for colleges and universities.",
    "Faculty, deans and placement cells."
  ]
];
$("#tl").innerHTML = T.map(
  (t, i) =>
    `<button role="tab" id="t${i}" aria-selected="${!i}" aria-controls="tp" tabindex="${i ? -1 : 0}"><span>${t[0]}</span>${t[1]}</button>`
).join("");
function tab(i, f) {
  $$("#tl button").forEach((b, j) => {
    b.setAttribute("aria-selected", i === j);
    b.tabIndex = i === j ? 0 : -1;
  });
  const t = T[i];
  $("#tp").setAttribute("aria-labelledby", "t" + i);
  $("#tp").innerHTML =
    `<div class="big">${t[0]}</div><h3>${t[1]}</h3><p>${t[2]}</p><p><b>Best for:</b> ${t[3]}</p><a class="btn" href="https://www.interactup.in" target="_blank" rel="noopener">See it on interactup.in ↗</a>`;
  if (f) $("#t" + i).focus();
}
$$("#tl button").forEach((b, i) => {
  b.onclick = () => tab(i);
  b.onkeydown = (e) => {
    const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[
      e.key
    ];
    if (k) {
      e.preventDefault();
      tab((i + k + T.length) % T.length, 1);
    }
  };
});
tab(0);

/* network */
const nc = $("#nc"),
  nx = nc.getContext("2d");
let nw,
  nh,
  N = [],
  mp = null,
  vis = true,
  me = null;
function nsz() {
  [nw, nh] = size(nc);
}
nsz();
N = Array.from({ length: 45 }, () => ({
  x: Math.random() * nw,
  y: Math.random() * nh,
  vx: (Math.random() - 0.5) * 0.35,
  vy: (Math.random() - 0.5) * 0.35,
  r: 3 + Math.random() * 2.5
}));
new ResizeObserver(hsz).observe(hc);
new ResizeObserver(nsz).observe(nc);
nc.addEventListener("pointermove", (e) => {
  const b = nc.getBoundingClientRect();
  mp = { x: e.clientX - b.left, y: e.clientY - b.top };
});
nc.addEventListener("pointerleave", () => (mp = null));
nc.addEventListener("click", (e) => {
  if (me) {
    const b = nc.getBoundingClientRect();
    me.x = e.clientX - b.left;
    me.y = e.clientY - b.top;
  }
});
new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(nc);
$("#add").onclick = () => {
  if (me) return;
  me = { x: nw / 2, y: nh / 2, vx: 0, vy: 0, r: 8, you: 1 };
  N.push(me);
  $("#np").textContent = N.length;
  $("#add").disabled = true;
  $("#add").textContent = "You’re on the map ✓";
};
function ndraw() {
  if (vis) {
    nx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nx.clearRect(0, 0, nw, nh);
    const A = col("--a"),
      B = col("--b"),
      M = col("--mut"),
      I = col("--ink");
    N.forEach((p) => {
      if (!p.you) {
        if (!RM) {
          p.x += p.vx;
          p.y += p.vy;
        }
        if (p.x < 0 || p.x > nw) p.vx *= -1;
        if (p.y < 0 || p.y > nh) p.vy *= -1;
        if (mp) {
          const dx = mp.x - p.x,
            dy = mp.y - p.y,
            d = Math.hypot(dx, dy);
          if (d < 130 && d > 2) {
            p.x += (dx / d) * 0.9;
            p.y += (dy / d) * 0.9;
          }
        }
      }
    });
    let c = 0;
    for (let i = 0; i < N.length; i++)
      for (let j = i + 1; j < N.length; j++) {
        const a = N[i],
          b = N[j],
          d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 115) {
          c++;
          const y = a.you || b.you;
          nx.globalAlpha = (1 - d / 115) * (y ? 0.9 : 0.5);
          nx.strokeStyle = y ? B : M;
          nx.lineWidth = y ? 2 : 1;
          nx.beginPath();
          nx.moveTo(a.x, a.y);
          nx.lineTo(b.x, b.y);
          nx.stroke();
        }
      }
    nx.globalAlpha = 1;
    N.forEach((p) => {
      nx.beginPath();
      nx.arc(p.x, p.y, p.you ? 8 : p.r, 0, 6.283);
      nx.fillStyle = p.you ? B : A;
      nx.fill();
      if (p.you) {
        nx.globalAlpha = 0.4;
        nx.strokeStyle = B;
        nx.beginPath();
        nx.arc(p.x, p.y, 16, 0, 6.283);
        nx.stroke();
        nx.globalAlpha = 1;
        nx.fillStyle = I;
        nx.font = "700 14px sans-serif";
        nx.fillText("You", p.x + 14, p.y - 12);
      }
    });
    $("#nl").textContent = c;
  }
  requestAnimationFrame(ndraw);
}
ndraw();

/* join */
const J = {
  Student: [
    "Start free. Speak in 30 seconds.",
    "Hi InteractUp team! I’m a student who wants to build confidence speaking up."
  ],
  Professional: [
    "Mentor, speak or sharpen your edge.",
    "Hi InteractUp team! I’m a working professional and I’d love to mentor or join your professional community. How can I get involved?"
  ],
  College: [
    "Bring a chapter or immersion programme to your campus.",
    "Hello InteractUp team! I’m from a college and we’d like to explore a campus chapter or an immersion programme. Could we schedule a call?"
  ],
  Brand: [
    "Co-create something Gen Z actually shows up for.",
    "Hello InteractUp team! We’re a brand interested in partnering on a challenge, event or CSR initiative. Who should we speak to?"
  ]
};
let role = "Student";
$("#roles").innerHTML = Object.keys(J)
  .map(
    (r) =>
      `<button class="chip" data-r="${r}" aria-pressed="${r === role}">${r}</button>`
  )
  .join("");
$$("[data-r]").forEach(
  (b) =>
    (b.onclick = () => {
      role = b.dataset.r;
      $$("[data-r]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      jn();
    })
);
function jn() {
  if (!$("#msg")) return;
  $("#jh").textContent = J[role][0];
  $("#msg").textContent =
    J[role][1] +
    (role === "Student"
      ? ` My goal is to ${G[gl].n.toLowerCase()}, and I’d rate my confidence ${lv}/10 today. Which circle or batch should I start with?`
      : "");
  $("#cs").textContent = "";
}
/* moments gallery */
const PP = (x, y, s, f, o = 1) =>
  `<g fill="${f}" fill-opacity="${o}"><circle cx="${x}" cy="${y}" r="${11 * s}"/><path d="M${x - 19 * s} ${y + 44 * s}q0-${28 * s} ${19 * s}-${28 * s}t${19 * s} ${28 * s}z"/></g>`;
function scene(k, h, p) {
  const a = `hsl(${h} 55% 15%)`,
    b = `hsl(${(h + 55) % 360} 78% 48%)`,
    id = p + h + k;
  let s = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
  if (k === "stage")
    s +=
      `<path d="M200 0L105 262h190z" fill="#fff" fill-opacity=".15"/><rect x="168" y="196" width="64" height="70" rx="8" fill="#000" fill-opacity=".25"/>` +
      PP(200, 118, 1.5, "#fff") +
      [30, 95, 305, 370].map((x) => PP(x, 262, 1.2, "#000", 0.45)).join("") +
      `<rect x="238" y="62" width="112" height="40" rx="20" fill="#fff" fill-opacity=".92"/><path d="M256 100l-12 16 26-12z" fill="#fff" fill-opacity=".92"/><g fill="${a}"><circle cx="264" cy="82" r="4.5"/><circle cx="294" cy="82" r="4.5"/><circle cx="324" cy="82" r="4.5"/></g>`;
  else if (k === "circle") {
    s += `<circle cx="200" cy="165" r="120" fill="#fff" fill-opacity=".1"/><circle cx="200" cy="165" r="44" fill="#fff" fill-opacity=".18"/>`;
    for (let i = 0; i < 6; i++) {
      const t = (i / 6) * 6.283 - 1.57;
      s += PP(
        200 + 130 * Math.cos(t),
        150 + 78 * Math.sin(t) - 14,
        1,
        "#fff",
        0.92
      );
    }
    s += `<rect x="240" y="26" width="96" height="34" rx="17" fill="#fff" fill-opacity=".92"/><rect x="64" y="240" width="84" height="30" rx="15" fill="#fff" fill-opacity=".85"/>`;
  } else
    s +=
      `<rect x="60" y="70" width="280" height="170" rx="6" fill="#fff" fill-opacity=".16"/><path d="M40 70L200 22l160 48z" fill="#fff" fill-opacity=".26"/>` +
      [0, 1, 2, 3, 4]
        .map(
          (i) =>
            `<rect x="${86 + i * 50}" y="100" width="26" height="44" rx="13" fill="#fff" fill-opacity=".7"/>`
        )
        .join("") +
      `<rect x="176" y="176" width="48" height="64" rx="24" fill="#fff" fill-opacity=".8"/>` +
      [110, 200, 290].map((x) => PP(x, 224, 0.95, "#000", 0.55)).join("");
  return s + "</svg>";
}
const M = [
  ["stage", 265, "Open-mic night", "Stage"],
  ["circle", 190, "Peer circle", "Circles"],
  ["campus", 20, "Campus chapter meet", "Campus"],
  ["stage", 330, "Showcase finale", "Stage"],
  ["circle", 150, "Mind-sharing round", "Circles"],
  ["campus", 215, "Immersion visit", "Campus"],
  ["stage", 40, "Debate night", "Stage"]
];
$("#gf").innerHTML = ["All", "Stage", "Circles", "Campus"]
  .map(
    (c, i) =>
      `<button class="chip" data-f="${c}" aria-pressed="${!i}">${c}</button>`
  )
  .join("");
$("#gal").innerHTML = M.map(
  (m, i) =>
    `<button class="tl2${i ? "" : " w"}" data-c="${m[3]}" data-i="${i}" aria-label="Open ${m[2]}">${scene(m[0], m[1], "t")}<span class="cp">${m[2]}<small>${m[3]}</small></span></button>`
).join("");
$$("[data-f]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-f]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      $$(".tl2").forEach(
        (t) =>
          (t.hidden = !(b.dataset.f === "All" || t.dataset.c === b.dataset.f))
      );
    })
);
if (!RM)
  $$(".tl2").forEach((t) => {
    t.onpointermove = (e) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty(
        "--ry",
        ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg"
      );
      t.style.setProperty(
        "--rx",
        -((e.clientY - r.top) / r.height - 0.5) * 10 + "deg"
      );
    };
    t.onpointerleave = () => {
      t.style.setProperty("--rx", "0deg");
      t.style.setProperty("--ry", "0deg");
    };
  });
const lb = $("#lb");
let li = 0,
  back = null;
function show() {
  const m = M[li];
  $("#li").innerHTML =
    scene(m[0], m[1], "L") +
    `<p style="margin:12px 4px 0"><b>${m[2]}</b> · ${m[3]}<br><small style="opacity:.7">Illustrated scene</small></p>`;
}
function step(d) {
  const v = $$(".tl2:not([hidden])").map((t) => +t.dataset.i);
  li = v[(v.indexOf(li) + d + v.length) % v.length];
  show();
}
$$(".tl2").forEach(
  (t) =>
    (t.onclick = () => {
      back = t;
      li = +t.dataset.i;
      show();
      lb.hidden = false;
      $("#lx").focus();
      document.body.style.overflow = "hidden";
    })
);
const close = () => {
  lb.hidden = true;
  document.body.style.overflow = "";
  back && back.focus();
};
$("#lx").onclick = close;
$("#lp").onclick = () => step(-1);
$("#ln").onclick = () => step(1);
lb.onclick = (e) => {
  if (e.target === lb) close();
};
addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
/* footer */
const Q = [
  "Describe your first day at college in 30 seconds, as if to someone who’s never been.",
  "Convince us that a rainy day is the best day of the week.",
  "Explain something you know well to a ten-year-old.",
  "Tell us about a mistake that taught you something.",
  "Pitch your favourite local food to a tourist.",
  "What would you change about your campus, and why?",
  "Introduce yourself using only three objects from your desk.",
  "Defend an unpopular opinion about your favourite hobby.",
  "Describe a person who changed how you think.",
  "Sell us a pen in thirty seconds."
];
let qi = Math.floor(Math.random() * Q.length),
  tm = null;
const sq = () => {
  $("#pq").textContent = Q[qi];
};
sq();
function stop() {
  clearInterval(tm);
  tm = null;
  $("#pt").textContent = "Start 30 seconds";
  $("#pb").style.width = "0";
}
$("#pn").onclick = () => {
  qi = (qi + 1 + Math.floor(Math.random() * (Q.length - 1))) % Q.length;
  sq();
  stop();
  $("#pr").textContent = "";
};
$("#pt").onclick = () => {
  if (tm) return stop();
  let n = 30;
  $("#pr").textContent = "";
  $("#pt").textContent = "Stop · 30s";
  tm = setInterval(() => {
    n--;
    $("#pb").style.width = ((30 - n) / 30) * 100 + "%";
    $("#pt").textContent = "Stop · " + n + "s";
    if (!n) {
      stop();
      $("#pr").textContent = "Rep done. That’s one more than yesterday.";
    }
  }, 1000);
};
$$("[data-r2]").forEach((a) =>
  a.addEventListener("click", () =>
    $$("[data-r]")
      .find((b) => b.dataset.r === a.dataset.r2)
      .click()
  )
);
const bar = $("#bar"),
  up = $("#up");
const sc = () => {
  const p =
    scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  bar.style.transform = `scaleX(${p})`;
  up.style.setProperty("--p", p * 100);
  up.classList.toggle("on", scrollY > 700);
};
addEventListener("scroll", sc, { passive: true });
sc();
up.onclick = () => scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
$("#cp").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#msg").textContent);
    $("#cs").textContent =
      "Copied. Paste it into InteractUp’s official form or chat.";
  } catch (e) {
    $("#cs").textContent =
      "Couldn’t copy automatically. Please select the text and copy it.";
  }
};
plan();
