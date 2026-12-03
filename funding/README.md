# AI 娱乐融资 / FBRC 核查

Learning Board 的融资页是唯一更新入口。不会读取旧融资站；原始出处和封面使用发布方地址，FBRC PDF 仍从报告发布方的原始附件打开。

- `snapshot.js` 是当前融资与 FBRC 的完整结构化资料。包含条目、图源、日期排序修正、审核依据和交叉关联。
- 每次修改后运行 `python3 tools/render-funding.py`，将两栏同时生成到 `funding/index.html`。关闭 JavaScript 也应该能看到两栏正文；只缺搜索、排序与切换增强。请同时提交数据和所生成 HTML，不要直接修改生成区域。
- 更新资源版本与 `revision.json`，分别打开融资资料和 FBRC 核查验证；关注完整条目数、排序、配图、金额、来源和点开详情。
- 深链：`/learning-board/funding/?card=公司ID#公司ID`；FBRC：`/learning-board/funding/#fbrc-audit`。
- 来源记录：初次迁移基于原融资库 GitHub 提交 `a03ba72cf5643e8f14f09f98ca9c4fa5fca835c0`。这是出处记录，不是网页依赖。

## FBRC 原文边界

- 第二栏主区仅收录 2025 年 60 页 PDF 的九个独立访谈（七家工作室、两家制作工具团队）。每个对象保留原报告页码。
- PDF 具名提及、但未受访的主体放在第二栏折叠区。扩展公司与官网交互地图补充保留在第一栏的单独折叠区（`funding.related`），不计入原报告样本，也不计入第一页融资资料条数。
- 更新受访公司的后来融资或项目进展时，保留原文页码并标明事件/公告时间；不要把后续关联公司移回第二栏。历史 `audit-record-*` 卡片标识通过 `key` 保留。
