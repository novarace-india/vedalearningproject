import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const source = ["questions.js", "app.js"]
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");
const localStorage = {};
function load() {
  const context = {
    localStorage,
    setInterval() {},
    document: {
      addEventListener() {},
      querySelector: () => ({ scrollIntoView() {} }),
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
