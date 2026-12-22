/* ==========================================================================
   B 站 Toy · 跨设备云存档
   Toy SDK 云存储：按「B 站账号 + 当前 Toy」隔离，每用户 128 个 key-value。
   快照 JSON → gzip → base64 → 800 字符分片，meta 最后落盘。
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  const XD = (window.XD = window.XD || {});
  if (!XD.util || !XD.util.store) return;
  const S = XD.util.store;
  const host = String((window.location && window.location.hostname) || "");
  const isToyHost = /(^|\.)(bilibili|bilibilitoy)\.com$/.test(host);

  const PREFIX = "yjcs_";
  const META_KEY = PREFIX + "meta";
  const LOCAL_META = "yijie.cloud.v1";
  const CHUNK_CHARS = 800;
  const MAX_CHUNKS = 120;
  const PUSH_DELAY = 12000;
  const MAX_JSON_BYTES = 2 * 1024 * 1024;
  const READY_TIMEOUT = 1500;

  const api = {
    enabled: false,
    supported: false,
    ready: Promise.resolve(false),
    status: "disabled",
    message: "不在 B 站 Toy 内：本机记录只保存在当前浏览器。",
    syncNow: function () { return Promise.resolve(false); },
    notifyLocalChange: function () {},
    _internals: {},
  };
  XD.ToyCloud = api;

  if (!isToyHost) {
    const localNode = document.getElementById("cloudSaveStatus");
    if (localNode) localNode.textContent = api.message;
    return;
  }

  let toy = null;
  let booted = false;
  let applying = false;
  let timer = null;
  let changeSeq = 0;
  let syncedSeq = 0;
  let lastRemoteKeys = [];
  let inflight = null;

  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }

  function withTimeout(promise, ms) {
    let timer = null;
    return Promise.race([
      promise,
      new Promise(function (_, reject) {
        timer = setTimeout(function () { reject(new Error("cloud timeout")); }, ms);
      }),
    ]).finally(function () { if (timer) clearTimeout(timer); });
  }

  function readLocalMeta() {
    try {
      const raw = JSON.parse(localStorage.getItem(LOCAL_META) || "{}");
      return isObj(raw) ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function patchLocalMeta(patch) {
    try {
      const meta = Object.assign({}, readLocalMeta(), patch || {});
      localStorage.setItem(LOCAL_META, JSON.stringify(meta));
    } catch (e) {}
  }

  function localSnapshot() {
    const meta = readLocalMeta();
    return {
      v: 1,
      at: Number(meta.at) || 0,
      lives: S.lives(),
      legacy: S.legacy(),
      run: S.run(),
      lineage: S.lineage(),
      steles: S.steles(),
      achievements: S.achievements(),
      challenges: S.challenges(),
      candles: S.candles(),
    };
  }

  function hasLocalData(snap) {
    return !!(
      (Array.isArray(snap.lives) && snap.lives.length) ||
      snap.legacy ||
      snap.run ||
      (Array.isArray(snap.steles) && snap.steles.length) ||
      (snap.lineage && Array.isArray(snap.lineage.entries) && snap.lineage.entries.length) ||
      Object.keys(snap.candles || {}).length
    );
  }

  function fingerprint(snap) {
    return JSON.stringify([
      snap.lives || [],
      snap.legacy || null,
      snap.run || null,
      snap.lineage || null,
      snap.steles || [],
      snap.achievements || null,
      snap.challenges || null,
      snap.candles || null,
    ]);
  }

  function uniqueLives(a, b) {
    const map = new Map();
    [a, b].forEach(function (list) {
      (Array.isArray(list) ? list : []).forEach(function (life) {
        if (!isObj(life)) return;
        const id = String(life.id || life.seed + "-" + life.ts);
        if (!map.has(id)) map.set(id, life);
      });
    });
    return Array.from(map.values())
      .sort(function (x, y) { return (Number(y.ts) || 0) - (Number(x.ts) || 0); })
      .slice(0, 60);
  }

  function mergeLineage(a, b) {
    const left = isObj(a) ? a : {};
    const right = isObj(b) ? b : {};
    const map = new Map();
    [left, right].forEach(function (lineage) {
      (Array.isArray(lineage.entries) ? lineage.entries : []).forEach(function (entry) {
        if (!isObj(entry)) return;
        const key = String(entry.lifeKey || "no:" + entry.no);
        if (!map.has(key)) map.set(key, entry);
      });
    });
    const entries = Array.from(map.values())
      .sort(function (x, y) { return (Number(y.no) || 0) - (Number(x.no) || 0); })
      .slice(0, 20);
    const maxNo = entries.reduce(function (m, e) { return Math.max(m, Number(e.no) || 0); }, 0);
    return {
      v: 1,
      total: Math.max(Number(left.total) || 0, Number(right.total) || 0, maxNo),
      streak: Math.max(Number(left.streak) || 0, Number(right.streak) || 0),
      bestStreak: Math.max(Number(left.bestStreak) || 0, Number(right.bestStreak) || 0),
      entries: entries,
    };
  }

  function mergeItems(a, b) {
    const out = { v: 1, items: {} };
    [a, b].forEach(function (source) {
      if (!isObj(source) || source.v !== 1 || !isObj(source.items)) return;
      Object.keys(source.items).forEach(function (id) {
        if (id === "__proto__" || id === "constructor" || id === "prototype") return;
        const entry = source.items[id];
        if (!isObj(entry)) return;
        const cur = Object.prototype.hasOwnProperty.call(out.items, id) ? out.items[id] : null;
        const at = String(entry.at || "");
        if (!cur || (at && (!cur.at || at < cur.at))) out.items[id] = Object.assign({}, entry);
      });
    });
    return out;
  }

  function mergeCandles(a, b) {
    const out = {};
    [a, b].forEach(function (source) {
      if (!isObj(source)) return;
      Object.keys(source).forEach(function (id) {
        if (!/^[A-Za-z0-9_-]{1,64}$/.test(id) || id === "__proto__" || id === "constructor" || id === "prototype") return;
        const n = Math.max(0, Math.floor(Number(source[id]) || 0));
        if (n) out[id] = Math.max(out[id] || 0, n);
      });
    });
    return out;
  }

  function mergeSnapshots(local, cloud) {
    const l = isObj(local) ? local : {};
    const c = isObj(cloud) ? cloud : {};
    const localNewer = (Number(l.at) || 0) >= (Number(c.at) || 0);
    const prefer = localNewer ? l : c;
    const other = localNewer ? c : l;
    const steles = Array.from(new Set((Array.isArray(l.steles) ? l.steles : []).concat(Array.isArray(c.steles) ? c.steles : []).filter(function (id) { return typeof id === "string"; }))).slice(0, 5000);
    return {
      v: 1,
      at: Math.max(Number(l.at) || 0, Number(c.at) || 0),
      lives: uniqueLives(l.lives, c.lives),
      legacy: prefer.legacy !== undefined && prefer.legacy !== null ? prefer.legacy : other.legacy || null,
      run: prefer.run !== undefined && prefer.run !== null ? prefer.run : other.run || null,
      lineage: mergeLineage(l.lineage, c.lineage),
      steles: steles,
      achievements: mergeItems(l.achievements, c.achievements),
      challenges: mergeItems(l.challenges, c.challenges),
      candles: mergeCandles(l.candles, c.candles),
    };
  }

  function applySnapshot(snap) {
    S.setLives(Array.isArray(snap.lives) ? snap.lives.slice(0, 60) : []);
    S.setLegacy(snap.legacy || null);
    S.setRun(snap.run || null);
    S.setLineage(isObj(snap.lineage) ? snap.lineage : { v: 1, total: 0, streak: 0, bestStreak: 0, entries: [] });
    S.setSteles(Array.isArray(snap.steles) ? snap.steles : []);
    S.setAchievements(isObj(snap.achievements) ? snap.achievements : { v: 1, items: {} });
    S.setChallenges(isObj(snap.challenges) ? snap.challenges : { v: 1, items: {} });
    S.setCandles(isObj(snap.candles) ? snap.candles : {});
    patchLocalMeta({ at: Date.now() });
  }

  function sanitizeSnapshot(raw, at) {
    if (!isObj(raw) || raw.v !== 1) return null;
    return {
      v: 1,
      at: Number(at) || Number(raw.at) || 0,
      lives: Array.isArray(raw.lives) ? raw.lives.filter(isObj).slice(0, 60) : [],
      legacy: isObj(raw.legacy) ? raw.legacy : null,
      run: isObj(raw.run) ? raw.run : null,
      lineage: isObj(raw.lineage)
        ? { v: 1, total: Number(raw.lineage.total) || 0, streak: Number(raw.lineage.streak) || 0, bestStreak: Number(raw.lineage.bestStreak) || 0, entries: Array.isArray(raw.lineage.entries) ? raw.lineage.entries.filter(isObj).slice(0, 20) : [] }
        : { v: 1, total: 0, streak: 0, bestStreak: 0, entries: [] },
      steles: Array.isArray(raw.steles) ? raw.steles.filter(function (x) { return typeof x === "string"; }).slice(0, 5000) : [],
      achievements: isObj(raw.achievements) ? raw.achievements : { v: 1, items: {} },
      challenges: isObj(raw.challenges) ? raw.challenges : { v: 1, items: {} },
      candles: isObj(raw.candles) ? raw.candles : {},
    };
  }

  function toBase64(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
  }

  function fromBase64(text) {
    const bin = atob(text);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function hashText(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }

  function splitChunks(text) {
    const out = [];
    for (let i = 0; i < text.length; i += CHUNK_CHARS) out.push(text.slice(i, i + CHUNK_CHARS));
    return out;
  }

  async function readLimited(stream) {
    const reader = stream.getReader();
    const chunks = [];
    let total = 0;
    for (;;) {
      const step = await reader.read();
      if (step.done) break;
      total += step.value.byteLength;
      if (total > MAX_JSON_BYTES) {
        try { await reader.cancel(); } catch (e) {}
        throw new Error("cloud snapshot too large");
      }
      chunks.push(step.value);
    }
    const out = new Uint8Array(total);
    let pos = 0;
    chunks.forEach(function (chunk) { out.set(chunk, pos); pos += chunk.byteLength; });
    return out;
  }

  async function encodeSnapshot(snap) {
    const text = JSON.stringify(snap);
    const bytes = new TextEncoder().encode(text);
    let out = bytes;
    let enc = "p";
    if (typeof CompressionStream === "function") {
      try {
        const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("gzip"));
        const gz = await readLimited(stream);
        if (gz.length < bytes.length) { out = gz; enc = "g"; }
      } catch (e) {}
    }
    return { enc: enc, b64: toBase64(out) };
  }

  async function decodeSnapshot(enc, b64) {
    let bytes = fromBase64(b64);
    if (enc === "g") {
      if (typeof DecompressionStream !== "function") throw new Error("no gzip support");
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
      bytes = await readLimited(stream);
    } else if (enc !== "p") {
      throw new Error("unknown encoding");
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  async function buildPayload(snapshot) {
    let work = JSON.parse(JSON.stringify(snapshot));
    for (;;) {
      const packed = await encodeSnapshot(work);
      const chunks = splitChunks(packed.b64);
      if (chunks.length <= MAX_CHUNKS) return { enc: packed.enc, b64: packed.b64, chunks: chunks };
      if (!Array.isArray(work.lives) || !work.lives.length) throw new Error("cloud snapshot too large");
      work.lives = work.lives.slice(0, Math.floor(work.lives.length / 2));
    }
  }

  function stateText(kind, message) {
    api.status = kind;
    api.message = message;
    const node = document.getElementById("cloudSaveStatus");
    if (node) {
      node.textContent = message;
      node.classList.toggle("is-error", kind === "error");
    }
    if (document.body) document.body.dataset.cloudSave = kind;
  }

  function timeText(at) {
    try {
      return new Date(at).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  }

  async function writeCloudSnapshot(snapshot) {
    const payload = await buildPayload(snapshot);
    const gen = Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36);
    const items = {};
    payload.chunks.forEach(function (chunk, i) {
      items[PREFIX + gen + "_" + i] = chunk;
    });
    const meta = {
      v: 1,
      gen: gen,
      n: payload.chunks.length,
      enc: payload.enc,
      at: Number(snapshot.at) || Date.now(),
      len: payload.b64.length,
      sig: hashText(payload.b64),
    };
    items[META_KEY] = JSON.stringify(meta);
    try {
      await withTimeout(toy.setCloudStorage(items), 8000);
    } catch (err) {
      try { lastRemoteKeys = Object.keys((await withTimeout(toy.getCloudStorage(), 3000)) || {}); } catch (e) {}
      throw err;
    }
    const stale = lastRemoteKeys.filter(function (key) {
      return key.indexOf(PREFIX) === 0 && !Object.prototype.hasOwnProperty.call(items, key);
    });
    lastRemoteKeys = Object.keys(items);
    if (stale.length) {
      try { await withTimeout(toy.removeCloudStorage(stale), 5000); } catch (e) {}
    }
    patchLocalMeta({ syncedAt: meta.at });
    return meta;
  }

  function pushSnapshot(snapshot) {
    if (inflight) return inflight;
    inflight = writeCloudSnapshot(snapshot).finally(function () { inflight = null; });
    return inflight;
  }

  async function readCloudSnapshot() {
    const all = (await withTimeout(toy.getCloudStorage(), 5000)) || {};
    lastRemoteKeys = Object.keys(all);
    const rawMeta = all[META_KEY];
    if (!rawMeta) return { kind: "empty" };
    let meta;
    try { meta = JSON.parse(rawMeta); } catch (e) { return { kind: "invalid" }; }
    if (!isObj(meta) || meta.v !== 1 || typeof meta.gen !== "string" || !/^[a-z0-9]+$/.test(meta.gen)) return { kind: "invalid" };
    if (!Number.isInteger(meta.n) || meta.n < 1 || meta.n > MAX_CHUNKS) return { kind: "invalid" };
    if (meta.enc !== "g" && meta.enc !== "p") return { kind: "invalid" };
    let b64 = "";
    for (let i = 0; i < meta.n; i++) {
      const chunk = all[PREFIX + meta.gen + "_" + i];
      if (typeof chunk !== "string") return { kind: "invalid" };
      b64 += chunk;
    }
    if (Number(meta.len) !== b64.length || hashText(b64) !== meta.sig) return { kind: "invalid" };
    let raw;
    try { raw = await decodeSnapshot(meta.enc, b64); } catch (e) { return { kind: "invalid" }; }
    const snapshot = sanitizeSnapshot(raw, meta.at);
    if (!snapshot) return { kind: "invalid" };
    return { kind: "ok", snapshot: snapshot, meta: meta };
  }

  function validToy(t) {
    return !!(t && typeof t.getCloudStorage === "function" && typeof t.setCloudStorage === "function" && typeof t.removeCloudStorage === "function");
  }

  function waitForToy() {
    if (validToy(window.toy)) return Promise.resolve(window.toy);
    return new Promise(function (resolve) {
      let done = false;
      let timer = null;
      function finish(value) {
        if (done) return;
        done = true;
        clearInterval(timer);
        window.removeEventListener("yijie:toy-ready", onReady);
        resolve(value);
      }
      function onReady() { if (validToy(window.toy)) finish(window.toy); }
      window.addEventListener("yijie:toy-ready", onReady);
      timer = setInterval(function () {
        if (validToy(window.toy)) finish(window.toy);
      }, 50);
      setTimeout(function () { finish(validToy(window.toy) ? window.toy : null); }, READY_TIMEOUT);
    });
  }

  async function boot() {
    toy = await waitForToy();
    if (!validToy(toy)) {
      stateText("disabled", "不在 B 站 Toy 内：云存档未启用，本机记录只保存在当前浏览器。");
      booted = true;
      return false;
    }
    api.enabled = true;
    api.supported = true;
    stateText("checking", "正在检查 B 站云存档…");
    try {
      const result = await readCloudSnapshot();
      if (result.kind === "invalid") {
        stateText("error", "云端存档无法读取，本机记录未改动。请稍后重试。");
        return false;
      }
      if (result.kind === "empty") {
        const local = localSnapshot();
        if (hasLocalData(local)) {
          const payload = Object.assign({}, local, { at: Date.now() });
          await writeCloudSnapshot(payload);
        }
        stateText("ready", "云存档已连接；当前没有可同步的记录。");
        return true;
      }
      const local = localSnapshot();
      const merged = mergeSnapshots(local, result.snapshot);
      const changed = fingerprint(merged) !== fingerprint(local);
      let stamp = Number(result.snapshot.at) || Date.now();
      if (changed) {
        applying = true;
        try { applySnapshot(merged); } finally { applying = false; }
      }
      if (changed || fingerprint(merged) !== fingerprint(result.snapshot)) {
        stamp = Date.now();
        await writeCloudSnapshot(Object.assign({}, merged, { at: stamp }));
      }
      patchLocalMeta({ syncedAt: stamp });
      stateText("synced", "已连接 B 站云存档 · " + timeText(stamp) + " 已同步");
      return true;
    } catch (err) {
      stateText("error", "云存档暂不可用：请确认已在 B 站登录后再试。本机记录不受影响。");
      return false;
    } finally {
      booted = true;
    }
  }

  function schedulePush(wait) {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      const seq = changeSeq;
      pushSnapshot(Object.assign({}, localSnapshot(), { at: Date.now() }))
        .then(function () {
          syncedSeq = seq;
          stateText("synced", "云存档已保存 · " + timeText(Date.now()));
        })
        .catch(function () {
          stateText("error", "云存档写入失败，稍后会再试；本机记录不受影响。");
          if (changeSeq === seq) schedulePush(30000);
        })
        .finally(function () {
          if (changeSeq > seq) schedulePush(wait == null ? PUSH_DELAY : wait);
        });
    }, wait == null ? PUSH_DELAY : wait);
  }

  function notifyLocalChange() {
    if (!booted || applying) return;
    changeSeq += 1;
    patchLocalMeta({ at: Date.now() });
    if (changeSeq !== syncedSeq) schedulePush();
  }

  api.notifyLocalChange = notifyLocalChange;
  api.syncNow = async function () {
    if (!api.enabled) return false;
    if (timer) { clearTimeout(timer); timer = null; }
    stateText("checking", "正在同步 B 站云存档…");
    try {
      const result = await readCloudSnapshot();
      if (result.kind === "invalid") {
        stateText("error", "云端存档无法读取，本机记录未改动。");
        return false;
      }
      if (result.kind === "empty") {
        await pushSnapshot(Object.assign({}, localSnapshot(), { at: Date.now() }));
        stateText("synced", "云存档已保存 · " + timeText(Date.now()));
        return true;
      }
      const local = localSnapshot();
      const merged = mergeSnapshots(local, result.snapshot);
      const changed = fingerprint(merged) !== fingerprint(local);
      if (changed) {
        applying = true;
        try { applySnapshot(merged); } finally { applying = false; }
      }
      if (changed || fingerprint(merged) !== fingerprint(result.snapshot)) {
        await pushSnapshot(Object.assign({}, merged, { at: Date.now() }));
      }
      stateText("synced", "已同步云存档 · " + timeText(Date.now()));
      if (changed) setTimeout(function () { window.location.reload(); }, 120);
      return true;
    } catch (err) {
      stateText("error", "云存档暂不可用：请确认已在 B 站登录后再试。");
      return false;
    }
  };
  api.flushNow = async function () {
    if (!api.enabled) return false;
    if (timer) { clearTimeout(timer); timer = null; }
    try {
      changeSeq += 1;
      await pushSnapshot(Object.assign({}, localSnapshot(), { at: Date.now() }));
      syncedSeq = changeSeq;
      stateText("synced", "云存档已保存 · " + timeText(Date.now()));
      return true;
    } catch (err) {
      stateText("error", "云存档写入失败，本机记录不受影响。");
      return false;
    }
  };

  window.addEventListener("yijie:save", notifyLocalChange);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden" && booted && changeSeq !== syncedSeq && !applying) {
      if (timer) { clearTimeout(timer); timer = null; }
      const seq = changeSeq;
      pushSnapshot(Object.assign({}, localSnapshot(), { at: Date.now() }))
        .then(function () { syncedSeq = seq; })
        .catch(function () {});
    }
  });
  window.addEventListener("pagehide", function () {
    if (booted && changeSeq !== syncedSeq && !applying && validToy(toy)) {
      try { pushSnapshot(Object.assign({}, localSnapshot(), { at: Date.now() })); } catch (e) {}
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("cloudSaveNow");
    if (button) button.addEventListener("click", function () { api.syncNow(); });
  });

  api.ready = boot();
  api._internals = {
    mergeSnapshots: mergeSnapshots,
    encodeSnapshot: encodeSnapshot,
    decodeSnapshot: decodeSnapshot,
    buildPayload: buildPayload,
    splitChunks: splitChunks,
    hashText: hashText,
    sanitizeSnapshot: sanitizeSnapshot,
  };
})();
