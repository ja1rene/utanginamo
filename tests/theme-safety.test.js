const assert = require("assert"), fs = require("fs"), vm = require("vm"), path = require("path");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const ctx = { window: {}, Utils: { escapeHtml: s => String(s).replace(/</g, "&lt;"), initials: () => "AB" }, Icons: {} };
vm.runInNewContext(read("js/helpers.js"), ctx);
assert(ctx.avatarHtml({ name: "a", photo: "data:image/png;base64,AAAA" }).startsWith("<img"));
assert.strictEqual(ctx.avatarHtml({ name: "a", photo: 'x" onerror="alert(1)' }), "AB");
for (const [saved, dark, want] of [["dark", false, "dark"], ["light", true, "light"], ["system", true, "dark"], [null, false, "light"]]) {
  let got; const matchMedia = () => ({ matches: dark });
  vm.runInNewContext(read("js/theme-boot.js"), { window: { matchMedia }, matchMedia, localStorage: { getItem: () => saved }, document: { documentElement: { setAttribute: (k, v) => got = v } } });
  assert.strictEqual(got, want);
}
console.log("theme and photo safety tests passed");
