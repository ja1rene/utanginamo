const assert = require("assert"), fs = require("fs"), vm = require("vm"), path = require("path");
let shown, toast;
// No DB in this context: any database access would throw.
const ctx = { window: {}, Sheet: { open: o => shown = o }, Toast: { show: m => toast = m }, Utils: { escapeHtml: String, fmtDateTime: String }, TextEncoder, TextDecoder };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/backup.js"), "utf8"), ctx);
const file = o => ({ text: async () => JSON.stringify(o) });
const backup = data => ({ app: "Utanginamo", format: "utanginamo-backup", exportedAt: 1, data });
(async () => {
  assert.strictEqual(await ctx.window.Backup.verifyFlow(file(backup({ borrowers: [{ id: "b1", name: "Test" }], loans: [], payments: [] }))), true);
  assert.strictEqual(shown.title, "Backup can be read");
  assert.strictEqual(await ctx.window.Backup.verifyFlow(file(backup({ borrowers: [{ name: "x" }], loans: [], payments: [] }))), false);
  assert.strictEqual(shown.title, "Backup has problems");
  assert.strictEqual(await ctx.window.Backup.verifyFlow({ text: async () => "junk" }), false);
  assert(toast);
  console.log("backup verify tests passed");
})().catch(e => { console.error(e); process.exit(1); });
