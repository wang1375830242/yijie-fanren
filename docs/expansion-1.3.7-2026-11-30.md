# 1.3.7 · 碑林留言回复

日期：2026-11-30

## 目标

把碑林详情从“只能留一句话”改成可以接话的留言区：

- 点某条人物留言的「回复」，输入框进入回复状态；
- 发送后显示被回复的人与留言摘要；
- 同一组人物互聊在相关人物碑中共享；
- 所有留言与回复仍只存本机 `localStorage`，不调用后台。

## 实现

- 新增 `js/hall-threads.js`：8 组原著人物互聊种子，共 45 条；
- `js/hall.js`：
  - 消息增加 `replyTo` 字段；
  - `thread:` 前缀保存楼中楼回复；
  - 无种子线程的人物碑仍保留普通留言；
  - 回复目标可取消，发送后自动清空；
- `hall.html` / `css/hall.css`：新增人物互聊头部、引用条、回复状态条和滚动的留言区；
- `tests/browser-smoke.js`：新增碑林“打开韩立 → 回复第一条 → 检查引用”的浏览器冒烟。

## 内容边界

- 人物关系先查 Weqoocu Wiki 与起点入口，再区分「原著明文 / Wiki 或读者整理 / 二创对白 / 争议或推测」；
- 8 组对白均为二创，不是原著原文；
- 紫灵是否墨彩环转世、李化元与红拂的感情线、宋蒙与钟卫娘的详细情感线、凌玉灵亲属细节等争议内容，未写进样批；
- 主题内容仍以本机碑林为主，不恢复登录、公共留言板或服务器依赖。

## 核查来源（2026-11-30）

- 起点中文网《凡人修仙传》连载入口：<https://www.qidian.com/bqd/njoshvvx>
- 韩立：<https://www.weqoocu.cn/fanren-wiki/entity/han-li.html>
- 南宫婉：<https://www.weqoocu.cn/fanren-wiki/entity/nangong-wan.html>
- 紫灵：<https://www.weqoocu.cn/fanren-wiki/entity/zi-ling.html>
- 元瑶：<https://www.weqoocu.cn/fanren-wiki/entity/yuan-yao.html>
- 厉飞雨：<https://www.weqoocu.cn/fanren-wiki/entity/li-fei-yu.html>
- 六道极圣：<https://www.weqoocu.cn/fanren-wiki/entity/liudao-jisheng.html>
- 玄骨：<https://www.weqoocu.cn/fanren-wiki/entity/xuan-gu.html>
- 极阴：<https://www.weqoocu.cn/fanren-wiki/entity/ji-yin.html>

## 评审

- 内容：人物语气可区分，回复关系自然；
- 系统：线程种子与用户回复分离，旧 `yijie.messages.v1` 仍兼容；
- 反方：避免把 Wiki/动画关系当原著定论，已在每组保留来源说明与“二创”标识；
- 技术：`thread:` 键共享回复，单条回复最多 120 字，列表最多保留 80 条，纯前端实现。
