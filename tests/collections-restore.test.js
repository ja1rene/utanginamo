const assert = require("assert"), fs = require("fs"), vm = require("vm"), path = require("path");
const { JSDOM } = require("jsdom");
const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const doc = new JSDOM("<body></body>").window.document;
const blobs = []; let sheetEl, sheet, imported = 0;
const ctx = { window: {}, document: doc, TextEncoder, TextDecoder, btoa, atob, setTimeout, console, crypto: require("crypto").webcrypto,
  Blob: class { constructor(p) { this.size = p[0].length; blobs.push(p[0]); } }, URL: { createObjectURL: () => "x", revokeObjectURL() {} },
  Sheet: { open: o => { sheet = o; sheetEl = doc.createElement("div"); sheetEl.innerHTML = o.bodyHtml + o.footHtml; o.onMount && o.onMount(sheetEl); }, close() {} },
  Toast: { show() {} }, Router: { render() {} }, Security: { promptPin: async () => true }, confirmAction: async () => true,
  Utils: { escapeHtml: String, fmtDateTime: String, toInputDate: () => "d" },
  DB: { getAllKeys: async () => [], exportAll: async () => ({ borrowers: [{ id: "secret", name: "Private Name" }] }), importAll: async () => (imported++, { added: 0 }) } };
ctx.HTMLElement = doc.defaultView.HTMLElement;
vm.runInNewContext(read("js/helpers.js"), ctx);
const day = (m, d) => new Date(2026, m, d).getTime();
const sums = ctx.monthlyCollections([{ date: day(11, 1), amount: 0.1 }, { date: day(11, 2), amount: 0.2 }, { date: day(11, 3), amount: 9, voidedAt: 1 }, { date: day(0, 1), amount: 5 }], day(11, 29));
assert.strictEqual(sums.length, 6);
assert.strictEqual(sums[5].cents, 30);
assert.strictEqual(sums.reduce((n, m) => n + m.cents, 0), 30);
vm.runInNewContext(read("js/backup.js"), ctx);
(async () => {
  const file = { text: async () => JSON.stringify({ app: "Utanginamo", format: "utanginamo-backup", exportedAt: 1, data: { borrowers: [], loans: [], payments: [] } }) };
  await ctx.window.Backup.restoreFlow(file);
  sheetEl.querySelector('[data-m="replace"]').onclick();
  const go = sheetEl.querySelector("#rpGo");
  await go.onclick();
  assert.strictEqual(imported, 0, "no password: nothing replaced");
  sheetEl.querySelector("#rpPw").value = "test-password";
  await go.onclick();
  assert.strictEqual(imported, 1);
  assert(blobs[0].includes("utanginamo-encrypted") && !blobs[0].includes("Private Name"));
  console.log("collections and restore safety tests passed");
})().catch(e => { console.error(e); process.exit(1); });
