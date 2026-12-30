import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const source = ["questions.js", "english.js", "levels.js", "app.js"]
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
const localStorage = {};
function load() {
  const context = {
    localStorage,
    setInterval() {},
    document: {
      addEventListener() {},
      querySelector: () => ({
        addEventListener() {},
        querySelector(selector) {
          const html = this.innerHTML;
          if (selector.includes(".quiz") && !html.includes("panel quiz"))
            return null;
          if (selector.includes("entry") && !html.includes('name="entry"'))
            return null;
          if (
            selector.includes("feedback") &&
            !html.includes('class="feedback"')
          )
            return null;
          return {
            focus() {
              context.focused = selector;
            },
            closest() {
              return null;
            },
          };
        },
      }),
    },
    window: { addEventListener() {}, scrollTo() {} },
  };
  vm.runInNewContext(source + "\nthis.stars=stars", context);
  return context;
}
let app = load();
for (let id = 0; id < 60; id++) {
  app.list(Math.floor(id / 10));
  app.play(id);
  for (let i = 0; i < 5; i++) {
    const q = app.question(Math.floor(id / 10), id % 10, i);
    assert.equal(new Set(q.options).size, 4);
    assert.ok(q.options.includes(q.answer));
    assert.match(app.focused, /button:not/);
    app.pick(id, q.options.indexOf(q.answer));
    if (i === 2) {
      app = load();
      app.play(id);
    }
    app.advance(id);
  }
  assert.equal(app.stars(), 5 * (id + 1));
}
app.play(0);
for (let i = 0; i < 5; i++) {
  app.pick(0, 0);
  app.advance(0);
}
assert.equal(app.stars(), 300);
for (let i = 0; i < 4; i++) app.go(i);
console.log("60 sheets passed, including resume and retry");
app.profile("Avi", true);
assert.equal(app.stars(), 0);
app.play(0);
vm.runInNewContext("ticking.since-=6500;tick()", app);
for (let i = 0; i < 5; i++) {
  const q = app.question(0, 0, i);
  app.pick(
    0,
    q.options.findIndex((v) => v !== q.answer),
  );
  assert.equal(vm.runInNewContext("ticking", app), null);
  app.advance(0);
}
app = load();
app.review(0);
const html = vm.runInNewContext("main.innerHTML", app);
assert.equal((html.match(/class="miss"/g) || []).length, 5);
assert.match(html, /00:06/);
app.go(4);
assert.match(vm.runInNewContext("main.innerHTML", app), /#1 Explorer/);
app.switchTo(0);
assert.equal(app.stars(), 300);
console.log("Profiles, rankings, clock pause and saved mistakes passed");
app.island();
for (let g = 0; g < 12; g++) {
  app.game(g);
  for (let r = 0; r < 5; r++) {
    const id = 60 + g * 5 + r;
    app.roundEN(id);
    for (let i = 0; i < 5; i++) {
      const q = app.englishQuestion(g, r, i);
      assert.ok(q.answer);
      if (q.options) {
        assert.ok(q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, q.options.length);
      }
      if (q.path)
        assert.equal(q.path.map((j) => q.letters[j]).join(""), q.answer);
      assert.match(
        app.focused,
        q.options || q.letters || q.talk ? /button:not/ : /entry/,
      );
      app.submitEN(q.answer);
      assert.match(app.focused, /feedback/);
      if (i === 1) {
        app = load();
        app.roundEN(id);
      }
      app.nextEN();
    }
  }
}
assert.equal(app.stars(), 575);
app.roundEN(65);
for (let i = 0; i < 5; i++) {
  app.submitEN("<test>");
  app.nextEN();
}
assert.match(vm.runInNewContext("main.innerHTML", app), /&lt;test&gt;/);
assert.equal(app.stars(), 575);
console.log(
  "English Island passed 60 rounds, resume, answers, word grids and review",
);
vm.runInNewContext("this.idsEN={enGame,enRound,enId}", app);
const { enGame, enRound, enId } = app.idsEN;
const idsSeen = new Set();
for (let g = 0; g < 12; g++) {
  for (let r = 0; r < 100; r++) {
    const id = enId(g, r);
    assert.equal(enGame(id), g);
    assert.equal(enRound(id), r);
    assert.ok(!idsSeen.has(id));
    idsSeen.add(id);
    if (r % 10 === 0) app.game(g, r / 10);
    for (let i = 0; i < 5; i++) {
      const q = app.englishQuestion(g, r, i);
      const msg = [g, r, i, q.prompt, q.answer].join(" | ");
      assert.ok(
        q.answer &&
          q.answer.length <= 160 &&
          q.prompt &&
          !JSON.stringify(q).includes("undefined"),
        msg,
      );
      if (q.options) {
        assert.ok(q.options.includes(q.answer), msg);
        assert.equal(new Set(q.options).size, q.options.length, msg);
      }
      if (q.letters)
        assert.equal(q.path.map((k) => q.letters[k]).join(""), q.answer);
    }
    if ([5, 49, 99].includes(r)) {
      app.roundEN(id);
      for (let i = 0; i < 5; i++) {
        app.submitEN(app.englishQuestion(g, r, i).answer);
        app.nextEN();
      }
      app = load();
      app.reportEN(id);
      assert.equal(
        JSON.parse(localStorage.thinktrail).players[0].scores[id],
        g === 10 ? 0 : 5,
      );
    }
  }
}
console.log(
  "All 1,200 English rounds checked, including saved reviews across levels",
);
app.game(0);
assert.match(vm.runInNewContext("main.innerHTML", app), /Continue · Round 7/);
app.reportEN(64);
assert.match(
  vm.runInNewContext("main.innerHTML", app),
  /roundEN\(120\)">Round 6/,
);
const cards = new Set();
for (let r = 0; r < 100; r++)
  for (let i = 0; i < 5; i++) {
    const q = app.englishQuestion(0, r, i);
    cards.add(JSON.stringify(q));
  }
assert.equal(cards.size, 500);
vm.runInNewContext(
  "this.sheets={sheetId,sheetSubject,sheetNumber,done,ids}",
  app,
);
const { sheetId, sheetSubject, sheetNumber, done, ids } = app.sheets;
assert.equal(new Set(ids).size, 600);
for (const id of idsSeen) assert.equal(sheetSubject(id), -1);
for (let s = 0; s < 6; s++) {
  assert.equal(done(s), 10);
  app.list(s);
  assert.match(
    vm.runInNewContext("main.innerHTML", app),
    /Continue · Sheet 11/,
  );
  app.review(sheetId(s, 9));
  assert.ok(
    vm
      .runInNewContext("main.innerHTML", app)
      .includes("play(" + sheetId(s, 10) + ')">Sheet 11'),
  );
  for (let n = 0; n < 100; n++) {
    const id = sheetId(s, n);
    assert.ok(!idsSeen.has(id) && ids.includes(id));
    assert.equal(sheetSubject(String(id)), s);
    assert.equal(sheetNumber(id), n);
    if (n % 10 === 0) app.list(s, n / 10);
    for (let i = 0; i < 5; i++) {
      const q = app.question(s, n, i);
      const msg = JSON.stringify([s, n, i, q]);
      assert.ok(q.prompt && q.hint && !msg.includes("undefined"), msg);
      assert.equal(q.options.length, 4, msg);
      assert.equal(new Set(q.options).size, 4, msg);
      assert.ok(q.options.includes(q.answer), msg);
    }
    if ([10, 49, 99].includes(n)) {
      app.play(id);
      for (let i = 0; i < 5; i++) {
        const q = app.question(s, n, i);
        app.pick(id, q.options.indexOf(q.answer));
        if (i === 2) {
          app = load();
          app.play(id);
        }
        app.advance(id);
      }
      assert.equal(
        JSON.parse(localStorage.thinktrail).players[0].scores[id],
        5,
      );
      assert.match(
        vm.runInNewContext("main.innerHTML", app),
        new RegExp("Sheet " + (n + 1) + "</small>"),
      );
    }
  }
}
console.log(
  "600 sheets validated, including English ID isolation, navigation, resume and results",
);
