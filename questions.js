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
