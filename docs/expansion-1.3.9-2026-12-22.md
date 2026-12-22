# 1.3.9 · B 站 Toy 上线收口

日期：2026-12-22

B 站 Toy 地址：<https://www.bilibili.com/toy/yijie-fanren/>

## 目标

按 B 站 Toy 发布平台规则整理可上传包：纯静态、入口 `index.html`、相对路径，并满足内容规范与新版详情页的安全区要求。

## 改动

- 碑林：删除碑前留言、回复、人物互聊的界面与逻辑；删除 `js/hall-threads.js` 和对应 CSS，只保留点灯与碑文。
- 删除 `guestbook.html` / `css/guestbook.css`；清理页面文案与 `about.js` 的留言存储键。
- `support.html` 去掉微信 / 支付宝收款码，改引导到 B 站关注作者；`common.js` 不再注入「赞助」导航。
- `about.html` / `codex.html` 的 Wiki 链接、`changelog.html` 的 GitHub 链接与 `changelog.js` 的 commit 链接改纯文本。
- 新增 `js/toy-shell.js` + `css/toy.css`：仅 `bilibili.com` 页面动态加载 Toy SDK，读取 `getContainerState().safeArea` 并用 `onContainerChange()` 更新 CSS 变量。

## 边界

- 旧 `server.py` 的 guestbook / message API 已无前端引用，也不进 Toy 上传包。
- 不改核心推演、事件生成与存档格式。
