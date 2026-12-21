# 本轮 · 2026-12-21 晚（`2026-12-21-72h-round`，72 小时例行更新）

基线：从当天 origin/main（5394ede，#60 合并）新建分支。当天稍早 #60 已在 OpenAI 板加入 6 张案例（Open House、Fourways、Mirai Bay、《Truck Boys》等），保留不动，不算本轮例行新增。旧卡不删除、不改写卡面正文，只按原发布日期重排。

官方型号核对：2026-12-21（亚洲/上海）。Anthropic 模型总览列 Claude Fable 5.2（`claude-fable-5-2`）、Mythos 5.2、Opus 5.5、Sonnet 5.5、Haiku 5.5，没有 Opus 5.6。OpenAI 模型索引旗舰为 GPT-6.3 Astra（`gpt-6.3-astra`），并仍列 GPT-6.2 Astra（`gpt-6.2-astra`）、GPT-6 Astra（`gpt-6-astra`）及 Sol / Luna。同日 OpenAI 公布 Voyager 计划与早期访问模型 GPT-Ada，与公开 Astra 型号分开记录。作者写的 Ultra 不是官方型号名。

检索与核验：互动数据按任务给定快照，核验时间 2026-12-21 22:59（亚洲/上海）。原帖、封面、演示页与官方发布页在提交前再次打开核对。预览均从指定 JPEG 封面转为本地 `preview.webp`，非空、可解码、非近黑。

新收 6 张：Claude 板 89→92，OpenAI 板 117→120。Gemini、高斯泼溅、PICO、Seedance、AI 安全不变。

## 1. AAA Game Demo｜Tripo 资产 + Fable 5.2 在 Blender 里绑定并驱动角色动画
- 卡片：`claude-xikhar-aaa-blender-rig` · Shikhar · @xikhar · Claude 板
- 原发时间：2026-12-08 10:33:22 亚洲/上海（UTC 2026-12-08T02:33:22Z）。X 原帖 https://x.com/xikhar/status/2130128573747036616
- 作者原话分工： “Made a AAA game demo with AI / Assets made using Tripo H3.5 and other models on fal / Characters rigged and animated by Fable 5.2 in Blender / It runs in the browser using Three.js”
- 核验数据（2026-12-21 22:59 亚洲/上海）：70,950 浏览、550 赞、25 转发、8 引用、90 评论、286 收藏。
- 含批评的回复抽样：正面肯定红光 Boss 房氛围（@dingding991），并追问跨视角角色一致性与自动化测试（@Its_Maxie_、@EricW_Cloud）；批评指出剑击音效与打击感不足（@Spidermanzdev），也有质疑成本高、像廉价魂类模仿或浏览器游玩意义（@goodoldgrim、@Vaei00、@clyde_shafer）。
- 推广/利益关系：作者提及 fal 与 Tripo H3.5；作者简介为 fal 创意工程师。未披露付费赞助。
- 限度：未公开可玩链接与 Blender 工程文件，无法独立复跑绑定质量。暂未找到公开教程或源码。
- 结论：通过收录。真实传播与跨工具角色动画流程具备高学习价值。

## 2. CRASHTERRA｜零资产单提示纯代码 3D 第一人称射击与程序化配乐
- 卡片：`claude-crashterra-oneshot-fps` · Chuck · @iamchuck504 · Claude 板（多模型混用，规范记录于 Claude 板并写清分工）
- 原发时间：2026-12-03 13:01:33 亚洲/上海（UTC 2026-12-03T05:01:33Z）。X 原帖 https://x.com/iamchuck504/status/2128353925380080013 ；试玩 https://crashterra.vercel.app/
- 作者原话分工： “using Claude Fable 5.2 as the orchestrator with Opus 5.5 and Astra 6.2 working alongside it.” 并写明 TypeScript and Three.js；无外部资产文件，地形/飞船/生物/武器/音效/音乐全部代码生成，耗时 2 小时 40 分钟。
- 核验数据（2026-12-21 22:59 亚洲/上海）：114,846 浏览、426 赞、19 转发、5 引用、17 评论、114 收藏（176 粉账号的自然破圈）。
- 含批评的回复抽样：正面称赞视觉与纯代码配乐及可玩度（@stas_sorokin_、@ManicNovaSoft 探讨 AI 数值平衡）；负面评价斥其为 “firt person slop”（@kukukikisee）。
- 推广/利益关系：无商业赞助或推广披露，纯个人实验。
- 限度：未公开完整单条提示词和源码仓库，多模型各自改动比例依赖作者自述。本机打开试玩页可访问。2026-12-03 轮曾因当时 76 赞未收，本轮按更新后的传播与可玩证据收录。
- 结论：通过收录。

## 3. Real-Time Video Relighting｜不重绘单帧的实时视频重打光实验
- 卡片：`claude-egebese-realtime-video-relight` · Ege Beşe · @egebese · Claude 板
- 原发时间：2026-12-03 22:48:27 亚洲/上海（UTC 2026-12-03T14:48:27Z）。X 原帖 https://x.com/egebese/status/2128501624524157120
- 作者原话分工： “i built exactly that with the help of fable 5.2, gemini 4 neon and opus 5.5.” 未公开三模型具体代码/视觉分工。
- 核验数据（2026-12-21 22:59 亚洲/上海）：42,914 浏览、439 赞、27 转发、11 引用、28 评论、393 收藏。
- 含批评的回复抽样：多名创作者与开发者称赞并追问开源或试用（@ringular、@shotpoet、@0xdierich、@promptacisi），也有严肃技术追问原片硬阴影如何处理及三模型协作机制（@ayu_raniko、@ArefBuilder）；轻度调侃某暖色预设像“Click to Mexico 滤镜”（@tetrisgm）。
- 推广/利益关系：未披露付费赞助或商业推广。作者简介为 fal 创意工程师。
- 限度：未开源且未提供在线试用，原片硬阴影边界效果尚无法独立复测。
- 结论：通过收录。高收藏比与视频实时重打光方向对导演后期极具启发。

## 4. Thunder Passage｜Three.js WebGPU 实时光影场景与「同步生成调参面板」工作流
- 卡片：`astra63-chetanankola-thunder-webgpu` · Chetan Ankola · @chetanankola · OpenAI 板
- 原发时间：2026-12-18 18:00:10 亚洲/上海（UTC 2026-12-18T10:00:10Z）。X 原帖 https://x.com/chetanankola/status/2133864895154393451 ；项目页 https://thunder.3ditions.com
- 作者原话分工： “Built with Three.js WebGPU and GPT 6.3 Astra Ultra in Codex”。核心工作流提示词原文： “Expose all meaningful parameters as live controls, group them by feature, and let me save presets and toggle between before and after.” 2026-12-21 核查 OpenAI 官方模型表仅列 `gpt-6.3-astra`，无官方 Ultra 型号名。
- 核验数据（2026-12-21 22:59 亚洲/上海）：121,653 浏览、1,638 赞、112 转发、27 引用、105 评论、1,257 收藏。
- 含批评的回复抽样：广泛赞叹 Three.js WebGPU 画面表现及实时滑块调参习惯（@AmirMushich、@MagicDalaAI、@JVee3D、@Local_Chiller15）；批评认为仅靠好看的环境不等于好故事（@Orx_Army），也有要求直播演示单提示过程的质疑（@UzaktanKomando4）。
- 推广/利益关系：独立创作者分享个人方法论并附自有项目页 thunder.3ditions.com，未见 OpenAI 付费赞助。作者简介写 Featured by @openai @epicgames。
- 限度：未公开完整源码；2026-12-21 打开项目页为 Coming soon 通知页，尚未开放公测。原帖视频封面可见实时场景与底部调参条。
- 结论：通过收录。工作流提示词可立即复用到导演 Lookdev 场景。

## 5. Voyager Rally Car｜纯文字描述生成的 Blender 拉力赛车场景与头盔反射（官方案例）
- 卡片：`openai-voyager-rally-car-blender` · OpenAI · @OpenAI · OpenAI 板 · **官方案例**
- 原发时间：2026-12-21 22:08:07 亚洲/上海（UTC 2026-12-21T14:08:07Z）。X 原帖 https://x.com/OpenAI/status/2135014455620846027 ；官网 https://openai.com/index/voyager/
- 作者原话分工：X 帖 “Starting with a written description, a Voyager model built this rally car scene in Blender, down to the way reflections shift as the driver turns their head.” 官网写 “a candidate model for Voyager”，并说明迭代提示词后的单次运行产物。
- 核验数据（2026-12-21 22:59 亚洲/上海，发布不足 1 小时）：63,341 浏览、1,117 赞、93 转发、93 引用、23 评论（所属主帖 624,632 浏览 / 10,156 赞）。
- 含批评的回复抽样：3D/VFX 从业者惊叹写实反射与建模跨度（@carl0s3strada、@hectorVFX、@ClawStrikeTV）；批评集中在 Voyager 仅限少数合作机构访问、普通创作者无法试用或复现（@CompsciAIPI、@All4nDev）。
- 推广/利益关系：**官方宣传案例**（OpenAI Voyager 发布会官方演示，已明确标注来源性质）。
- 限度：官方精选演示且模型未向公众开放，无公开工程文件可供独立验证。
- 结论：通过收录（标明官方案例）。作为 2026-12-21 最新 Blender 级能力里程碑具风向标价值。

## 6. CRITTERZ Island & Bite Size Town｜GPT-Ada 两周在 Unreal Engine 将动画电影转为可玩 3D 世界（官方案例）
- 卡片：`openai-gpt-ada-critterz-unreal` · OpenAI × Native Foreign × Amersia · @OpenAI · OpenAI 板 · **官方合作案例**
- 原发时间：2026-12-21 22:08:08 亚洲/上海（UTC 2026-12-21T14:08:08Z）。X 原帖 https://x.com/OpenAI/status/2135014459173445999 ；官方博文 https://openai.com/index/next-generation-game-development/
- 作者原话分工：X 帖写明用 GPT-Ada 与 Native Foreign / Amersia 把即将上映的动画电影 CRITTERZ 做成可玩 3D 世界，并在 Unreal Engine 从零做 Bite Size Town，借鉴 Epic Games 经验。官方博文补充：用制作素材与概念图重建角色与环境；两款均为 research preview。博文列出 CRITTERZ Mac/Windows 研究预览下载说明，Bite Size Town 下载仍为 coming soon。
- 核验数据（2026-12-21 22:59 亚洲/上海，发布不足 1 小时）：40,639 浏览、499 赞、38 转发、9 引用、3 评论（所属 Voyager 主帖 624,632 浏览 / 10,156 赞）。
- 含批评的回复抽样：行业高度关注电影 IP 直通虚幻引擎的提速潜力；主要质疑与限制在于属官方合作样片、未开放完整工程与代码，且 GPT-Ada 仅对 Voyager 合作机构开放。评论样本当时很少。
- 推广/利益关系：**官方合作宣传案例**（OpenAI × Native Foreign × Amersia 联合发布，已明确标注来源性质）。
- 限度：本板未安装研究预览，无法独立验证交互完整度与人工修整比例；无公开工程源码。
- 结论：通过收录（标明官方合作案例）。

说明：

- Claude 与 OpenAI 板静态源码按原发布日期新到旧重排；只有日期、没有钟点的条目排在同一天已有钟点的条目之后。
- 「本轮新增」在 Claude 与 OpenAI 板指向 `2026-12-21-72h-round`。
- 资源版本与 revision.json 改为 `2026-12-21-72h-round`。
- 旧卡不删除，本轮没有给旧卡补链接。

# 本轮 · 2026-12-12 晚（`2026-12-12-round`，72 小时例行更新）

基线：从当天 origin/main（8c7ade9，#44 合并）新建分支。当天其他工作合并的 #42（10 张）、#43（5 张）、#44（5 张）共 20 张 GPT-6.3 Astra 案例都在 OpenAI 板，保留不动，不算本轮例行新增。

官方型号核对：2026-12-12 约 23:00（亚洲/上海）。Anthropic 模型总览仍列 Claude Fable 5.2（`claude-fable-5-2`）、Opus 5.5、Sonnet 5.5、Haiku 5.5 与限量 Mythos 5.2，没有 Opus 5.6 / Sonnet 5.6。OpenAI 模型索引已把 GPT-6.3 Astra 列为旗舰，模型页 API id 为 `gpt-6.3-astra`（12-09 时索引里还没有它）。推理强度 max 是参数，不是单独型号。

检索范围：上次成功 2026-12-09 23:10 之后，回看 7 天、重点近 3 天。阅读 AI NEWS REPORTER 已发布的 12-09 至 12-12 各期（只读，未向该代理或其他人发消息），再检索 X（英、日、中）、YouTube、GitHub。互动数据为 X API v2 公开指标，核验于 2026-12-12 23:10（亚洲/上海）。

新收 6 张：Claude 板 82→84，OpenAI 板 50→54。Gemini 12、高斯泼溅 14、PICO 14、Seedance 9、AI 安全 7 不变。

- [踏切ボディカメラ](https://x.com/mizugame_22/status/2131365884534886462) · MizuGame · @mizugame_22 · 2026-12-11T20:30:00+08:00 · claude。Claude Fable 5.2 写代码，Opus 5.5 写脚本并复核（作者自述）；单个 HTML，three.js，无素材文件。曝光 23215、赞 459、转 49、引用 6、回复 7、收藏 374、视频播放 10210。回复样本小但具体正面。早期可走版本公开在页面内。
- [一张照片到绑定 MetaHuman](https://x.com/Stefan_3D_AI/status/2131301826431705456) · Stefan 3D AI · @Stefan_3D_AI · 2026-12-11T16:15:27+08:00 · claude · 教程。Claude Fable 5.2 Max + Nano Banana 3 + Meshy 7.5 + Blender MCP + UE 5.8.4。曝光 41136、赞 945、收藏 1109。回复有人称成品更像另一位真人、眼睑偏亮。
- [Shikhar Unreal 城市场景早期预览](https://x.com/xikhar/status/2131710174582960467) · Shikhar · @xikhar · 2026-12-12T19:18:05+08:00 · openai。GPT 6.3 Astra；Unreal × fal × Blender，角色 Tripo。曝光 1055015、赞 12910、转 674、引用 335、回复 538、收藏 4939。质疑流程透明度、认为是模仿的批评已记录；作者在 fal 工作，fal 在工具链中。
- [Blacktide 海盗船海战](https://x.com/akakuma0219/status/2131561938668945746) · あかくま屋 · @akakuma0219 · 2026-12-12T09:29:03+08:00 · openai。GPT 6.3 Astra，Three.js 代码。曝光 678170、赞 2257、转 258、引用 57、回复 45、收藏 1341、视频播放 231174。作者公开提示词并说明自己积累的技能有影响。可玩页面从本机访问返回 403，未实际试玩。
- [模拟胶片相机街景](https://x.com/skirano/status/2131528006225084892) · Pietro Schirano · @skirano · 2026-12-12T07:14:13+08:00 · openai。Astra 6.3，代码生成，Blender 无界面模式。曝光 37564、赞 750、转 34、引用 9、回复 50、收藏 410。有人说像 GTA 6 拍照模式。
- [Twelve Steps from the Sea](https://x.com/petergostev/status/2131526550495588660) · Peter Gostev · @petergostev · 2026-12-12T07:08:26+08:00 · openai。GPT-6.3-Astra，C++ 代码渲染。曝光 109164、赞 1578、转 100、引用 30、回复 56、收藏 792。影片源码 2026-12-12 20:00 公开于 petergpt/cpp-3d-styles。

未收与候选：

- cagy 温馨农场 MMO：46221 曝光 / 909 赞，作者为 Ronin 增长负责人并引导 Axie 预注册，推广性质明显，候选。
- Dark Factor 一图生成 Blender 街区：180382 曝光 / 852 赞，过程未公开，Claude 型号未说明，候选。
- Chase AI ThreeJS + Claude 教程（YouTube，12-10）：127351 播放，Higgsfield 赞助，评论有质疑，候选。
- theo Bellmore：88586 曝光 / 1535 赞，回复多为玩笑，学习价值偏弱，候选。
- 上轮候选（Dune Oasis、Murmuration of Stone、森林打斗、Horizon Drive、Rio、Exponential、Getting There）：未见足以过线的新证据，继续候选。
- Dimillian 的作品属 OpenAI 员工展示，不算独立创作者。

说明：

- 各板静态源码按原发布日期新到旧重排；gsplat 板日期未确认的 memory-orb 从首位移到末位。
- Claude 与 OpenAI 板「本轮新增」指向 `2026-12-12-round`；其他板不变。
- 所有样式与脚本资源版本及 revision.json 改为 `2026-12-12-round`。#42–#44 曾把 catalog.js 等脚本版本改为 `2026-12-12-astra-*`，但 revision.json 仍是 `2026-12-09-round`。
- 预览：六张都用原帖视频官方封面，已下载到本地并看过画面。
- 旧卡不删除，本轮没有给旧卡补链接。

# 本轮 · 2026-12-09（`2026-12-09-round`）

官方型号核对：2026-12-09（亚洲/上海）。Anthropic 模型总览仍列 Claude Fable 5.2（`claude-fable-5-2`）、Opus 5.5、Sonnet 5.5、Haiku 5.5 与限量 Mythos 5.2，没有 Opus 5.6 / Sonnet 5.6 / Sonnet Next。OpenAI 模型索引列 gpt-6.2-astra、gpt-6.2-sol、gpt-6.1-terra、gpt-6-luna、gpt-6-cyber、gpt-6-astra 等，没有 GPT-6.3 Astra。

检索范围：上次成功 2026-12-06 晚间之后，并回看 7 天、重点近 3 天。X 全量检索 + 已知创作者跟进 + 仓库核对 + 阅读 AI NEWS REPORTER 已发布材料（最新到 2026-12-07 上午，未向该代理或其他人发消息）。互动数据均为 X API v2 公开指标（public_metrics + media.public_metrics），读取于 2026-12-09 22:58（亚洲/上海）。

新收 5 张，全部在 Claude 板：Claude 77→82。其中 2 张标「型号存疑」（Magepunk City Walk、Music Box City）。OpenAI 板本轮没有同时通过来源、传播口碑与学习价值核验的新独立 GPT-6.2 Astra 作品。Gemini 12、高斯泼溅 14、PICO 14、Seedance 9、AI 安全 7 不变。

- [Meng To｜27 分钟教程：用 three.js 和 Opus 5.5 做一个 3D Mac 应用](https://x.com/MengTo/status/2130548559766593564) · Meng To · @MengTo · 2026-12-09T14:22:14+08:00 · claude · 教程。Claude Opus 5.5（作者原帖）。数据：曝光 26826、赞 550、转 46、引用 5、回复 34、收藏 889、视频播放 9243。作者简介为 DesignCode 创始人，资源里的 Mobbin 链接指向作者自家渠道。没有看完 27 分钟教程。
- [Magepunk City Walk｜一句提示词，用代码在 Blender 里走出一条蒸汽魔法城](https://x.com/tuskedfriend/status/2130236664102502465) · Tusked · @tuskedfriend · 2026-12-08T17:42:53+08:00 · claude · 型号存疑。作者称 “Claude Opus 5.6/Next”；仓库 HOW_IT_WAS_MADE 只写 Claude。数据：曝光 155961、赞 1643、转 81、引用 38、回复 85、收藏 828、视频播放 67144。回复里有人质疑 5.6 访问权限。仓库 GitHub 账号 awesomeguy2323 与板上 Keep Warm 卡片所记作者 @chetaslua 的关系未独立证实。
- [LOCKDOWN｜作者当导演，两个 Claude 型号分工做一款浏览器 FPS](https://x.com/leozzz515/status/2129836457984737406) · Leo · @leozzz515 · 2026-12-07T15:12:36+08:00 · claude。Claude Opus 5.5 + Fable 5.2（作者原帖），Blender + Python、Meshy AI、Unity URP，手臂动画来自 Asset Store。混合流程。数据：曝光 39408、赞 421、转 34、引用 7、回复 32、收藏 297、视频播放 17635。作者说明地图布局借鉴经典 FPS 地图，非商业实验。游戏托管在 meshy.land。暂未找到公开源码。
- [Music Box City｜建在音乐盒滚筒上的城市，每座塔拨一根钢齿](https://x.com/RezAIT00/status/2129648692613234759) · Rez · @RezAIT00 · 2026-12-07T02:46:29+08:00 · claude · 型号存疑。作者称 “the same routed Sonnet 5.5 (Sonnet 5.6 next)”；generation.json 的 model_reported 为 claude-sonnet-5-5；提示词提交 Co-Authored-By: Claude Opus 5.5。数据：曝光 173385、赞 1989、转 119、引用 40、回复 111、收藏 883、视频播放 80612。有 “slop” 和 “How can we assume this is son5.6?” 的批评。与已有 rez-sonnet-world 是同一作者的另一件作品。
- [Hollowcore｜九十年代动漫科幻风的俯视弹幕地牢，九层程序生成](https://x.com/kevin_t_ngo/status/2129620714445844975) · Kevin Ngo · @kevin_t_ngo · 2026-12-07T00:55:19+08:00 · claude。作者原帖写 “fal and Fable 5.2”；初始提交及多次后续提交署名 Claude Opus 5.5，12-07 的关卡重做和配音提交署名 Claude Fable 5.2。数据：曝光 95193、赞 1099、转 90、引用 17、回复 71、收藏 782、视频播放 45182。作者在 fal 任职。

未收与候选：

- @chetanankola · Dune Oasis 3D kit 游戏（GPT-6.2 Astra）：34716 曝光 / 951 赞 / 617 收藏。作品基于付费套件，有回复指出网站约 0.2 FPS，推广性质明显，继续候选。
- Murmuration of Stone：传播最大的帖是转述账号 @notjazii（101454 曝光 / 911 赞），其回复把提示词和源码归于 @tuskedfriend。原作者首发未确认，不作新项目收录。
- @kevin_t_ngo · 森林打斗：13020 曝光 / 250 赞，传播偏低，候选。
- synthwavedd Horizon Drive、ofilipeflores Rio、scottstts Exponential、rubzem Getting There：延续上轮候选。
- 近期多条自称 GPT-6.3 Astra 的作品：官方模型索引没有 GPT-6.3 Astra，且传播低，不收。

说明：

- 页面结构仍为响应式目录：桌面每行 4 张、上下滚动；各板按真实发布日期新到旧。Claude 板「本轮新增」指向 `2026-12-09-round`；OpenAI 板本轮无新增，周期也改为 `2026-12-09-round`，没有匹配卡片时按钮不显示。
- 资源版本：catalog.css、catalog.js、edition-data.js、edition.js、editorial.js 与 revision.json 改为 `2026-12-09-round`。
- 预览：五张都用原帖视频官方封面，已下载到本地并看过画面。Hollowcore 封面为方形。
- 旧卡不删除，没有补旧卡链接。

# 本轮 · 2026-12-06（`2026-12-06-round`）

官方型号核对：2026-12-06 22:56–23:00（亚洲/上海）。Anthropic 模型总览仍列 Claude Fable 5.2（`claude-fable-5-2`）、Opus 5.5、Sonnet 5.5、Haiku 5.5 与限量 Mythos 5.2，没有 Opus 5.6 / Sonnet 5.6 / Sonnet Next；OpenAI 模型页旗舰仍为 GPT-6.2 Astra（`gpt-6.2-astra`，推理强度 low…max；“max / XHigh / Ultra” 是推理强度，不是型号），另列 GPT-6.2 Sol、GPT-6 Luna、GPT-6.1 Terra、GPT-6 Cyber。本轮未在官方表中确认 GPT-6.3 Astra。

检索范围：上次成功 2026-12-03 之后，并回看 7 天、重点近 3 天；必要时补 30 天遗漏。X 全量检索 + 已知创作者跟进 + 仓库核对 + 阅读 AI NEWS REPORTER 已发布材料（只读，未向该代理或其他人发消息）。互动数据均为 X API v2 公开指标（public_metrics + media.public_metrics），读取于 2026-12-06 23:04（亚洲/上海）。

新收 4 张，全部在 Claude 板：Claude 72→76（型号存疑仍为 17；本轮 4 张均未标「型号存疑」）。OpenAI 板本轮例行更新没有达到同样门槛的、已核 GPT-6.2 Astra 新独立作品，不另凑数。同日稍早已合并的 PR35 把 6 张 GPT-6.3 社区待核观察卡加入 OpenAI 板（22→28，见 `records/cycles/2026-12-06-astra63.json`），本轮不重复计算、不删除。高斯泼溅 13、PICO 14、Seedance 9、Gemini 12、AI Safety 7 不变。本轮交付 4 项，未达到「至少 5 个不重复独立项目」的目标，原因见下方未收与候选，未为凑数降低门槛。

- [Paper Odyssey｜用弹出式纸模型拍一段城市场景](https://x.com/xikhar/status/2129317488941048166) · Shikhar · @xikhar · 2026-12-06T04:50:24+08:00 · claude。Claude Opus 5.5 + Three.js + papercraft 技能 + fal（作者原帖）。数据（12-06 23:04）：曝光 83988、赞 1982、转 145、引用 19、回复 76、收藏 1916、视频播放 36725。作者在 fal 任职，已披露。链接：[原帖](https://x.com/xikhar/status/2129317488941048166)；[papercraft 技能源码](https://github.com/xikhar/papercraft)；[相邻作品：可走的 Papertrails](https://xikhar.github.io/papertrails/)。不把 Papertrails 或更早的「paper rails」另计为新项目。
- [Fable 5.2 纯代码同人动画｜先画几张静帧，再把同一套代码写成片子](https://x.com/chetaslua/status/2129155502840099315) · Chetas Lua · @chetaslua · 2026-12-05T18:06:44+08:00 · claude。Claude Fable 5.2，纯代码着色器 / GLSL，技法来自 @gokayfem（作者原帖）。作者未起正式片名；画面为《咒术回战》风格同人。数据（12-06 23:04）：曝光 46704、赞 724、转 25、引用 4、回复 53、收藏 549、视频播放 20672。口碑有明显分歧（含 slop、六指、不如视频模型等批评），卡上写明。官方封面近黑，预览取原视频约 00:50 静帧。链接：[原帖](https://x.com/chetaslua/status/2129155502840099315)；[相邻教程：gokayfem/shader-skills](https://github.com/gokayfem/shader-skills)；[相邻作品：《呪い / 祝い》](https://x.com/chetaslua/status/2125331978891461023)。本片暂未找到作者单独公开的源码。
- [pixelcore｜把像素游戏的光和层写成可安装的技能](https://x.com/xikhar/status/2128659387103445054) · Shikhar · @xikhar · 2026-12-04T09:15:21+08:00 · claude。发布帖未写明编写技能所用型号；回复中有人按 Fable 5.2 询问，作者未否认；@kevin_t_ngo 另帖公开用 Fable 5.2 调用该技能。不把发布帖改写成「已核 Fable 5.2 写成」。数据（12-06 23:04）：曝光 150542、赞 1921、转 137、引用 20、回复 94、收藏 2190、视频播放 58596。作者在 fal 任职，已披露。链接：[原帖](https://x.com/xikhar/status/2128659387103445054)；[技能源码](https://github.com/xikhar/pixelcore)；[同技能演示：平静场景](https://x.com/xikhar/status/2129450532016435412)；[独立作者用 Fable 5.2 调用的例子](https://x.com/kevin_t_ngo/status/2128693276610097267)。12-06 的平静场景是同一技能，不另建卡。
- [The Last Lantern｜先写导演简报，再搭一条出资产的生产线](https://x.com/kevin_t_ngo/status/2128480691809890782) · Kevin Ngo · @kevin_t_ngo · 2026-12-03T21:25:16+08:00 · claude。作者原帖写 “fal and Fable 5.2”；仓库提交 Co-Authored-By 为 Claude Opus 5.5。混合流程（three.js 游戏 + fal 上的 GPT Image 2.6 / SAM 3 / ElevenLabs），不是纯代码成片。与已收录的 Cinderwatch 是同一作者的另一款塔防。数据（12-06 23:04）：首发帖曝光 35758、赞 637、转 39、引用 7、回复 54、收藏 369、视频播放 14973；拆解帖曝光 44766、赞 632、转 47、引用 5、回复 24、收藏 728、视频播放 22816。作者在 fal 任职，已披露。链接：[原帖](https://x.com/kevin_t_ngo/status/2128480691809890782)；[浏览器试玩](https://kevintngo.github.io/last-lantern/)；[源码](https://github.com/kevintngo/last-lantern)；[原始简报 PROMPT.md](https://github.com/kevintngo/last-lantern/blob/main/PROMPT.md)；[作者制作拆解视频](https://x.com/kevin_t_ngo/status/2128626764901646456)。12-03 晚间已公开，上轮检索可能偏早而漏收，按原作日期补入，不算降低门槛。

未收与候选：

- @synthwavedd · Horizon Drive：上轮已列候选。本轮仍未找到可确认的公开试玩或源码；作者近帖多为型号评测，继续候选。
- @ofilipeflores · Rio、@scottstts · Exponential、@Rubzem · Getting There：数据较上轮候选没有明显越过同一判断线（Getting There 约 54300 曝光 / 479 赞 / 428 收藏，仍偏低），继续候选，不为凑满五条放宽。
- @KaladinOG · 奥尼尔圆柱：约 55992 曝光 / 240 赞，认可不足，不收。
- @M__Houser · Age of Dragon：传播很大，但为 11 月旧作，且至 11 月末未见公开可玩版本、说法有争议，不用旧作凑本轮数量。
- Small Magic 首领战更新、Serpent’s Sun 游泳更新：已有卡片的后续更新，可日后补链，不另计新项目。本轮未改旧卡。
- 221B Baker Street：Gemini 4 Neon，不属于本轮 Claude / GPT-6.2 Astra 收录范围。
- AA-3D Explorer：Artificial Analysis 官方基准演示，不是独立创作者作品。
- PR35 的 6 张 GPT-6.3 观察卡：已在线上，型号未获官方确认，本轮不重复计算。
- 本轮未找到同时通过来源、传播口碑与学习价值核验、且精确写明 GPT-6.2 Astra 的新独立作品。

说明：
- 页面结构仍按 2026-12-03 确认的响应式目录：桌面每行 4 张、上下滚动；各板按真实发布日期新到旧；「本轮新增」在 Claude 板指向 `2026-12-06-round`，OpenAI 板仍指向 `2026-12-06-astra63`（该板本轮例行更新无新增）。
- Paper Odyssey、pixelcore 与 The Last Lantern 的作者或为 fal 员工，或使用 fal 出资产，卡面均披露利益关系。
- 预览：三张使用原帖视频官方封面；纯代码同人动画官方封面近黑，改用原视频静帧并标明。
- 旧卡不删除。没有为凑满五条降低门槛。

# 本轮 · 2026-12-03（`2026-12-03-round`）

官方型号核对：2026-12-03 22:51（亚洲/上海）。Anthropic 模型总览列 Claude Fable 5.2、Opus 5.5、Sonnet 5.5、Haiku 5.5 与限量 Mythos 5.2，没有 Opus 5.6 / Sonnet 5.6 / Sonnet Next；OpenAI 模型页旗舰为 GPT-6.2 Astra（`gpt-6.2-astra`，推理强度 low…max；“max” 是推理强度，不是型号），另列 GPT-6.2 Sol、GPT-6 Luna、GPT-6.1 Terra、GPT-6 Cyber。

检索范围：2026-11-24 至 2026-12-03 的 X 全量检索（重点近三天），并参考 awesome-fable-5.2、awesome-gpt-6.2 列表和 AI NEWS REPORTER 线索；互动数据均为 X API 公开指标，读取于 2026-12-03 23:01（亚洲/上海）。

新收 8 张（Claude 7、OpenAI 1）：Claude 64→71（型号存疑 14→16），OpenAI 21→22（独立作品 13→14），高斯泼溅 13、PICO 14、Seedance 8 不变。

- [Emberwick｜一天做出的像素银河城](https://x.com/xikhar/status/2127443467651747840) · Shikhar · @xikhar · 2026-12-01T00:43:43+08:00 · claude。Claude Fable 5.2 + fal MCP（作者原帖）。数据（12-03 23:01）：曝光 715221、赞 5763、转 368、引用 124、回复 333、收藏 5084、视频播放 331342。链接：[原帖](https://x.com/xikhar/status/2127443467651747840)；[试玩 Demo](https://xikhar.github.io/emberwick-demo/)；[作者制作拆解视频](https://x.com/xikhar/status/2127886539103609325)；[完整提示词（Gist）](https://gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525)。
- [Blade Runner 雨夜街景｜用 Claude 导演一场 UE 5.8 镜头](https://x.com/echtzeittokyo/status/2127813220690010219) · echtzeittokyo · @echtzeittokyo · 2026-12-02T01:12:59+08:00 · claude。Claude Fable 5.2 / Opus 5.5 + Seedream + Tripo + UE 5.8 Python（作者视频字幕）。数据（12-03 23:01）：曝光 91872、赞 1951、转 164、引用 26、回复 74、收藏 1678、视频播放 41149。链接：[原帖（含完整拆解视频）](https://x.com/echtzeittokyo/status/2127813220690010219)。
- [作画预算被砍的动画｜把「省成本」本身拍成笑点](https://x.com/nakazakifam/status/2127657602318270867) · 中崎工房 · @nakazakifam · 2026-12-01T14:54:37+08:00 · claude。Claude Opus 5.5 / Fable 5.2 + GPT-Image + ElevenLabs 等（作者原帖）。数据（12-03 23:01）：曝光 84868、赞 1025、转 106、引用 19、回复 22、收藏 1106、视频播放 40099。链接：[原帖](https://x.com/nakazakifam/status/2127657602318270867)；[相邻教程：同作者《桃太郎》前作与制作说明](https://x.com/nakazakifam/status/2126487354131275887)。
- [Serpent's Sun｜大到作者自己也没逛完的青铜时代世界](https://x.com/Izkimar/status/2127835103841681724) · Izkimar · @Izkimar · 2026-12-02T02:39:56+08:00 · claude。Claude Fable 5.2 + Spawn 7（作者原帖与长文）。数据（12-03 23:01）：曝光 389325、赞 3233、转 203、引用 43、回复 260、收藏 2433、视频播放 166530。链接：[原帖](https://x.com/Izkimar/status/2127835103841681724)；[Spawn 作品页](https://www.spawn.co/@izkimar/serpent-s-sun)；[作者长文：像导演一样「种」世界](https://x.com/Izkimar/status/2128269208916025589)。
- [PLATFORM 0｜会翻牌的午夜到站牌](https://x.com/yoshi_visuals/status/2127029072429830199) · Yoshi / よっしぃ · @yoshi_visuals · 2026-11-29T21:17:03+08:00 · claude。Claude Opus 5.5 + Three.js（作者原帖与技术回复）。数据（12-03 23:01）：曝光 101390、赞 613、转 36、引用 8、回复 8、收藏 801、视频播放 38650。链接：[原帖](https://x.com/yoshi_visuals/status/2127029072429830199)；[浏览器版 Demo](https://yoshi-visuals.github.io/platform-0/)；[作者技术备注](https://x.com/yoshi_visuals/status/2127029674597593209)。
- [The Golden Line｜无尽的电影感火车旅程](https://x.com/prasenx/status/2127035541594296533) · Prasenjit · @prasenx · 2026-11-29T21:42:46+08:00 · claude。作者原帖写 "Sonnet Next"；仓库提交 Co-authored-by 为 Claude Sonnet 5.5 ×3、Claude Opus 5.5 ×2。**型号存疑**。数据（12-03 23:01）：曝光 239233、赞 2428、转 170、引用 44、回复 157、收藏 2117、视频播放 104582。链接：[原帖](https://x.com/prasenx/status/2127035541594296533)；[在线乘坐](https://starknightt.github.io/golden-line/)；[源码 StarKnightt/golden-line](https://github.com/StarKnightt/golden-line)；[原始提示词 PROMPT.md](https://github.com/StarKnightt/golden-line/blob/main/PROMPT.md)。
- [石砌泳池小世界｜先在 Blender 搭，再交给 Claude 做水](https://x.com/SolutionB2u/status/2127910838048559254) · solutionb · @SolutionB2u · 2026-12-02T07:40:53+08:00 · claude。作者写 "made with sonnet 5.6 i guess"；三条自回复对分工说法不一致；Blender → Three.js。**型号存疑**。数据（12-03 23:01）：曝光 149435、赞 4086、转 294、引用 20、回复 111、收藏 1872、视频播放 60451。链接：[原帖](https://x.com/SolutionB2u/status/2127910838048559254)；[作者说明分工的回复](https://x.com/SolutionB2u/status/2127915647153631320)。
- [Felix Studio｜把个人网站做成能摸的工作室](https://x.com/gofelixpy/status/2126133038300238290) · Felix Yang · @gofelixpy · 2026-11-27T09:56:32+08:00 · openai。GPT-6.2 Astra（作者原帖写出确切型号；"Ultra mode" 为运行模式）+ Blender + Three.js。数据（12-03 23:01）：曝光 193020、赞 1723、转 79、引用 5、回复 45、收藏 442、视频播放 9220。链接：[原帖](https://x.com/gofelixpy/status/2126133038300238290)；[在线体验 felixpy.com](https://felixpy.com)。

未收与候选：

- @liyue_ai · 织物实验室（GPT-6.2 Astra）：约 380 万曝光/4715 赞，但内容为撕扯女性下半身模型丝袜的性化演示，热度主要由该内容驱动，不收。
- @synthwavedd · Horizon Drive 无限驾驶（作者称 Sonnet Next）：384041 曝光/3288 赞；未找到可确认的公开试玩或源码，回复以型号传闻为主；继续候选。
- @AravSrinivas · 8848 / Aphelion：Perplexity CEO 推广自家产品，属官方宣传，不计入社区共识。
- @rewind02, @lumenxbt · 工作流汇总帖：转述他人作品，非原创作品。
- @EnvolDev, @pr0mptcat, @0xmurasame, @vib3coded, @noclipepe 等 · 模型对比剪辑：模型横评，不是作品。
- @iamchuck504 · CRASHTERRA：45678 曝光但仅 76 赞，社区认可不足。
- @AIQuanting · Warship Workshop：约 3.2 万曝光/775 赞，Opus 与 Neon 混用，未达线。
- kevin（帐号见检索记录） · Tokyo 作品：33872/893，未达线。
- @vib3coded · 飞船竞速：13249/225，未达线。
- @chetaslua · Opus 5.5 Blender（12-03）：11454/200，过新且未达线，下轮复查。
- @RezAIT00 · Sonnet 5.6 系列：数据偏低。
- @SPAC89 · 作品：约 1.7 万/372，未达线。
- @RainG999 · Astra 复刻 chetaslua 作品：9.5k/56，且为复刻。
- @diegocabezas01, @Im_IrushiK · Astra Ultra 提示词：数据低，偏提示词。
- @hajimetwi3 · Astra Max 水族箱：26299/277，未达线；"Max" 为推理强度不是型号。
- @kloss_xyz · Route 66：约 4.6k，未达线。
- @YFeng2022 · 作品：10k/84，未达线。
- @valuetheater · 纸艺：10.9k/197，未达线。
- @Rubzem · Getting There：51k/465，赞数低，候选。
- @ofilipeflores · Rio：43.5k/856，接近线，候选。
- @scottstts · Exponential：35k/807，接近线，候选。

说明：
- 2026-12-03 站点已改为响应式目录（非旧画布），本轮按现行目录排序：Claude 板按板上更新日期再按首发时间倒序；旧画布规格中的 8 列/平移缩放不再适用。
- Golden Line 在 12-01 “Claude 5.6” 专项中因作者只写 Sonnet Next 而列候选；本轮按常规型号存疑规则收录，卡面写明作者原话与提交署名。
- Emberwick 作者 Shikhar 在 fal 工作，卡面已披露利益关系。
- 已知旧问题（main 上已存在，非本轮引入）：在 PICO 栏点「本轮新增」时 edition.js:182 报 null.textContent。

# 补充 · 2026-12-01（`2026-12-01-opus56-front`）

Opus 5.6 / Next 社区案例置顶，同组内仍按首发日期排序；型号未获 Anthropic 确认。Claude 板 55 张，其中 14 张为型号存疑。OpenAI 和高斯泼溅板的内容没有变化。

- [bide｜让 Python 唱出《Danny Boy》](https://x.com/chetaslua/status/2125288009990103316) · 2026-11-25T01:58:42+08:00。作者仓库可查，有 Python 声音、WebGL2 场景和单文件成片；本轮未复跑。README 核证署名为 5.5 与子代理，X 的说法不一致。旧轮已核原帖约 6.55 万曝光、980 赞、3.39 万视频播放（12 月 1 日 10:59 北京时间），符合曝光门槛；本轮 19:38 又从 X 公开嵌入数据读到 984 赞；该接口不提供原帖曝光。
- [Opus Creates｜从零写 WebGPU 渲染器的短片](https://x.com/RezAIT00/status/2125766502985224495) · 2026-11-26T09:40:03+08:00。X 官方公开嵌入可核到作者归因、约两小时和自写 WebGPU 的自述。12 月 1 日 19:38（北京时间）从 X 公开嵌入数据读取 2076 赞，达到热度线。没有找到可独立复跑的公开工程。
- [The Last Star｜小机器人与最后一颗星星](https://x.com/LeeLinAI123/status/2125403314221142191) · 2026-11-25T09:36:52+08:00。经 X 官方公开嵌入接口核对到作者原文；12 月 1 日 19:38（北京时间）从 X 公开嵌入数据读取 2260 赞，达到热度线。没有找到公开源码，不能独立确认逐帧生成的制作过程。

按作品去重；原板已有的 Keep Warm、The Tea Ride、The Last Page 及转载不重复上板。Sonnet Next 与纯跑分对比不纳入 Opus 组。

# 补充 · 2026-12-01（`2026-12-01-opus56-round`）：Junie 要求“更新五条火热的 Claude 5.6”

这是 Junie 点名要的一轮：找五件作者自己声称用 Claude/Opus 5.6 做的、火热的新作。门槛没有降低：作者必须自己写出 5.6；必须是创作或可交互作品，纯跑分和新闻不算；X 曝光至少约 5 万或赞至少约 1000，或 YouTube 原作播放至少约 2 万；还要有学习价值和正面口碑。结果刚好找到五件，全部收录。

官方型号（2026-12-01 10:58 亚洲/上海）：再查 https://platform.claude.com/docs/en/about-claude/models/overview 和 https://www.anthropic.com/news 。页面里没有 Opus 5.6、claude-opus-5-6、Sonnet 5.6 或 Opus Next；现行公开 Claude 型号仍是 Fable 5.2、Opus 5.5、Sonnet 5.5、Haiku 5.5，以及有限开放的 Mythos 5.2。所以 5 张都标「型号存疑」，只按作者自述记录。

- 搜索范围：X（站内搜索，关键词 Opus 5.6、Claude 5.6、Sonnet 5.6、Opus Next、Sonnet Next、routed、stealth，按天分窗、带视频或媒体、中文、日文及其他语言、带仓库或试玩链接、按作者名），YouTube、Reddit、Hacker News 与引用这些帖子的新闻与教程站。中文转述一律追到 X 上的原帖。
- 核验时间（亚洲/上海）：官方型号表 2026-12-01 10:58；候选原帖指标 10:59；仓库、回复和作者站点在 10:50–11:10 之间读取。
- 去重：5 张新卡都不在既有三块板上。Clawd 的 RSI 短片与 The Last Boring Slide 同一作者（@fluxxrider），是两件不同的作品；ドン！与板上的 noroi-iwai、the-tea-ride、the-last-page 同一作者（@chetaslua），是另一部片子。
- 封面：Keep Warm、外星世界、RSI、DON! 都是原帖官方视频的 1080p 帧，亮度已查，不是近黑或空白图；PERIAPSIS 用游戏自己站点的官方封面 og-image.png，因为原帖录屏只有第 11 关的小界面。
- 之后 Claude 52 张（11 张型号存疑，其中 1 张点名收录），OpenAI 21 张，高斯泼溅 13 张，合计 86 张。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据（2026-12-01 10:59） | 备注 |
|---|---|---|---|---|---|---|
| claude | `keep-warm` | Keep Warm | 2026-12-01T02:29:41+08:00 | 达标 | 曝光 187379，赞 3199，转发 115，引用 37，回复 126，收藏 1423，视频播放 86350 | 作者原话 “Opus 5.6/Next, using Blender.”；仓库 https://github.com/awesomeguy2323/keep-warm（另一个 GitHub 账号，作者自己贴出），提交署名 Claude Opus 5.5；大量回复质疑是视频模型，作者以仓库和用时回应。 |
| claude | `ainthropos-world` | 两小时代码造出的外星世界 | 2026-11-29T22:46:05+08:00 | 达标 | 曝光 168733，赞 1505，转发 74，引用 24，回复 121，收藏 612，视频播放 70682 | 作者原话 “OPUS 5.6 BUILT THIS WHOLE WORLD IN 2 HOURS”，后来改称 “apparently”；只有录屏，没有找到这个世界的公开可玩链接；后续游戏 NACRE 是另一件作品。 |
| claude | `periapsis` | PERIAPSIS | 2026-11-26T23:57:26+08:00 | 达标（靠曝光） | 曝光 146185，赞 451，转发 51，引用 35，回复 5，收藏 414，视频播放 44298 | 作者原话 “Opus 5.6 と思しきモデルが作ったゲーム”，本身是推测。可玩 https://periapsis.robustonian.com/ 。赞不到 1000，靠曝光过线。 |
| claude | `rsi-clawd` | Clawd 自我改进：RSI 短片 | 2026-11-26T01:15:06+08:00 | 达标 | 曝光 314858，赞 3516，转发 142，引用 43，回复 107，收藏 1098，视频播放 148702 | 作者原话 “Claude Opus 5.6 makes a video on RSI”。与 The Last Boring Slide 同一作者，但是另一件作品；作者说含需要本机渲染的三维场景。 |
| claude | `don-film` | ドン！（DON!） | 2026-11-25T22:02:08+08:00 | 达标 | 曝光 179710，赞 1055，转发 43，引用 10，回复 88，收藏 509，视频播放 78294 | 原帖把片名误写成 One Punch Man，作者 18 分钟后更正为 One Piece；仓库 https://github.com/ChetasLua/don-film ，提交署名 Claude Opus 5.5。同人 IP。 |

没有上板、记在这里备查（数据是 2026-12-01 上午搜索时的读数，凡标“10:59”的是上板前重新读的）：

**作者没有自己写出 5.6（传播够，但不符合“作者自称 5.6”）：**

| 作者 | 原帖 | 作品 | 数据 | 说明 |
|---|---|---|---|---|
| @synthwavedd | 2126375716518252889（2026-11-28 02:00） | 无限驾驶游戏 | 曝光 379041，赞 3276（10:59） | 原话 “Claude Sonnet Next, currently being stealth tested”，没有写 5.6。后来 @eyishazyer 等转述帖才把它叫成 Sonnet 5.6。可点名收录，标“作者称 Sonnet Next”。 |
| @prasenx | 2127035541594296533（2026-11-29 21:42） | Golden Line 无尽列车（可玩 https://starknightt.github.io/golden-line ） | 曝光 189240，赞 2256（10:59） | 原话 “got routed to sonnet next”，没有写 5.6；回复里没有作者补写 5.6。可点名收录。 |
| @chetaslua | 2125533613907382396（2026-11-25 18:14） | Dragon Ball 纯代码短片（仓库 ChetasLua/go-satori） | 曝光 113550，赞 688（10:59） | 原话 “what I'm calling Opus Next”，没有写 5.6。 |

**过线且作者自称 5.6，但本轮只要五张、排在后面的候选：**

| 作者 | 原帖 | 作品 | 数据（10:59） | 说明 |
|---|---|---|---|---|
| @chetaslua | 2125288009990103316（2026-11-25 01:58） | bide：Danny Boy 纯代码演唱短片，2 分 32 秒（仓库 ChetasLua/bide） | 曝光 65484，赞 980，视频播放 33871 | 原话 “Opus 5.6 : are you crying ?”。过曝光线；回复里有人说旋律与另一首歌几乎逐音相同，也有人说机器人味重。只要 Junie 说“加 bide”就能按同样写法补一张。 |

**纯模型对比剪辑，不算创作（过了数字线也不收）：**

| @pr0mptcat | 2126671870447817084（2026-11-28 21:37）和 2127084673738133825（2026-11-30 00:58） | 同一任务下 Opus 5.6 对 GPT-6.2 Astra、对 Opus 5.5 的 Three.js 扫雪车对比 | 曝光 72794、赞 679；曝光 51272、赞 250 | 是跑分式对比，没有成片或可玩作品；同一类还有 @vib3coded、@N1njaCodex、@noclipepe、@shmopixbzn 的对比帖，数据都在门槛以下。 |

**转述 The Last Boring Slide（与板上已有卡重复）：** @kimmonismus 2125986784853262662（曝光 302984，赞 2326）、@makaneko_AI 2125738432886612240（317265 / 617）、@dotey 2125781282349076981（415999 / 202）、@op7418 2125784465951896043（139107）、@painn_x 2126740850701226168（209197 / 582）、@chetaslua 2125910807943037163（126193 / 1338，引用原帖）、@liu8in 2125848255355670556（48342 / 335）。它们的数据不能拿来过线。

**传闻和新闻：** @vikktorrrre 2127401459842949324（94227 / 1618）、@theaidesk_ 2126747452250173804（109779 / 649）、@synthwavedd 2126721531124273233（153515 / 1771，评论 Fable-Next）、@pankajkumar_dev 2125673769083777271（32871 / 352）、@Mr_Salio 2125921751519387864（57216 / 353，抱怨额度）、@chetaslua 2125871189537218930（84253 / 1214，量速度）。YouTube：Stefan 3D AI 的 40 秒短片（页面写 50364 次，vidIQ 写 100022 次）剪的是别人的三维对比，不是原作。

**作者自称 5.6，但没到线：** @chetaslua 2125182766501564598 鹈鹕（45858 / 592）、2126345165485072895 歌曲（22463 / 414）、2126710611652608348 Ant by Sonnet Next（29203 / 448）；@legit_api 2125215156380557656 熊猫竹林 SVG（39056 / 531）、2125613576396104034 火柴人武打（29805 / 141）；@RezAIT00 2126726641929843051 Slow Light（26647 / 488，称 Sonnet 5.6）、2125993387660890480 鹈鹕（23822 / 188）；@vib3coded 2126070591015026855 豹 2A7 坦克对比（21819 / 271）；@ChrisGPT 2126435377409921507 Blender 游戏模拟（20640 / 411）；@N1njaCodex 2127134354958668129 头盔对比（23909 / 120）；@badboyfoxy 2127349763301667249（22340 / 477）。

**此前已经否掉、本轮没有理由重审：** @GKev1n 鹈鹕骑车 2125114694113567093（本轮读 138806 / 263，与上轮几乎没变）；Marcel 的 5.6 对 5.5 The Last Page（与既有卡重复）；Chetaslua 的 Built for Two（Opus 5.5，没到线）；teddyaisi 混合栈；JamesMalsawm 的仿冒帖；legit_api 的传闻帖。

**需要 Junie 决定：** 是否点名收录 @synthwavedd、@prasenx（Sonnet Next，但作者没写 5.6）和 @chetaslua 的 bide（过线，只是排在第六）。


# 补充 · 2026-11-30（`2026-11-30-round`）：72 小时例行更新，Claude 5 张、OpenAI 1 张

这是每 72 小时的例行更新，不是点名收录。窗口优先最近 3 天，回看 7 天，并补收 30 天内此前因优先新型号而记下、已经过线、板上还没有的作品。不降低传播/口碑门槛，不为凑满 5 项把未过线作品做成新卡。

官方型号（2026-11-30 22:54 亚洲/上海）：再查 https://platform.claude.com/docs/en/models/overview 、https://www.anthropic.com/news 、https://developers.openai.com/api/docs/models.md 、https://platform.openai.com/docs/models 。现行公开 Claude 型号仍是 Claude Fable 5.2（claude-fable-5-2）、Claude Opus 5.5、Claude Sonnet 5.5、Claude Haiku 5.5，以及有限开放的 Mythos 5.2。官方型号表和新闻室仍没有 Opus 5.6 或 claude-opus-5-6。OpenAI 旗舰仍是 GPT-6.2 Astra（gpt-6.2-astra）。不要和前代 GPT-6 Astra、GPT-6.2 Sol 混用，也没有叫 Astra Max 的官方型号。

AI NEWS REPORTER 已发表到 2026-11-30 晚报的材料已在盒子上读过，本轮没有另发协作消息。新闻侧没有再给出已过线、且尚未上板的 Claude / GPT-6.2 Astra 独立成片；The Collaboration 短片用的是 Kling 4.0，不在这两块板的范围。

工作线仍是本板沿用的证据标准（不是用户写死的数字）：X 曝光至少约 5 万或赞至少约 1000，或 YouTube 原作播放至少约 2 万，并同时要求学习价值和正面社区反馈，不把作者自夸、付费推广或夸大星数当成共识。

- 核验时间（亚洲/上海）：官方型号表 2026-11-30 22:54；候选原帖指标与回复抽样主要在 23:00–23:05。
- 去重：6 张新卡都不在既有三块板上。Oil Paint、Small Magic 与已上板的 Painted Valley 不是同一件作品。Uno com Escada 仓库后来还有 Opus 5.5 和 GPT-6.2 Astra 对照版，只在 Claude 板记 Fable 原作这一条，不在 OpenAI 板重复计算。Kevin Ngo 的 Voidlight Depths 与已上板的着色器 RPG、Cinderwatch 是不同项目。Meng To 的 Cloud Pass 与已上板的 Saltmere 不是同一件作品。
- 封面：Voidlight Depths、Oil Paint、Small Magic、Cloud Pass 用原帖视频封面；Starry Nightrider 用游戏官方封面 og-painting.jpg；Uno com Escada 用作者仓库官方截图 fable-tv.jpg（Fable 5.2 版本）。几张图都查过亮度，不是近黑或空白图。
- 之后 Claude 47 张（6 张型号存疑，其中 1 张点名收录），OpenAI 21 张（13 个社区作品，8 张官方 Showcase），高斯泼溅 13 张，合计 81 张。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据（2026-11-30 23:00） | 备注 |
|---|---|---|---|---|---|---|
| claude | `voidlight-depths` | Voidlight Depths | 2026-11-27T00:00:15+08:00 | 达标 | 曝光 111644，视频播放 50654，赞 1159，转发 83，引用 17，回复 78，收藏 1115 | 窗口内新作。可玩 https://kevintngo.github.io/voidlight/ ，源码 https://github.com/kevintngo/voidlight ，提交有 Co-Authored-By: Claude Fable 5.2。2026-11-28 已过线但因优先新型号未上板，本轮补收。 |
| claude | `uno-com-escada` | Uno com Escada | 2026-11-17T19:06:11+08:00 | 达标 | 曝光 612025，视频播放 353116，赞 9189，转发 433，引用 97，回复 341，收藏 2943 | 30 天遗漏补收。可玩 https://viktorkav.com.br/apoio/uno-com-escada/fable/ ，源码 https://github.com/viktorkav/uno-com-escada 。对照版不另开卡。 |
| claude | `small-magic` | Small Magic | 2026-11-14T21:22:09+08:00 | 达标 | 首发曝光 1052961，赞 4707，转发 245，引用 39，回复 173，收藏 3374 | 30 天遗漏补收。可玩 https://patch.gg/play/blendi/small-magic 。新版日期：2026-11-27 Cleave（曝光约 284 万、赞 25108）；2026-11-28 毁掉草地（曝光 256593、赞 4850）。卡片日期仍用首发。 |
| claude | `oil-paint` | Oil Paint | 2026-11-11T10:22:02+08:00 | 达标 | 曝光 465290，视频播放 212477，赞 8018，转发 404，引用 80，回复 394，收藏 4282 | 30 天遗漏补收。可玩与源码：https://patch.gg/blendi/oil-paint 。与 Painted Valley 不同。 |
| claude | `starry-nightrider` | Starry Nightrider | 2026-11-11T06:35:35+08:00 | 达标 | 曝光 2001196，视频播放 851052，赞 17957，转发 2306，引用 487，回复 507，收藏 9950 | 30 天遗漏补收。可玩 https://starrynightrider.com 。暂未找到公开源码或教程。 |
| openai | `cloud-pass` | Cloud Pass | 2026-11-27T00:51:56+08:00 | 达标 | 曝光 277033，视频播放 117367，赞 4981，转发 402，引用 40，回复 145，收藏 4920 | 窗口内新作。作者明确写 GPT-6.2 Astra。可玩 https://threeui.com/cloud-pass ，三个技能开源。 |

未作为本轮新卡、记在这里备查：

| 候选 | 链接 | 原因 |
|---|---|---|
| Tokyo（Kevin Ngo） | https://x.com/kevin_t_ngo/status/2125288449788019168 | 2026-11-30 23:00：曝光 33290，赞 890，视频播放 13741。口碑正面，仍未过工作线，继续保留候选。 |
| Built for Two（Chetaslua） | https://x.com/chetaslua/status/2125346298606014955 | 曝光 22287，赞 360，视频播放 11385。可玩且源码公开，传播仍不够。 |
| Lowlight 11kB（Kevin Ngo） | https://x.com/kevin_t_ngo/status/2126584490084700569 | 2026-11-28。曝光 22849，赞 525。原帖未写型号，未过线。 |
| Ant by Sonnet Next（Chetaslua） | https://x.com/chetaslua/status/2126710611652608348 | 曝光 28468，赞 448。未过线；型号是未官宣的 Sonnet Next。 |
| spaceship racing（vib3coded，GPT-6.2 Astra） | https://x.com/vib3coded/status/2126738851066478899 | 曝光 12277，赞 221。正是板上要的独立 Astra 作品类型，传播不够，保留候选。 |
| markerless mocap 教程（zer0point_eth） | https://x.com/zer0point_eth/status/2124827825756680525 | 曝光 51498，赞 543。刚过曝光线，但没有公开脚本或仓库，帖子是“收藏再做”的步骤体，本轮不上板。 |
| GKev1n 鹈鹕骑车（自称 Opus 5.6） | https://x.com/GKev1n/status/2125114694113567093 | 曝光 138690，赞只有 263，文案是大喊碾压的营销口吻，板上已有鹈鹕主题，不把这种流量当成作品共识。 |
| Lemo-Opuscar 转述帖 | https://x.com/shenxiankk/status/2126475409441300495 | 转述帖曝光 29651、赞 460，未过线。仓库 https://github.com/lemomo-ai/lemo-opuscar 约 2.3 万星（转述写成 21.9 万，不实），项目 9 月已创建，本轮不拿来充数。 |
| v2video（Riley Brown） | https://x.com/rileybrown/status/2126431351914233943 | 曝光 305761，赞 3851，过线，但是多代理视频编辑工具发布，不是 Claude 或 GPT-6.2 Astra 的成片案例，不归入这两块板。 |
| Meng To 赛博朋克开车更新 | https://x.com/MengTo/status/2126904192682033293 | 曝光 101475，赞 1516。自称 Astra 6.2，无公开可玩地址，作者说体积超过 100MB。不另开卡。 |
| 各类模型对比演示（teddyaisi、EnvolDev 等） | 多帖 | 曝光和赞都在工作线以下，且主要是模型对打，不是独立项目。 |

窗口内检索到的 Opus 5.6 / 5.5 新成片，没有同时通过传播口碑与学习价值门槛的；OpenAI 板本轮有 1 张独立创作者 Astra 作品过线。高斯泼溅板本轮不改。

# 补充 · 2026-11-28（`2026-11-28-one-thread`）：Claude 板点名收录 One Thread.

Junie 先发来一张中文转述截图，要求追到原文并按门槛审核。2026-11-28 01:49（亚洲/上海）核验原帖未过 X/YouTube 工作线，审核结论是不上板，并说明如需点名收录可以再定。随后 Junie 回复要收。本轮 08:49 再查原帖和官方型号表后上板：传播仍未过线，按点名收录处理，同时因型号未经官宣，标「型号存疑」。不把转述热度或点名本身写成已经达到工作门槛。高斯泼溅板本轮不动。

官方型号（2026-11-28 08:49 亚洲/上海）：再查 https://platform.claude.com/docs/en/about-claude/models/overview 和 Anthropic 新闻室。现行公开型号仍是 Claude Fable 5.2、Claude Opus 5.5、Claude Sonnet 5.5、Claude Haiku 5.5，以及有限开放的 Mythos 5.2。页面和新闻室都没有 Opus 5.6，也没有模型 ID `claude-opus-5-6`。

| 板 | 新卡 | 作品 | 原发布（亚洲/上海） | 判断 | 依据摘要 | 结果 |
| --- | --- | --- | --- | --- | --- | --- |
| claude | `one-thread` | One Thread.：用绳子串起人类文化的 JS 逐帧短片 | 2026-11-25T05:45:17+08:00 | 未过工作线，点名收录；型号存疑 | 原帖 https://x.com/ishuagra02/status/2125345032697999523 。2026-11-28 08:49 曝光 15399，赞 219，转发 13，引用 1，回复 11，收藏 109，视频播放 9086。片长 152.5 秒。paid_partnership 为 false。作者自称 “Opus 5.6 (routed)”，确认 JavaScript 逐帧，只用 xHigh、不用 UltraCode，112 美元是预估接口费用，并说主要因为片子很长。作者未公布提示词。中文转述里的“展示人类文化”来自 @nana_ai_diary，不是作者原话。没有独立演示页或仓库，也没有过线的 YouTube 原作。 | 新卡。封面用原帖视频约第 27 秒 Nile Valley 一段，不用过暗的 X 缩略图。 |

上板后：Claude 42 张（6 张型号存疑，其中 1 张点名收录），OpenAI 20 张，高斯泼溅 13 张，合计 75 张。

# 补充 · 2026-11-28（`2026-11-28-gracia-f1`）：点名收录 Gracia AI 的 F1 4D 进站转播

Junie 在看过 Gracia AI F1 审核后回复「这个要收」（t129u）。本轮只在已上线的「高斯泼溅」板加这一张卡，不改板的结构，不删除任何卡，不改 Claude 与 OpenAI 板上的卡片。合并时 main 已先合入 `2026-11-28-opus56`，Claude 为 41 张，OpenAI 仍是 20 张，高斯泼溅由 12 张变为 13 张，合计 74 张。

这张卡未过本板的 X/YouTube 工作门槛（X 曝光 ≥5 万或赞 ≥1000；YouTube 播放 ≥2 万）。LinkedIn 赞数不是工作门槛；《This Week in 3DGS》第 14 集是周报，其播放量也不计入本条是否达标。按与 WASCAPE 相同的写法，标成点名收录 / `data-audit="borderline"`，不假装已经过线。

- 核验时间（亚洲/上海）：Georgii 原帖、Rubloff 更早专帖与第 14 集 YouTube 数据在 2026-11-28 01:03。Junie 截图约在 2026-11-28 00:56。
- 封面：只用 Georgii LinkedIn 原帖视频的官方封面（videocover-high，1280×720），没有另去拆苹果电视或 F1 官方转播。
- 去重：`gracia-f1` 不在既有三块板上。
- 更早公开提及已核到：第 14 集 YouTube（上传时间戳 2026-11-24 07:02:38 亚洲/上海；节目页标 2026-11-23），以及 Michael Rubloff 的 LinkedIn 专帖 https://www.linkedin.com/posts/michaelrubloff_dellproprecision-activity-7530779596913565696-DMJp（2026-11-24 07:49:31 亚洲/上海）。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据 | 备注 |
|---|---|---|---|---|---|---|
| gsplat | `gracia-f1` | Gracia AI：F1 转播里的两秒进站，做成 4D 自由视角 | 2026-11-25T01:03:28+08:00（Georgii 公司公告；更早公开提及见上） | 未过 X/YouTube 工作门槛，作为点名收录 | Georgii 原帖 01:03 核验：公开页 95 赞、10 评；未登录页无转发数；关注者 3,275；视频 56 秒。Junie 00:56 截图：94 赞、10 评、4 次转帖。第 14 集 YouTube 同刻 16,496 播放、335 赞（周报，不计本条门槛）。Rubloff 专帖同刻 405 赞、38 评。 | 新卡，临界。作者是 Gracia AI 联合创始人兼 CEO，须披露利益关系。方法细节中的 Meridian、半圆 iPhone、约 3 米、5G、1500 fps、无幻觉、Unreal、仅美国可看等，来自对 Volodin 的二手转述，不是 Georgii 原话。原帖已编辑。 |
# 补充 · 2026-11-28（`2026-11-28-opus56`）：Claude 板新收 2 张自称 Opus 5.6 的过线作品

Junie 先发来微信转述文（https://mp.weixin.qq.com/s/E-4uZqUxPSd2Y8C0KMpHWA，「你丫才美工」，2026-11-27 21:09 亚洲/上海），要求追到原文；随后要求全网检索 Claude / Opus 5.6 并更新学习板。后又明确：本轮上板优先新型号（Claude / Opus / Sonnet 5.5 与 5.6，含尚未官宣但过线的 5.6），不要用更多 Fable 5.2 作品作为这一轮的主要更新。Fable 5.2 清单 https://github.com/fengyiqicoder/awesome-fable-5.2 只作对照，过线且板上还没有的，写入本表，不在这一轮上板。高斯泼溅板的 Gracia AI F1 4DGS 另案处理，本轮不动该板。

官方型号（2026-11-28 00:56 亚洲/上海）：查过 https://docs.anthropic.com/en/docs/about-claude/models/overview（跳转到 platform.claude.com 同页）和 Anthropic 新闻室。现行公开型号仍是 Claude Fable 5.2、Claude Opus 5.5、Claude Sonnet 5.5、Claude Haiku 5.5，以及有限开放的 Mythos 5.2。页面和新闻室都没有 Opus 5.6，也没有模型 ID `claude-opus-5-6`。按既定规则，自称 5.6 但过线的作品仍上 Claude 板，标「型号存疑」。

微信文里的两个案例都追到了 X 原帖，并且都过线，作为本轮新卡。微信文没有给出原帖链接，文中的浏览量不作为门槛数据。

- 核验时间（亚洲/上海）：官方型号表 2026-11-28 00:56；The Last Boring Slide 原帖 00:57，提示词与花费帖、YouTube 播放量同一时段；该帖批评抽样 00:58；Claude Pelican 1 原帖与视频播放 00:56，方法帖与批评抽样 00:58；Built for Two 复核 00:59；awesome-fable-5.2 对照项原帖 01:02。
- 去重：两张新卡都不在既有三块板上。Claude Pelican 1 与已有的 `pelican-bicycle`、以及未过线的 Built for Two 不是同一部作品。
- 封面：The Last Boring Slide 用原帖 Claude Artifact 官方分享卡；Pelican 1 的 X 默认封面过暗，改用原帖视频约第 35 秒的正式画面。
- 之后 Claude 41 张，OpenAI 20 张，高斯泼溅 12 张，共 73 张。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据 | 备注 |
|---|---|---|---|---|---|---|
| claude | `claude-pelican-1` | Claude Pelican 1：鹈鹕发布会短片 | 2026-11-26T02:32:16+08:00 | 达标（型号存疑） | 原帖曝光 660071，视频播放 278769，赞 7792，转发 325，引用 148，回复 163，收藏 4224。 | 新卡。作者 @shneural。不是纯代码单模型出片：作者写明 Codex 出 39 个时代静帧，MiniMax-H3 做动画，代码对齐脚踏，剪辑约 2 小时。 |
| claude | `the-last-boring-slide` | The Last Boring Slide | 2026-11-26T00:06:48+08:00 | 达标（型号存疑） | 原帖曝光 12212618，赞 40405，转发 3101，引用 2310，回复 1502，收藏 59562。提示词回复曝光 1844563，赞 5487。YouTube 录屏播放 4940，不过线，只作备看。 | 新卡。作者 @fluxxrider。微信写“1000 万”是转述，本轮以原帖 12212618 次曝光为准。可交互原作是 Claude Artifact，不是 PowerPoint。 |

本轮检索后未上板的 5.6 / 5.5 候选：

| 候选 | 原发 | 核验数据 | 原因 |
|---|---|---|---|
| Chetaslua Built for Two（鹈鹕唱歌，纯 WebGL2） | https://x.com/chetaslua/status/2125346298606014955 ｜ 2026-11-25 05:50:19 | 曝光 21344，赞 354（00:59） | 作者写的是官方 Opus 5.5，不是 5.6；传播未过线。与微信文里的发布会短片不是同一部。 |
| Kevin Ngo《Tokyo》 | https://x.com/kevin_t_ngo/status/2125288449788019168 ｜ 2026-11-25 02:00:27 | 曝光 32501，赞 886 | 作者写的是 Fable 5.2，且仍未过线。 |
| Marcel：The Last Page 的 5.6 vs 5.5 对照 | https://x.com/marcthecreatorr/status/2125254550416175477 ｜ 2026-11-24 23:45:44 | 曝光 323061，赞 1650 | 数据过线，但是已上板作品 The Last Page 的对照，不另开新卡。 |
| @notjazii 鹈鹕骑车视频 | https://x.com/notjazii/status/2125235869716287677 ｜ 2026-11-24 22:31:30 | 曝光 116843，赞 705 | 曝光过线，但账号以资讯转述为主，原帖没有写明是自己做的，也不公布方法，不当作原作上板。 |
| @chetaslua 转发 The Last Boring Slide 的录屏 | https://x.com/chetaslua/status/2125910807943037163 | 曝光 117335，赞 1314 | 转述，不是新作品。 |
| @chetaslua「Sonnet Next / 5.6」宝可梦第一季回顾 | https://x.com/chetaslua/status/2126071016103477403 | 曝光 20198，赞 359 | 未过线；且自称的是 Sonnet 5.6，不是 Opus。 |
| @shneural 同一提示词的运动图形对照（所谓 Opus Next vs 5.5） | https://x.com/shneural/status/2125609960952242194 | 曝光 21674，赞 433 | 未过线。 |
| @legit_api 的 Opus-next 短片与插画（火柴人、GTA 戏仿、绘画等） | 多条，最高约 https://x.com/legit_api/status/2125613576396104034 | 最高曝光 28762，赞 136 | 均未过线。 |
| @Mr_Salio 自称 Opus 5.6 的纯代码动画 | https://x.com/Mr_Salio/status/2125255537122046339 | 曝光 36085，赞 295 | 未过线。 |
| @austinit 等对 The Last Boring Slide 的转述 | 例如 https://x.com/austinit/status/2125735378795860129 | 该转述曝光 2295367，赞 5265 | 转述，作者还要求署名；不另开卡。 |
| @teddyaisi《Last Train》J-Horror 短片 | https://x.com/teddyaisi/status/2126184852148138338 ｜ 2026-11-27 13:22:26 | 曝光 122245，赞 243 | 曝光刚过线，赞很少；工具栈是 GPT Astra 6.2、Gemini 4 Neon、Claude Opus 5.5 和 ElevenLabs 混用，不是干净的 5.5/5.6 案例，本轮不上板。 |
| @JamesMalsawm「5.6 vs Gemini 4 Neon」对照 | https://x.com/JamesMalsawm/status/2125779072470986927 | 曝光 50224，赞 351 | 文案接近 Marcel 的对照帖，更像转述或仿写，不另开卡。 |

Fable 5.2 对照清单 https://github.com/fengyiqicoder/awesome-fable-5.2（链接核对于 2026-11-27）：本轮不把它们作为上板重点。下列几条不在现有板上、且原帖过线，只记在这里，供以后考虑。清单上的 Saltline、CROSSTOWN、The Edge（Riley Brown 那条 Claude 笔记本房间，原帖即 `the-edge` 所用）、Brushwild / procedural-rpg 等已在板上；Blendi 的 Oil Paint 和已上板的 Painted Valley 不是同一条。

| 作品 | 原帖 | 原发布（亚洲/上海） | 2026-11-28 01:02 核验 | 说明 |
|---|---|---|---|---|
| Starry Nightrider | https://x.com/ebbyamir/status/2120284261089673376 | 2026-11-11 06:35:35 | 曝光 1997788，赞 17949，转发 2305，引用 487，回复 505，收藏 9973 | 可玩：https://starrynightrider.com 。梵高在《星夜》里骑行的游戏。明显过线，本轮按新型号优先，不上板。 |
| Uno com Escada | https://x.com/ViktorKav/status/2122647483281015155 | 2026-11-17 19:06:11 | 曝光 611421，赞 9199，转发 432，引用 97，回复 342，收藏 2953 | 可玩与源码：https://viktorkav.com.br/apoio/uno-com-escada/fable/ ｜ https://github.com/viktorkav/uno-com-escada 。单文件 HTML，无引擎。过线，本轮不上板。 |
| Oil Paint | https://x.com/BlendiByl/status/2120341251178594532 | 2026-11-11 10:22:02 | 曝光 463891，赞 8021，转发 404，引用 80，回复 393，收藏 4291 | 可玩：https://patch.gg/blendi/oil-paint 。与已上板的 Painted Valley 不是同一件作品。过线，本轮不上板。 |
| Voidlight Depths | https://x.com/kevin_t_ngo/status/2125982976483975534 | 2026-11-27 00:00:15 | 曝光 94017，赞 1056，转发 77，引用 11，回复 67，收藏 993 | 可玩与源码：https://kevintngo.github.io/voidlight/ ｜ https://github.com/kevintngo/voidlight 。刚过线。作者另两件（RPG、塔防）已在板上。本轮不上板。 |

# 补充 · 2026-11-27 晚（`2026-11-27-gsplat-10`）：高斯泼溅板新收约 10 张

Junie 在 t123u 要求给已上线的「高斯泼溅」板再加大约 10 个案例，并记得最近大火的有一个赛车应用。本轮不改板的结构，保留已上线的 Ink Studio 与 splat-walk，不删除任何卡，Claude 39 与 OpenAI 20 不变。

赛车/开车应用的认定：在 2026 年秋天里，可公开试玩、能在真实高斯泼溅地点里开车或骑行、又有较大公开流量的，首先是 WASCAPE（https://www.wascape.com/）。作者 u/mini_ster 于 2026-09-03 在 Reddit 公开，10 月出现访问高峰；官网提供开车、骑车、走路、飞行。它不是带圈速和对手的传统赛车，X/YouTube 也未过本板工作门槛，按点名案例收录，并在卡上标明限度。传播更大、但更早（2025-10-17）且未找到公开应用地址的，是 MrNeRF 的驾驶模拟器视频，该条本身过线，另成一张卡，不把它写成“最近那个应用”。

- 核验时间（亚洲/上海）：X 原帖与回复抽样主要在 2026-11-27 15:28–15:40；GitHub 星数与许可证 15:40；WASCAPE 官网与开发日志 15:29；r/threejs 原帖评论与现时赞数 15:37。
- 去重：10 张新卡都不在既有 Claude / OpenAI / 高斯泼溅板上。
- 封面：X 案例用作者原帖视频封面；WASCAPE 用官网官方封面（字标，角落写着 2026.05.16，不以该日期为原发时间）。
- 之后 Claude 39 张，OpenAI 20 张，高斯泼溅 12 张，共 71 张。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据 | 备注 |
|---|---|---|---|---|---|---|
| gsplat | `spark-radix` | Spark Radix：浏览器里的 WebGPU 泼溅渲染 | 2026-10-30T01:05:31+08:00 | 达标 | 原帖曝光 64441，视频播放 18941，赞 758，转发 96，引用 19，回复 39，收藏 656。GitHub 69 星、11 个复刻，MIT。 | 新卡。曝光刚过线，赞未到 1000。World Labs 开源实验性 WebGPU 渲染器。 |
| gsplat | `insta360-house` | 五百美元的 360 相机扫一栋房 | 2026-09-22T02:26:04+08:00 | 达标 | 原帖曝光 87342，视频播放 45565，赞 1325，转发 109，引用 7，回复 38，收藏 1855。 | 新卡。扫描者 Tony Rose，工具 Spirula Studio + PlayCanvas。作者是 PlayCanvas 创建者。 |
| gsplat | `wascape` | WASCAPE：在浏览器里开车走过真实街道 | 2026-09-03T22:55:14+08:00 | 未过 X/YouTube 工作门槛，作为点名案例收录 | 无过线 X/YouTube 原帖。作者 10-30 日志自报 10 月 25 万+ page views，峰值约 6.5 万访客/日，2000+ 注册，并提醒这不等于人数。官网标注截至 10-15 的 Reddit：穆贾帖 4.6 万浏览/265 赞，r/threejs 2.2 万/58，r/SideProject 4.6 万/83。15:37 核查 r/threejs 现时 60 赞、42 评。 | 新卡，临界。不是传统赛车。封面是官网字标。 |
| gsplat | `splat-reflections` | 在高斯泼溅里把反射做假 | 2026-07-17T22:19:54+08:00 | 达标 | 原帖曝光 84026，视频播放 41327，赞 1215，转发 77，引用 3，回复 18，收藏 556。 | 新卡。作者是 PlayCanvas / SuperSplat 团队成员；采集用 Varjo Teleport iPhone 应用。本轮未找到单独演示页。 |
| gsplat | `voxel-collision` | 把泼溅自动打成 5 厘米体素，用来走路 | 2026-06-25T19:42:40+08:00 | 达标 | 原帖曝光 91525，视频播放 56761，赞 1118，转发 154，引用 14，回复 14，收藏 862。 | 新卡。示例场景 Kacper Ormaniec。 |
| gsplat | `supersplat-24m` | 2400 万高斯，在浏览器里秒开、跑满 60 帧 | 2026-06-03T21:31:53+08:00 | 达标 | 原帖曝光 61582，视频播放 21119，赞 867，转发 130，引用 10，回复 28，收藏 694。GitHub SuperSplat 10737 星，MIT。 | 新卡。曝光过线，赞未到 1000。本轮未展开到具体场景页。 |
| gsplat | `property-speedrun` | 买房的人可以在房源里 speedrun | 2026-05-07T20:14:59+08:00 | 达标 | 原帖曝光 607651，视频播放 222923，赞 5420，转发 438，引用 62，回复 167，收藏 5687。 | 新卡。原帖“试用”短链指向视频，未找到单独场景页。有“看起来还不如照片”的批评。 |
| gsplat | `splat-fps` | 把一座实景扫描做成能玩的射击游戏 | 2026-04-23T22:46:30+08:00 | 达标 | X 原帖曝光 180073，视频播放 84791，赞 1524，转发 136，引用 17，回复 46，收藏 943。HN 236 分、63 评（读取时）。 | 新卡。博客标注 4-22。场景 Christoph Schindelar。作者供职 PlayCanvas；博客写曾与 Claude 结对写代码，主手艺仍是泼溅转游戏。 |
| gsplat | `spark-2` | Spark 2.0：把上亿高斯流进手机浏览器 | 2026-04-15T00:28:48+08:00 | 达标 | 原帖曝光 422608，视频播放 92764，赞 2040，转发 311，引用 63，回复 41，收藏 1773。GitHub 3981 星、599 复刻，MIT。 | 新卡。World Labs 开源渲染器。2 月预览帖不另开卡。 |
| gsplat | `mrnerf-driving-sim` | MrNeRF：在高斯泼溅里开车的模拟器 | 2025-10-17T23:58:13+08:00 | 达标 | 原帖曝光 139742，视频播放 53080，赞 1202，转发 163，引用 18，回复 28，收藏 460。 | 新卡。未找到公开应用地址。2025-02-18 相关原帖未过线；Bilawal 转发不计入门槛。 |

复查此前近线（仅因可能涨过线才复核，2026-11-27 15:37 左右）：

| 候选 | 原发 | 核验数据 | 原因 |
|---|---|---|---|
| Sillage 3D（@WrongNebula） | 2118699279984538046 | 曝光 5630，赞 43 | 仍远低于门槛。 |
| SplatKit World（@mickmumpitz） | 2117631331853054427 | 曝光 9579，赞 236 | 仍未过 X 门槛。8 月 YouTube 仍不拿来给 11-03 宣布帖凑数。 |
| pixelart-gaussiansplat（@mertcobanov） | 2122046376129229261 | 曝光 16772，赞 106 | 仍未过线。 |
| suth_a 日式 roguelite | 2123410151357178078 | 曝光 32832，赞 892 | 仍未过线；且用了 Claude，即便过线也应优先考虑厂商板。 |
| JungleSilicon Astra 6.2 像素风后续 | 2123198696867373386 | 曝光 43950，赞 679 | 仍未过线；若过线应优先考虑 OpenAI 板。 |
| Will Eastcott 时尚零售、布达佩斯国会大厦 | 2120915448929956242 / 2113946075245781023 | 本轮未看到足以过线的新数据；国会大厦条仍约 7512 曝光 / 192 赞 | 仍未过线。 |

本轮新核但未收（近线、类型不符或证据不足）：

| 候选 | 原发 | 核验数据 | 原因 |
|---|---|---|---|
| Gaussian Oxford Street（Boris Starkov / @ktoya_me） | 2026-10-28 03:09:13 亚洲/上海，https://x.com/ktoya_me/status/2115158895685427643 | 曝光 10665，赞 105，视频播放 4326（约 15:28） | 可骑行的真实牛津街重建，很像“开车/骑行应用”，但 X 未过线，也没有 WASCAPE 那样可核的站点高峰。作为备选记在这里。 |
| VIVERSE GS Racing / Demo GS Racing V1 | https://worlds.viverse.com/qAvDpas 、https://www.viverse.com/fRhkDRk | 公开页面可见大约数百次游玩/浏览，未找到过线原帖 | 是真正的高斯场景赛车，但传播不够。 |
| XGRIDS / heliguy 把真实房间做成可玩赛道 | 约 2026-07 的 LinkedIn 帖 | 本轮未核对到过线的 X/YouTube 原帖 | 是真实房间改成赛道，传播证据不足。 |
| KPal @Pal81K 浏览器赛车 | 2026-11-18，https://x.com/Pal81K/status/2123134696687071361 | 桌面宣布约 4321 曝光 / 23 赞；手机后续帖更低 | 作者写用 PlayCanvas，跟帖感谢的是网格汽车模型，本轮不能确认是 3DGS；传播也不够。 |
| STARSPEED（@jamesckane） | 2026-04-15 01:34:05 亚洲/上海，https://x.com/jamesckane/status/2044106933590794421 | 曝光 37524，赞 123 | 上亿高斯关卡的太空射击，不是赛车，也未过线。 |
| GAUSSIAN EVIL（@willeastcott） | 2026-11-18，https://x.com/willeastcott/status/2123026597322404219 | 曝光 1567，赞 20 | 可玩的恐怖向泼溅致敬作，传播不够。 |
| SuperSplat Editor 3.0（@playcanvas） | 2026-09-08，2097307578690584721 | 曝光 35473，赞 508 | 未过线。 |
| Valigursky 程序雨雪泼溅 | 2026-04-09，2042162599215714619 | 曝光 56551，赞 645 | 曝光刚过线、赞不足；本轮已收满 10 张更完整的过线案例，不拿它凑数。可作下轮候选。 |
| Valigursky 第一/三人称走进扫描 | 2026-05-16，2055718297568469173 | 曝光 75305，赞 837 | 曝光过线、赞不足；与已有 splat-walk / 体素碰撞部分重叠，本轮不另开卡。 |
| arrival.space Splat.js 浏览器训练器 | 2026-08-25，2092289291565076621 | 曝光 10269，赞 212 | 未过线。 |
| Gaussian-Splat-Lite 降噪（@lyzzz97） | 2026-10-14，2110353536500531573 | 曝光 88653，赞 15 | 曝光数字过线，但 15 个赞谈不上明确的正向接收，本轮不收。 |
| abstrakt314 “以后看地标不必再用 Street View”（Vincent Woo 的 Alcatraz） | 2026-02-19，2024492066458222900 | 曝光 129658，赞 979 | 曝光过线，但主要是在展示他人扫描并发表看法，本轮不单独立卡。 |
| 蜜蜂扫描（DanyBittel / abstrakt314） | 2026-02-23，2025961855823605825 | 曝光 41427，赞 640 | 未过线。 |

# 补充 · 2026-11-27（`2026-11-27-gsplat`）：新开「高斯泼溅」板

Junie 2026-11-27 提出加一个「高斯泼溅版」，并甩来一条小红书笔记（https://xhslink.cn/o/AcThTyB7Nx，探索页 https://www.xiaohongshu.com/explore/6af6bc2d000000002500a62f）。笔记作者是希彼赫，2026-11-13 15:28:45（亚洲/上海）发布，内容是 Will Eastcott splat-walk 体验页的录屏转述，不是原作。本轮追到 X 原帖后，按 Saltmere 标准审核，并新开第三块顶栏「高斯泼溅学习板」（`#gsplat`）。这块板收以高斯泼溅为主要手艺的作品和开源工具，不是模型厂商板；若作品主要是在演示 Claude 或 OpenAI 的模型，即使也用了泼溅，仍放在对应厂商板。

- 核验时间（亚洲/上海）：splat-walk 原帖数据 2026-11-27 14:34，回复抽样 14:35–14:37，GitHub 14:35；Ink Studio 原帖数据 14:42，GitHub 14:39，回复抽样 14:43。
- 去重：两张新卡都不在既有 Claude / OpenAI 板上。
- 封面：都用作者原帖视频封面，不用小红书录屏。splat-walk 场景需按 CC BY 4.0 署名 David Fletcher。
- 之后 Claude 39 张，OpenAI 20 张，高斯泼溅 2 张，共 61 张。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据 | 备注 |
|---|---|---|---|---|---|---|
| gsplat | `ink-studio` | Ink Studio：像素风高斯泼溅工具包 | 2026-11-16T16:27:09+08:00 | 达标 | 原帖曝光 80336，视频播放 41332，赞 1457，转发 124，引用 14，回复 57，收藏 1674。仓库回复曝光 20021、赞 281。GitHub 1312 星、106 个复刻，MIT。 | 新卡。作者 @JungleSilicon 原帖 + 仓库回复。宋宋 11-25 转述帖（曝光 55474、赞 1054）只作转述记录，不计入门槛。 |
| gsplat | `splat-walk` | splat-walk：假的手机随手拍 | 2026-11-05T23:31:28+08:00 | 达标 | 原帖曝光 259099，视频播放 104714，赞 2213，转发 179，引用 49，回复 37，收藏 1735。GitHub 71 星、7 个复刻。 | 新卡。Junie 先看到小红书转述，已追到原作。代码仓库无 LICENSE；场景 CC BY 4.0。作者是 PlayCanvas 创建者。 |

未收（近线或证据不足，留在本表，不建卡）：

| 候选 | 原发 | 核验数据 | 原因 |
|---|---|---|---|
| Sillage 3D（@WrongNebula / wrong-nebula/sillage3D） | 2026-11-06 21:37:26 亚洲/上海，https://x.com/WrongNebula/status/2118699279984538046 | 曝光 5622，赞 43（2026-11-27 约 14:37 亚洲/上海）；GitHub 9 星（同日 14:39） | 学习价值在，但未过传播门槛。 |
| SplatKit World（@mickmumpitz / ComfyUI-SplatKit-World） | 2026-11-03 22:53:47 亚洲/上海，https://x.com/mickmumpitz/status/2117631331853054427 | 曝光 9579，赞 236，收藏 245（同日约 14:37）；GitHub 50 星（14:39） | 未过 X 门槛。YouTube《We Open Sourced World Generation》（2026-08-25，播放 153158、赞 4295，同日约 14:39 用 yt-dlp 读取）是更早的相关管线介绍，不拿来当作 11-03 这条 SplatKit World 宣布帖的数据。 |
| Reality Origami / 现实折纸（DeadInternetStudios/three-js-claude-splatting-demo） | 未找到作者高传播原帖 | GitHub 3 星（14:39）；能找到的介绍帖曝光只有几十 | 传播不够。且作者侧把它写成 Claude / Sonnet 演示，即使过线也应优先放 Claude 板，不放高斯泼溅板。 |
| pixelart-gaussiansplat（@mertcobanov / cobanov/pixelart-gaussiansplat） | 2026-11-16 03:17:36 亚洲/上海，https://x.com/mertcobanov/status/2122046376129229261 | 曝光 16771，赞 106（约 14:43）；GitHub 162 星（14:39） | 未过传播门槛。 |
| suth_a / Pixelomo 的 Ink Studio 民间肉鸽 | 2026-11-19 21:36:45 亚洲/上海，https://x.com/suth_a/status/2123410151357178078 | 曝光 32827，赞 892，视频播放 17694（14:42） | 未过门槛。作者写用了 JungleSilicon 工具包和 Claude，即使过线也应优先放 Claude 板。 |
| JungleSilicon 后续展示（Astra / Fable / sol 6.2） | 例如 2026-11-19 07:36:31 亚洲/上海，https://x.com/JungleSilicon/status/2123198696867373386 | 该条曝光 43941，赞 679（14:42） | 单条未过门槛；且若过线，写明 Astra 的展示应优先放 OpenAI 板。不与 Ink Studio 工具卡合并。 |
| Will Eastcott 其他近期 splat 帖（时装零售、布达佩斯国会大厦等） | 2026-11-12 / 2026-10-24 等 | 时装零售曝光 1422、赞 35；国会大厦曝光 7512、赞 192（约 14:34） | 未过门槛，也不与 splat-walk 合并。 |

# 补充 · 2026-11-25 晚（`2026-11-25-opus56`）：收录（型号存疑）

新规则（Junie，2026-11-25）：作者自称的型号如果还不在官方型号表里（例如 “Opus 5.6”），作品可以上 Claude 板，但卡面必须有「型号存疑」徽标和一行说明：作者称什么型号、官方型号表查于何时、提交记录里的 Co-Authored-By 写的是什么。传播门槛和其余审核标准不变。

- 官方型号表：2026-11-25 19:38 亚洲/上海 读取 Anthropic 模型总览，最新列出 Fable 5.2、Opus 5.5、Sonnet 5.5、Haiku 5.5（另有有限开放的 Mythos），没有 Opus 5.6。
- 核验时间（亚洲/上海）：X 原帖数据 2026-11-25 19:36；X 回复抽样 19:37（The Tea Ride 用 19:17 的抽样）。
- 公开质疑：Matthew Berman 2026-11-25 02:53:24（亚洲/上海）发帖称谈 Opus 5.6 的人“都是骗子”“不是真的演示”（曝光 81408、赞 840），已写进三张卡的社区反馈。
- 去重：The Tea Ride 就是上一轮暂不收的三条之一（2125253343480275008），没有重复建卡。三条对应三个不同仓库，和板上已有的 Chetaslua 卡（No External Assets、The Moss Keeper）也不重复。
- 呪い / 祝い 是他人版权角色的同人作品：本板不转载片中画面，封面换成自制文字卡。
- 之后 Claude 39 张（其中 3 张型号存疑），OpenAI 20 张，共 59 张。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据 | 卡面型号说明 |
|---|---|---|---|---|---|---|
| claude | `noroi-iwai` | 呪い / 祝い：纯代码同人动画 | 2026-11-25T04:53:25+08:00 | 收录（型号存疑） | 原帖曝光 246525，视频播放 156081，赞 3364，转发 146，引用 65，回复 162，收藏 1761。代码那条回复曝光 25226，赞 167。GitHub 60 星、11 个复刻。 | 作者称 Opus 5.6；Anthropic 官方型号表尚无此型号（查于 2026-11-25 19:38 亚洲/上海）。仓库三次提交都署名 Co-Authored-By: Claude Opus 5.5。 |
| claude | `the-tea-ride` | The Tea Ride | 2026-11-24T23:40:57+08:00 | 收录（型号存疑） | 原帖曝光 303905，视频播放 169778，赞 4182，转发 206，引用 75，回复 166，收藏 1542。GitHub 72 星、15 个复刻，index.html 约 1.89 MB。 | 作者称 Opus 5.6；Anthropic 官方型号表尚无此型号（查于 2026-11-25 19:38 亚洲/上海）。仓库唯一的首次提交署名 Co-Authored-By: Claude Opus 5.5。 |
| claude | `the-last-page` | The Last Page | 2026-11-24T21:53:06+08:00 | 收录（型号存疑） | 原帖曝光 290676，视频播放 126575，赞 3404，转发 146，引用 59，回复 169，收藏 1376。“代码和证明”那条回复曝光 28582，赞 131。 | 作者称 Opus 5.6；Anthropic 官方型号表尚无此型号（查于 2026-11-25 19:38 亚洲/上海）。仓库唯一的提交署名 Co-Authored-By: Claude Opus 5.5；作者自己回复说是“从 Opus 5.5 extra 路由过来的”。 |

# 新一轮 · 2026-11-25（`2026-11-25-round`）

依据：Junie 2026-11-25 问“claude 和 openai 没有其他新的学习内容吗？？？”。72 小时例行任务从 11-19 前后没跑，这一轮补上 2026-11-19 到今天，也收了之前漏掉的强项目。审核标准和传播门槛跟下面的全板复核一样。

- 核验时间（亚洲/上海）：X 原帖数据 2026-11-25 13:58；YouTube 2026-11-25 13:55；X 回复抽样 13:56–13:57。
- 新增 7 张：Claude 4，OpenAI 3。之后 Claude 36，OpenAI 20，共 56。没有删卡。

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据 | 说明 |
|---|---|---|---|---|---|---|
| claude | `procedural-rpg` | 着色器画的开放世界 RPG | 2026-11-25T04:10:45+08:00 | 达标 | 原帖曝光 41271，视频播放 19411，赞 1224，转发 87，引用 13，回复 66，收藏 843。 | 新卡。赞过千（1224），能玩、开源；但曝光只有 4.1 万，反馈里有明显批评。学的时候看画风和程序生成，不要拿它当“单文件”的证明。 |
| claude | `cinderwatch` | Cinderwatch 塔防 | 2026-11-24T14:50:58+08:00 | 达标 | 原帖曝光 88864，视频播放 42114，赞 1978，转发 100，引用 11，回复 120，收藏 1504。GitHub 78 星。 | 新卡。近九万曝光、近两千赞、一千五百收藏，反馈正面。导演能学的是氛围和画面可读性，不是玩法本身。 |
| claude | `riemann-anime-intro` | 黎曼猜想动画片头 | 2026-11-23T18:15:27+08:00 | 达标 | 播放 26597，赞 906，抓到评论 60 条。频道 2.83 万订阅。 | 新卡。播放过两万、赞近千，反馈很好。方法几乎没公开，学的是片头结构和节奏。 |
| claude | `claude-blender-commercial` | Claude 搭灰模拍耳机广告 | 2026-11-20T23:04:26+08:00 | 达标 | 播放 127010，赞 2353，抓到评论 60 条。频道 3.21 万订阅。 | 新卡。12.7 万播放、两千多赞，是这一轮传播最大的方法视频。推广很重，Artlist 可以换成别的生成平台。 |
| openai | `worlds-fair-reel` | 1915 世博会“老胶片” | 2026-11-24T03:12:37+08:00 | 达标 | 原帖曝光 187332，视频播放 68533，赞 2315，转发 156，引用 38，回复 106，收藏 597。 | 新卡。18.7 万曝光、两千多赞。这是官方宣传片，按官方 Showcase 记。学的是做旧和镜头语言，再加上评论里那条“手摇速度”的批评。 |
| openai | `ai-vtuber-147` | 外行 147 次重做的 3D VTuber | 2026-11-22T20:07:40+08:00 | 达标 | 播放 95507，赞 1462，抓到评论 60 条。频道只有 1140 订阅，这一条是爆款。 | 新卡。9.5 万播放、近一千五百赞，难得把失败和账单都摆出来。 |
| openai | `atat-threejs-blender` | AT-AT：Three.js 对 Blender | 2026-11-22T10:23:31+08:00 | 达标 | 原帖曝光 67045，视频播放 33683，赞 792，转发 62，引用 9，回复 92，收藏 546。提示词那条回复曝光 4424，赞 62，收藏 99。 | 新卡。6.7 万曝光、提示词公开，回复里关于工具选择的争论本身就是学习材料。 |

## 本轮没收的候选

（Chetaslua 的三条 Opus 5.6 动画已在 2026-11-25 晚按新规则改为“收录（型号存疑）”，见最上方。）

- Opus 5.6 对 Opus 5.5 坦克（vib3coded 2125313222488252689）：按 2026-11-25 晚的新规则重审，型号存疑可以收，但传播仍不够：2026-11-25 19:36 亚洲/上海 曝光 8185、赞 142，低于门槛，仍不收。
- Astra 6.2 + three.js 把 AI 视频转成 3D 精灵（曝光 103756，赞 814）（alexfredo87 2124867276264415325）：传播够，但方法没公开，回复里多是“怎么做的”，也有人直接说“就是一段视频”“他不会分享因为是假的”；连自动回复都指出还用了视频生成、深度提取等别的工具。反馈不算正面，学习价值也说不清，列为近线。
- I Gave Claude $1,000 to Make Its Own Anime（2026-11-18 22:00，播放 53752，赞 721）（Noble Goose 7b0ec9GwLIw）：传播够，但评论两极：有人说潜力很大，也有高赞说剪辑差、画面不连贯、“看起来很糟”；简介是 Artlist 推广链接。列为近线。
- Experiment with SVG & 3D Design with the Codex Plugin（播放 32529）（OpenAI 1u0hTd86_HU）：官方教程，播放够，但高赞评论大多在嘲讽主持和剪辑（“这是广告还是求救”），夸插件的是少数。反馈两极，列为近线。
- Claude + Blender Is The Best Way To Make AI Videos（播放 92284，赞 1562）（Danny Why GM1DIGlDVa0）：和本轮 Lundström、板上 Rourke、Dan Kieft 的路线重复；Higgsfield 推广码，评论多在问费用。
- How to Use Claude with Blender（2026-11-18，播放 91648）（Kevin Stratvert hnpNRoKdneo）：入门安装教程，和板上 connect-claude-code-to-blender 重复，导演学习价值低。
- GTA 6 Trailer with Seedance 2.5 + Fable 5.2（播放 78528）（Dan Kieft GOR4Fn0GGes）：同一作者已有一张 Blender→AI 视频课程卡，方法重复；Higgsfield 推广码。
- 用自己游戏引擎让 Claude 剪预告片（曝光 21880，赞 452）（kevin_t_ngo 2124213815697158160）：传播不够；很有导演价值，下轮可复查。
- Tokyo 代码动画（赞 484）、Blender 动画（曝光 4326）（kevin_t_ngo 2125288449788019168 / 2125382762861580571）：传播不够。
- Valley of the Aqueduct（曝光 40010，赞 502）（givros 2124404063802429838）：传播不够；用的是 GPT-6.2 Sol，不是 Astra。
- 雨夜京都小巷，Fable 5.2 对 Astra（曝光 40203，赞 249）（mizugame_22 2123403431167844544）：传播不够；下轮可复查。
- 模型测评（Easy Riders 以外的 YouTube 测评类（Theo、AI Search、WorldofAI、Chase AI 等））：是模型测评，不是创作项目。
- 视频和多模型对比基准（ArtificialAnlys 2123581865965855205 / eliadele 2123878763624857693 / kerstov 2124062838725505099）：基准和排行榜，不是作品；eliadele 推自己的对比网站。
- Claude 做桌面应用（felixrieseberg 2125310111149416682）：产品发布，不是创作项目。
- MAGI-2 预告片（mattshumer_ 2125354482565280090）：不是 Claude 或 OpenAI 的作品。

# 学习板全板复核 · 2026-11-25

依据：Junie 2026-11-25 的要求“按照这个标准更新一下学习版的所有内容”。标准就是 Saltmere 那次的审核方式。

- 分支：`cursor/full-audit-2026-11-25`，基于 PR21 合并 `8a6ec6a`。还没推送，也没上线。
- 核验时间（亚洲/上海）：X 原帖数据 2026-11-25 12:53 亚洲/上海；YouTube 2026-11-25 12:54 亚洲/上海；X 回复抽样 12:55–13:00；官方 Showcase 作者首发帖 2026-11-25 13:06 亚洲/上海。
- 传播门槛（本轮定的，写进了记录）：X 曝光 ≥ 5 万或赞 ≥ 1000；YouTube 播放 ≥ 2 万。曝光 2 万到 5 万、反馈正面的算“边缘”；传播很大但反馈两极的也算“边缘”。完全没有公开数据的算“无法核实”。
- 反馈是抽样（每条约 25 条回复或 60 条评论，按相关度），不是全量。@grok 的自动回复不算作者原话，也不算社区反馈。
- 一张卡都没有删。建议移除的卡还在板上，等你决定。

## 汇总

- 卡片：Claude 32（31 + Rourke），OpenAI 17（16 + Saltmere），共 49。
- 判定：达标 28，边缘 3，建议移除 15，无法核实 3。
- 如果 15 张建议移除的全部拿掉（Claude 8，OpenAI 7）：Claude 24，OpenAI 10，共 34。再拿掉 3 张无法核实的（Claude 1，OpenAI 2）：Claude 23，OpenAI 8，共 31。

## 逐卡

| 板 | id | 标题 | 原发布（亚洲/上海） | 判定 | 数据（核验时间见上） | 本轮改动 |
|---|---|---|---|---|---|---|
| claude | `rourke-claude-blender` | 真人夹 CG 一镜到底 | 2026-11-19T05:36:53+08:00 | 达标 | 播放 76151，赞 1262，评论 28。2026-11-22 约 04:28 的记录是 54944 播放、982 赞、45 条评论，评论数比那时少，原因不明。 | 新卡。准确上传时间 2026-11-19 05:36:53；写明 Higgsfield 推广码、GenHQ 口播、指南需留邮箱；标题已改名；片尾 Amazon 广告是 AI 视频路线，单独说明。 |
| claude | `gta-cursed-trailer` | GTA VI: Cursed Trailer | 2026-11-19T03:41:53+08:00 | 达标 | 原帖曝光 434688，视频播放 271586（两者不是同一个数），赞 4161，转发 853，引用 171，回复 245，收藏 1451。自动化说明那条回复曝光 8135、赞 181。 | 数据从 11-19 更新到今天（曝光 19.2 万→43.5 万）；补利益关系。 |
| claude | `blender-ai-video-course` | Blender锁运镜→AI视频 | 2026-11-17T00:33:20+08:00 | 达标 | 播放 440270，评论 60 条以上被抓到（平台未返回赞数）。 | 补 Higgsfield 推广链接和 Skool；补正负评论。 |
| claude | `cat-garden` | Cat Garden | 2026-11-16T21:00:55+08:00 | 达标 | 原帖曝光 108743，视频播放 60272，赞 1411，转发 98，回复 74，收藏 826。 | 补作者回复（Ultra 套餐、渲染约 3 小时、没用 Blender）；剔除 @grok 自动回复作为依据。 |
| claude | `fable-of-clawd` | The Fable of Clawd | 2026-11-15T00:17:32+08:00 | 达标 | X 原帖曝光 243541，视频播放 103637，赞 2029，回复 222，收藏 2115。YouTube（作者第二频道 rileybrown2）播放 8868，赞 208，评论 23（同一时间核验）。 | 补“一条提示词、约 4.5 小时”；说明 YouTube 是第二频道、只有 8868 播放，热度看 X 原帖。 |
| claude | `fable-blender-walkthrough` | Fable 5.2 接入 Blender | 2026-11-14T05:49:09+08:00 | 达标 | 播放 71805，赞 1061，抓到评论 60 条。 | 补评论里“教程页 404”的说法，本轮复查是 200。 |
| claude | `python-blender-ads` | Python + Blender 广告 | 2026-11-13T23:49:53+08:00 | **建议移除** | 播放 879，赞 23，评论 2（其中 1 条是作者自己的置顶）。 | 补数据：879 播放；技能包在 Skool 社区；判为建议移除。 |
| claude | `astral-realm` | Astral Realm | 2026-11-13T23:24:00+08:00 | 达标 | 原帖曝光 54723，视频播放 31115，赞 467，回复 44，收藏 280。 | 补“2 小时、200 万 token、多次迭代、2 个会话”。 |
| claude | `no-external-assets` | No External Assets | 2026-11-13T17:39:38+08:00 | 达标 | 原帖曝光 198397，视频播放 104552，赞 3747，回复 159，收藏 1674。 | 补数据和反馈。 |
| claude | `bilibili-fable-moba` | Fable 5.2网页MOBA（制作待核） | 2026-11-13T00:00:00+08:00 | 无法核实 | 本轮读不到：哔哩哔哩对盒子的公开接口和页面都返回 412（风控），换抓取渠道只拿到标题、发布时间和官方封面，没有播放、点赞、弹幕数。 | 封面从页眉截图换成该视频官方封面；记录 B 站 412 读不到数据。 |
| claude | `wusuo-shanmen` | 雾锁山门 | 2026-11-12T09:43:55+08:00 | 达标 | 原帖曝光 308683，视频播放 104912，赞 1181，转发 124，引用 61，回复 282，收藏 979。更正帖（4.5 亿 token）曝光 10210。 | 数据更新到今天。 |
| claude | `painted-valley` | Painted Valley | 2026-11-12T09:43:45+08:00 | 达标 | 原帖曝光 73473，视频播放 33779，赞 1830，回复 72，收藏 1326。 | 补数据，以及“画风来源”和“不是真开放世界”的批评。 |
| claude | `apimodels-blender-python` | 命令行 Python 出 MP4 | 2026-11-12T00:00:00+08:00 | **建议移除** | 网页教程，没有公开的浏览、点赞或评论数。 | 写明 APIMODELS 是 API 聚合转售平台；无公开数据，判为建议移除。 |
| claude | `apimodels-threejs-export` | Three.js 导出视频 | 2026-11-12T00:00:00+08:00 | **建议移除** | 网页教程，没有公开的浏览、点赞或评论数。 | 同上。 |
| claude | `animated-show-intro` | Animated Show Intro | 2026-11-11T23:35:38+08:00 | 边缘 | 原帖曝光 29050，视频播放 12377，赞 570，回复 54，收藏 374。 | 补数据（2.9 万曝光）；指出“相邻教程”只有 879 播放。 |
| claude | `blender-code-film` | Blender 代码短片技能 | 2026-11-11T07:18:06+08:00 | **建议移除** | 技能页和 GitHub 目录，没有单独的传播数据。 | 写明 varg.ai 是商业平台；无数据。 |
| claude | `crosstown` | CROSSTOWN | 2026-11-11T06:27:08+08:00 | 边缘 | 原帖曝光 3850507，视频播放 1651727，赞 7515，回复 676，收藏 1939。补证帖曝光 1044467，赞 2586。方法视频播放 10780，赞 227（同一时间核验）。 | 补“7 天做 GTA”原话和方法视频“一个月 4000 亿 token”；写明两极反馈和赞助邮箱。 |
| claude | `nineties-toy-commercial` | 90's Toy Commercial | 2026-11-10T09:55:16+08:00 | 边缘 | 原帖曝光 31915，视频播放 13014，赞 769，回复 61，收藏 374。 | 补数据（3.2 万曝光）。 |
| claude | `saltline` | Saltline | 2026-11-10T06:50:32+08:00 | 达标 | 原帖曝光 4493270，视频播放 2127818，赞 15056，转发 1171，回复 861，收藏 10394。提示词回复曝光 209135，赞 1784。 | 补原帖成本（约 550 美元、8 小时、4.45 亿输入 token）；写明作者简介是 Anthropic。 |
| claude | `pelican-bicycle` | Pelican on a bicycle | 2026-11-10T06:47:50+08:00 | 达标 | 原帖曝光 171351，视频播放 100990，赞 917，收藏 256。技术说明那条曝光 6039。 | 补“仍是单条提示词、要求写实所以选了 Blender”；补 slop 批评。 |
| claude | `portals` | Portals | 2026-11-10T06:21:25+08:00 | 达标 | 原帖曝光 111758，视频播放 54822，赞 1937，回复 226，收藏 1054。 | “471 个世界”改为原帖“25000 个代理、450 多个世界”，并注明仓库写 471。 |
| claude | `the-edge` | The Edge | 2026-11-10T05:17:03+08:00 | 达标 | 原帖曝光 922445，视频播放 378899，赞 7079，转发 389，回复 271，收藏 7291。 | 补“直播、一条提示词、一次做成”。 |
| claude | `matt-pure-code-film` | 纯代码长片 | 2026-11-10T05:12:19+08:00 | **建议移除** | 原帖曝光 58267，视频播放 26142，赞 468，回复 65，收藏 204。 | 补负面反馈抽样，判为建议移除。 |
| claude | `welcome-fable-worlds` | Welcome Fable 5.2, creator of worlds | 2026-11-10T03:06:55+08:00 | 达标 | 原帖曝光 297644，视频播放 184679，赞 1349，回复 39，收藏 374。方法回复曝光 4625。 | 补数据和反馈。 |
| claude | `what-the-water-keeps` | What the water keeps | 2026-11-10T03:05:21+08:00 | 达标 | 原帖曝光 516376，视频播放 226066，赞 4288，回复 178，收藏 1824。 | 补数据和反馈。 |
| claude | `connect-claude-code-to-blender` | Claude Code 接入 Blender | 2026-11-08T20:28:00+08:00 | **建议移除** | 网页教程，没有公开的浏览、点赞或评论数。 | 写明站点是营销代理公司；无数据。 |
| claude | `moss-keeper` | The Moss Keeper | 2026-11-02T16:19:49+08:00 | **建议移除** | 原帖曝光 2453652，视频播放 667830，赞 8182，回复 373，收藏 5966。 | 删去没有依据的“学习用代码组织绘画质感”；写明仓库只有内嵌 base64 MP4 的 HTML；判为建议移除。 |
| claude | `threejs-shorts` | Three.js 短片 | 2026-11-01T14:15:41+08:00 | 达标 | 播放 1374773，赞 32314，抓到评论 60 条。 | 补流程（20 条参考、7 个代理对照）、付费 Skool、高赞 slop 批评和仓库缺文件。 |
| claude | `legal-documents-scale` | Navigating Complex Legal Documents at Scale | 2026-10-28T00:00:00+08:00 | **建议移除** | 博客文章和 MP4，没有公开的浏览、点赞或评论数。 | 补客户和作者站点性质；无数据。 |
| claude | `slop-newyork` | Slop New York | 2026-10-22T15:55:23+08:00 | 达标 | 原帖曝光 374269，视频播放 155529，赞 4054，转发 331，回复 271，收藏 2608。 | “尚未核实 Claude 参与”改为：首发版模型未披露，11-02 起 50 个提交署名 Claude Opus 5.5。 |
| claude | `javascript-frames` | JavaScript 逐帧 | 2026-10-07T01:00:09+08:00 | 达标 | 播放 234281，赞 3946，抓到评论 60 条。 | 补付费课程和“5.9 万行太浪费”等批评。 |
| claude | `escape-velocity` | ESCAPE VELOCITY | 2026-09-26T01:17:57+08:00 | 达标 | 原帖曝光 20251448，视频播放 3365314，赞 16511，转发 2016，引用 913，回复 1044，收藏 13921。 | 数据更新到今天。 |
| openai | `saltmere` | Saltmere 三维落地页 | 2026-11-24T15:12:11+08:00 | 达标 | 原帖曝光 87445，视频播放 36151，赞 890，转发 76，引用 8，回复 57，收藏 1018。Greg Brockman 引用转发说 Astra 做 3D 很强。 | 新卡。写明 ThreeUI 付费模板、四个 MIT 技能、Opus 5.5 / Fable 5.2 只是比较，不是参与。 |
| openai | `forest-walks` | Forest Walks | 2026-11-18T22:48:09+08:00 | **建议移除** | 作者首发帖曝光 11093，视频播放 4265，赞 173，回复 9。 | 找到首发帖（22:48:09），数据只有 1.1 万曝光，判为建议移除。 |
| openai | `nagi-reef` | 凪 NAGI（珊瑚礁浅滩） | 2026-11-18T08:18:13+08:00 | **建议移除** | 原帖曝光 5579，视频播放 1278，赞 87，回复 1，收藏 18。 | 补数据（5579 曝光），判为建议移除。 |
| openai | `nocturne-jukebox` | Nocturne 光学点唱机 | 2026-11-18T07:16:45+08:00 | **建议移除** | 原帖曝光 2283，视频播放 786，赞 92，回复 3。HTML 回复曝光 424。 | 补数据（2283 曝光），判为建议移除。 |
| openai | `peacock-svg` | SVG 孔雀 | 2026-11-18T06:18:19+08:00 | 达标 | 原帖曝光 87702，视频播放 48797，赞 1622，回复 63，收藏 324。 | 补数据和“SVG 可能嵌位图”的提醒。 |
| openai | `kasane-valley` | Kasane Valley（叠加之谷） | 2026-11-18T06:17:01+08:00 | 达标 | 原帖曝光 85942，视频播放 40558，赞 1053，回复 38，收藏 677。提示词回复曝光 6098，收藏 105。 | 补提示词回复和“打开慢”的反馈。 |
| openai | `nuremberg-market` | 可走的纽伦堡圣诞市场 | 2026-11-18T05:32:53+08:00 | **建议移除** | 原帖曝光 6166，视频播放 3414，赞 109，回复 10。2026-05-01 旧帖曝光 9244，赞 55。 | 补数据（6166 曝光），判为建议移除。 |
| openai | `pixel-jet-game` | 单文件像素喷气游戏 | 2026-11-18T05:13:18+08:00 | 达标 | 原帖曝光 161119，视频播放 88392，赞 870，回复 74，收藏 525。 | 补“这是原型不是游戏”的批评。 |
| openai | `city-disaster-sim` | 三维城市灾难模拟器 | 2026-11-18T03:13:04+08:00 | **建议移除** | 原帖曝光 3642，视频播放 1494，赞 68，回复 14。 | 补数据（3642 曝光），判为建议移除。 |
| openai | `pink-sky-train` | 粉红天空里的蒸汽火车 | 2026-11-18T03:03:15+08:00 | **建议移除** | 原帖曝光 548137，视频播放 238011，赞 2034，回复 47，收藏 860。 | 补反馈：大家在笑 Astra 输给 Fable；判为建议移除或改作对照。 |
| openai | `light-and-matter` | Light & Matter | 2026-11-18T02:20:51+08:00 | **建议移除** | 作者首发帖曝光 12685，赞 196，回复 11，收藏 43。 | 找到首发帖（02:20:51），1.3 万曝光，判为建议移除。 |
| openai | `space-elevator` | 从零做的太空电梯乘坐体验 | 2026-11-18T02:16:10+08:00 | 达标 | 原帖曝光 133615，视频播放 68408，赞 1320，回复 149，收藏 277。 | 补数据和反馈。 |
| openai | `escapement` | Escapement | 2026-11-18T02:15:09+08:00 | 达标 | 作者首发帖曝光 57114，视频播放 25525，赞 624，回复 35，收藏 156。 | 找到首发帖（02:15:09），加链接和数据。 |
| openai | `paris-atlas` | Paris Atlas | 2026-11-18T02:08:53+08:00 | 达标 | 作者首发帖曝光 69570，视频播放 29562，赞 882，回复 60，收藏 331。 | 找到作者首发帖，日期从“待核实”改为 2026-11-18 02:08:53，加首发帖链接和数据。 |
| openai | `notre-damn` | Notre Damn | 2026-11-18T01:56:08+08:00 | 达标 | 作者首发帖曝光 51192，视频播放 20564，赞 781，回复 24，收藏 182。 | 找到首发帖（01:56:08）；写明首发帖说是 Unreal Engine 5，官方网页版写 Three.js。 |
| openai | `dot-rumble` | Dot Rumble | 未知 | 无法核实 | 官方页没有互动数；X 上只找到一条中文转述（曝光约一千），找不到作者 Chaow Wu 的帖子。 | 找不到作者首发帖，日期仍未知。 |
| openai | `terrarium` | Terrarium | 未知 | 无法核实 | 官方页没有互动数。作者 Katia Gil Guzman（@kagigz）11-18 只发了一条泛泛夸 Astra 的帖（曝光 1576），没有单独发这个作品。 | 找不到作者为这件作品发的帖，日期仍未知。 |

## 全部卡片的共同改动

- 每张卡的「依据与限度」都改成同一结构：原发布、方法与工具（作者自述）、数据（带核验时间）、社区反馈抽样、推广与利益、此前核对的限度、上板判断。
- 原来露在卡面上的第二段限度说明收进「依据与限度」，卡面只留一段介绍。
- 旧的 11-19 数据段删掉，换成今天的数据。
- 每张卡加了 `data-audit` 和 `data-audited="2026-11-25"`。
- 版式修订号改为 `2026-11-25-audit`（styles.css、board.js、revision.json、页面内的检查），所以新旧浏览器第一次打开都会重新按日期排开。同一版里拖动仍然只存在这台浏览器。
- 「查看本轮新增」改成框住当前这块板的新卡：Claude 板是 Rourke，OpenAI 板是 Saltmere。原来会强制跳回 Claude 板。
- 新增 `tools/check_board.py`：检查排序、重复、图片、8 列静态回退、新旧浏览器的 JS 排版、标注不丢、本轮新增定位。本轮全部通过。

## 没能核实的

- 哔哩哔哩 BV1raWB6uEmW：盒子访问 B 站接口和页面都返回 412，拿不到播放和评论，只拿到标题、时间和官方封面。
- Dot Rumble、Terrarium：找不到作者为这两件作品发的首发帖，日期和传播都未知。
- Escapement 的首发帖：根据回复内容判断是这一件，原帖里的短链本轮没有展开。
- Rourke 的评论数从 11-22 的 45 条降到 28 条，原因不明。
- apimodels 两张、varg、growthengine、Ayushman 博客：网页没有任何公开数据。
