# AI 娱乐融资 / FBRC 核查

Learning Board 的融资页是唯一更新入口。不会读取旧融资站；原始出处和封面使用发布方地址，FBRC PDF 仍从报告发布方的原始附件打开。

- `snapshot.js` 是当前融资与 FBRC 的完整结构化资料。包含条目、图源、日期排序修正、审核依据和交叉关联。
- 每次修改后运行 `python3 tools/render-funding.py`，将两栏同时生成到 `funding/index.html`。关闭 JavaScript 也应该能看到两栏正文；只缺搜索、排序与切换增强。请同时提交数据和所生成 HTML，不要直接修改生成区域。
- 更新资源版本与 `revision.json`，分别打开融资资料和 FBRC 核查验证；关注完整条目数、排序、配图、金额、来源和点开详情。
- 深链：`/learning-board/funding/?card=公司ID#公司ID`；FBRC：`/learning-board/funding/#fbrc-audit`。
- 来源记录：初次迁移基于原融资库 GitHub 提交 `a03ba72cf5643e8f14f09f98ca9c4fa5fca835c0`。这是出处记录，不是网页依赖。
