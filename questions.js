const subjects = [
  ["Numerical Ability", "🔢", "#367aea", "#e4efff"],
  ["Analytical Thinking", "🧩", "#9151dc", "#f1e7ff"],
  ["Visual Reasoning", "🎨", "#ef792c", "#fff0dd"],
  ["Logical Reasoning", "💡", "#129a81", "#dcf8ee"],
  ["Verbal Ability", "📚", "#db5288", "#ffe7f1"],
  ["Spatial Ability", "🧊", "#268fae", "#dff6ff"],
];
const pairs = [
  ["hot", "cold"],
  ["up", "down"],
  ["fast", "slow"],
  ["tall", "short"],
  ["big", "small"],
  ["full", "empty"],
  ["happy", "sad"],
  ["open", "closed"],
  ["wet", "dry"],
  ["day", "night"],
];
const groups = [
  ["fruit", "pear", "plum", "apple", "grape"],
  ["animal", "tiger", "lion", "zebra", "bear"],
  ["colour", "red", "blue", "green", "pink"],
  ["toy", "doll", "kite", "yo-yo", "teddy"],
  ["body part", "nose", "ear", "leg", "hand"],
  ["vehicle", "bus", "car", "train", "truck"],
  ["shape", "square", "circle", "triangle", "oval"],
  ["bird", "owl", "crow", "hen", "duck"],
  ["flower", "rose", "lily", "tulip", "daisy"],
  ["number", "one", "two", "three", "four"],
];
function classic(s, n, i) {
  const a = n + 3,
    b = i + 2 + (n % 3),
    k = (n + i) % 4,
    names = [
      "Avi",
      "Sam",
      "Kim",
      "Mia",
      "Leo",
      "Tia",
      "Ben",
      "Jay",
      "Zoe",
      "Raj",
    ];
  const [x, y, z, w] = Array.from({ length: 4 }, (_, j) => names[(n + j) % 10]);
  const shapes = ["🔵", "🔺", "🟩", "⭐"],
    dirs = ["↑", "→", "↓", "←"];
  const numeric = (p, v, h) => [p, v, h, [v - 1, v + 1, v + 2]];
  let q;
  if (s === 0)
    q = [
      numeric(`${a} + ${b} = ?`, a + b, `Count on ${b} steps from ${a}.`),
      numeric(`${a + b} − ${b} = ?`, a, `Take away ${b} from ${a + b}.`),
      numeric(
        `What comes next?  ${a}, ${a + b}, ${a + 2 * b}, ?`,
        a + 3 * b,
        `Add ${b} each time.`,
      ),
      numeric(
        `${x} has ${a} pairs of socks. How many socks is that?`,
        2 * a,
        "Each pair has two socks.",
      ),
      numeric(
        `${a} + ? = ${a + b}`,
        b,
        `Count the steps from ${a} to ${a + b}.`,
      ),
    ][i];
  if (s === 1) {
    const order = [x, y, z, w],
      item = ["first", "second", "third", "last"][k];
    q =
      i === 4
        ? numeric(
            `${x} has ${a} shells. ${y} has 2 more than ${x}. ${z} has 1 fewer than ${y}. How many does ${z} have?`,
            a + 1,
            "Add two, then take one away.",
          )
        : [
            `${y} is just behind ${x}. ${z} is just behind ${y}. ${w} is last. Who is ${item}?`,
            order[k],
            `The line goes ${order.join(", ")}.`,
            order,
          ];
    if (i < 4) {
      const clue = [
        `${x} has ${a} balls, ${y} has ${a + 2}, ${z} has ${a - 1} and ${w} has ${a + 1}. Who has the most?`,
        "",
        `${x} is taller than ${y}. ${z} is shorter than ${y} but taller than ${w}. Who is shortest?`,
        `${y} and ${w} wear hats. ${x} wears a cap. Who has a bare head among ${order.join(", ")}?`,
      ][i];
      if (clue)
        q = [
          clue,
          [y, x, w, z][i],
          [
            `${a + 2} is the biggest number.`,
            "",
            `Tall to short goes ${order.join(", ")}.`,
            `Only ${z} has no hat or cap.`,
          ][i],
          order,
        ];
    }
  }
  if (s === 2) {
    const pattern = [
      [0, 1],
      [0, 0, 1],
      [0, 1, 2],
      [0, 1, 1, 2],
      [0, 1, 2, 1],
    ][i].map((j) => shapes[(j + n) % 4]);
    const seq = Array.from(
      { length: pattern.length * 2 + (n % 3) },
      (_, j) => pattern[j % pattern.length],
    );
    q = [
      "What comes next? " + seq.join(" "),
      pattern[seq.length % pattern.length],
      "Repeat this group " + pattern.join(" "),
      shapes,
    ];
  }
  if (s === 3) {
    const step = i + 2,
      v = a + step * 2;
    q = [
      numeric(
        `I am between ${a} and ${a + 2}. What number am I?`,
        a + 1,
        "Count up one from the smaller number.",
      ),
      numeric(
        `${a}, ${a + 1}, ${a + 3}, ${a + 6}, ?`,
        a + 10,
        "Add 1, then 2, then 3, then 4.",
      ),
      numeric(
        `A robot changes 1 to ${1 + step} and 2 to ${2 + step}. What does ${a} become if it always adds the same number?`,
        a + step,
        `It adds ${step}.`,
      ),
      numeric(
        `Which number does not fit?  ${a}, ${a + step}, ${v + 1}, ${v + step}`,
        v + 1,
        `Counting by ${step} gives ${v} in third place.`,
      ),
      numeric(
        `A frog jumps forward 3 and back 1 each turn. It starts at ${a}. Where is it after two turns?`,
        a + 4,
        "It moves forward two spaces each turn.",
      ),
    ][i];
    if (i === 3) q[3] = [a, a + step, v + step];
  }
  if (s === 4) {
    const j = (n + i) % 10,
      [word, opp] = pairs[j],
      [group, ...words] = groups[j];
    q =
      i % 2
        ? [
            `Which word means the opposite of “${word}”?`,
            opp,
            `${word} and ${opp} are opposites.`,
            [1, 2, 3].map((d) => pairs[(j + d) % 10][1]),
          ]
        : [
            `Pick the word in this group — ${group}.`,
            words[k],
            `Other examples are ${words.filter((t) => t !== words[k]).join(", ")}.`,
            [1, 2, 3].map((d) => groups[(j + d) % 10][k + 1]),
          ];
  }
  if (s === 5) {
    const turn = [1, 3, 2, 2, 1][i];
    q = [
      `Start facing ${dirs[k]}. ${["Turn right.", "Turn left.", "Turn around.", "Turn left twice.", "Turn right twice, then left once."][i]} Which way do you face?`,
      dirs[(k + turn) % 4],
      "Follow the arrows clockwise for right and backwards for left. ↑ → ↓ ← ↑",
      dirs,
    ];
  }
  const [prompt, answer, hint, choices] = q;
  const options = choices.filter((t) => t !== answer);
  options.splice(
    Math.floor(4 * Math.abs(Math.sin(17 * n + 31 * i + 13 * s + 1))) % 4,
    0,
    answer,
  );
  return { prompt, answer, hint, options };
}

const range = (length) => Array.from({ length }, (_, i) => i);
function tiles(rows) {
  return (
    '<div class="diagram">' +
    rows
      .map(
        (row) =>
          "<div>" +
          row
            .map(
              (v) => `<span class="${v === "?" ? "missing" : ""}">${v}</span>`,
            )
            .join("") +
          "</div>",
      )
      .join("") +
    "</div>"
  );
}
function question(s, n, i) {
  if (n >= 10) return challenge(s, n, i);
  const level = Math.floor(n / 4),
    a = 4 + n + i,
    b = 2 + i + (n % 3),
    k = (n + i) % 4;
  function puzzle(
    topic,
    prompt,
    art,
    answer,
    hint,
    options = [answer - 2, answer - 1, answer + 1, answer],
  ) {
    let seed = 911 + s * 911 + n * 379 + i * 73;
    for (let j = 3; j > 0; j--) {
      seed = (seed * 16807) % 2147483647;
      const t = seed % (j + 1);
      [options[j], options[t]] = [options[t], options[j]];
    }
    return { topic, prompt, art, answer, hint, options };
  }
  if (s === 0 || (s === 3 && i === 0)) {
    const x = ["🍎", "🍐", "🍓", "🥝"][k],
      y = ["🍌", "🍇", "🍒", "🍊"][k];
    if (i === 0 || i === 3) {
      const count = 2 + level,
        sum = a + b;
      return puzzle(
        "Picture equations",
        "What is the missing total?",
        tiles([
          [x, "+", x, "=", 2 * a],
          [x, "+", y, "=", sum],
          [
            ...range(count * 2 - 1).map((j) => (j % 2 ? "+" : y)),
            "+",
            x,
            "=",
            "?",
          ],
        ]),
        a + count * b,
        `Each ${x} is half of ${2 * a}, so it is ${a}. Then ${y} is ${sum} − ${a} = ${b}. Add ${count} lots of ${b} to ${a} to get ${a + count * b}.`,
      );
    }
    if (i === 1) {
      const price = 3 + level;
      return puzzle(
        "Money",
        "You buy both toys. How much change do you get?",
        tiles([
          ["💵", "₹" + (a + 15 + (n % 3))],
          ["🧸", "₹" + a, "🚗", "₹" + (price + (n % 4))],
        ]),
        15 + (n % 3) - price - (n % 4),
        `The toys cost ₹${a} + ₹${price + (n % 4)} = ₹${a + price + (n % 4)}. Take that away from ₹${a + 15 + (n % 3)}.`,
      );
    }
    const rows = 3 + level,
      cols = 4 + (n % 3),
      gone = 1 + ((i + n) % 3);
    return puzzle(
      "Equal groups",
      i === 2
        ? "How many stars are left?"
        : "How many stars after you double the ones left?",
      tiles(
        range(rows).map((r) =>
          range(cols).map((c) =>
            r === rows - 1 && c >= cols - gone ? "·" : "⭐",
          ),
        ),
      ),
      (rows * cols - gone) * (i === 2 ? 1 : 2),
      `${rows} rows of ${cols} make ${rows * cols}. Subtract ${gone} empty spaces to get ${rows * cols - gone}.${i === 4 ? " Now add that number to itself." : ""}`,
    );
  }
  if (s === 1 && i % 2 === 0) {
    const pets = ["🐼", "🐸", "🐱", "🐶"],
      values = [a, a + 3, a - 2, a + 1].map(
        (_, j) => [a, a + 3, a - 2, a + 1][(j + k) % 4],
      );
    const art =
      '<div class="chart">' +
      values
        .map(
          (v, j) =>
            `<div>${pets[j]}<b style="width:${(v * 75) / (a + 3)}%">${v}</b></div>`,
        )
        .join("") +
      "</div>";
    const total = values[0] + values[1],
      other = values[2] + values[3];
    return puzzle(
      "Reading charts",
      [
        "How many points did 🐼 and 🐸 win together?",
        "",
        "How many more points did the winner get than 🐱?",
        "",
        "How many points separate team 🐼🐸 and team 🐱🐶?",
      ][i],
      art,
      [total, 0, a + 3 - values[2], 0, Math.abs(total - other)][i],
      [
        `Add ${values[0]} and ${values[1]}.`,
        "",
        `The highest score is ${a + 3}. Subtract the cat’s ${values[2]} points.`,
        "",
        `The teams scored ${total} and ${other}. Subtract the smaller total from the larger one.`,
      ][i],
      i === 2 ? [0, 2, 3, 5] : i === 4 ? [0, 2, 4, 6] : undefined,
    );
  }
  if (s === 2) {
    const shapes = ["🔵", "🔺", "🟨", "🟣"],
      size = 4,
      step = i % 2 ? 3 : 1;
    const grid = range(size).map((r) =>
      range(size).map(
        (c) =>
          shapes[(n + r * (i + 1) + c * step + Math.floor(n / 4) * r * r) % 4],
      ),
    );
    const col = (n + 2 * i) % size,
      row = (n + i) % size,
      answer = grid[row][col];
    grid[row][col] = "?";
    return puzzle(
      "Pattern grids",
      "Which piece fills the gap? Follow the same cycle in every row.",
      tiles(grid),
      answer,
      `Read each row in this order, starting at any piece: ${range(4)
        .map((j) => shapes[(j * step) % 4])
        .join(
          " ",
        )}. The missing row reads ${grid[row].map((v) => (v === "?" ? answer : v)).join(" ")}.`,
      shapes,
    );
  }
  if (s === 3) {
    const delta = 2 + (n % 4),
      start = a + 2,
      seq = [start],
      steps = [];
    for (let j = 0; j < 5; j++) {
      const inc = [
        0,
        j + delta,
        j % 2 ? -1 : delta,
        delta + level,
        j % 2 ? delta : 1,
      ][i];
      steps.push(inc);
      seq.push(seq.at(-1) + inc);
    }
    const missing = i === 3 ? 3 : 5,
      answer = seq[missing];
    return puzzle(
      "Number patterns",
      "Which number belongs in the gap?",
      tiles([seq.map((v, j) => (j === missing ? "?" : v))]),
      answer,
      `The jumps are ${steps.map((t) => (t > 0 ? "+" + t : t)).join(", ")}. Start at ${start} and follow them to get ${seq.join(", ")}.`,
    );
  }
  if (s === 4 && i % 2 === 0) {
    const bank = [
      ["🌧️", "🎀", "rain", "bow", "rainbow"],
      ["☀️", "🌻", "sun", "flower", "sunflower"],
      ["⭐", "🐟", "star", "fish", "starfish"],
      ["🦷", "🪥", "tooth", "brush", "toothbrush"],
      ["🔥", "🪰", "fire", "fly", "firefly"],
      ["❄️", "👨", "snow", "man", "snowman"],
      ["🍳", "🍰", "pan", "cake", "pancake"],
      ["🧈", "🪰", "butter", "fly", "butterfly"],
      ["🐉", "🪰", "dragon", "fly", "dragonfly"],
      ["🌙", "💡", "moon", "light", "moonlight"],
    ];
    const [l, r, left, right, word] = bank[(n + 3 * i) % 10];
    return puzzle(
      "Compound words",
      i === 0
        ? "Join the picture words. Which spelling is right?"
        : i === 2
          ? "Which word finishes the picture word?"
          : "Which word starts the picture word?",
      tiles([
        [l, "+", r, "=", i === 0 ? "?" : i === 2 ? left + "…" : "…" + right],
      ]),
      i === 0 ? word : i === 2 ? right : left,
      `${left} + ${right} makes ${word}.`,
      i === 0
        ? [word, right + left, left + right.slice(1), left.slice(1) + right]
        : [
            ...new Set([
              i === 2 ? right : left,
              "bird",
              "ball",
              "tree",
              "cake",
            ]),
          ].slice(0, 4),
    );
  }
  if (s === 5) {
    const icons = [
      "🍉",
      "🍎",
      "🍇",
      "🍌",
      "🫐",
      "🍐",
      "🥝",
      "🍓",
      "🍒",
      "🍊",
      "🥕",
      "🍍",
      "🥑",
      "🌽",
      "🥭",
      "🍋",
    ];
    const cells = range(16).map((j) => icons[(j + n) % 16]),
      start = (5 + n * 3 + i) % 16;
    let pos = start;
    const moves = [],
      path = [];
    for (let j = 0; j < 3 + level + (i % 2); j++) {
      const options = [
        pos > 3 && -4,
        pos % 4 < 3 && 1,
        pos < 12 && 4,
        pos % 4 > 0 && -1,
      ].filter((d) => d && d !== -moves.at(-1) && pos + d !== start);
      if (!options.length) options.push(-moves.at(-1));
      const d = options[(n + i * 3 + j) % options.length];
      moves.push(d);
      pos += d;
      path.push(cells[pos]);
    }
    cells[start] = "🦊";
    const arrows = moves.map(
      (d) => ({ "-4": "↑", 1: "→", 4: "↓", "-1": "←" })[d],
    );
    return puzzle(
      "Map reading",
      "Move the fox one square per arrow. Where does it stop?",
      tiles([...range(4).map((j) => cells.slice(j * 4, j * 4 + 4)), arrows]),
      cells[pos],
      `Start at 🦊. Follow ${arrows.map((v, j) => v + " " + path[j]).join("  ")}.`,
      [
        cells[pos],
        ...cells
          .filter((v, j) => j !== start && j !== pos)
          .slice(n % 9, (n % 9) + 3),
      ],
    );
  }
  return {
    ...classic(s, n, i),
    topic: s === 1 ? "Using clues" : "Opposites",
    art: "",
  };
}

// 0–59 are the original sheets. 60–1259 belong to English Island.
const sheetId = (s, n) => (n < 10 ? 10 * s + n : 1260 + 90 * s + n - 10);
const sheetSubject = (id) =>
  id < 60
    ? Math.floor(id / 10)
    : id >= 1260
      ? Math.floor((id - 1260) / 90)
      : -1;
const sheetNumber = (id) => (id < 60 ? id % 10 : 10 + ((id - 1260) % 90));
const ordinal = [
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
  "sixth",
  "seventh",
  "eighth",
];
const directionIcons = ["↑", "→", "↓", "←"];
const symbols = [
  "🔺",
  "🟦",
  "⭐",
  "🟢",
  "💜",
  "🌙",
  "🌸",
  "🍎",
  "🦋",
  "🔔",
  "🎈",
  "🌵",
  "🐳",
  "🏀",
  "🧩",
  "🍄",
  "🍋",
  "💎",
  "🐞",
  "🧸",
  "🪁",
  "🚗",
  "🥕",
  "🏠",
  "🐢",
];
function challenge(s, n, i) {
  const stage = Math.floor(n / 10),
    step = n % 10,
    seed = n * 1093 + i * 79 + s * 547;
  const hard = step % 5 >= 3 || step >= 5;
  const a = stage * 10 + 3 + ((step * 7 + i * 3 + stage) % 10),
    b = 2 + (seed % 4) + Math.floor(stage / 2),
    d = 2 + Math.floor(n / 15);
  const deck = shuffle(symbols, seed),
    [x, y, z] = deck;
  const ask = (topic, prompt, answer, hint, art = "", choices) => {
    const pool = choices || [
      answer,
      answer + 1,
      answer - 1,
      answer + b,
      answer + 2,
      answer + 3,
      answer + 4,
    ];
    const alternatives = shuffle(
      [...new Set(pool)].filter(
        (o) => o !== answer && !(typeof o === "number" && o < 0),
      ),
      seed + 91,
    ).slice(0, 3);
    return {
      topic,
      prompt,
      art,
      answer,
      hint,
      options: shuffle([answer, ...alternatives], seed),
    };
  };
  const chart = (scores) =>
    '<div class="chart">' +
    scores
      .map(
        (v, j) =>
          `<div>${deck[j]}<b style="width:${Math.max(14, (75 * v) / Math.max(...scores))}%">${v}</b></div>`,
      )
      .join("") +
    "</div>";
  if (s === 0) {
    const bonus = stage >= 4 ? b : 0;
    switch (i) {
      case 0: {
        const extra = stage >= 6 ? d : 0;
        return ask(
          "Missing numbers",
          "Which number goes in the box?",
          a,
          `Undo the steps backwards. ${a + b - extra} + ${extra} − ${b} = ${a}.`,
          tiles([
            ["?", "+", b, ...(extra ? ["−", extra] : []), "=", a + b - extra],
          ]),
        );
      }
      case 1: {
        const cost = b * d + bonus,
          paid = cost + a;
        return ask(
          "Shopping",
          `You buy ${d} toys at ₹${b} each${bonus ? " and a bag for ₹" + bonus : ""}. You pay ₹${paid}. How much change in rupees?`,
          paid - cost,
          `The toys cost ${d} × ${b} = ₹${d * b}. The total is ₹${cost}. Subtract it from ₹${paid}.`,
          tiles([range(d).map(() => x)]),
        );
      }
      case 2: {
        const left = stage >= 3 ? 1 + step : 0,
          total = a * d + left;
        return ask(
          "Sharing",
          `You have ${total} beads. ${left ? "Put " + left + " aside. " : ""}Share the rest equally between ${d} friends. How many each?`,
          a,
          `${total} − ${left} = ${total - left}. Divide that by ${d} to get ${a}.`,
          tiles([range(d).map(() => "👤")]),
        );
      }
      case 3: {
        const mins = 5 * (1 + step),
          hour = 1 + (n % 8),
          elapsed = 5 * (b + stage + step),
          start = 60 * hour + mins;
        const clock = (t) => Math.floor(t / 60) % 12 || 12;
        const fmt = (t) => clock(t) + ":" + String(t % 60).padStart(2, "0");
        return ask(
          "Time",
          `A trip begins at ${fmt(start)}. It lasts ${elapsed} minutes. When does it end?`,
          fmt(start + elapsed),
          `Move forward ${Math.floor(elapsed / 60)} full hours and ${elapsed % 60} minutes. Every 60 minutes starts a new hour.`,
          tiles([["🚌", "→", "🏫"]]),
          [0, 5, -5, 30, 60].map((t) => fmt(start + elapsed + t)),
        );
      }
      case 4: {
        const remove = hard ? b : 0,
          halves = d * a + remove;
        return ask(
          "Fractions",
          `A box holds ${halves * 2} stars. You keep half${remove ? " and give away " + remove + " of your half" : ""}. You put your stars in ${d} equal rows. How many in one row?`,
          a,
          `Half of ${halves * 2} is ${halves}.${remove ? " Take away " + remove + "." : ""} Divide ${halves - remove} by ${d}.`,
        );
      }
    }
  }
  if (s === 1) {
    const vals = shuffle(
      [a, a + b, a + b + d, a + 2 * b + d, a + 3 * b + d, a + 3 * b + 2 * d],
      seed,
    ).slice(0, 4 + Math.floor(stage / 4));
    const order = vals.map((_, j) => j).sort((u, v) => vals[v] - vals[u]);
    if (i === 0) {
      const rank = 1 + (seed % (vals.length - 1));
      return ask(
        "Rankings",
        `Who came ${ordinal[rank]} if the highest score wins?`,
        deck[order[rank]],
        "From highest to lowest: " +
          order.map((j) => deck[j] + " " + vals[j]).join(", "),
        chart(vals),
        deck.slice(0, vals.length),
      );
    }
    if (i === 1) {
      const gap = Math.abs(vals[0] + vals[1] - vals[2] - vals[3]);
      return ask(
        "Team totals",
        `Compare team ${x}${y} with team ${z}${deck[3]}. How many points separate their totals?`,
        gap,
        `The two totals are ${vals[0] + vals[1]} and ${vals[2] + vals[3]}. Subtract the smaller from the larger.`,
        chart(vals),
      );
    }
    if (i === 2) {
      const names = shuffle(
        ["Mia", "Ben", "Leo", "Sam", "Ava", "Max", "Kim", "Jo"],
        seed,
      ).slice(0, 4 + Math.floor(stage / 3));
      const rank = (step + stage) % names.length;
      const clues = names
        .slice(1)
        .map((name, j) =>
          j % 2
            ? name + " is just behind " + names[j] + "."
            : names[j] + " is just ahead of " + name + ".",
        );
      return ask(
        "Line order",
        `Who is ${ordinal[rank]} from the ${hard ? "back" : "front"}?`,
        names[hard ? names.length - 1 - rank : rank],
        "Front to back: " + names.join(" → "),
        '<div class="reading">' + shuffle(clues, seed).join(" ") + "</div>",
        names,
      );
    }
    if (i === 3) {
      const factor = stage < 4 ? 2 : 3,
        each = b + step;
      return ask(
        "Balances",
        "How much does one " + y + " weigh?",
        a,
        `Each ${x} weighs ${each}. Subtract ${each} from ${a + each} to find ${y}.`,
        tiles([
          [...range(factor).map(() => x), "=", each * factor],
          [x, "+", y, "=", each + a],
        ]),
      );
    }
    const total = vals.reduce((sum, v) => sum + v, 0),
      missing = seed % vals.length;
    return ask(
      "Missing data",
      `All the scores add up to ${total}. What score is missing?`,
      vals[missing],
      `The visible scores add to ${total - vals[missing]}. Subtract that from ${total}.`,
      tiles([
        deck.slice(0, vals.length),
        vals.map((v, j) => (j === missing ? "?" : v)),
      ]),
    );
  }
  if (s === 2) {
    const length = 4 + Math.floor(stage / 4),
      set = deck.slice(0, length);
    if (i === 0) {
      const stride = 1 + (step % (length - 1)),
        gap = hard ? seed % length : length - 1;
      const rows = range(3 + Math.floor(stage / 4)).map((r) =>
        range(length).map((j) => set[(j + r * stride) % length]),
      );
      const answer = rows.at(-1)[gap];
      rows.at(-1)[gap] = "?";
      return ask(
        "Sliding patterns",
        "Each row shifts by the same amount. Which piece is missing?",
        answer,
        `Move each symbol ${stride} places left. Wrap around at the edge.`,
        tiles(rows),
        set,
      );
    }
    if (i === 1) {
      const grid = range(length).map((j) => shuffle(set, seed + j * 37)),
        row = seed % length,
        col = (seed + 1) % length;
      const answer = grid[row][col];
      grid[row][col] = "?";
      return ask(
        "Missing symbol",
        "Every row contains each symbol once. What is missing?",
        answer,
        "Cross off the symbols already in row " +
          (row + 1) +
          ". Only " +
          answer +
          " remains.",
        tiles(grid),
        set,
      );
    }
    if (i === 2) {
      const half = shuffle(set, seed + 1),
        mirror = [...half].reverse(),
        gap = seed % length;
      const shift = stage >= 5 ? 1 + (step % (length - 1)) : 0;
      mirror.push(...mirror.splice(0, shift));
      const answer = mirror[gap];
      mirror[gap] = "?";
      return ask(
        "Reflection",
        "Read the first row backwards." +
          (shift
            ? " Then shift it left " + shift + " places, wrapping around."
            : "") +
          " Fill the gap.",
        answer,
        `Count ${((gap + shift) % length) + 1} from the right in the top row.`,
        tiles([half, mirror]),
        set,
      );
    }
    if (i === 3) {
      const grid = range(length).map((r) =>
        range(length).map((j) => set[(j + r) % length]),
      );
      const row = seed % length,
        col = (step + stage) % length,
        answer = grid[row][col];
      grid[row][col] = grid[row][(col + 1) % length];
      return ask(
        "Spot the change",
        "Each row should have one of each symbol. Which symbol must you put back?",
        answer,
        `Row ${row + 1} repeats a symbol. It needs ${answer}.`,
        tiles(grid),
        set,
      );
    }
    const size = length,
      items = shuffle(
        range(size * size).map((j) =>
          j < stage + step + 2 ? x : set[1 + (j % (length - 1))],
        ),
        seed,
      );
    if (stage >= 6) {
      const inside = items.filter(
        (v, j) =>
          j % size > 0 &&
          j % size < size - 1 &&
          j >= size &&
          j < size * (size - 1),
      );
      return ask(
        "Visual counting",
        `How many ${x} are inside the grid if you ignore the outer border?`,
        inside.filter((t) => t === x).length,
        "Skip the first and last rows and columns. Count only these symbols: " +
          inside.join(" "),
        tiles(range(size).map((r) => items.slice(r * size, (r + 1) * size))),
      );
    }
    return ask(
      "Visual counting",
      `How many ${x} are in the grid?`,
      stage + step + 2,
      "Count by row: " +
        range(size)
          .map(
            (r) =>
              items.slice(r * size, (r + 1) * size).filter((t) => t === x)
                .length,
          )
          .join(" + "),
      tiles(range(size).map((r) => items.slice(r * size, (r + 1) * size))),
    );
  }
  if (s === 3) {
    if (i < 2) {
      const seq = [a],
        steps = range(5).map((j) =>
          i === 0 ? b + j * (stage < 5 ? 1 : 2) : j % 2 ? -d : b + d,
        );
      for (const jump of steps) seq.push(seq.at(-1) + jump);
      const gap = hard ? 2 + (seed % 3) : 5,
        answer = seq[gap];
      seq[gap] = "?";
      return ask(
        "Changing steps",
        i === 0
          ? "The jumps grow by the same amount. Find the missing number."
          : "Two different jumps repeat. Find the missing number.",
        answer,
        "The jumps are " +
          steps.map((t) => (t > 0 ? "+" + t : t)).join(", ") +
          ".",
        tiles([seq]),
      );
    }
    if (i === 2) {
      const f = (t) => t * d + b;
      return ask(
        "Number machine",
        "The robot multiplies, then adds a fixed number. What comes out last?",
        f(a),
        `Multiply by ${d}, then add ${b}. ${a} × ${d} + ${b} = ${f(a)}.`,
        tiles([
          [1, "→", f(1)],
          [2, "→", f(2)],
          [a, "→", "?"],
        ]),
      );
    }
    if (i === 3) {
      const cycle = deck.slice(0, 3 + Math.floor(stage / 3)),
        turn = a + b,
        answer = cycle[(turn - 1) % cycle.length];
      return ask(
        "Repeating cycles",
        `The row repeats forever. What is at position ${turn}? Count the first as 1.`,
        answer,
        `Each group has ${cycle.length} pieces. Position ${turn} matches piece ${1 + ((turn - 1) % cycle.length)}.`,
        tiles([cycle, cycle]),
        cycle.length === 3 ? [...cycle, deck[3]] : cycle,
      );
    }
    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      start = n % 7,
      offset = hard ? -a : a;
    return ask(
      "Calendar clues",
      `Today is ${days[start]}. What day ${hard ? "was it " + a + " days ago" : "will it be in " + a + " days"}?`,
      days[(start + offset + 700) % 7],
      `Each week has seven days. Move ${hard ? "back" : "forward"} ${a % 7} days after removing whole weeks.`,
      "",
      days,
    );
  }
  if (s === 4) {
    const bank = banks[(stage + i) % 5],
      words = shuffle(bank, seed)
        .slice(0, 4 + Math.floor(stage / 4))
        .map((t) => t[0]);
    if (i === 0) {
      const sorted = [...words].sort(),
        index = seed % words.length;
      return ask(
        "Dictionary order",
        `Which word comes ${ordinal[index]} when you sort these words alphabetically?`,
        sorted[index],
        sorted.join(" → "),
        '<div class="reading">' + words.join(" · ") + "</div>",
        words,
      );
    }
    if (i === 1) {
      const word = bank[(n + stage) % 20][0],
        j = (seed + stage) % (word.length - 1),
        letters = word.split(""),
        answer = letters.splice(j, 2, "__").join("");
      return ask(
        "Letter pairs",
        "Which two letters complete the picture word?",
        answer,
        "The word is " +
          word +
          ". The missing pair starts at letter " +
          (j + 1) +
          ".",
        tiles([[bank[(n + stage) % 20][1]], letters]),
        [answer, ...["ar", "ea", "oo", "in", "le", "ou", "ai"]],
      );
    }
    if (i === 2) {
      const index = seed % words.length,
        word = words[index],
        mix = shuffle(word, seed);
      if (mix.join("") === word) mix.push(mix.shift());
      const indexFromEnd = 1 + (seed % Math.min(3, word.length));
      if (stage >= 6)
        return ask(
          "Letter detective",
          `Unscramble the picture word. Which letter is ${ordinal[indexFromEnd - 1]} from the end?`,
          word.at(-indexFromEnd),
          "The word is " + word + ". Count backwards from the last letter.",
          tiles([[bank.find((entry) => entry[0] === word)[1]], mix]),
          [...word, ..."abcdefghijklmnopqrstuvwxyz"],
        );
      return ask(
        "Letter detective",
        "Which word uses every letter exactly once?",
        word,
        "Rearrange the letters to spell " + word + ".",
        tiles([mix]),
        words,
      );
    }
    if (i === 3) {
      const one = allPairs[(n * 3) % allPairs.length],
        two = allPairs[(n * 3 + 17 + Math.floor(n / 35)) % allPairs.length];
      return ask(
        "Word relationships",
        `${one[0]} goes with ${one[1]}. What goes with ${two[0]} in the same way?`,
        two[1],
        `The words are opposites. The opposite of ${two[0]} is ${two[1]}.`,
        "",
        [two[1], two[0], ...words],
      );
    }
    const letters = words.join(""),
      vowels = letters.match(/[aeiou]/g).length;
    return ask(
      "Vowel hunt",
      hard
        ? "How many consonants are there in all? Count Y as a consonant."
        : "Count all the vowels. Use A, E, I, O and U.",
      hard ? letters.length - vowels : vowels,
      `There are ${letters.length} letters and ${vowels} vowels. The other ${letters.length - vowels} are consonants.`,
      '<div class="reading">' + words.join(" · ") + "</div>",
    );
  }
  const width = 4 + Number(stage >= 5),
    grid = range(width).map((j) => deck.slice(j * width, j * width + width));
  const row = seed % width,
    col = (step + stage) % width,
    answer = grid[row][col];
  if (i === 0) {
    const start = seed % 4,
      turns = range(
        2 + Math.floor(stage / 2) + Number(hard) + Number(stage >= 7),
      ).map((j) => shuffle([1, -1, 2], seed + 113 * j)[0]);
    let facing = start;
    const trace = turns.map(
      (t) => directionIcons[(facing = (facing + t + 4) % 4)],
    );
    return ask(
      "Turns",
      "Start facing " +
        directionIcons[start] +
        ". Turn " +
        turns
          .map((t) => (t === 1 ? "right" : t === 2 ? "around" : "left"))
          .join(", then ") +
        ". Which way do you face?",
      directionIcons[facing],
      "After each turn: " + trace.join("  "),
      tiles([[directionIcons[start]]]),
      directionIcons,
    );
  }
  if (i === 1)
    return ask(
      "Mirror map",
      `Flip the grid left to right. What is now in row ${row + 1}, column ${width - col}? Count from the top left.`,
      answer,
      `Row ${row + 1} stays the same. Look in the original column ${col + 1}.`,
      tiles(grid),
      deck,
    );
  if (i === 2)
    return ask(
      "Quarter turn",
      `Turn the whole grid a quarter turn clockwise. What is now in row ${col + 1}, column ${width - row}? Count from the top left.`,
      answer,
      `The original row ${row + 1}, column ${col + 1} moves to this square.`,
      tiles(grid),
      deck,
    );
  if (i === 3) {
    const coords = range(2 + Math.floor(stage / 3) + Number(hard)).map((j) => [
      (row + j + 1) % width,
      (col + 2 * j + 1) % width,
    ]);
    coords.push([row, col]);
    const route = coords
      .slice(1)
      .map(([r, c], j) => {
        const dy = r - coords[j][0],
          dx = c - coords[j][1];
        return [
          dy ? (dy > 0 ? "↓" : "↑") + Math.abs(dy) : "",
          dx ? (dx > 0 ? "→" : "←") + Math.abs(dx) : "",
        ]
          .filter(Boolean)
          .join(" ");
      })
      .join(" · ");
    return ask(
      "Route finder",
      "Start at " +
        grid[coords[0][0]][coords[0][1]] +
        ". Follow each arrow by the number of squares shown. Where do you end?",
      answer,
      "Each stop: " + coords.map(([r, c]) => grid[r][c]).join(" → "),
      tiles(grid) + '<div class="reading">' + route + "</div>",
      deck,
    );
  }
  const heights = range(3 + Number(stage >= 5)).map((_, j) =>
    shuffle(
      range(3 + stage + Math.floor(step / 3)).map((k) => k + 1),
      seed + j * 59,
    ).slice(0, 3),
  );
  const sum = heights.flat().reduce((m, t) => m + t, 0);
  return ask(
    "Cube towers",
    "Each tile shows the number of cubes in a tower. How many cubes are there altogether?",
    sum,
    "Add the row totals: " +
      heights.map((line) => line.reduce((m, t) => m + t, 0)).join(" + "),
    tiles(heights),
  );
}
