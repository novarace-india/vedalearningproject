const main = document.querySelector("main"),
  header = document.querySelector("header");
let state = { name: "Explorer", scores: {}, runs: {} },
  filter = "All skills",
  page = 0;
try {
  state = JSON.parse(localStorage.thinktrail || "null") || state;
} catch {}
let family = { players: [state], active: 0 };
if (state.players) {
  family = state;
  state = family.players[family.active];
}
for (const player of family.players) {
  player.reports ??= {};
  for (const run of Object.values(player.runs)) {
    if (!run.answers) Object.assign(run, { legacy: true, answers: [], ms: 0 });
  }
}
let ticking = null;
function save() {
  try {
    localStorage.thinktrail = JSON.stringify(family);
  } catch {
    alert("Saving is unavailable. Keep this page open to keep your work.");
  }
}
const icons = [
  "M3 10L12 3L21 10V21H15V14H9V21H3Z",
  "M4 20V10H8V20ZM10 20V4H14V20ZM16 20V8H20V20Z",
  "M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V20M7 21H17",
  "M4 12H20M13 5L20 12L13 19",
  "M9 5L16 12L9 19",
  "M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z",
];
const icon = (i) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2"><path d="${icons[i]}"/></svg>`;
const scores = () => Object.values(state.scores),
  stars = () => scores().reduce((a, b) => a + b, 0);
const done = (s) =>
  Object.keys(state.scores).filter((id) => sheetSubject(id) === s).length;
const track = (p) => `<div class="track"><div style="width:${p}%"></div></div>`;
function render(content) {
  window.speechSynthesis?.cancel();
  halt();
  header.innerHTML = `<div class="wrap"><div class="brand"><img src="logo.svg" alt="">Think<span>Trail</span></div><nav>${["Home", "My progress", "Rewards", "Leaderboard"].map((t, i) => `<button class="${page === (i === 3 ? 4 : i) ? "on" : ""}" onclick="go(${i === 3 ? 4 : i})">${icon(i === 3 ? 5 : i)}${t}</button>`).join("")}</nav><div class="row"><span class="star">⭐ ${stars()}</span><button class="avatar" aria-label="Edit profile" onclick="go(3)">🦊</button></div></div>`;
  main.innerHTML = content;
  window.scrollTo(0, 0);
  // Focus synchronously so touch keyboards can open in the initiating gesture.
  const target =
    main.querySelector('.quiz input[name="entry"]') ??
    main.querySelector(".quiz .feedback + button") ??
    main.querySelector(".quiz button:not(:disabled)") ??
    main.querySelector(
      ".actions button, .hero button, .grid button, .panel button, .panel input",
    );
  if (target) {
    target.focus({ preventScroll: true });
    if (target.closest(".quiz")) target.scrollIntoView({ block: "nearest" });
  }
}
const ids = Array.from({ length: 600 }, (_, i) =>
  sheetId(i % 6, Math.floor(i / 6)),
);
function go(p) {
  page = p;
  if (!p) {
    const pending = Object.keys(state.runs).find((id) => sheetSubject(id) >= 0),
      next =
        pending ??
        ids.find((id) => !(id in state.scores)) ??
        ids.find((id) => state.scores[id] < 5) ??
        0;
    render(`<div class="hero"><div class="tag">${icon(5)} QUICK PRACTICE</div><h1>Hi, ${state.name.replace(/[^A-Za-z ]/g, "")}! 👋</h1><p>Ready for 5 fun brain teasers?</p><button class="primary" onclick="play(${next})">${pending ? "Continue" : "Start"} practice ${icon(3)}</button></div>
 ${englishDoor()}<section class="row"><h2>My Thinksheets</h2><select aria-label="Filter skills" onchange="filter=this.value;go(0)">${["All skills", "In progress", "New", "Completed"].map((t) => `<option ${filter === t ? "selected" : ""}>${t}</option>`).join("")}</select></section><div class="grid">${
   subjects
     .map(([title, emoji, c, bg], s) => {
       const count = done(s),
         active = Object.keys(state.runs).some((id) => sheetSubject(id) === s);
       if (
         filter !== "All skills" &&
         filter !==
           (active
             ? "In progress"
             : count === 100
               ? "Completed"
               : count
                 ? "In progress"
                 : "New")
       )
         return "";
       return `<button class="card" style="--c:${c};--bg:${bg}" onclick="list(${s})"><div class="row"><span class="icon">${emoji}</span><span class="arrow">${icon(4)}</span></div><h3>${title}</h3><div class="row"><small>${count} of 100 sheets</small><small>${count}%</small></div>${track(count)}</button>`;
     })
     .join("") || "<p>No skills here yet. Choose All skills to browse.</p>"
 }</div>`);
  }
  if (p === 1)
    render(
      `<div class="panel"><h1>My progress</h1><p>${scores().length} of 1,800 rounds complete · ${stars()} of 8,500 stars</p>${englishDoor()}${subjects.map(([t, e], s) => `<button class="row" style="width:100%" onclick="list(${s})">${e} ${t} <span>${done(s)}/100 ›</span></button>${track(done(s))}`).join("")}</div>`,
    );
  if (p === 2)
    render(
      `<div class="panel"><h1>My rewards</h1><p>Earn a star for each correct answer. Your best score on each sheet counts.</p>${[1, 10, 25, 50, 100, 200, 300].map((v, i) => `<div class="row"><span class="big">${stars() >= v ? ["🌱", "🌻", "🌳", "🏕️", "⛰️", "🚀", "🏆"][i] : "🔒"}</span>${["First step", "Sprout", "Trail finder", "Camper", "Climber", "Space explorer", "Champion"][i]} <small>${v} ⭐</small></div>`).join("")}</div>`,
    );
  if (p === 4) board();
  if (p === 3)
    render(
      `<form class="panel" onsubmit="event.preventDefault();profile(this.nickname.value,false)"><h2>🦊 My nickname</h2><input aria-label="Nickname" name="nickname" maxlength="12" pattern="[A-Za-z ]+" title="Use letters and spaces" value="${state.name.replace(/[^A-Za-z ]/g, "")}"><p>Your progress is saved in this browser.</p><button class="primary">Save</button></form><button class="primary center" onclick="go(4)">Switch or add a player</button>`,
    );
}
function list(s, block) {
  page = 0;
  const sheets = range(100);
  const next =
    sheets.find((n) => state.runs[sheetId(s, n)]) ??
    sheets.find((n) => !(sheetId(s, n) in state.scores));
  block ??= Math.floor((next ?? 99) / 10);
  const start = block * 10;
  render(`<button onclick="go(0)">← All skills</button><div class="panel"><h2>${subjects[s][1]} ${subjects[s][0]}</h2>
 <p>${done(s)} / 100 sheets complete</p>${track(done(s))}
 ${next === undefined ? "<h3>🏆 All 100 sheets complete!</h3>" : `<button class="primary" onclick="play(${sheetId(s, next)})">${state.runs[sheetId(s, next)] ? "Resume" : next ? "Continue" : "Start"} · Sheet ${next + 1} →</button>`}
 <div class="row"><strong>Choose a sheet</strong><select aria-label="Sheet group" onchange="list(${s},Number(this.value))">${range(
   10,
 )
   .map(
     (j) =>
       `<option value="${j}" ${block === j ? "selected" : ""}>${10 * j + 1} – ${10 * j + 10}</option>`,
   )
   .join("")}</select></div>
 <h3 class="stage">Level ${block + 1} · Sheets ${start + 1}–${start + 10}</h3>
 ${sheets
   .slice(start, start + 10)
   .map((n) => {
     const id = sheetId(s, n);
     return `<div class="row"><button class="row ${next === n ? "on" : ""}" style="flex:1" onclick="play(${id})">Sheet ${n + 1}<small>${state.runs[id] ? "Continue" : id in state.scores ? state.scores[id] + "/5 ⭐" : "Start →"}</small></button>${state.reports[id] ? `<button class="on" onclick="review(${id})">Review</button>` : ""}</div>`;
   })
   .join("")}</div>`);
}
function profile(name, add) {
  name = name.trim();
  if (
    !/^[a-zA-Z ]{1,12}$/.test(name) ||
    family.players.some(
      (p) =>
        (add || p !== state) && p.name.toLowerCase() === name.toLowerCase(),
    )
  )
    return alert("Choose a different nickname using 1 to 12 letters.");
  if (add) family.players.push({ name, scores: {}, runs: {}, reports: {} });
  else state.name = name;
  switchTo(add ? family.players.length - 1 : family.active);
}
function switchTo(i) {
  family.active = i;
  state = family.players[i];
  filter = "All skills";
  save();
  go(0);
}
function board() {
  const ranks = family.players
    .map((p, i) => ({
      i,
      name: p.name.replace(/[^a-zA-Z ]/g, ""),
      total: Object.values(p.scores).reduce((a, b) => a + b, 0),
      count: Object.keys(p.scores).length,
    }))
    .sort((a, b) => b.total - a.total);
  render(
    `<div class="panel"><div class="big">🏆</div><h1>Leaderboard</h1><p>Players in this browser · Best stars per sheet count. Equal scores share a rank.</p>${ranks.map(({ name, i, total, count }) => `<div class="row rank ${i === family.active ? "on" : ""}"><strong>#${1 + ranks.findIndex((r) => r.total === total)} ${name}</strong><small>${count} rounds</small><b>⭐ ${total}</b>${i === family.active ? '<button onclick="go(3)">You ✎</button>' : `<button onclick="switchTo(${i})">Play as</button>`}</div>`).join("")}<form onsubmit="event.preventDefault();profile(this.nickname.value,true)"><h3>Add a player</h3><input name="nickname" placeholder="Nickname" required maxlength="12" aria-label="New nickname"><button class="primary">Add and play</button></form></div>`,
  );
}
function time(ms) {
  const t = Math.floor(ms / 1000);
  return [Math.floor(t / 60), t % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");
}
function tick() {
  if (!ticking) return;
  const now = Date.now();
  ticking.ms += Math.max(0, now - ticking.since);
  ticking.since = now;
  document.querySelector("#timer").textContent = time(ticking.ms);
}
function halt() {
  if (!ticking) return;
  tick();
  ticking = null;
  save();
}
function startClock(r) {
  if (document.hidden) return;
  ticking = r;
  r.since = Date.now();
}
let activeRun;
setInterval(() => {
  if (ticking) {
    tick();
    save();
  }
}, 1000);
window.addEventListener("pagehide", halt);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) halt();
  else if (
    activeRun &&
    document.querySelector("#timer") &&
    activeRun.pick === undefined
  )
    startClock(activeRun);
});
function getQ(id, r, i) {
  return (r.legacy ? classic : question)(sheetSubject(id), sheetNumber(id), i);
}
function play(id) {
  const s = sheetSubject(id),
    r = (state.runs[id] ??= { i: 0, score: 0, answers: [], ms: 0 });
  activeRun = r;
  save();
  const q = getQ(id, r, r.i),
    answered = r.pick !== undefined,
    correct = q.options[r.pick] === q.answer;
  render(
    `<button onclick="list(${s},${Math.floor(sheetNumber(id) / 10)})">← ${subjects[s][0]}</button><div class="panel quiz"><div class="row"><strong>Sheet ${sheetNumber(id) + 1} · ${r.i + 1}/5</strong><span class="clock">⏱ <span id="timer">${time(r.ms)}</span> ${answered ? "· paused" : ""}</span></div>${track((r.i + Number(answered)) * 20)}<h2>${q.prompt}</h2>${q.art || ""}<div class="answers">${q.options.map((o, j) => `<button ${answered ? "disabled" : ""} class="${answered ? (o === q.answer ? "yes" : j === r.pick ? "no" : "") : ""}" onclick="pick(${id},${j})">${o}</button>`).join("")}</div>${answered ? `<div class="feedback" role="status"><h3>${correct ? "⭐ Great work!" : "Good try! The answer is " + q.answer}</h3>${q.hint}</div><button class="primary" onclick="advance(${id})">${r.i === 4 ? "See results" : "Next question"} →</button>` : ""}</div>`,
  );
  if (!answered) startClock(r);
}
function pick(id, j) {
  const r = state.runs[id];
  if (r.pick !== undefined) return;
  halt();
  const q = getQ(id, r, r.i);
  r.pick = j;
  r.answers[r.i] = j;
  if (q.options[j] === q.answer) r.score++;
  play(id);
}
function advance(id) {
  const r = state.runs[id];
  if (!r || r.pick === undefined) return;
  delete r.pick;
  if (++r.i < 5) return play(id);
  state.scores[id] = Math.max(state.scores[id] || 0, r.score);
  state.reports[id] = r;
  delete state.runs[id];
  save();
  review(id);
}
function review(id) {
  const r = state.reports[id],
    s = sheetSubject(id);
  const items = range(5)
    .map((i) => {
      const q = getQ(id, r, i),
        choice = q.options[r.answers[i]];
      return {
        i,
        q,
        choice,
        wrong: choice !== undefined && choice !== q.answer,
      };
    })
    .sort((a, b) => Number(b.wrong) - Number(a.wrong));
  const topics = [
    ...new Set(
      items.filter((t) => t.wrong).map((t) => t.q.topic || subjects[s][0]),
    ),
  ];
  render(
    `<div class="panel"><div class="big cheer">🎉</div><small>${subjects[s][0]} · Sheet ${sheetNumber(id) + 1}</small><h1>${r.score} of 5 correct</h1><p>${r.score * 20}% accuracy · ⏱ ${time(r.ms)} · Best ${state.scores[id]}/5 ⭐</p>${track(r.score * 20)}<h3>${topics.length ? "Practise next · " + topics.join(", ") : r.score === 5 ? "Perfect sheet!" : "Some earlier answers were not saved."}</h3><div class="actions">${sheetNumber(id) < 99 ? `<button class="on" onclick="play(${sheetId(s, sheetNumber(id) + 1)})">Sheet ${sheetNumber(id) + 2} →</button>` : ""}<button class="on" onclick="play(${id})">Try again</button><button class="on" onclick="list(${s},${Math.floor(sheetNumber(id) / 10)})">All sheets</button><button onclick="go(4)">Leaderboard</button></div><h2>Answer review</h2>${items.map(({ i, q, choice, wrong }) => `<details class="${wrong ? "miss" : ""}" ${wrong ? "open" : ""}><summary>Q${i + 1} · ${q.topic || subjects[s][0]} · ${wrong ? "Try again" : choice === undefined ? "Unavailable" : "✓ Correct"}</summary><h3>${q.prompt}</h3>${q.art || ""}<p>Your answer <b>${choice ?? "—"}</b> · Correct answer <b>${q.answer}</b></p>${q.hint}</details>`).join("")}</div>`,
  );
}
go(0);

// Keep native Enter and Space activation. Only move between playable cells.
main.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const grid = event.target.closest(".quiz .hunt, .quiz .answers");
  if (!grid) return;
  const columns = grid.classList.contains("hunt")
    ? Number(grid.style.getPropertyValue("--size"))
    : 2;
  const delta = {
    ArrowRight: 1,
    ArrowLeft: -1,
    ArrowDown: columns,
    ArrowUp: -columns,
  }[event.key];
  if (!delta) return;
  event.preventDefault();
  const buttons = Array.from(grid.querySelectorAll("button:enabled"));
  const index = buttons.indexOf(event.target);
  if (
    Math.abs(delta) === 1 &&
    Math.floor(index / columns) !== Math.floor((index + delta) / columns)
  )
    return;
  buttons[index + delta]?.focus();
});
