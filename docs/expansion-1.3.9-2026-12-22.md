# 1.3.9 · B 站 Toy 上线与云存档

日期：2026-12-22

B 站 Toy 地址：<https://www.bilibili.com/toy/yijie-fanren/>

分支：`main` 是 1.3.8 GitHub Pages 主站（保留留言）；B 站 Toy 改动只在 `bilibili-toy`（1.3.9）。

## 目标

按 B 站 Toy 发布平台规则整理可上传包：纯静态、入口 `index.html`、相对路径，并满足内容规范与新版详情页的安全区要求。

## 改动

- 碑林：删除碑前留言、回复、人物互聊的界面与逻辑；删除 `js/hall-threads.js` 和对应 CSS，只保留点灯与碑文。
- 删除 `guestbook.html` / `css/guestbook.css`；清理页面文案与 `about.js` 的留言存储键。
- `support.html` 去掉微信 / 支付宝收款码，改引导到 B 站关注作者；`common.js` 不再注入「赞助」导航。
- `about.html` / `codex.html` 的 Wiki 链接、`changelog.html` 的 GitHub 链接与 `changelog.js` 的 commit 链接改纯文本。
- 新增 `js/toy-shell.js` + `css/toy.css`：仅 `bilibili.com` 页面动态加载 Toy SDK，读取 `getContainerState().safeArea` 并用 `onContainerChange()` 更新 CSS 变量。
- 新增 `js/toy-cloud-save.js`：Toy SDK 云存储跨设备云存档，页面脚本启动前 `await XD.ToyCloud.ready`。

## 云存档

- 同步内容：`lives`、`legacy`、`run`、`lineage`、`steles`、`achievements`、`challenges`、`candles`。
- 初载：`getCloudStorage()` → 校验 `yjcs_meta`（gen / n / enc / at / len / sig）→ gzip+base64 解码 → 与本地合并后套用。`lives` 按 id 去重，`lineage` / `steles` 并集，`candles` 取最大，`legacy` / `run` 取快照较新的一方。
- 上传：JSON → gzip → base64 → 800 字符分片（≤120 片）+ `yjcs_meta`；写成功后才回收旧代 key；写入有单飞锁。
- 本地 `write()` 后派发 `yijie:save`，云模块节流约 12 秒上传；`visibilitychange` / `pagehide` 会 flush。account 页新增「立即同步」。
- 「清空我的人生记录」也会立即覆盖云存档为空，避免下次载入把旧档并回来。
- 普通浏览器 / 本地打开不加载云存档（仅 `bilibili.com` / `bilibilitoy.com` 域名）。

## 边界

- 旧 `server.py` 的 guestbook / message API 已无前端引用，也不进 Toy 上传包。
- 不改核心推演、事件生成与存档格式（localStorage 结构未改）。
