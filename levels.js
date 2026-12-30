// The original 60 English IDs remain valid in saved profiles and reports.
const enId = (g, r) => (r < 5 ? 60 + 5 * g + r : 120 + 95 * g + r - 5);
const enGame = (id) =>
  id < 120 ? Math.floor((id - 60) / 5) : Math.floor((id - 120) / 95);
const enRound = (id) => (id < 120 ? id % 5 : 5 + ((id - 120) % 95));
const enDone = (g) =>
  range(100).filter((r) => enId(g, r) in state.scores).length;
const pictureBands = [
  "First words",
  "Close choices",
  "Find the clue",
  "Spot the spelling",
  "Missing letters",
  "Name the picture",
  "Two or more",
  "Count and spell",
  "Describe it",
  "Follow the order",
  "Find the position",
  "Read two clues",
  "Build a phrase",
  "Fix a mistake",
  "Write a sentence",
  "Make it plural",
  "Ask a question",
  "Compare two groups",
  "Reverse the order",
  "Sentence master",
];
const banks = [
  "cat🐈 dog🐕 cow🐄 pig🐖 rat🐀 goat🐐 duck🦆 frog🐸 bear🐻 lion🦁 horse🐎 panda🐼 tiger🐅 rabbit🐇 monkey🐒 turtle🐢 penguin🐧 dolphin🐬 elephant🐘 crocodile🐊",
  "egg🥚 pie🥧 bun🥯 nut🥜 pear🍐 kiwi🥝 cake🎂 taco🌮 apple🍎 peach🍑 lemon🍋 mango🥭 orange🍊 banana🍌 carrot🥕 tomato🍅 potato🥔 pancake🥞 sandwich🥪 strawberry🍓",
  "pen🖊️ key🔑 cup🥤 bag👜 book📘 ball⚽ bell🔔 drum🥁 lamp💡 clock🕒 ruler📏 paintbrush🖌️ chair🪑 pencil✏️ guitar🎸 camera📷 trumpet🎺 umbrella☂️ computer💻 telephone☎️",
  "ant🐜 bee🐝 bat🦇 owl🦉 fox🦊 crab🦀 bird🐦 snail🐌 shark🦈 snake🐍 whale🐋 zebra🦓 camel🐪 koala🐨 parrot🦜 spider🕷️ giraffe🦒 chicken🐓 butterfly🦋 kangaroo🦘",
  "car🚗 bus🚌 van🚐 bike🚲 boat⛵ tent⛺ tree🌳 star⭐ moon🌙 train🚂 house🏠 truck🚚 plane✈️ flower🌷 rocket🚀 castle🏰 tractor🚜 balloon🎈 mountain⛰️ helicopter🚁",
].map((row) => row.split(" ").map((x) => x.match(/^([a-z]+)(.+)$/).slice(1)));
const plural = (w) =>
  ({ potato: "potatoes", tomato: "tomatoes", mango: "mangoes", bus: "buses" })[
    w
  ] ||
  (/[^aeiou]y$/.test(w)
    ? w.slice(0, -1) + "ies"
    : /(ch|sh|x|s)$/.test(w)
      ? w + "es"
      : w + "s");
const numbersEN =
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(
    " ",
  );
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const shades = [
  ["red", "🔴"],
  ["blue", "🔵"],
  ["green", "🟢"],
  ["yellow", "🟡"],
  ["purple", "🟣"],
];
const extraPairs =
  "early late|above below|inside outside|front back|push pull|give take|laugh cry|win lose|rich poor|strong weak|safe dangerous|right wrong|sweet sour|kind unkind|smooth rough|deep shallow|thick thin|wide narrow|noisy quiet|awake asleep|remember forget|buy sell|arrive leave|always never|before after|begin end|same different|float sink|love hate|bright dark|straight curved|heavy light|empty full|beautiful ugly|brave afraid|true false|careful careless|polite rude|possible impossible|tidy untidy|healthy unhealthy|useful useless|friendly unfriendly|agree disagree|appear disappear"
    .split("|")
    .map((p) => p.split(" "));
const allPairs = contrasts.concat(extraPairs);
function advanced(g, r, i) {
  if (g === 11) return advanced((r + 3 * i) % 10, r, i);
  const band = Math.floor(r / 5),
    step = r % 5,
    seed = r * 157 + i * 43 + g * 89;
  // Each successive round replaces another supported task with independent recall.
  const hard = (i + band) % 5 <= step;
  const bank = banks[(i + band + g) % 5];
  const index = Math.min(
    19,
    Math.floor((band - 1) * 0.65) + step + ((i + g + band) % 4),
  );
  const [w, p] = bank[index],
    [v, b] = bank[(index + 7) % 20],
    [u, c] = bank[(index + 13) % 20];
  const [colour, dot] = shades[(r + i) % 5],
    count = 2 + (seed % 3),
    num = numbersEN[count],
    many = plural(w),
    other = plural(v);
  const art = (val) => '<div class="sticker">' + val + "</div>";
  const scene = tiles([
    [dot, p, b],
    [c, "⭐", "🏠"],
  ]);
  const q = (prompt, answer, hint, display = art(p), choices) => ({
    topic: islandGames[g][1],
    prompt,
    answer,
    hint,
    art: display,
    options: choices && shuffle(choices, seed),
    strict: (g === 0 && band >= 14) || (g === 5 && answer.endsWith(".")),
  });
  const choices = [w, v, u, bank[(index + 3) % 20][0]];
  const guide = (answer) =>
    hard
      ? ""
      : " Start with “" +
        answer.slice(0, Math.max(1, Math.floor(answer.length / 3))) +
        "…”.";
  const write = (prompt, answer, hint, display) =>
    q(prompt + guide(answer), answer, hint, display);
  const phrase = num + " " + many,
    group = tiles([range(count).map(() => p)]);
  const label = p + " = " + w + ". " + b + " = " + v + ".";
  const wrong = w.slice(0, -2) + w.at(-1) + w.at(-2);
  const mask = (s, n) => s.slice(0, n) + "_".repeat(Math.max(0, s.length - n));
  const name = [
    "Mia",
    "Leo",
    "Ben",
    "Sam",
    "Zoe",
    "Tom",
    "Ava",
    "Max",
    "Kim",
    "Dan",
  ][(r + 2 * i) % 10];
  if (g === 0) {
    const pair = tiles([[p, b]]),
      line = tiles([[c, p, b]]);
    switch (band) {
      case 1:
        return q(
          "Which word names this picture?",
          w,
          label,
          art(p),
          choices.slice(0, hard ? 4 : 3),
        );
      case 2:
        return q(
          "Which picture belongs to the word “" +
            w +
            "”? Ignore the picture of the " +
            v +
            ".",
          p,
          label,
          "",
          [
            p,
            b,
            c,
            bank[(index + 3) % 20][1],
            bank[(index + 4) % 20][1],
            bank[(index + 5) % 20][1],
          ].slice(0, hard ? 6 : 5),
        );
      case 3:
        return q(
          "Which spelling is right?",
          w,
          "Spell it " + [...w].join(" · ") + ".",
          art(p),
          [
            w,
            wrong === w ? w.slice(0, -1) : wrong,
            w.slice(1),
            w + w.at(-1),
          ].slice(0, hard ? 4 : 3),
        );
      case 4:
        return q("Type the whole word. " + mask(w, hard ? 1 : 2), w, label);
      case 5:
        return write(
          "Type the picture word (" + w.length + " letters).",
          w,
          label,
        );
      case 6:
        return write(
          "Type one word for these. Use the plural.",
          many,
          "One " + w + ", two " + many + ".",
          tiles([[p, p]]),
        );
      case 7:
        return write(
          "Write the number and noun in words, like “two cats”.",
          phrase,
          "Use " + num + " and the plural of " + w + ".",
          group,
        );
      case 8:
        return write(
          "The dot gives the colour. Write colour + noun.",
          colour + " " + w,
          "Colour first, then the picture word.",
          tiles([[dot, p]]),
        );
      case 9:
        return write(
          "Name both pictures from left to right. Join them with “and”.",
          w + " and " + v,
          label,
          pair,
        );
      case 10:
        return write(
          "What is between the other two? Type “the” and the noun.",
          "the " + w,
          "Look at the middle picture. " + label,
          line,
        );
      case 11:
        return write(
          "Start at " +
            u +
            ". Move two places right. Write the plural of what you find.",
          other,
          "The last picture is a " + v + ". More than one makes " + other + ".",
          line,
        );
      case 12:
        return write(
          "Write number + colour + plural noun. The dot gives the colour.",
          num + " " + colour + " " + many,
          "Count the objects only. Put the colour before the plural noun.",
          tiles([[dot, ...range(count).map(() => p)]]),
        );
      case 13:
        return write(
          "Correct both words in “" +
            numbersEN[count + 1] +
            " " +
            w +
            "”. Write the true count in words and the plural.",
          phrase,
          "Count carefully, then change " + w + " to " + many + ".",
          group,
        );
      case 14:
        return write(
          "Write a sentence starting “I see”. Use a or an and finish with a full stop.",
          "I see " + (/^[aeiou]/.test(w) ? "an " : "a ") + w + ".",
          "Use an before a vowel sound. Remember the full stop.",
        );
      case 15:
        return write(
          "Change “This is my " + w + ".” to a plural sentence.",
          "These are my " + many + ".",
          "This becomes These, is becomes are, and " +
            w +
            " becomes " +
            many +
            ".",
          group,
        );
      case 16:
        return write(
          "Turn “These are your " + many + ".” into a yes or no question.",
          "Are these your " + many + "?",
          "Move Are to the front and end with a question mark.",
          group,
        );
      case 17:
        return write(
          "Which group is bigger? Write “There are more ___ than ___.”",
          "There are more " + many + " than " + other + ".",
          "Compare the rows and use two plural nouns.",
          tiles(
            shuffle(
              [range(count).map(() => p), range(count - 1).map(() => b)],
              seed,
            ),
          ),
        );
      case 18:
        return write(
          "Read from right to left. Use “First ___, then ___, finally ___.”",
          "First " + v + ", then " + w + ", finally " + u + ".",
          "Start at " + b + ", move to " + p + ", then finish at " + c + ".",
          line,
        );
      case 19:
        return write(
          "Write “I can see ___ and ___.” Use both counts in words, top group first.",
          "I can see " +
            phrase +
            " and " +
            numbersEN[count + 1] +
            " " +
            other +
            ".",
          "Count each group separately. Use a plural after each number.",
          tiles([range(count).map(() => p), range(count + 1).map(() => b)]),
        );
    }
  }
  if (g === 1) {
    const text = [
      `I can see the ${w}.`,
      `Look! ${name} can see ${phrase}.`,
      `Where did ${name} see the ${w} and the ${v}?`,
      `After lunch, ${name} drew ${phrase} and a picture of the ${v}.`,
      `"Can you draw ${phrase}?" asked ${name}. "Yes, I can!"`,
    ][Math.floor(band / 4)];
    return {
      ...q(
        "Copy every letter and punctuation mark.",
        text +
          (hard
            ? " " + ["Wow!", "Look!", "Really?", "Fantastic!", "Great!"][step]
            : ""),
        "Check spaces and punctuation.",
      ),
      copy: true,
    };
  }
  if (g === 2) {
    const size = Math.max(w.length, 6 + Math.floor(band / 5) + (hard ? 1 : 0)),
      vertical = seed % 2 === 1;
    const start =
      (seed % size) * (vertical ? 1 : size) +
      (seed % (size - w.length + 1)) * (vertical ? size : 1);
    const path = range(w.length).map((j) => start + j * (vertical ? size : 1));
    const letters = range(size * size).map(
      (j) =>
        (band >= 10 && j % 3 === 0 ? w : "abcdefghijklmnopqrstuvwxyz")[
          (seed + j * 19 + j * j * 13 + Math.floor(j / 5)) %
            (band >= 10 && j % 3 === 0 ? w.length : 26)
        ],
    );
    path.forEach((t, j) => (letters[t] = w[j]));
    return {
      ...q(
        "Find " +
          (band < 7 ? w.toUpperCase() : mask(w, hard ? 1 : 2)) +
          ". Tap the first and last letters.",
        w,
        `Start at row ${Math.floor(start / size) + 1}, column ${(start % size) + 1}. Go ${vertical ? "down" : "right"}.`,
      ),
      letters,
      size,
      path,
    };
  }
  if (g === 3) {
    const j = (band * 9 + step * 5 + i * ((band % 4) + 1)) % allPairs.length;
    let [a, z] = allPairs[j];
    if ((band + i) % 2 === 0) [a, z] = [z, a];
    const answers = [
      ...new Set([
        z,
        ...range(9).map((k) => allPairs[(j + 3 + k) % allPairs.length][1]),
      ]),
    ]
      .filter((t) => t !== a)
      .slice(0, 4);
    if (band >= 14) {
      const [left, right] = allPairs[(j + 17) % allPairs.length];
      return write(
        "Give both opposites in order, separated by a space. “" +
          a +
          "” and “" +
          left +
          "” · " +
          mask(z, 1) +
          " " +
          mask(right, 1),
        z + " " + right,
        a + " ↔ " + z + " and " + left + " ↔ " + right + ".",
        "",
      );
    }
    return q(
      "Find the opposite of “" +
        a +
        "”." +
        (band > 4
          ? " " + mask(z, hard ? 1 : Math.min(z.length - 1, band < 10 ? 3 : 2))
          : ""),
      z,
      a + " and " + z + " are opposites.",
      "",
      band < 5 ? answers.slice(0, hard ? 4 : 3) : undefined,
    );
  }
  if (g === 4) {
    let mixed = shuffle(w, seed).join("");
    if (mixed === w) mixed = w.slice(1) + w[0];
    return q(
      "Unscramble " +
        mixed.toUpperCase() +
        ". " +
        (hard ? "" : "It starts with " + w[0] + ".") +
        (band >= 11 ? " Write the plural." : ""),
      band >= 11 ? many : w,
      "The letters spell " + w + ". The plural is " + many + ".",
      band < 15 ? art(p) : art(p + p),
    );
  }
  const object = "the " + w;
  const verb = ["draw", "find", "paint", "see", "count"][(r + i) % 5];
  const past = {
    draw: "drew",
    find: "found",
    paint: "painted",
    see: "saw",
    count: "counted",
  }[verb];
  if (g === 5) {
    const tasks = [
      [
        `${name} ___ ${object} every day. (${verb})`,
        verb + "s",
        "Add s for one person.",
      ],
      [
        `We ___ ${phrase} every week. (${verb})`,
        verb,
        "We takes the base verb.",
      ],
      [`There ___ ${phrase} here. (be)`, "are", "Use are with a plural."],
      [
        `Yesterday ${name} ___ ${object}. (${verb})`,
        past,
        "Yesterday tells us to use the past.",
      ],
      [
        `Tomorrow we ___ ${object}. (will + ${verb})`,
        "will " + verb,
        "Use will and the base verb.",
      ],
      [
        `___ ${name} ${verb} ${object} yesterday?`,
        "Did",
        "Start a past simple question with Did.",
      ],
      [
        `Use the full negative of “${name} ${verb}s ${object}.” Fill in “${name} ___ ${object}.”`,
        "does not " + verb,
        "After does not use the base form.",
      ],
      [
        `Change to yesterday. “We ${verb} ${phrase}.” Start with Yesterday.`,
        `Yesterday we ${past} ${phrase}.`,
        "Keep the object and change the verb to its past form.",
      ],
    ];
    const [prompt, a, h] =
      tasks[
        (i + step + Math.floor(band / 4)) %
          Math.min(8, 3 + Math.floor(band / 3))
      ];
    return write(prompt, a, h);
  }
  if (g === 6) {
    const width = 3 + Math.floor(band / 7),
      row = shuffle(bank, seed).slice(0, width * 2),
      start = seed % width;
    const target = width + ((start + 1) % width);
    const first = row[start],
      last = row[target];
    const direction =
      start === width - 1
        ? "left " + (width - 1) + " spaces"
        : "right one space";
    const prompt =
      band < 6
        ? "What is below the " + first[0] + "?"
        : `Start at the ${first[0]}. Go down, then move ${direction}.`;
    const noun = band < 6 ? row[width + start][0] : last[0];
    return write(
      prompt + (band >= 13 ? " Write the plural." : " Type the word."),
      band >= 13 ? plural(noun) : noun,
      "Find the starting picture in the top row. Your destination is the " +
        noun +
        ".",
      tiles([
        row.slice(0, width).map((x) => x[1]),
        row.slice(width).map((x) => x[1]),
      ]),
    );
  }
  if (g === 7 || g === 8) {
    const friend = ["Ali", "Lily", "Ravi", "Grace", "Jo"][i];
    const place = ["zoo", "park", "beach", "school", "farm"][step];
    const story = `At the ${place}, ${name} drew ${phrase}. ${friend} drew ${numbersEN[count + 1]} ${other}.${band >= 6 ? " Then " + name + " drew one more " + w + "." : ""}${band >= 12 ? " Before going home, " + friend + " drew two more " + other + "." : ""}`;
    const total = count + (band >= 6 ? 1 : 0),
      second = count + 1 + (band >= 12 ? 2 : 0);
    const tasks = [
      ["Where did they draw? Write one word.", place],
      ["Who drew the " + many + "?", name],
      ["What did " + friend + " draw? Use a plural.", other],
      [
        "How many " + many + " did " + name + " draw in all? Write one word.",
        numbersEN[total],
      ],
      [
        "How many pictures of individual objects did they draw altogether? Count each object. Write one word.",
        numbersEN[total + second],
      ],
    ];
    const [prompt, answer] = tasks[(i + step) % 5];
    if (g === 7)
      return write(
        prompt,
        answer,
        story,
        '<div class="reading">' + story + "</div>",
      );
    const gaps = [
      ["At the ___,", place],
      ["___ drew " + phrase, name],
      [name + " drew " + num + " ___", many],
      [friend + " ___ " + numbersEN[count + 1], "drew"],
      [friend + " drew ___ " + other, numbersEN[count + 1]],
    ];
    const [gap, solution] = gaps[i];
    const text = story.replace(gap.replace("___", solution), gap);
    return q(
      "Complete the gap. " +
        (i === 0
          ? "Place"
          : i === 1
            ? "Name"
            : i === 2
              ? "Plural noun"
              : i === 3
                ? "Past of draw"
                : "Number word") +
        " · " +
        mask(solution, hard ? 1 : 2),
      solution,
      story,
      '<div class="reading">' +
        text +
        "<hr>" +
        shuffle(
          [
            place,
            name,
            many,
            "drew",
            numbersEN[count + 1],
            ...choices.slice(0, Math.floor(band / 5)),
          ],
          seed,
        ).join(" · ") +
        "</div>",
    );
  }
  if (g === 9) {
    const audio = `${name} wants ${phrase}.${band >= 5 ? " The " + other + " are for a friend." : ""}${band >= 10 ? " Actually, " + name + " wants one more " + w + "." : ""}`;
    const answer = [
      name,
      many,
      numbersEN[count + (band >= 10 ? 1 : 0)],
      band >= 5 ? other : many,
      band >= 10 ? numbersEN[count + 1] + " " + many : phrase,
    ][i];
    return {
      ...write(
        [
          "Who wants something?",
          "What does " + name + " want? Use the plural.",
          "How many in the end? Write one word.",
          band >= 5
            ? "What is for a friend? Use the plural."
            : "What is wanted? Use the plural.",
          "Give the final number in words and the plural noun.",
        ][i],
        answer,
        audio,
        "",
      ),
      audio,
    };
  }
  const prompt = [
    "Name both pictures.",
    "Describe the first picture.",
    "Which one do you like more? Say why.",
    "Ask a friend a question about the second picture.",
    "Tell a short story with both words.",
  ][i];
  const extra =
    (band >= 12
      ? " Use " + (hard ? "three" : "two") + " sentences."
      : hard
        ? " Use a full sentence."
        : "") +
    (band >= 6
      ? " Include the word “" +
        [
          "and",
          "with",
          "near",
          "because",
          "then",
          "before",
          "after",
          "but",
          "when",
          "also",
        ][Math.floor((band - 6) * 0.65)] +
        "”."
      : "");
  const sample = [
    "I can see the " + w + " and the " + v + ".",
    "This is a picture of the " + w + ".",
    "I like the " + v + " because it looks interesting.",
    "Can you draw the " + v + "?",
    "I drew the " + w + ". Then my friend drew the " + v + ".",
  ][i];
  return {
    ...q(
      prompt + extra,
      sample,
      "Use the words " + w + " and " + v + " in your own way.",
      tiles([[p, b]]),
    ),
    audio: prompt + extra,
    talk: true,
  };
}
