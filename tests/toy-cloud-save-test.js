/* B 站 Toy 云存档：合并、压缩分片、落云与换设备恢复。 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.resolve(__dirname, "..");
const SOURCE = fs.readFileSync(path.join(ROOT, "js", "toy-cloud-save.js"), "utf8");
let checks = 0;
function ok(value, message) {
  assert.ok(value, message);
  checks += 1;
}

function env(initial, cloud) {
  const data = Object.assign(
    { lives: [], legacy: null, run: null, lineage: { v: 1, total: 0, streak: 0, bestStreak: 0, entries: [] }, steles: [], achievements: { v: 1, items: {} }, challenges: { v: 1, items: {} }, candles: {} },
    initial || {}
  );
  const store = {
    lives: () => data.lives,
    setLives: (v) => (data.lives = v),
    legacy: () => data.legacy,
    setLegacy: (v) => (data.legacy = v),
    run: () => data.run,
    setRun: (v) => (data.run = v),
    lineage: () => data.lineage,
    setLineage: (v) => (data.lineage = v),
    steles: () => data.steles,
    setSteles: (v) => (data.steles = v),
    achievements: () => data.achievements,
    setAchievements: (v) => (data.achievements = v),
    challenges: () => data.challenges,
    setChallenges: (v) => (data.challenges = v),
    candles: () => data.candles,
    setCandles: (v) => (data.candles = v),
  };
  const local = new Map();
  const localStorage = {
    getItem: (k) => (local.has(k) ? local.get(k) : null),
    setItem: (k, v) => local.set(k, String(v)),
    removeItem: (k) => local.delete(k),
  };
  const cloudMap = cloud || {};
  const toy = {
    getCloudStorage: async () => Object.assign({}, cloudMap),
    setCloudStorage: async (items) => Object.assign(cloudMap, items),
    removeCloudStorage: async (keys) => keys.forEach((k) => delete cloudMap[k]),
  };
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    TextEncoder,
    TextDecoder,
    Blob,
    Response,
    CompressionStream,
    DecompressionStream,
    btoa,
    atob,
    location: { hostname: "www.bilibilitoy.com" },
    localStorage,
    document: { addEventListener() {}, getElementById() { return null; }, body: { dataset: {} }, visibilityState: "visible" },
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {},
  };
  sandbox.window = sandbox;
  sandbox.toy = toy;
  sandbox.XD = { util: { store } };
  vm.createContext(sandbox);
  vm.runInContext(SOURCE, sandbox, { filename: "js/toy-cloud-save.js" });
  return { sandbox, data, cloudMap, local };
}

(async () => {
  const i = env().sandbox.XD.ToyCloud._internals;
  const local = {
    v: 1,
    at: 200,
    lives: [{ id: "a", ts: 10, name: "甲" }],
    legacy: { key: "new" },
    run: { alive: true },
    lineage: { v: 1, total: 1, streak: 1, bestStreak: 1, entries: [{ no: 1, lifeKey: "a" }] },
    steles: ["x"],
    achievements: { v: 1, items: { one: { at: "2026-01-01" } } },
    challenges: { v: 1, items: { c1: { at: "2026-01-01", lifeNo: 1 } } },
    candles: { x: 2 },
  };
  const cloud = {
    v: 1,
    at: 100,
    lives: [{ id: "b", ts: 20, name: "乙" }, { id: "a", ts: 10, name: "甲" }],
    legacy: { key: "old" },
    run: { alive: false },
    lineage: { v: 1, total: 2, streak: 2, bestStreak: 2, entries: [{ no: 2, lifeKey: "b" }] },
    steles: ["y"],
    achievements: { v: 1, items: { two: { at: "2026-02-01" } } },
    challenges: { v: 1, items: { c2: { at: "2026-02-01", lifeNo: 2 } } },
    candles: { x: 1, y: 3 },
  };
  const merged = i.mergeSnapshots(local, cloud);
  ok(merged.lives.length === 2 && merged.lives[0].id === "b", "lives 按 id 去重并按 ts 倒序");
  ok(merged.legacy.key === "new" && merged.run.alive === true, "legacy/run 取较新的本地快照");
  ok(merged.lineage.entries.length === 2 && merged.lineage.total === 2, "lineage 合并条目和总数");
  ok(merged.steles.length === 2 && merged.steles.includes("y") && merged.steles.includes("x"), "steles 取并集");
  ok(merged.candles.x === 2 && merged.candles.y === 3, "candles 每座取最大");
  ok(merged.achievements.items.one && merged.achievements.items.two, "achievements 合并条目");

  const packed = await i.encodeSnapshot(local);
  const back = await i.decodeSnapshot(packed.enc, packed.b64);
  ok(JSON.stringify(back) === JSON.stringify(local), "encode/decode 快照往返一致");
  const payload = await i.buildPayload(local);
  ok(payload.chunks.length <= 120 && payload.chunks.join("") === payload.b64, "分片可拼回 base64");

  const cloudMap = {};
  const e1 = env({ lives: [{ id: "a", ts: 1, name: "甲" }] }, cloudMap);
  ok(await e1.sandbox.XD.ToyCloud.ready, "首次云存档初始化成功");
  ok(Object.keys(cloudMap).some((k) => k === "yjcs_meta") && Object.keys(cloudMap).length <= 128, "本地记录首次上传并生成 meta");
  const e2 = env({}, cloudMap);
  ok(await e2.sandbox.XD.ToyCloud.ready, "空本地初始化成功");
  ok(e2.data.lives.length === 1 && e2.data.lives[0].id === "a", "新设备可从云存档恢复人生记录");

  const badCloud = { yjcs_meta: "not-json" };
  const e3 = env({ lives: [{ id: "a", ts: 1 }] }, badCloud);
  ok(!(await e3.sandbox.XD.ToyCloud.ready), "损坏的云存档不视为成功");
  ok(badCloud.yjcs_meta === "not-json" && !Object.keys(badCloud).some((k) => k !== "yjcs_meta"), "损坏的云存档不会被本地空档覆盖");

  console.log(`toy-cloud-save-check: ${checks} checks passed`);
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
