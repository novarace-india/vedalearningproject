import { readFileSync, writeFileSync } from "node:fs";
const read = (f) => readFileSync(f, "utf8");
const data = (f) =>
  "data:" +
  (f.endsWith(".svg") ? "image/svg+xml" : "font/woff2") +
  ";base64," +
  readFileSync(f).toString("base64");
const css = read("style.css").replace(
  /url\(([^)]+)\)/g,
  (_, f) => "url(" + data(f.replace(/["']/g, "")) + ")",
);
writeFileSync(
  "ThinkTrail.html",
  read("index.html")
    .replace(/<link .*?\/>/, () => "<style>" + css + "</style>")
    .replace(
      /<script src="([^"]+)"><\/script>/g,
      (_, f) =>
        "<script>" +
        read(f).replace("logo.svg", data("logo.svg")) +
        "</script>",
    ),
);
