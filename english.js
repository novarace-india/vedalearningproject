const islandGames = [
  ["🖼️", "Picture words", "Name the picture"],
  ["⌨️", "Typing race", "Copy words and sentences"],
  ["🔎", "Word finder", "Hunt across or down"],
  ["🌓", "Opposites", "Match word pairs"],
  ["🧩", "Spelling scramble", "Untangle the letters"],
  ["🪄", "Grammar garden", "Complete a sentence"],
  ["🏝️", "Picture detective", "Read and check the scene"],
  ["📖", "Story trail", "Write one word"],
  ["📝", "Missing words", "Read and fill the gaps"],
  ["🎧", "Listening lab", "Follow spoken clues"],
  ["💬", "Talk time", "Speak aloud with a helper"],
  ["🦜", "Island challenge", "Mix all your skills"],
];
const lexicon =
  "cat🐈 dog🐕 bird🐦 fish🐟 frog🐸 duck🦆 cow🐄 horse🐎 rabbit🐇 monkey🐒 apple🍎 banana🍌 orange🍊 pear🍐 cake🎂 bread🍞 milk🥛 egg🥚 rice🍚 carrot🥕 ball⚽ kite🪁 book📘 pencil✏️ clock🕒 bike🚲 train🚂 boat⛵ car🚗 bus🚌 sun☀️ star⭐ moon🌙 tree🌳 flower🌷 house🏠 chair🪑 bed🛏️ shoe👟 hat🎩 hand✋ ear👂 nose👃 eye👁️ leg🦵 tiger🐅 lion🦁 elephant🐘 mouse🐁 sheep🐑"
    .split(" ")
    .map((v) => v.match(/^([a-z]+)(.+)$/).slice(1));
const contrasts =
  "hot cold|big small|tall short|happy sad|fast slow|open closed|up down|old new|wet dry|full empty|day night|clean dirty|long short|near far|in out|young old|light heavy|good bad|left right|hard soft|start finish|first last|high low|loud quiet|easy difficult"
    .split("|")
    .map((x) => x.split(" "));
const grammar = [
  ["I ___ seven.", "am is are", "Use am with I."],
  ["She ___ a pet.", "has have having", "She takes has."],
  ["Two ___ are swimming.", "ducks duck ducking", "Two needs a plural."],
  ["It is ___ apple.", "an a two", "Apple begins with a vowel sound."],
  ["The dogs ___ hungry.", "are is am", "Dogs means more than one."],
  ["We ___ playing.", "are am is", "Use are with we."],
  [
    "He ___ to school every day.",
    "walks walk walking",
    "Add s for he in the present simple.",
  ],
  ["___ is your name?", "What Where Who", "Ask what for a name."],
  ["A bird can ___.", "fly flies flying", "After can, use fly."],
  [
    "This is ___ ball. It belongs to me.",
    "my me I",
    "My tells us who owns it.",
  ],
  ["___ are you? At home.", "Where Who How", "At home tells us a place."],
  ["I have two ___.", "feet foot foots", "One foot, two feet."],
  ["My sister ___ reading now.", "is are am", "One sister takes is."],
  ["They ___ got a boat.", "have has having", "Use have with they."],
  ["___ old are you?", "How What Which", "Ask how old to find out age."],
  [
    "Look at ___ birds over there.",
    "those this that",
    "Those points to more than one thing far away.",
  ],
  [
    "These ___ are happy.",
    "children child childs",
    "Children is the plural of child.",
  ],
  [
    "He likes ___ football.",
    "playing play plays",
    "Use likes followed by playing.",
  ],
  ["___ you swim?", "Can Is Has", "Can asks about ability."],
  ["There ___ a duck in the pond.", "is are am", "One duck takes is."],
  [
    "The cat is sleeping ___ top of the bed.",
    "on at to",
    "On means on top of the bed.",
  ],
  [
    "___ bag is this? It is mine.",
    "Whose Where How",
    "Whose asks about ownership.",
  ],
  ["I ___ like onions.", "don’t doesn’t isn’t", "Use don’t with I."],
  ["Mum gives ___ a hug.", "me my I", "Me receives the hug."],
  ["___ is that? My brother.", "Who What Where", "Who asks about a person."],
];
const passages = [
  [
    "A cat",
    "A cat has four #. It sees with its #. It hears with its #. It has a long #. It likes to chase a #.",
    "legs eyes ears tail mouse",
  ],
  [
    "My school",
    "I put my books in a #. I go to school by #. I sit on a #. I write with a #. I read a #.",
    "bag bus chair pencil book",
  ],
  [
    "The beach",
    "The # shines in the sky. We play on the #. We swim in the #. A # sails past. I find a pretty #.",
    "sun sand sea boat shell",
  ],
  [
    "A bird",
    "A bird can fly with its #. It lives in a #. The nest is in a #. The bird lays an #. A baby # comes out.",
    "wings nest tree egg bird",
  ],
  [
    "My morning",
    "I get out of #. I wash my #. I brush my #. I eat my #. I put my shoes on my #.",
    "bed face teeth breakfast feet",
  ],
];
const shuffle = (arr, seed) => {
  let out = [...arr];
  for (let j = out.length - 1; j; j--) {
    seed = (seed * 48271 + 31) % 2147483647;
    const t = seed % (j + 1);
    [out[j], out[t]] = [out[t], out[j]];
  }
  return out;
};
const namesEN = ["Ben", "Lucy", "Sam", "Anna", "Tom"];
function englishQuestion(g, r, i) {
  if (r >= 5) return advanced(g, r, i);
  if (g === 11)
    return englishQuestion(
      [
        [0, 4, 6, 9, 8],
        [3, 5, 7, 9, 2],
        [1, 6, 8, 9, 4],
        [5, 3, 2, 9, 7],
        [4, 8, 6, 9, 5],
      ][r][i],
      r,
      (i + r) % 5,
    );
  const n = r * 5 + i,
    seed = 91 + n * 37 + g * 17,
    idx = (n * 7 + g * 3) % 50,
    [word, pic] = lexicon[idx];
  const q = {
    topic: islandGames[g][1],
    prompt: "",
    art: "",
    answer: word,
    hint: pic + " means " + word + ".",
  };
  const make = (prompt, art, answer, hint, choices) => ({
    ...q,
    prompt,
    art,
    answer,
    hint,
    options: choices && shuffle(choices, seed),
  });
  const big = (v) => '<div class="sticker">' + v + "</div>";
  const words = range(4).map((j) => lexicon[(idx + j * 3) % 50][0]);
  if (g === 0)
    return make(
      "Which word matches the picture?",
      big(pic),
      word,
      q.hint,
      words,
    );
  if (g === 1) {
    const text = [
      word,
      "my " + word,
      "I see the " + word + ".",
      "Look at my " + word + "!",
      "Can you find the " + word + "?",
    ][r];
    return {
      ...make(
        "Copy the text, including capital letters and punctuation.",
        big(pic),
        text,
        "Check the spaces, capital letters and final punctuation.",
      ),
      copy: true,
    };
  }
  if (g === 2) {
    const size = Math.max(6, word.length + 1),
      vertical = n % 2,
      letters = range(size * size).map(
        (j) =>
          "abcdefghijklmnopqrstuvwxyz"[
            (seed + j * 13 + j * j * 7 + Math.floor(j / 3)) % 26
          ],
      );
    const start =
      (seed % size) * (vertical ? 1 : size) +
      (seed % (size - word.length + 1)) * (vertical ? size : 1);
    const path = range(word.length).map(
      (j) => start + j * (vertical ? size : 1),
    );
    path.forEach((p, j) => (letters[p] = word[j]));
    return {
      ...make(
        "Find " + word.toUpperCase() + ". Tap its first and last letters.",
        big(pic),
        word,
        `Read ${vertical ? "down" : "across"} from row ${Math.floor(start / size) + 1}, column ${(start % size) + 1}.`,
      ),
      letters,
      size,
      path,
    };
  }
  if (g === 3) {
    const [left, right] = contrasts[n];
    return make(
      "What is the opposite of “" + left + "”?",
      "",
      right,
      left + " and " + right + " are opposites.",
      [
        ...new Set([
          right,
          ...[1, 4, 7, 9].map((j) => contrasts[(n + j) % 25][1]),
        ]),
      ]
        .filter((x) => x !== left)
        .slice(0, 4),
    );
  }
  if (g === 4) {
    let mix = shuffle(word, seed).join("");
    if (mix === word) mix = word.slice(1) + word[0];
    return make(
      "Unscramble the letters. Type the word.",
      big(pic) + tiles([[...mix]]),
      word,
      word.split("").join(" · ") + " spells " + word + ".",
    );
  }
  if (g === 5) {
    const [p, c, h] = grammar[n];
    return make(p, "", c.split(" ")[0], h, c.split(" "));
  }
  const name = namesEN[r],
    animal = ["🐶", "🐱", "🐰", "🐒", "🐸"][r],
    pet = ["dog", "cat", "rabbit", "monkey", "frog"][r],
    food = ["🍎", "🍌", "🥕", "🍐", "🍊"][r],
    snack = ["apple", "banana", "carrot", "pear", "orange"][r],
    vehicle = ["🚲", "🚌", "🚗", "🚂", "⛵"][r],
    ride = ["bike", "bus", "car", "train", "boat"][r];
  if (g === 6) {
    const scene = [
      ["☀️", "🐦", "☁️"],
      ["🌳", animal, "🏠"],
      [food, "⚽", food],
    ];
    const yes = (r + i) % 2 === 0;
    const facts = [
      `The ${pet} is between the tree and the house.`,
      "The ball is under the animal.",
      "There are two matching snacks.",
      "The bird is above the animal.",
      "The tree is on the left.",
    ];
    const falsehoods = [
      "The animal is between the two snacks.",
      "The ball is above the animal.",
      "There are three matching snacks.",
      "The bird is below the ball.",
      "The tree is on the right.",
    ];
    return make(
      yes ? facts[i] : falsehoods[i],
      tiles(scene),
      yes ? "Yes" : "No",
      facts[i],
      ["Yes", "No"],
    );
  }
  if (g === 7) {
    const story = tiles([
      ["🏡", animal, vehicle],
      ["🌳", animal, food],
      ["🌙", animal, "🛏️"],
    ]);
    const answer = [pet, ride, snack, "moon", "bed"][i];
    return make(
      [
        "Which animal goes on a trip?",
        "What does it travel by?",
        "What does it eat?",
        "What shines in the night sky?",
        "Where does it sleep?",
      ][i],
      story,
      answer,
      `Read each row as a new scene. The ${pet} travels by ${ride}, eats a${["apple", "orange"].includes(snack) ? "n" : ""} ${snack} and goes to bed under the moon.`,
    );
  }
  if (g === 8) {
    const [title, text, bank] = passages[r],
      list = bank.split(" ");
    let j = 0;
    return make(
      title + " · Type the missing word.",
      `<div class="reading">${text.replace(/#/g, () => (j++ === i ? "<mark> ____ </mark>" : list[j - 1]))}<hr>${shuffle(list, seed).join("  ·  ")}</div>`,
      list[i],
      text.split(". ")[i].replace("#", list[i]),
    );
  }
  if (g === 9) {
    const act = ["swimming", "reading", "running", "painting", "sleeping"][r],
      num = 3 + r;
    const prompts = [
      "Which picture shows " + name + "?",
      "Type the name you hear.",
      "How many balls? Use digits.",
      "Which animal does the child want?",
      "Which colour should you use for the kite?",
    ];
    const colour = ["red", "blue", "green", "yellow", "purple"][r];
    const audio = [
      `Where is ${name}? Look! ${name} is ${act}.`,
      `What is your name? My name is ${name}. That is ${[...name].join(", ")}.`,
      `Have you got two balls? No, I have ${num} balls.`,
      `Would you like a fish? No thank you. I would like a ${pet}.`,
      `Can you colour the kite? Yes! Please colour it ${colour}.`,
    ][i];
    const activities = ["🏊", "📖", "🏃", "🎨", "😴"],
      colours = ["🔴", "🔵", "🟢", "🟡", "🟣"];
    return {
      ...make(
        prompts[i],
        i === 4 ? big("🪁") : "",
        [activities[r], name, String(num), animal, colours[r]][i],
        audio,
        [activities, undefined, undefined, [animal, "🐟", "🐘"], colours][i],
      ),
      audio,
    };
  }
  const prompt = [
    "Point to the tree. Now point to the ball.",
    "Where is the ball?",
    "Tell me about the animal.",
    "What is this fruit or vegetable? Do you like it?",
    [
      "What is your favourite game?",
      "What do you eat for breakfast?",
      "What do you do after school?",
      "What is your favourite colour?",
      "What do you like to draw?",
    ][r],
  ][i];
  return {
    ...make(
      prompt,
      i === 3
        ? big(food)
        : i === 4
          ? ""
          : tiles([
              ["🌳", animal, "🏠"],
              [food, "⚽", "🌷"],
            ]),
      [
        "Tree on the left, ball in the middle below.",
        "The ball is under the animal.",
        "It is a " + pet + ". It is next to a tree.",
        "It is " +
          (["apple", "orange"].includes(snack) ? "an " : "a ") +
          snack +
          ". I like it.",
        [
          "I love football.",
          "I eat bread.",
          "I play outside.",
          "I like blue.",
          "I draw animals.",
        ][r],
      ][i],
      "Try saying a whole sentence.",
    ),
    talk: true,
    audio: prompt,
  };
}
const englishDoor = () =>
  `<button class="island door" onclick="island()"><span class="parrot">🦜</span><span>English Island<small>12 games · 100 rounds each</small></span><b>Explore →</b></button>`;
function island() {
  page = 5;
  render(
    `<button onclick="go(0)">← Home</button><div class="island"><span class="parrot">🦜</span><div><h1>English Island</h1>Starters and beyond · ${islandGames.reduce((a, _, g) => a + enDone(g), 0)} / 1,200 rounds</div></div><section class="grid">${islandGames
      .map(([e, title, desc], g) => {
        const [, , c, bg] = subjects[g % 6];
        return `<button class="card" style="--c:${c};--bg:${bg}" onclick="game(${g})"><div class="row"><span class="icon">${e}</span><small>${enDone(g)} / 100 rounds</small></div><h3>${title}</h3><small>${desc}</small>${track(enDone(g))}</button>`;
      })
      .join(
        "",
      )}</section><p>Independent practice inspired by Cambridge English. Talk time is for speaking aloud with a helper. No voice is recorded.</p>`,
  );
}
function game(g, block) {
  const rounds = range(100);
  const next =
    rounds.find((r) => state.runs[enId(g, r)]) ??
    rounds.find((r) => !(enId(g, r) in state.scores));
  block ??= Math.floor((next ?? 99) / 10);
  const start = block * 10;
  render(`<button onclick="island()">← English Island</button><div class="panel"><span class="parrot">${islandGames[g][0]}</span><h2>${islandGames[g][1]}</h2>
 <p>${enDone(g)} / 100 rounds complete${g === 10 ? " · Speak aloud with a helper. No stars." : ""}</p>${track(enDone(g))}
 ${next === undefined ? "<h3>🏆 All 100 rounds complete!</h3>" : `<button class="primary" onclick="roundEN(${enId(g, next)})">${state.runs[enId(g, next)] ? "Resume" : next ? "Continue" : "Start"} · Round ${next + 1} →</button>`}
 <div class="row"><strong>Choose a round</strong><select aria-label="Round group" onchange="game(${g},Number(this.value))">${range(
   10,
 )
   .map(
     (j) =>
       `<option value="${j}" ${block === j ? "selected" : ""}>${10 * j + 1} – ${10 * j + 10}</option>`,
   )
   .join("")}</select></div>
 ${rounds
   .slice(start, start + 10)
   .map((r) => {
     const id = enId(g, r);
     const heading =
       g === 0
         ? pictureBands[Math.floor(r / 5)]
         : ["Warm-up", "Explorer", "Builder", "Challenger", "Expert"][
             Math.floor(r / 20)
           ];
     return `${r % 5 === 0 ? '<h3 class="stage">' + heading + " · " + (r + 1) + "–" + (r + 5) + "</h3>" : ""}<div class="row"><button class="row ${next === r ? "on" : ""}" style="flex:1" onclick="roundEN(${id})">Round ${r + 1}<small>${state.runs[id] ? "Continue" : id in state.scores ? (g === 10 ? "Done ✓" : state.scores[id] + "/5 ⭐") : "Start →"}</small></button>${state.reports[id] ? `<button class="on" onclick="reportEN(${id})">Review</button>` : ""}</div>`;
   })
   .join("")}</div>`);
}
const lookupEN = (id, i) => englishQuestion(enGame(id), enRound(id), i);
const escapeEN = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const rightEN = (q, v) =>
  q.talk ||
  (q.copy || q.strict
    ? v.replace(/[“”]/g, '"') === q.answer
    : v.toLowerCase() === q.answer.toLowerCase());
let currentEN, firstCell;
function speakEN() {
  const line = currentEN.q.audio;
  main
    .querySelector(".quiz input, .quiz .answers button, .quiz .primary")
    ?.focus();
  const show = () => {
    const el = document.querySelector("#transcript");
    if (el) el.open = true;
  };
  if (!window.speechSynthesis) return show();
  window.speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(line);
  msg.lang = "en-GB";
  msg.rate = 0.8;
  msg.onerror = (e) => {
    if (!["interrupted", "canceled"].includes(e.error)) show();
  };
  window.speechSynthesis.speak(msg);
}
function findEN(j) {
  const { q } = currentEN;
  const buttons = document.querySelectorAll(".hunt button");
  if (firstCell == null || firstCell === j) {
    firstCell = firstCell === j ? null : j;
    buttons[j].classList.toggle("selected");
    return;
  }
  const d = j - firstCell;
  if (
    d <= 0 ||
    !(
      Math.floor(j / q.size) === Math.floor(firstCell / q.size) ||
      d % q.size === 0
    )
  ) {
    buttons[firstCell].classList.remove("selected");
    firstCell = null;
    document.querySelector("#clue").textContent =
      "Go right or down. Tap the first letter again.";
    return;
  }
  const step = d % q.size === 0 ? q.size : 1;
  submitEN(
    range(1 + d / step)
      .map((k) => q.letters[firstCell + k * step])
      .join(""),
  );
}
function huntEN(q, reveal) {
  return `<div class="hunt" style="--size:${q.size}">${q.letters.map((l, j) => `<button ${reveal ? "disabled" : ""} class="${reveal && q.path.includes(j) ? "selected" : ""}" onclick="findEN(${j})">${l}</button>`).join("")}</div><small id="clue">Read across → or down ↓</small>`;
}
function raceEN(input) {
  const text = currentEN.q.answer;
  let n = 0;
  while (n < text.length && input.value[n] === text[n]) n++;
  document.querySelector("#runner").style.left = (n / text.length) * 90 + "%";
  document.querySelector("#copy").innerHTML =
    "<mark>" + text.slice(0, n) + "</mark>" + text.slice(n);
}
function roundEN(id) {
  const g = enGame(id),
    r = (state.runs[id] ??= { answers: [], ms: 0, i: 0, score: 0 });
  activeRun = r;
  firstCell = null;
  const q = lookupEN(id, r.i),
    v = r.answers[r.i],
    answered = v !== undefined;
  currentEN = { id, q, r };
  const controls = q.letters
    ? huntEN(q, answered)
    : answered
      ? ""
      : q.talk
        ? `<button class="primary" onclick="submitEN('Practised')">I tried it! ✓</button>`
        : q.options
          ? `<div class="answers">${q.options.map((o, j) => `<button onclick="submitEN(currentEN.q.options[${j}])">${o}</button>`).join("")}</div>`
          : `<form autocomplete="off" onsubmit="event.preventDefault();submitEN(this.entry.value)">${q.copy ? `<div id="copy">${q.answer}</div><div class="race"><span id="runner">🐢</span>🏁</div>` : ""}<input name="entry" aria-label="Your answer" required maxlength="160" autocorrect="off" autocapitalize="${q.strict ? "sentences" : "off"}" spellcheck="false" placeholder="Type here…" ${q.copy ? 'oninput="raceEN(this)"' : ""}><button class="primary">Check →</button></form>`;
  render(
    `<button onclick="game(${g},${Math.floor(enRound(id) / 10)})">← ${islandGames[g][1]}</button><div class="panel quiz"><div class="row">Round ${enRound(id) + 1} · ${r.i + 1}/5<span class="clock">⏱ <span id="timer">${time(r.ms)}</span></span></div>${track((r.i + Number(answered)) * 20)}<h2>${q.prompt}</h2>${q.strict ? "<p>Check capitals and punctuation.</p>" : ""}${q.audio ? `<button class="on center" onclick="speakEN()">🔊 Listen</button><details id="transcript"><summary>Read aloud with a helper</summary>${q.audio}</details>` : ""}${q.art}${controls}${answered ? `<div class="feedback"><h3>${q.talk ? "💬 Example" : rightEN(q, v) ? "⭐ Brilliant!" : "You tried “" + escapeEN(v) + "”"} · ${q.answer}</h3>${q.hint}</div><button class="primary" onclick="nextEN()">${r.i === 4 ? "See results" : "Next"} →</button>` : ""}</div>`,
  );
  if (!answered) startClock(r);
  save();
}
function submitEN(raw) {
  const { q, r, id } = currentEN,
    v = q.copy ? raw : raw.trim();
  if (!v.trim() || r.answers[r.i] !== undefined) return;
  halt();
  r.answers[r.i] = v;
  r.pick = 1;
  if (!q.talk && rightEN(q, v)) r.score++;
  roundEN(id);
}
function nextEN() {
  const { id, r } = currentEN;
  if (!r.pick) return;
  delete r.pick;
  if (++r.i < 5) return roundEN(id);
  state.reports[id] = r;
  state.scores[id] = Math.max(state.scores[id] || 0, r.score);
  delete state.runs[id];
  save();
  reportEN(id);
}
function reportEN(id) {
  const g = enGame(id),
    r = state.reports[id];
  const rows = r.answers
    .map((v, i) => {
      const q = lookupEN(id, i);
      return { q, v, i, ok: rightEN(q, v) };
    })
    .sort((a, b) => Number(a.ok) - Number(b.ok));
  render(
    `<div class="panel"><div class="cheer big">🏝️</div><h2>${g === 10 ? "Five speaking turns!" : r.score + " / 5 correct · " + r.score * 20 + "%"}</h2><p>${islandGames[g][1]} · Round ${enRound(id) + 1} · ${time(r.ms)}</p><div class="actions">${enRound(id) < 99 ? `<button class="on" onclick="roundEN(${enId(g, enRound(id) + 1)})">Round ${enRound(id) + 2} →</button>` : ""}<button class="on" onclick="roundEN(${id})">Try again</button><button onclick="game(${g},${Math.floor(enRound(id) / 10)})">All rounds</button><button onclick="island()">English Island</button></div>${rows.map(({ q, v, i, ok }) => `<details ${ok ? "" : 'open class="miss"'}><summary>Q${i + 1} · ${q.topic} · ${q.talk ? "Example" : ok ? "✓" : "Review"}</summary><h3>${q.prompt}</h3>${q.art}${q.letters ? huntEN(q, true) : ""}<p>${q.talk ? "Example" : escapeEN(v) + " →"} <b>${q.answer}</b></p>${q.hint}</details>`).join("")}</div>`,
  );
}
