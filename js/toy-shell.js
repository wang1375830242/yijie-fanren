/* ==========================================================================
   B 站 Toy 容器安全区适配
   只在 bilibili.com 的 Toy 页面里加载官方 SDK；普通浏览器与离线打开不受影响。
   ========================================================================== */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  const host = String(window.location.hostname || "");
  if (!/(^|\.)(bilibili|bilibilitoy)\.com$/.test(host)) return;

  const root = document.documentElement;
  const SDK_SRC = "https://s1.hdslb.com/bfs/seed/toy/app/sdk/toy-sdk.js";

  function px(value) {
    return Math.max(0, Number(value) || 0) + "px";
  }

  function apply(state) {
    if (!state) return;
    const area = state.safeArea || {};
    root.classList.add("toy-app");
    root.style.setProperty("--toy-safe-top", px(area.top));
    root.style.setProperty("--toy-safe-right", px(area.right));
    root.style.setProperty("--toy-safe-bottom", px(area.bottom));
    root.style.setProperty("--toy-safe-left", px(area.left));
  }

  function start(toy) {
    if (!toy || typeof toy.getContainerState !== "function") return;
    try {
      window.dispatchEvent(new CustomEvent("yijie:toy-ready", { detail: toy }));
    } catch (err) {}
    Promise.resolve()
      .then(function () {
        return toy.getContainerState();
      })
      .then(apply)
      .catch(function () {});
    if (typeof toy.onContainerChange === "function") {
      try {
        toy.onContainerChange(apply);
      } catch (err) {}
    }
  }

  if (window.toy) {
    start(window.toy);
    return;
  }

  const script = document.createElement("script");
  script.src = SDK_SRC;
  script.async = true;
  script.onload = function () {
    if (window.toy) start(window.toy);
  };
  (document.head || document.documentElement).appendChild(script);
})();
