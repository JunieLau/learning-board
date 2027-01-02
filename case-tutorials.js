// Card-level tutorial destinations. A bare project or video link is not a tutorial.
(() => {
  const labels={"tutorial":["教程","Tutorial"],"making":["制作过程","Making-of"],"code":["源码与说明","Source & notes"],"notes":["提示词来源","Prompt source"],"related":["相关教程","Related guide"],"reading":["研究资料","Research"],"replica":["复做拆解","Recreation"],"missing":["暂无教程","No guide yet"]};
  const entries={"astra-no-one-here":["making","https://astra-games.ycombinator.com/g/no-one-here-2oz","作者制作说明，非完整逐步教程。","Creator production notes, not a complete step-by-step tutorial."],"astra-memory-of-wind":["making","https://wind.maepace.com/","作者制作说明，非完整逐步教程。","Creator production notes, not a complete step-by-step tutorial."],"astra-azra-frames":["code","https://github.com/gowtham0992/azra/blob/main/prompts/creative-process.md","作者源码与制作资料。","Creator source and production notes."],"astra-inkrush":["code","https://github.com/gowtham0992/inkrush","作者源码与制作资料。","Creator source and production notes."],"astra-valley-flight":["code","https://github.com/tsetsugekka/valley-flight","作者源码与制作资料。","Creator source and production notes."],"astra-plandl":["code","https://github.com/plandl/astra","作者源码与制作资料。","Creator source and production notes."],"astra-xisha-tomb":["code","https://github.com/Brain699/xisha-haidimu","作者源码与制作资料。","Creator source and production notes."],"astra-moe-rocket":["tutorial","https://www.youtube.com/watch?v=tIM6olO14jI","作者教程，含赞助披露。","Creator tutorial with sponsorship disclosure."],"claude-rifqi-jakarta":["making","https://x.com/Rifqiartstudio/status/2137554218248753658","作者公开制作说明，非完整教程。","Creator production notes, not a complete tutorial."],"claude-clever-3d-studio":["making","https://x.com/wyaclever/status/2137001106782003600","作者公开制作说明，非完整教程。","Creator production notes, not a complete tutorial."],"claude-jeremy-ai-perspective":["missing",null,"",""],"claude-lerry-3d-comparison":["tutorial","https://www.youtube.com/watch?v=pCW9lNkl9qU","创作者实作教程。","Creator workflow tutorial."],"claude-harti-bloodshot":["tutorial","https://www.youtube.com/watch?v=oQdQn2f6JFY","创作者实作教程。","Creator workflow tutorial."],"claude-vtuber7144-character":["missing",null,"",""],"gemini-neon-keyboard-films":["missing",null,"",""],"gemini-neon-dog-porch":["missing",null,"",""],"gemini-neon-loyola-hall":["making","https://x.com/drashyakuruwa/status/2125673503047451107","作者公开制作说明，非完整教程。","Creator production notes, not a complete tutorial."],"gemini-neon-qianli":["missing",null,"",""],"gemini-neon-jovian":["missing",null,"",""],"gemini-neon-foldline":["making","https://x.com/Conor_D_Dart/status/2127078355165974683","作者公开制作说明，非完整教程。","Creator production notes, not a complete tutorial."],"gsplat-n64-gausssplats": ["code", "https://github.com/ajtaji/PureMetal-N64-Demo-Cartridges/tree/main/GaussSplats", "源码、ROM 与限制说明", "Source, ROM and build limitations"], "gsplat-mundus-dev": ["code", "https://github.com/speridlabs/mundus-dev#quick-start", "源码、输入和生成步骤", "Source, inputs and generation steps"], "gsplat-xgrids-minning": ["making", "https://www.xgrids.com/intl/blogs/case-studies/biggest-gaussian-splatting-town-tv-documentary", "官方空地采集、训练、UE复盘", "Official aerial/ground capture, training and Unreal breakdown"], "gsplat-spatial-film-playscape": ["tutorial", "https://spatial.film/splatplayer/", "官方串流/高斯观看说明", "Official streaming and splat playback guide"], "gsplat-quickzeck-135": ["tutorial", "https://toppinappi.gumroad.com/l/quickzeck3dgs", "作者操作演示、格式与系统要求", "Creator demonstrations, formats and requirements"], "gsplat-hy-world-3": ["reading", "https://arxiv.org/abs/2612.34622", "官方技术报告与场景生成、重建和编辑方法", "Official report on generation, reconstruction and editing"],"astra-monsoon-the-islands-we-caught":["code","https://github.com/gowtham0992/monsoon","作者公开制作资料，见原出处。","Creator production resource."],"astra-lumen-veil":["code","https://github.com/ntvrli-app/lumen-veil","作者公开制作资料，见原出处。","Creator production resource."],"astra-the-museum-is-leaking":["code","https://github.com/gameofbitcoins/the-museum-is-leaking/blob/main/Competition/physics-test.mjs","作者公开制作资料，见原出处。","Creator production resource."],"astra-echoes-the-last-signal":["missing","","未核到公开制作资料。","No verified public production resource."],"astra-indus-walk-through-history":["missing","","未核到公开制作资料。","No verified public production resource."],"astra-mathis-s-general-store":["making","https://x.com/VisualConeArt/status/2138440889928417284","作者公开制作资料，见原出处。","Creator production resource."],"astra-room-for-christmas":["missing","","未核到公开制作资料。","No verified public production resource."],"safety-apollo-slopsquatting": ["reading", "https://watcher.apolloresearch.ai/ai-agent-security/slopsquatting-coding-agents/", "研究或指南原文", "Original research or guide"], "safety-apollo-mxc": ["reading", "https://watcher.apolloresearch.ai/ai-agent-security/microsoft-execution-containers-coding-agents/", "研究或指南原文", "Original research or guide"], "safety-apollo-maestro": ["reading", "https://watcher.apolloresearch.ai/ai-agent-security/maestro-threat-modeling-ai-coding-agents/", "研究或指南原文", "Original research or guide"], "safety-apollo-owasp-agentic": ["reading", "https://watcher.apolloresearch.ai/ai-agent-security/owasp-securing-agentic-applications-coding-agents/", "研究或指南原文", "Original research or guide"], "safety-metr-anthropic-alignment": ["reading", "https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/", "研究或指南原文", "Original research or guide"], "safety-gpt-ada-system-card": ["reading", "https://deploymentsafety.openai.com/gpt-ada", "研究或指南原文", "Original research or guide"],"ash-in-shibuya":["code","https://github.com/ashp15205/ash-in-shibuya","作者公开源码与功能演进。","Creator source and feature evolution."],"astra-anywhere-lux":["notes","https://astra-games.ycombinator.com/prompts/3259","投稿起始问题，非完整教程。","Submitted starting question, not a complete tutorial."],"astra-alaya":["code","https://github.com/abird-ai/alaya-world","作者开源工具、构建文档及素材许可界限。","Creator open tooling, build docs and asset license boundaries."],"astra-midnight-astor":["making","https://astra-games.ycombinator.com/prompts/3088","作者制作说明、历史参考与所选实际指令节录。","Creator workflow, historical references and selected actual prompt excerpts."],"astra-last-owl":["code","https://github.com/Zkrausman/hogwarts-the-last-owl/blob/main/TRANSCRIPT.md","完整制作对话、角色分工与QA。","Complete studio dialogue, roles and QA."],"astra-omega-gravity":["code","https://github.com/Zkrausman/omega-speedmaster-gravity/blob/main/TRANSCRIPT.md","完整制作记录与实时检视源码。","Full making log and interactive inspection source."],"astra-37th-view":["code","https://github.com/Zkrausman/the-37th-view/blob/main/TRANSCRIPT.md","作者完整多智能体制作记录、源码。","Creator full multi-agent transcript and source."],"astra-eternal-summer":["making","https://astra-games.ycombinator.com/prompts/2631","作者演示路径、制作过程及三条实际Astra指令。","Creator walkthrough, making notes and three actual Astra requests."],"astra-bloom-wool":["code","https://github.com/PallavAg/bloom-woolen-world","作者可编辑工程与分阶段重建说明。","Creator source project and staged rebuild instructions."],"astra-europa":["making","https://www.reddit.com/r/aigamedev/comments/1yvjpgg/i_built_a_3d_murder_mystery_with_gpt63_astra_and/","作者制作说明，未公开完整原始提示词。","Creator workflow notes; no full original prompt published."],"astra-sketchgp":["making","https://www.reddit.com/r/aigamedev/comments/1yu52ek/i_used_gpt63_astra_to_build_a_racing_game_where/","原帖解释物理和渲染不同步。","Original post explains the physics/render mismatch."],"astra-midnight-meow":["code","https://github.com/xjack913/jiufen-meow","作者公开源码与制作说明。","Public creator repository and making notes."],"astra-through-canvas":["code","https://github.com/Zkrausman/through-the-canvas","源码与 TRANSCRIPT.md 完整工作对话。","Source and TRANSCRIPT.md studio dialogue."],"astra-second-cup":["making","https://astra-games.ycombinator.com/prompts/2870","创作者公开制作说明及提示词。","Creator making notes and prompt."],"astra-huizhou":["code","https://github.com/ShawnSiao/four-seasons-in-huizhou","代码、深度贴图及制作过程。","Code, depth maps and production process."],"astra-pudding":["making","https://astra-games.ycombinator.com/prompts/2753","创作者首条提示词与导演说明。","Creator’s first prompt and directing notes."],"astra-last-light":["code","https://github.com/trixxlab/last-light-engine","作者公开渲染引擎代码。","Creator shares the render engine."],"astra-mattemashita":["making","https://astra-games.ycombinator.com/prompts/2785","公开缩减版制作提示词。","Condensed production prompt."],"astra-espgotchi":["code","https://github.com/yungbose/ESPgotchi","源码与制作自有宠物的提示词。","Source and prompts for creating your own pet."],"claude-kaye-giant-previz":["tutorial","https://higgsfield.ai/@kaye_creatives/blogs/how-to-make-a-cinematic-ai-video-with-claude-opus-5-6-in-7-steps","创作者公开流程/源码","Creator workflow/source"],"claude-cicino-fall-line":["tutorial","https://higgsfield.ai/@cicino1919/blogs/i-made-a-snowboard-game-with-opus-5-6-here-are-all-10-prompts","创作者公开流程/源码","Creator workflow/source"],"claude-robin-first-tracks":["code","https://github.com/RWitzner/first-tracks-ski-film","创作者公开流程/源码","Creator workflow/source"],"claude-tclnx-island":["missing",null,"未公开教程","No verified tutorial"],"claude-qualixar-rickshaw":["code","https://github.com/qualixar/opus-5.6-rickshaw-film","创作者公开流程/源码","Creator workflow/source"],"claude-chalk-run":["missing",null,"未公开教程","No verified tutorial"],"gemini-helium-snowglobe":["missing",null,null,null],"gemini-helium-gold-origins":["missing",null,null,null],"gemini-neon-vintage-projector":["missing",null,null,null],"gemini-neon-bengali-truck":["missing",null,null,null],"gemini-neon-van-extra":["missing",null,null,null],"gemini-helium-tourbillon":["missing",null,null,null],"gemini-helium-gnm-dance":["making","https://x.com/analogalok/status/2135829300431790197","作者关节输入输出示例与控制说明","Creator’s joint-input/output example and controller notes"],"gemini-helium-backrooms":["missing",null,null,null],"gsplat-sony-xyn-labs":["tutorial","https://xyn.sony.net/en/news/new-lab-apps-released-spatial-scan-editor-and-spatial-virtual-videographer","作者或官方说明，非提示词。","Creator or official instructions; not a prompt."],"gsplat-kiri-pocket-worlds":["tutorial","https://kiriinnov.gumroad.com/l/yewspb","作者或官方说明，非提示词。","Creator or official instructions; not a prompt."],"gsplat-gossamer-beta":["code","https://github.com/Fabric-Project/Gossamer","作者或官方说明，非提示词。","Creator or official instructions; not a prompt."],"gsplat-splatdeck":["tutorial","https://github.com/ntworm/splatdeck","作者或官方说明，非提示词。","Creator or official instructions; not a prompt."],"gsplat-fiction-dan-chisholm":["making","https://youtu.be/dkdrzy5mmIQ","作者或官方说明，非提示词。","Creator or official instructions; not a prompt."],"gsplat-saihousou":["making","https://share.pc98-adventures.pages.dev/","项目页解释每个节目段的制作原理，并提供 ROM；未公开源码。","Project page explains how each section is made and provides the ROM; source code not published."],"safety-gemini-cryptanalysis":["reading","https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/","阅读原文与研究方法","Read the original and study methodology"],"safety-openai-cyber-daybreak":["reading","https://openai.com/index/introducing-gpt-6-2-cyber/","阅读原文与研究方法","Read the original and study methodology"],"safety-metr-amazon-ergo":["reading","https://metr.org/blog/2026-12-22-amazon-ergo/","阅读原文与研究方法","Read the original and study methodology"],"safety-anthropic-speed-limit":["reading","https://www.anthropic.com/news/piloting-a-speed-limit","阅读原文与研究方法","Read the original and study methodology"],"safety-apollo-mcp-poisoning":["reading","https://watcher.apolloresearch.ai/ai-agent-security/mcp-tool-poisoning/","MCP 安全检查实务指南","Practical MCP security guide"],"safety-apollo-antivirus-test":["tutorial","https://watcher.apolloresearch.ai/ai-agent-security/test-antivirus-for-ai-agents/","逐步测试与评分表","Step-by-step test and scorecard"],"claude-nobody": ["code", "https://github.com/EddizEge/nobody#how-it-works", "作者开源工程、实时渲染与软组织模拟技术拆解；非逐步教程", "Creator source and technical breakdown; not a step-by-step tutorial"],
"claude-dave-asylum-zero": ["making", "https://x.com/Diesol/status/2137353291067711871", "作者12月28日八步复盘：Blender、云端渲染、Unreal、11个智能体与手柄实测", "Creator’s eight-step Blender, render, Unreal, agent and playtest thread"],
"astra-drag-and-dragon": ["making", "https://github.com/RezAIT00/drag-and-dragon-astra/blob/main/docs/PRODUCTION.md", "作者时间线、交互切换和制作复盘", "Creator timeline, interaction and production notes"], "astra-lend-me-wind": ["making", "https://github.com/Transgenia/lend-me-the-wind-open/blob/main/docs/field-notes.md", "作者试玩笔记与流程", "Creator playtest and workflow notes"], "astra-real-glass": ["code", "https://github.com/iphoter-kolosov/real-glass#how-it-was-built", "源码、模型分工、验证说明", "Source, model roles and validation notes"], "astra-mentat": ["missing", null, "暂无可核原作教程", "No verified creator guide"], "astra-winterbell-manor": ["making", "https://astra-games.ycombinator.com/g/winterbell-manor-26u", "作者路线与场景制作简述（非逐步）", "Creator’s brief scene and route notes, not step-by-step"], "astra-museum-afterhours": ["making", "https://astra-games.ycombinator.com/g/after-hours-at-the-museum-1za", "作者说明三次指令、镜头与修改保留帧", "Creator notes on three prompts, shots and retained frames"],
"claude-ember-bible-anime":["making","https://x.com/emberclips_ai/status/2136582945460953103","作者制作说明，不是逐步教程","Creator making-of note, not a step-by-step tutorial"],"claude-mengto-brinehallow":["missing",null,"暂未找到公开教程","No public tutorial found"],"opus56-squirrel-pov":["making","https://x.com/DanielZambrini/status/2135395558596493812","作者开源说明帖","Creator open-source follow-up"],"claude-cathedral-of-ice-quad":["missing",null,"暂未找到公开教程","No public tutorial found"],"astra63-bee-life":["code","https://github.com/trenbolone1122/the-life-of-a-bee","公开源码与构建说明","Public source and build notes"],"astra63-wingsuit-audio-game":["missing",null,"暂未找到公开教程","No public tutorial found"],
"astra-ben-orange-comparison": ["making", "https://x.com/BenMildenhall/status/2136197002346263020", "作者对通宵复做、参考视频取纹理、多机位检查和渲染成本的复盘", "Creator’s account of overnight reconstruction, texture extraction, multi-angle review and render cost"],
"voyager-study-summer-turn": ["related", "https://openai.com/index/animating-worlds/#from-code-to-screen", "同一官方发布的代码到画面拆解；本片具体制作步骤未公开", "Related official code-to-screen breakdown, not a tutorial for this film."],
"voyager-study-glassworks": ["related", "https://openai.com/index/animating-worlds/#from-code-to-screen", "同一官方发布的代码到画面拆解；本片具体制作步骤未公开", "Related official code-to-screen breakdown, not a tutorial for this film."],
"voyager-study-jointed-rail": ["related", "https://openai.com/index/animating-worlds/#from-code-to-screen", "同一官方发布的代码到画面拆解；本片具体制作步骤未公开", "Related official code-to-screen breakdown, not a tutorial for this film."],
"voyager-study-birthday-machine": ["related", "https://openai.com/index/animating-worlds/#from-code-to-screen", "同一官方发布的代码到画面拆解；本片具体制作步骤未公开", "Related official code-to-screen breakdown, not a tutorial for this film."],
"voyager-study-moon-fisher": ["related", "https://openai.com/index/animating-worlds/#from-code-to-screen", "同一官方发布的代码到画面拆解；本片具体制作步骤未公开", "Related official code-to-screen breakdown, not a tutorial for this film."],

"ada-refuge": ["making", "https://openai.com/index/animating-worlds/#refuge", "官方代码与材质拆解", "Official code and material breakdown"], "astra-sulat-dinosaur-egg": ["replica", "https://news.sulat.com/2026/12/24/gpt-ada-animation/#:~:text=A%20dinosaur’s%20point%20of%20view", "独立复做与原任务", "Independent recreation and original brief"], "astra-landing-after-game": ["code", "https://github.com/jonathangarrettjr/landing-after-the-game/blob/main/BUILD.md", "作者源码与重建步骤", "Build steps and source"], "astra-wishbound": ["making", "https://www.reddit.com/r/aigamedev/comments/1yskilz/i_made_a_christmas_game_for_my_kids_using_gpt63/", "作者简述制作流程", "Creator’s brief workflow"], "astra-hoho-call": ["making", "https://www.reddit.com/r/aigamedev/comments/1ys8810/astra_63_is_on_another_level_at_3d_modeling/", "作者简要创作说明", "Creator’s brief build notes"], "multi-treehouse-hideaway": ["making", "https://www.reddit.com/r/vibecoding/comments/1yssyf5/i_used_claude_codex_and_gemini_to_build_a_3d_game/", "制作者跨模型工作流与QA复盘", "Creator cross-model workflow and QA"], "claude-grinmoon": ["making", "https://www.reddit.com/r/ClaudeAI/comments/1yskeyv/this_is_what_14_billion_opus_56_tokens_look_like/", "作者完整流程及成本复盘", "Creator workflow and cost discussion"], "claude-snowglade": ["making", "https://www.reddit.com/r/ClaudeAI/comments/1yryhjb/i_built_a_snowy_forest_game_with_claude_opus_56/", "作者测试与制作简述", "Creator test and workflow notes"], "claude-sevenflops": ["missing", null, "未核原作教程", "No verified guide"], "gemini-helium-balloon-arcade": ["related", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "官方案例说明，非逐步教程", "Official example description, not a step-by-step guide"], "gemini-helium-brasswork-bastion": ["related", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "官方案例说明，非逐步教程", "Official example description, not a step-by-step guide"], "gemini-helium-pelican-swarm-qa": ["related", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "官方案例说明，非逐步教程", "Official example description, not a step-by-step guide"], "gemini-helium-parking-bench": ["related", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "官方案例说明，非逐步教程", "Official example description, not a step-by-step guide"], "gemini-helium-flash-design-grid": ["related", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/", "官方案例说明，非逐步教程", "Official example description, not a step-by-step guide"], "gemini-helium-composer-studio": ["code", "https://github.com/DingoOz/helium-3d-composer-studio", "作者架构及安装说明", "Architecture and setup guide"], "gsplat-xgrids-large-scale-ue": ["tutorial", "https://www.xgrids.com/intl/blogs/tech-insights/large-scale-gaussian-splatting-unreal-engine", "官方显存与实时渲染步骤", "Official memory and real-time workflow"], "gsplat-esri-ground-level": ["reading", "https://www.esri.com/arcgis-blog/products/arcgis-reality-server/announcements/esri-expands-gaussian-splats-across-the-arcgis-platform", "官方工作流与开放状态", "Official workflow and availability"], "gsplat-vantage-dubai": ["making", "https://pavlopuzikov.com/work/vantage/notes", "作者制作复盘", "Creator build notes"], "xr-fabula-rasa": ["making", "https://arvore.io/games/fabula-rasa", "官方创作方法与即兴原则", "Developer creative approach"], "xr-immersix": ["missing", null, "未核原作教程", "No verified guide"], "safety-eim1-retrospective": ["reading", "https://openai.com/index/surprising-agent-behavior-in-eim1/", "官方事件复盘", "Official retrospective"], "safety-deeprsi-v11": ["reading", "https://artificialanalysis.ai/articles/deeprsi-v1-1", "原始评测报告", "Original benchmark report"], "safety-anthropic-rd-automation": ["reading", "https://www.anthropic.com/research/ai-changing-ai-research", "官方研究与方法局限", "Official study and limitations"],

"astra-sulat-goat-recreation":["replica", "https://news.sulat.com/2026/12/24/gpt-ada-animation/#test", "独立复做及可编辑工程入口", "Independent recreation and project files"],
"astra-night-ferry-sound":["making", "https://news.sulat.com/2026/12/24/chatgpt-codex-sound-generation/#ferry", "作者机制、原始输入与制作说明", "Creator mechanics, prompt and build notes"],
"ada-scarf-study":["making", "https://openai.com/index/animating-worlds/#from-code-to-screen:~:text=Carry%20a%20red%20scarf", "官方代码与场景拆解（非完整工程）", "Official code and scene breakdown (not full project)"],
"ada-ice-city-study":["making", "https://openai.com/index/animating-worlds/#from-code-to-screen:~:text=Follow%20a%20handrail", "官方代码与场景拆解（非完整工程）", "Official code and scene breakdown (not full project)"],
"ada-dew-city-study":["making", "https://openai.com/index/animating-worlds/#from-code-to-screen:~:text=Start%20with%20a%20drop%20of%20dew", "官方代码与场景拆解（非完整工程）", "Official code and scene breakdown (not full project)"],
"ada-jupiter-study":["making", "https://openai.com/index/animating-worlds/#from-code-to-screen:~:text=Send%20a%20space%20station", "官方代码与场景拆解（非完整工程）", "Official code and scene breakdown (not full project)"],
"ada-the-carry":["making", "https://openai.com/index/animating-worlds/#making-a-scene-your-own", "官方迭代示范", "Official iterative direction"],
"voyager-manta-express":["making", "https://openai.com/index/animating-worlds/#manta-express", "官方分轨时间线演示", "Official layer timeline demo"],
"astra-kanto-hoops":["tutorial", "https://news.sulat.com/2026/12/23/kanto-hoops-agent-team/#set-up", "作者多智能体复盘与原任务", "Creator orchestration walkthrough"],
"voyager-rally-rain":["making", "https://openai.com/index/voyager/#animation-and-game-development", "官方网格与成片对照及物理说明", "Official mesh/render and physics notes"],

"ada-east-reach":["tutorial","https://higgsfield.ai/guides/east-reach","官方逐步制作复盘","Official step-by-step production breakdown"],
"ada-tokyo-night":["tutorial","https://higgsfield.ai/guides/tokyo-night","官方制作与同时间对照","Official production workflow and comparison"],
"ada-riptide-higgsfield":["tutorial","https://higgsfield.ai/guides/riptide","官方分阶段制作","Official stage-by-stage build"],
"claude-alex-rain-racing":["notes","https://x.com/alexalbert__/status/2135115181240066430","作者提示词回复（链接）","Creator prompt reply"],
"claude-redwood-atom":["related","https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6","官方模型案例，非教程","Official example, not a tutorial"],
"claude-nested-snowglobe":["missing",null,"未核教程","No verified guide"],
"claude-ruhrside":["making","https://x.com/felixrieseberg/status/2135104418165211159","作者创作说明（部分流程）","Creator’s partial workflow"],
"claude-snowbody":["missing",null,"未核教程","No verified guide"],
"claude-times-table":["making","https://www.oneusefulthing.org/p/machines-i-built-in-my-sleep","作者文章与原始任务brief","Creator article and original brief"],
"claude-call-cthulhu":["making","https://www.youtube.com/watch?v=wSvn_h5oHPQ","作者幕后制作","Creator making-of"],
"claude-answering-machine":["code","https://github.com/emollick/yeoldetransformer","作者源码与说明","Creator source and notes"],
"astra-1915-worldsfair":["tutorial","https://astra-games.ycombinator.com/g/san-francisco-world-s-fair-1915-y","作者制作案例","Creator case study"],
"astra-sanfrancisco-streaming":["making","https://x.com/TahsinAmio/status/2134424651728359626","作者后续开发记录","Creator development update"],
"gemini-superbash-lightkeepers-atelier":["code","https://www.superbash.ai/benchmarks/lightkeepers-atelier/gemini-4-helium/2026-12-21-high/VALIDATION.md","公开验证日志","Public validation log"],
"gemini-superbash-wrecklight-salvage":["code","https://www.superbash.ai/benchmarks/wrecklight-salvage/gemini-4-helium/2026-12-21-high/VALIDATION.md","公开验证日志","Public validation log"],
"gemini-superbash-skyhook-cargo":["code","https://www.superbash.ai/benchmarks/skyhook-cargo/gemini-4-helium/2026-12-21-high/VALIDATION.md","公开验证日志","Public validation log"],
"gemini-superbash-ember-glider":["code","https://www.superbash.ai/benchmarks/ember-glider/gemini-4-helium/2026-12-21-high/VALIDATION.md","公开验证日志","Public validation log"],
"gemini-superbash-low-poly-tower-defense":["code","https://www.superbash.ai/benchmarks/low-poly-tower-defense/gemini-4-helium/2026-12-21-high/VALIDATION.md","公开验证日志","Public validation log"],
"gsplat-martel":["reading","https://wlt-ai-cdn.art/martel/assets/tech-report/261221/martel.pdf#page=1","官方技术报告","Official technical report"],
"gsplat-lite-2":["tutorial","https://gaussian-splat-lite.vercel.app/docs/","官方Quick Start","Official quick start"],
"gsplat-spectral":["tutorial","https://github.com/gokayfem/spectral#try-the-scene","作者场景教程","Creator scene tutorial"],
"gsplat-hyped-escapes":["tutorial","https://eggman28.itch.io/hyped-escapes/devlog/1880459/added-colliders-with-mesh","作者碰撞构建教程","Creator collision tutorial"],
"gsplat-christmas-market-mertens":["making","https://www.reddit.com/r/GaussianSplatting/comments/1yrcs9n/a_walkable_christmas_market_with_70_million/","作者技术说明","Creator method notes"],
"apple-cnn-vanishing-edge":["missing",null,"暂无原作制作教程","No verified production guide"],
"webxr-christmas-carol-replay":["reading","https://www.xmascarolvr.com/whats-new","官方回演与技术说明","Official replay notes"],
"vr180-yoga-lagoon":["making","https://www.reddit.com/r/VisionPro/comments/1yoq2lh/apple_vision_pro_owners_we_created_an_8k_vr180_3d/","作者发布与制作简述","Creator release and build notes"],
"safety-openai-cases":["reading","https://openai.com/index/openai-safety-cases-update/","研究原文","Original research"],
"safety-metr-anthropic-control":["reading","https://metr.org/blog/2026-12-22-anthropic-control-assessment/","研究原文","Original research"],
"safety-anthropic-oss-scanner":["reading","https://www.anthropic.com/research/oss-scanner-dec-2026","研究原文","Original research"],
"safety-deepmind-oversight":["reading","https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/","研究原文","Original research"],
"safety-openai-human-oversight":["reading","https://openai.com/index/human-oversight-of-ai-research/","研究原文","Original research"],

  "astra-forest-asset-library": ["making", "https://www.reddit.com/r/OpenAI/comments/1yq4110/astra_63_is_insane_with_blender/", "作者制作复盘与答疑", "Creator workflow and Q&A"],
  "astra-sunward-maxblade": ["tutorial", "https://www.youtube.com/watch?v=3MkVuY-VcM0&t=164s", "作者分段制作复盘", "Creator’s chaptered walkthrough"],
  "astra-nightshoal-ocean": ["making", "https://www.reddit.com/r/codex/comments/1ypldyr/astra_63_did_a_complete_graphical_overhaul_of/", "作者新版美术与海面调参复盘", "Creator notes on art direction and ocean controls"],
  "astra-moon-whale-roblox": ["tutorial", "https://www.youtube.com/watch?v=rxr55_5-3KA&t=34s", "作者任务、技能与试玩复盘", "Creator brief, skills and playtest walkthrough"],
  "astra-little-sun-film": ["making", "https://www.youtube.com/watch?v=Ef3t06hFCOo&t=25s", "作者逐段动画复盘", "Creator’s shot-by-shot review"],
  "astra-ravine-express": ["code", "https://github.com/dilemma017/ai-demos/tree/main/demos/ravine-express#inside-the-flight", "原作者源码和渲染流程", "Creator source and render workflow"],

  "ada-critterz-island": ["making","https://openai.com/index/next-generation-game-development/#bringing-an-animation-to-life-as-a-game","官方制作拆解","Official production breakdown"],
  "ada-bite-size-town": ["making","https://openai.com/index/next-generation-game-development/#building-an-original-game-in-unreal-engine","官方 Unreal 制作拆解","Official Unreal production notes"],
  "astra-rushline-k2s": ["code","https://github.com/k2s1/rushline","作者源码与模块说明","Creator source and module notes"],
  "gemini-pelican-ride-helium": ["code","https://github.com/AvaterXXX/pelican-ride-3d-hub","可比较源码与制作记录","Comparison source and build notes"],
  "claude-noplan-blender-monster": ["making","https://www.reddit.com/r/ClaudeGameDev/comments/1yqivwh/opus_56_built_a_rigged_horror_monster_with_9/","作者流程与穿模检查","Creator workflow and clipping checks"],
  "gsplat-mote": ["code","https://github.com/3merillon/mote","作者源码与原理","Creator source and technical notes"],
  "anthropic-aligning-claude-dec26": ["reading","https://www.anthropic.com/research/aligning-claude","原文与报告入口","Original research and reports"],
  "astra-open-house-tour": ["making", "https://www.reddit.com/r/ChatGPT/comments/1ypib7j/i_spent_the_last_week_trying_to_achieve/", "作者制作复盘（部分流程）", "Creator notes (partial workflow)"],
  "astra-fourways-vehicle-lod": ["making", "https://www.reddit.com/r/codex/comments/1yphq8g/codex_spent_over_6_hours_rebuilding_45_vehicles/", "作者制作复盘（部分流程）", "Creator notes (partial workflow)"],
  "astra-official-whats-new-animation": ["related", "https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra/", "官方模型资料，非本片教程", "Official model docs, not a project guide"],
  "astra-mirai-bay-fishing": ["making", "https://nitter.cf/Diesol/status/2133114034526568767", "作者制作复盘（部分流程）", "Creator notes (partial workflow)"],
  "astra-truck-boys-js": ["making", "https://www.reddit.com/r/ChatGPT/comments/1yl0wdc/i_used_gpt63_astra_to_turn_my_old_grocery_store/", "作者制作复盘（部分流程）", "Creator notes (partial workflow)"],
  "astra-fal-sky-circuit": ["tutorial", "https://www.youtube.com/watch?v=9Po8TjqUbg8&t=80s", "作者分段制作教程", "Creator’s chaptered walkthrough"],
  "astra-after-rain-unity": ["making","https://github.com/keijiro/astra-cp-street/blob/main/README.md#how-the-scene-took-shape","作者制作说明","Creator workflow"],
  "astra-mercury-lane-night-market": ["making","https://github.com/highsierralabs/Cyberpunk_alleyway_market/blob/main/docs/BUILD.md","作者制作说明","Creator workflow"],
  "astra-tripo-rider-loop": ["tutorial","https://www.tripo3d.ai/blog/gpt-6-3-astra-3d-models#walkthrough-rigging-and-animating-a-3d-rider-with-gpt-6-3-astra-and-tripo","原始资料与操作说明","Primary reference and workflow"],
  "astra-house-lights-storm": ["tutorial","https://www.youtube.com/watch?v=IgkP0Q0mfKM&t=252s","原始资料与操作说明","Primary reference and workflow"],
  "astra-nocode-vertical-animation-engine": ["tutorial","https://github.com/nocodehack/animation-engine/blob/main/docs/workflow.md","原始资料与操作说明","Primary reference and workflow"],
  "astra-tokyo-skytree-one-shot": ["related","https://threejs.org/docs/#api/en/cameras/PerspectiveCamera","Three.js 官方文档：相关参考，非原作教程","Related Three.js docs, not a project tutorial"],

  "astra-lightcone": ["making","https://community.openai.com/t/i-gave-gpt-6-3-astra-a-persistent-3d-virtual-world-to-direct-24-7/1440420","作者制作说明","Creator workflow"],
  "astra-jeep-pass": ["making","https://github.com/StarKnightt/jeep-pass/blob/master/PROGRESS.md","作者制作说明","Creator workflow"],
  "astra-mineral-zone-recut": ["making","https://www.reddit.com/r/aigamedev/comments/1yj3g1h/i_asked_gpt63_astra_to_recut_my_game_trailer_my/","作者制作说明","Creator workflow"],
  "astra-tornado-photo-chase": ["making","https://www.youtube.com/watch?v=S262rHn5hr8&t=266s","作者制作说明","Creator workflow"],
  "astra-unity-live-build": ["making","https://www.youtube.com/watch?v=DxNq_GwgUxE","作者制作说明","Creator workflow"],
  "astra-yule-studio": ["making","https://developers.openai.com/showcase/yule-studio","作者制作说明","Creator workflow"],
  "claude-josh-christmas-village": ["making","https://www.youtube.com/watch?v=8LSHTR7X4_E","作者制作说明","Creator workflow"],
  "gemini-helios-station": ["making","https://ashutoshai.com/showcase/d/helios-station","作者制作说明","Creator workflow"],
  "gemini-skycrest-antigravity": ["tutorial","https://antigravity.google/docs/learn/build-3d-browser-world/","原始资料与操作说明","Primary reference and workflow"],
  "gaussfx-relight-ue58": ["tutorial","https://github.com/cyberhirsch/GaussFX-Renderer","原始资料与操作说明","Primary reference and workflow"],
  "opsiclear-qr-4d-viewer": ["tutorial","https://apps.apple.com/us/app/splatting/id6829902818?platform=vision","原始资料与操作说明","Primary reference and workflow"],
  "gemini-pop-out-poster-studio": ["tutorial","https://antigravity.google/docs/learn/build-3d-pop-out-poster-studio/","原始资料与操作说明","Primary reference and workflow"],
  "claude-blender-anything": ["making","https://github.com/TiElixir/blender-anything","作者制作说明","Creator workflow"],

  "astra-nagi-portfolio": ["tutorial","https://nexfield.academy/en/knowledge/gpt-astra-interactive-websites/","作者流程与四份改写示例","Creator workflow and four adapted prompts"],
  "astra-morgan-two-games": ["making","https://www.youtube.com/watch?v=I8gkQy_gwfA&t=258s","从 04:18 看作者制作取舍","Creator’s production choices from 04:18"],
  "astra-ashen-vow": ["making","https://evolink.ai/blog/gpt-6-3-astra-game","作者测试记录与镜头前后对照","Creator’s test log and camera comparison"],
  "astra-storm-run": ["making","https://github.com/StarKnightt/storm-run/blob/master/PROGRESS.md","四轮独立审片与问题日志","Four rounds of independent visual review"],
  "astra-xcm-ink": ["making","https://github.com/earthwalker17/xcm-ink/blob/main/docs/v2/final.md","V2 单镜头拆解与终剪","V2 shot breakdown and final-cut notes"],
  "astra-kowloon-catwalk": ["making", "https://x.com/teddyaisi/status/2132481408660623437", "", ""],
  "astra-cloud-lab": ["code", "https://github.com/lovisdotio/cloud-lab", "", ""],
  "astra-tokyo-platform": ["missing", null, "", ""],
  "astra-yebisu-cpp-film": ["missing", null, "", ""],
  "pointport-360-matcher": ["tutorial", "https://tetraface.co.jp/3dgs/point-port/manual/en-matcher.html", "", ""],
  "aximmetry-instant-splat-set": ["tutorial", "https://aximmetry.com/learn/virtual-production-workflow/starting-with-aximmetry/aximmetry-instant/how-to-use-aximmetry-instant/", "", ""],
  "astra63-sutro-baths": ["making", "https://x.com/sharifshameem/status/2131472455046930477", "作者制作说明", "Creator workflow notes"],
  "astra63-crystal": ["making", "https://x.com/Dimillian/status/2131468158393368850", "作者制作说明", "Creator workflow notes"],

  "astra-lune": ["making", "https://dream.hello.cx/build-guide/", "作者资料与制作方法", "Creator’s source and process"],
  "astra-skyline-run": ["missing", null, "", ""],
  "astra-marcus-camera": ["making", "https://x.com/marcusgrip/status/2131856895946207373", "作者资料与制作方法", "Creator’s source and process"],
  "astra-deepseek-chan": ["making", "https://banipest.com/posts/deepseek-chan-3d/en/", "作者资料与制作方法", "Creator’s source and process"],
  "astra-blenderbench-squirrel": ["reading", "https://blenderbench.realityreprojector.com/runs/squirrel-feeder__gpt-6.3-astra-think-xhigh__r1__20261212-201643", "作者资料与制作方法", "Creator’s source and process"],
  "astra-running-late": ["making", "https://x.com/becky_exists/status/2131727730014384519", "作者资料与制作方法", "Creator’s source and process"],
  "claude-feline-havoc": ["code", "https://github.com/ogrodmichal/advent-of-slop-09-feline-havoc#readme", "作者资料与制作方法", "Creator’s source and process"],
  "claude-black-tide-planet": ["code", "https://github.com/jjguai166/black-tide-planet", "作者资料与制作方法", "Creator’s source and process"],
  "atlas-darkroom-splat-lens": ["making", "https://x.com/theworldlabs/status/2131440807098110165", "作者资料与制作方法", "Creator’s source and process"],
  "anthropic-dec-risk": ["reading", "https://www.anthropic.com/responsible-scaling-policy/updates", "12 月 15 日路线图更正；原风险报告仍保留", "December 15 roadmap correction; original risk report retained"],

  "astra-afterlight": ["making", "https://developers.openai.com/blog/building-afterlight-with-astra", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "astra-bell-pond": ["making", "https://developers.openai.com/showcase/the-bell-pond", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "astra-strata": ["making", "https://developers.openai.com/showcase/strata", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "astra-abyss": ["making", "https://developers.openai.com/showcase/abyss", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "astra-two-taps": ["making", "https://developers.openai.com/showcase/two-taps", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "astra-vesper-house": ["making", "https://developers.openai.com/showcase/vesper-house", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "astra-metro-paris": ["making", "https://developers.openai.com/showcase/metro-paris", "OpenAI 作者分步制作说明", "Step-by-step notes from the OpenAI creator"],
  "pico-starlight-music-box": ["tutorial", "https://forum.trae.cn/t/topic/612784", "北辰原教程、演示及初始指令", "Creator’s tutorial, demo and initial brief"],
  "astra-priy-end": ["code", "https://github.com/alwayspriyesh/voidbloom", "源码与作者整合复做稿，非逐字原提示词", "Source and creator’s consolidated recreation, not verbatim"],
  "astra-worldofai-rpg": ["missing", null, "", ""],
  "claude-car": ["missing", null, "", ""],
  "gemini-neon-pelican-film": ["making", "https://x.com/chetaslua/status/2128856821624611184", "作者说明工具、渲染与资产复用；非完整教程", "Creator’s notes on rendering and asset reuse; not a full walkthrough"],
  "scapely-skylark": ["making", "https://scapely.world/services/interactive-3d/", "Scapely 场景转换与浏览器交付说明", "Scapely’s scene conversion and browser delivery notes"],
  "pico-alice-garden": ["making", "https://m.weibo.cn/2/detail/5372047576532745", "阿文与海辛 12 月 3 日制作幕后，Three.js 网页经 PICO CLI 进入 MR／VR", "December 3 making-of: Three.js to MR/VR via PICO CLI"],

  "bodycam-fumikiri": [
    "making",
    "https://x.com/mizugame_22/status/2131367873545412906",
    "作者自述制作条件",
    "作者自述制作条件"
  ],
  "mengto-3d-mac": [
    "tutorial",
    "https://x.com/MengTo/status/2130548559766593564",
    "原帖（27 分钟教程）",
    "原帖（27 分钟教程）"
  ],
  "magepunk-city-walk": [
    "making",
    "https://github.com/awesomeguy2323/magepunk-city-walk/blob/main/HOW_IT_WAS_MADE.md",
    "制作说明 HOW_IT_WAS_MADE",
    "制作说明 HOW_IT_WAS_MADE"
  ],
  "lockdown-fps": [
    "making",
    "https://x.com/leozzz515/status/2130359230758842700",
    "开发日志 #2 文章",
    "开发日志 #2 文章"
  ],
  "music-box-city": [
    "code",
    "https://github.com/RezAIT00/agent-demos/tree/main/prompts/music-box-city",
    "提示词与源码",
    "提示词与源码"
  ],
  "hollowcore": [
    "code",
    "https://github.com/kevintngo/hollowcore",
    "源码（MIT）",
    "源码（MIT）"
  ],
  "paper-odyssey": [
    "code",
    "https://github.com/xikhar/papercraft",
    "papercraft 技能源码",
    "papercraft 技能源码"
  ],
  "fable-shader-anime": [
    "related",
    "https://github.com/gokayfem/shader-skills",
    "相邻教程：gokayfem/shader-skills",
    "相邻教程：gokayfem/shader-skills"
  ],
  "pixelcore": [
    "code",
    "https://github.com/xikhar/pixelcore",
    "技能源码",
    "技能源码"
  ],
  "last-lantern": [
    "making",
    "https://x.com/kevin_t_ngo/status/2128626764901646456",
    "作者制作拆解视频",
    "作者制作拆解视频"
  ],
  "blade-runner-ue-street": [
    "making",
    "https://x.com/echtzeittokyo/status/2127813220690010219",
    "原帖（含完整拆解视频）",
    "原帖（含完整拆解视频）"
  ],
  "observer-ryan-allen": [
    "making",
    "https://www.reddit.com/r/ClaudeAI/comments/1yb6cgz/had_opus_blender_make_an_interactive_lovecraft/",
    "作者原帖与制作讨论",
    "作者原帖与制作讨论"
  ],
  "anime-budget-cut": [
    "related",
    "https://x.com/nakazakifam/status/2126487354131275887",
    "相邻教程：同作者《桃太郎》前作与制作说明",
    "相邻教程：同作者《桃太郎》前作与制作说明"
  ],
  "keep-warm": [
    "code",
    "https://github.com/awesomeguy2323/keep-warm",
    "作者公开的 GitHub 仓库",
    "作者公开的 GitHub 仓库"
  ],
  "emberwick": [
    "making",
    "https://x.com/xikhar/status/2127886539103609325",
    "作者制作拆解视频",
    "作者制作拆解视频"
  ],
  "higgsfield-fable-motion-four-formats": [
    "tutorial",
    "https://www.youtube.com/watch?v=aI3GJhX8rQs",
    "官方教程",
    "官方教程"
  ],
  "gulliver-jinkun-sun": [
    "tutorial",
    "https://www.meshy.ai/tutorials/make-a-gullivers-travels-3d-game-with-claude-code-and-meshy",
    "作者图文制作教程",
    "作者图文制作教程"
  ],
  "sac-shenzhen-huaqiangbei": [
    "tutorial",
    "https://x.com/Saccc_c/status/2127356976036503957",
    "实机演示与教程",
    "实机演示与教程"
  ],
  "dan-kieft-seedance25-threejs-previs": [
    "tutorial",
    "https://www.youtube.com/watch?v=OBZT227BVUU",
    "作者教程",
    "作者教程"
  ],
  "ainthropos-world": [
    "notes",
    "https://x.com/Ainthropos/status/2127124800803848445",
    "作者贴出的提示词",
    "作者贴出的提示词"
  ],
  "golden-line": [
    "code",
    "https://github.com/StarKnightt/golden-line",
    "源码 StarKnightt/golden-line",
    "源码 StarKnightt/golden-line"
  ],
  "tetsuo-claude-code-warhammer-selects": [
    "making",
    "https://news.nabulines.com/2026/11/27/a-warhammer-40k-film-made-in-one-53-hour-claude-code-session",
    "制作账本整理",
    "制作账本整理"
  ],
  "voidlight-depths": [
    "code",
    "https://github.com/kevintngo/voidlight",
    "源码",
    "源码"
  ],
  "claude-pelican-1": [
    "notes",
    "https://x.com/shneural/status/2125660484472820005",
    "提示词",
    "提示词"
  ],
  "rsi-clawd": [
    "notes",
    "https://x.com/fluxxrider/status/2125712628677013710",
    "作者给出的提示词（大意）",
    "作者给出的提示词（大意）"
  ],
  "the-last-boring-slide": [
    "notes",
    "https://x.com/fluxxrider/status/2125701190872915996",
    "提示词",
    "提示词"
  ],
  "noroi-iwai": [
    "notes",
    "https://x.com/chetaslua/status/2125331990144798783",
    "提示词截图",
    "提示词截图"
  ],
  "procedural-rpg": [
    "code",
    "https://github.com/kevintngo/procedural-rpg",
    "源码（MIT）",
    "源码（MIT）"
  ],
  "bide-danny-boy": [
    "making",
    "https://github.com/ChetasLua/bide",
    "作者源码与制作说明",
    "作者源码与制作说明"
  ],
  "the-last-page": [
    "code",
    "https://github.com/ChetasLua/the-last-page",
    "代码和提示词",
    "代码和提示词"
  ],
  "cinderwatch": [
    "code",
    "https://github.com/kevintngo/cinderwatch",
    "源码（MIT）",
    "源码（MIT）"
  ],
  "claude-blender-commercial": [
    "tutorial",
    "https://www.youtube.com/watch?v=jc0Qh09Qrlo",
    "教程",
    "教程"
  ],
  "rourke-claude-blender": [
    "tutorial",
    "https://www.youtube.com/watch?v=DU9vZGXkD0Y",
    "教程",
    "教程"
  ],
  "uno-com-escada": [
    "code",
    "https://github.com/viktorkav/uno-com-escada",
    "源码（含三个版本）",
    "源码（含三个版本）"
  ],
  "blender-ai-video-course": [
    "tutorial",
    "https://www.youtube.com/watch?v=OO6J2w_FBnE",
    "教程",
    "教程"
  ],
  "cat-garden": [
    "code",
    "https://github.com/BubbleBrainBB/awesome-fable-5.2/tree/main/cat-garden",
    "源码",
    "源码"
  ],
  "fable-of-clawd": [
    "making",
    "https://claude.ai/artifact/BkA6dzdGMx796WymCFpRyZ",
    "制作拆解",
    "制作拆解"
  ],
  "small-magic": [
    "code",
    "https://patch.gg/blendi/small-magic",
    "项目与源码页",
    "项目与源码页"
  ],
  "fable-blender-walkthrough": [
    "tutorial",
    "https://www.aiformortals.co/blog/fable-5-2-blender",
    "书面教程与提示词",
    "书面教程与提示词"
  ],
  "python-blender-ads": [
    "tutorial",
    "https://www.youtube.com/watch?v=qyaHfXiT6d8",
    "教程",
    "教程"
  ],
  "painted-valley": [
    "code",
    "https://patch.gg/blendi/painted-valley/files",
    "源码与改造说明",
    "源码与改造说明"
  ],
  "apimodels-blender-python": [
    "tutorial",
    "https://apimodels.app/blender-python-claude-code",
    "教程",
    "教程"
  ],
  "apimodels-threejs-export": [
    "tutorial",
    "https://apimodels.app/claude-code-threejs",
    "教程",
    "教程"
  ],
  "animated-show-intro": [
    "related",
    "https://www.youtube.com/watch?v=qyaHfXiT6d8",
    "相邻教程：Blender广告",
    "相邻教程：Blender广告"
  ],
  "oil-paint": [
    "code",
    "https://patch.gg/blendi/oil-paint/files",
    "源码页",
    "源码页"
  ],
  "blender-code-film": [
    "tutorial",
    "https://varg.ai/how-to/skills/blender-code-film",
    "教程",
    "教程"
  ],
  "crosstown": [
    "notes",
    "https://www.youtube.com/watch?v=M--oC9_5HI8&t=601s",
    "原发布来源",
    "Published source"
  ],
  "nineties-toy-commercial": [
    "related",
    "https://www.youtube.com/watch?v=qyaHfXiT6d8",
    "相邻教程：Blender广告",
    "相邻教程：Blender广告"
  ],
  "saltline": [
    "notes",
    "https://x.com/felixrieseberg/status/2119927483994907024",
    "提示词回复",
    "提示词回复"
  ],
  "pelican-bicycle": [
    "making",
    "https://x.com/techfren/status/2119926681716834440",
    "技术说明",
    "技术说明"
  ],
  "portals": [
    "code",
    "https://github.com/emollick/ai-portals",
    "源代码",
    "源代码"
  ],
  "the-edge": [
    "making",
    "https://claude.ai/artifact/QGWUAjRrzRzZWGcQzSMLfa",
    "制作说明",
    "制作说明"
  ],
  "welcome-fable-worlds": [
    "making",
    "https://x.com/jeremyberman/status/2119870801730245009",
    "制作回复",
    "制作回复"
  ],
  "connect-claude-code-to-blender": [
    "tutorial",
    "https://thegrowthengine.net/connect-claude-code-to-blender",
    "教程",
    "教程"
  ],
  "moss-keeper": [
    "code",
    "https://github.com/ChetasLua/moss-keeper",
    "源代码",
    "源代码"
  ],
  "threejs-shorts": [
    "tutorial",
    "https://www.youtube.com/watch?v=OtbLL6OBNE4",
    "教程",
    "教程"
  ],
  "wontfix-station": [
    "making",
    "https://github.com/emollick/audiologs",
    "源码与分步说明",
    "源码与分步说明"
  ],
  "playable-worlds-video-to-game": [
    "code",
    "https://github.com/lovisdotio/video-to-game",
    "GitHub Skill 与源码",
    "GitHub Skill 与源码"
  ],
  "legal-documents-scale": [
    "making",
    "https://aiwithayushman.com/blog/opus-5-5-is-insane-at-producing-videos",
    "制作说明",
    "制作说明"
  ],
  "slop-newyork": [
    "code",
    "https://github.com/mrdoob/slop-newyork",
    "源代码",
    "源代码"
  ],
  "sac-little-prince": [
    "tutorial",
    "https://x.com/i/article/2110601994578866176",
    "作者制作教程",
    "作者制作教程"
  ],
  "javascript-frames": [
    "tutorial",
    "https://www.youtube.com/watch?v=rscb1DgJtNg",
    "教程",
    "教程"
  ],
  "escape-velocity": [
    "making",
    "https://claudia.gallery/record/escape-velocity/readme.md",
    "制作说明",
    "制作说明"
  ],
  "astra63-yuanmingyuan-4k": [
    "making",
    "https://reader.mx/p/17972109572986#:~:text=%E6%88%91%E7%9B%B4%E6%8E%A5%E5%BC%80%E7%9D%80",
    "作者复盘与完整提示词",
    "Creator’s process and full prompt"
  ],
  "astra63-ai-slop-satire": [
    "replica",
    "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/#but-lets-talk-about-the-code",
    "Simon Willison 的独立复做，不是 Berman 原片工程",
    "Simon Willison’s independent recreation, not Berman’s project"
  ],
  "astra63-sunwind-aurelia": [
    "making",
    "https://x.com/TokenGremlin/status/2131657587464478921",
    "作者说明两次后续迭代",
    "Creator explains two follow-up iterations"
  ],
  "astra63-gummy-bears": [
    "notes",
    "https://www.nitter.gq/0xRhinoX/status/2131500967778553909",
    "原作者帖子存档 · 同题测试与提示词Archived creator post · Comparison and prompt",
    "原作者帖子存档 · 同题测试与提示词Archived creator post · Comparison and prompt"
  ],
  "astra63-casa-de-llum": [
    "making",
    "https://github.com/krishnerkar/sagrada-familia/blob/main/evidence/geometry/README.md#the-last-lift--013609",
    "工人制作拆解 · 动捕与修正Crew breakdown · Mocap and corrections",
    "工人制作拆解 · 动捕与修正Crew breakdown · Mocap and corrections"
  ],
  "astra63-paper-diorama": [
    "notes",
    "https://www.youtube.com/watch?v=9LixESsOVuI",
    "正片 · 简介里的提示词Watch · Prompt in description",
    "正片 · 简介里的提示词Watch · Prompt in description"
  ],
  "astra63-rainy-car-to-game": [
    "making",
    "https://x.com/dkundel/status/2131522632688291959",
    "官方制作手记Production notes",
    "官方制作手记Production notes"
  ],
  "astra63-christmas-supercar": [
    "notes",
    "https://x.com/0chob/status/2130723847787712981",
    "原发布来源",
    "Published source"
  ],
  "astra63-blacktide-pirates": [
    "notes",
    "https://x.com/akakuma0219/status/2131615182627786838",
    "作者公开的提示词",
    "作者公开的提示词"
  ],
  "astra63-black-rain": [
    "notes",
    "https://aigame.news/en/games/black-rain",
    "第三方转引，非完整制作教程",
    "Published source"
  ],
  "astra63-dark-rpg": [
    "notes",
    "https://aigame.news/en/games/vespers-of-the-drowned",
    "第三方转引，非完整制作教程",
    "Published source"
  ],
  "astra63-qingming": [
    "making",
    "https://mp.weixin.qq.com/s?__biz=MzIyMzA5NjEyMA%3D%3D&chksm=f13ef11ee58fff69457d8d2ac264fbdda452104edf7cb1b0ede0b807ac81581e6d248e824158&idx=1&mid=2647689410&sn=59dd19bdb85f520410b996269d6f8504",
    "作者制作复盘 · 含提示词Creator’s making-of · Includes prompts",
    "作者制作复盘 · 含提示词Creator’s making-of · Includes prompts"
  ],
  "astra63-twelve-steps-sea": [
    "making",
    "https://x.com/petergostev/status/2131537111018824176",
    "作者自述制作流程",
    "作者自述制作流程"
  ],
  "astra63-nayu-mv": [
    "notes",
    "https://x.com/nayuengin/status/2131495293971832968",
    "原发布来源",
    "Published source"
  ],
  "astra63-ring": [
    "notes",
    "https://x.com/VeknQAQ/status/2129399301856260467",
    "原发布来源",
    "Published source"
  ],
  "astra63-harukaze": [
    "notes",
    "https://x.com/vib3coded/status/2129255818457403512",
    "原发布来源",
    "Published source"
  ],
  "astra63-pelican": [
    "notes",
    "https://pelicanmap.aveniqa.com/en/specimens/x-veknqaq-astra-routed-coastal-pelican-2026-12-05/",
    "完整录屏与提示词来源",
    "完整录屏与提示词来源"
  ],
  "atat-threejs-blender": [
    "notes",
    "https://x.com/vib3coded/status/2124327971565527275",
    "提示词（作者回复）",
    "提示词（作者回复）"
  ],
  "forest-walks": [
    "making",
    "https://developers.openai.com/showcase/forest-walks",
    "官方制作过程",
    "官方制作过程"
  ],
  "kasane-valley": [
    "notes",
    "https://x.com/givros/status/2122816315542925338",
    "提示词回复",
    "提示词回复"
  ],
  "pink-sky-train": [
    "related",
    "https://x.com/soyukke_game/status/2119928049982640282",
    "同一提示词的旧帖",
    "同一提示词的旧帖"
  ],
  "light-and-matter": [
    "making",
    "https://developers.openai.com/showcase/light-and-matter",
    "官方制作过程",
    "官方制作过程"
  ],
  "escapement": [
    "making",
    "https://developers.openai.com/showcase/escapement",
    "官方制作过程",
    "官方制作过程"
  ],
  "paris-atlas": [
    "making",
    "https://developers.openai.com/showcase/paris-atlas",
    "官方制作过程",
    "官方制作过程"
  ],
  "notre-damn": [
    "making",
    "https://developers.openai.com/showcase/notre-damn",
    "官方制作过程",
    "官方制作过程"
  ],
  "dot-rumble": [
    "making",
    "https://developers.openai.com/showcase/dot-rumble",
    "官方制作过程",
    "官方制作过程"
  ],
  "terrarium": [
    "making",
    "https://developers.openai.com/showcase/terrarium-glasshouse-studio",
    "官方制作过程",
    "官方制作过程"
  ],
  "gemini-neon-last-train": [
    "making",
    "https://x.com/teddyaisi/status/2126185557814645186",
    "制作拆解",
    "制作拆解"
  ],
  "gemini-neon-scramble": [
    "making",
    "https://x.com/agenticjay/status/2123433948831453539",
    "作者幕后",
    "作者幕后"
  ],
  "gemini-ramen": [
    "making",
    "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/",
    "官方制作说明",
    "官方制作说明"
  ],
  "gemini-desk-racer": [
    "making",
    "https://www.youtube.com/watch?v=zvoNbz_0q3k",
    "官方制作演示",
    "官方制作演示"
  ],
  "gemini-wizard-chess": [
    "making",
    "https://www.youtube.com/watch?v=LJJ3zXx-ptU",
    "官方制作演示",
    "官方制作演示"
  ],
  "gemini-sunlit-library": [
    "code",
    "https://github.com/google-gemini/gemini-4-demo-vanilla-3D#running-the-live-webgl2-room",
    "官方源码及本地运行说明",
    "官方源码及本地运行说明"
  ],
  "gemini-tpu": [
    "making",
    "https://www.youtube.com/watch?v=jHEEaQJxJyo",
    "制作花絮",
    "制作花絮"
  ],
  "gemini-xr-volcano": [
    "tutorial",
    "https://developers.googleblog.com/turn-creative-prompts-into-interactive-xr-experiences-with-gemini/",
    "官方教程及提示词",
    "官方教程及提示词"
  ],
  "gemini-universe": [
    "notes",
    "https://www.youtube.com/watch?v=K-p80fCfB4Q",
    "官方演示和原提示词",
    "官方演示和原提示词"
  ],
  "ink-studio": [
    "code",
    "https://github.com/siliconjungle/shapeshift-labs-ink-studio",
    "源码",
    "源码"
  ],
  "splat-walk": [
    "related",
    "https://www.youtube.com/watch?v=4k7oZA1oZlw",
    "Michael Rubloff 的类似效果复现教程；非原开发者制作复盘",
    "Michael Rubloff’s walkthrough for a similar effect, not the original making-of"
  ],
  "spark-radix": [
    "making",
    "https://sparkjs.dev/radix/",
    "文档与示例",
    "文档与示例"
  ],
  "wascape": [
    "making",
    "https://www.wascape.com/devlog",
    "开发者技术日志",
    "Developer’s technical blog"
  ],
  "supersplat-24m": [
    "code",
    "https://github.com/playcanvas/supersplat",
    "官方仓库与上手说明",
    "Official repository and setup"
  ],
  "splat-fps": [
    "making",
    "https://blog.playcanvas.com/turning-a-gaussian-splat-into-a-videogame/",
    "制作说明",
    "制作说明"
  ],
  "spark-2": [
    "making",
    "https://worldlabs.ai/blog/spark-2.0",
    "技术说明",
    "技术说明"
  ],
  "pico-vibelab-workflow": [
    "tutorial",
    "https://developer.picoxr.com/blog/vibelab-ai-workflow/",
    "PICO 官方工作流",
    "PICO’s workflow tutorial"
  ],
  "pico-shape-of-memory": [
    "making",
    "https://devpost.com/software/shadow-g0f4iv",
    "团队制作说明",
    "团队制作说明"
  ],
  "pico-yume": [
    "making",
    "https://www.youtube.com/watch?v=sRwMlbFAf3Y",
    "YUME 团队工作流分享",
    "YUME team’s workflow talk"
  ],
  "pico-earth-explorer": [
    "making",
    "https://github.com/nigelhartman/earth-explorer",
    "案例和步骤",
    "案例和步骤"
  ],
  "pico-welcome-space": [
    "tutorial",
    "https://www.youtube.com/watch?v=bj4j3f16fpM",
    "官方教学演示",
    "Official walkthrough"
  ],
  "pico-worldlabs-unity": [
    "making",
    "https://github.com/SensAIHackademy/SensAI-PICO-Kits#3-worldlabs-unity-kit-pico-emulator",
    "案例和步骤",
    "案例和步骤"
  ],
  "pico-spatial-video": [
    "code",
    "https://github.com/Pico-Developer/PICO-Spatial-SDK-Sample-SpatialVideo",
    "官方源码和演示",
    "官方源码和演示"
  ],
  "pico-spatial-audio": [
    "code",
    "https://github.com/Pico-Developer/PICO-Spatial-SDK-Sample-SpatialAudio",
    "官方源码和演示",
    "官方源码和演示"
  ],
  "pico-spatial-mesh": [
    "code",
    "https://github.com/Pico-Developer/PICO-Spatial-SDK-Sample-SpatialMesh",
    "官方源码和演示",
    "官方源码和演示"
  ],
  "seedance-submerged": [
    "tutorial",
    "https://developer.apple.com/videos/play/meet-with-apple/230/",
    "Apple：沉浸式影片拍摄与导演讲解",
    "Apple’s filmmaking session"
  ],
  "astra63-beat-it-guitar": [
    "making",
    "https://x.com/_mnat_/status/2131961432640258138",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-sumo-replay": [
    "making",
    "https://x.com/ctgptlb/status/2131508442670227759",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-dance-stickfigure": [
    "making",
    "https://x.com/miyayu_jp/status/2131530719952576700",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-driver": [
    "making",
    "https://x.com/kimmonismus/status/2131522912675156443",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-floating-palace": [
    "making",
    "https://x.com/lepadphone/status/2131520908150067623",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-little-wing": [
    "making",
    "https://x.com/gakonst/status/2131513729556815971",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-xiaoyao": [
    "making",
    "https://x.com/lanshu/status/2131498828822085869",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-assembly-motion": [
    "making",
    "https://x.com/0x00B1/status/2131492760255369600",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-motion": [
    "making",
    "https://x.com/motion_so/status/2131491238235025830",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-ben-previz": [
    "making",
    "https://x.com/davis7/status/2131482130106773628",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-music-transcription": [
    "making",
    "https://x.com/aug5thmusic/status/2131479218890694760",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-goal-explainer": [
    "making",
    "https://x.com/TheMoustafa_/status/2131471102853722370",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-linea-gt": [
    "making",
    "https://x.com/skirano/status/2131468244158726622",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "astra63-cooper": [
    "making",
    "https://x.com/FiniYang/status/2129293127714324836",
    "作者原帖包含制作方法简述；不是完整教程",
    "The creator’s post includes brief process notes, not a full tutorial"
  ],
  "felix-studio-room": [
    "making",
    "https://nitter.gq/gofelixpy/status/2126133038300238290",
    "作者简述 Blender、参考照片与 Three.js；原帖存档",
    "Creator’s Blender and Three.js workflow (archive)"
  ],
  "gemini-neon-turing-study": [
    "making",
    "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/#built-for-production-ready-code",
    "Google 官方案例与制作条件",
    "Google’s original case notes"
  ],
  "gracia-f1": [
    "making",
    "https://youtu.be/hsEa3KYNrKg?t=271",
    "节目讨论这个 F1 进站镜头的制作管线",
    "A pipeline discussion of this pit stop shot"
  ],
  "insta360-house": [
    "related",
    "https://github.com/harry7557558/spirula-studio",
    "实验使用工具的公开代码与说明",
    "Documentation for the tool used"
  ],
  "pico-tripospatial": [
    "making",
    "https://developers.tripo3d.ai/en/showcase/tripospatial-for-pico",
    "开发团队发布的工作流示例",
    "Developer’s workflow showcase"
  ],
  "astra63-islet": [
    "making",
    "https://x.com/op7418/status/2131590027503436112",
    "作者公开的做法概要，无完整教程",
    "Creator’s brief notes, not a full tutorial"
  ],
  "astra63-witch-hat": [
    "making",
    "https://www.nitter.gq/filicroval/status/2131738485178486833",
    "作者说明用代码和 Blender、约四轮迭代；未公开逐步教程",
    "Creator describes code, Blender and roughly four iterations; no step-by-step guide"
  ],
  "astra63-xikhar-unreal-preview": [
    "making",
    "https://news.nabulines.com/2026/12/12/a-gpt-6-3-astra-short-made-in-12-hours",
    "发布线程的制作信息整理",
    "Production notes drawn from the release thread"
  ],
  "astra63-official-launch-film": [
    "making",
    "https://www.nitter.gq/dkundel/article/2131522632688291959",
    "导演 Dominik Kundel 自述 · 原文存档",
    "Director Dominik Kundel’s published walkthrough (archive)"
  ],
  "astra63-native-av": [
    "making",
    "https://openai.com/index/introducing-gpt-6-3-astra/#:~:text=tennis%20rally",
    "OpenAI 原始网球轨迹演示与方法",
    "Official tennis reconstruction method"
  ],
  "gemini-island": [
    "making",
    "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-builders-projects/#:~:text=Pilot%20a%20sailboat",
    "Google 案例：驾驶帆船场景",
    "Google’s sailboat case notes"
  ],
  "gemini-optics": [
    "making",
    "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-builders-projects/#:~:text=Build%20a%2019th",
    "Google 案例：19 世纪光学实验室",
    "Google’s optics-lab case notes"
  ],
  "voxel-collision": [
    "related",
    "https://developer.playcanvas.com/user-manual/supersplat/studio/collision/",
    "SuperSplat 官方碰撞制作文档",
    "Official SuperSplat collision guide"
  ],
  "memory-orb": [
    "related",
    "https://github.com/xibihe/walk-into-memory",
    "开源底座与复现说明；不是完整原项目教程",
    "Open-source rendering base, not the full project tutorial"
  ],
  "pico-infinite-inside": [
    "making",
    "https://luigitowers.com/HTML/games/work/infinite.html",
    "项目程序员解释空间切换、导航及谜题系统",
    "Project programmer on the transition, traversal and puzzle systems"
  ],
  "pico-story-pico": [
    "related",
    "https://story.app/prostory/",
    "同平台的空间场景编辑资料；不是该演示的制作复盘",
    "Authoring guide for the same platform, not a making-of for this demo"
  ],
  "apple-mayday-front-row": [
    "making",
    "https://www.bin-music.com.tw/news/2577",
    "相信音乐发布的制作规格与舞台视点说明",
    "Producer’s capture details and stage viewpoints"
  ],
  "seedance-nel": [
    "making",
    "https://voicesofvr.com/1826-nel-blu-is-an-interactive-story-that-blends-space-exploration-with-childhood-nostalgia/",
    "创作访谈",
    "Creator interview"
  ],
  "seedance-bono": [
    "making",
    "https://www.youtube.com/watch?v=1g1PaFROr8w",
    "AWE 主创幕后讨论",
    "AWE panel with the creative team"
  ],
  "seedance-clouds": [
    "making",
    "https://www.kff.tw/en/content/xrIndustryevent10254",
    "导演现场拆解改编与空间设计",
    "Director’s talk on the adaptation and spatial design"
  ],
  "seedance-goodbye": [
    "making",
    "https://voicesofvr.com/1782-a-long-goodbye-wins-3rd-place-prize-at-venice-immersive-with-emotionally-moving-story-on-dementia-and-spatial-grammar-innovations/",
    "主创访谈：空间叙事与互动",
    "Creator interview on spatial storytelling and interaction"
  ],
  "seedance-exploding": [
    "making",
    "https://atlasv.io/project/the-exploding-girl-vr/",
    "制作方发布与导演创作手记",
    "Producer’s project page with the directors’ notes"
  ],
  "seedance-greatescape": [
    "making",
    "https://voicesofvr.com/1757-embody-a-geranium-in-immersive-comedy-about-boredom-in-the-great-escape/",
    "导演 Joren Vandenbroucke 访谈",
    "Interview with director Joren Vandenbroucke"
  ],
  "seedance-goliath": [
    "making",
    "https://developers.meta.com/vr/blog/-learning-to-play-with-reality-launch-pad-2021-takes-a-lesson-from-goliath/",
    "项目团队访谈与经验",
    "Developer interview and lessons from the project"
  ],
  "nikola-ai-warning": [
    "reading",
    "https://nikolajurkovic.substack.com/p/a-warning-about-ai-to-my-loved-ones",
    "作者原文（观点文章）",
    "Author’s original essay"
  ],
  "metr-capability-q4-2026": [
    "reading",
    "https://metr.org/blog/2026-11-20-q4-2026-capability-update/",
    "METR 研究原文",
    "METR original research"
  ],
  "instadocs-ai-gone-wild": [
    "reading",
    "https://huggingface.co/blog/security-incident-july-2026",
    "片中相关事件的机构公告；非纪录片幕后",
    "Disclosure for the incident discussed, not a film making-of"
  ],
  "international-ai-safety-report-2026": [
    "reading",
    "https://internationalaisafetyreport.org/publication/2026-report-executive-summary",
    "报告执行摘要",
    "Report executive summary"
  ],
  "anthropic-agentic-misalignment": [
    "reading",
    "https://www.anthropic.com/research/agentic-misalignment",
    "Anthropic 研究原文",
    "Anthropic original research"
  ],
  "serpents-sun": [
    "making",
    "https://x.com/Izkimar/status/2128269208916025589",
    "作者长文：怎么把一个区做好，再扩展成整个世界",
    "Creator’s walkthrough: use one polished area to seed the larger world"
  ],
  "stefan-metahuman-photo": [
    "making",
    "https://opendrama.ai/create/wiki/photo-to-rigged-metahuman-claude-meshy-blender-mcp",
    "同一案例的 Meshy → Blender → MetaHuman 流程整理",
    "Workflow notes on this exact Meshy → Blender → MetaHuman project"
  ],
  "gta-cursed-trailer": [
    "making",
    "https://x.com/thedorbrothers/status/2123170931321307605",
    "作者讲自动化生成、后期与人工剪辑的分工",
    "Creator explains automation versus hands-on editing"
  ],
  "what-the-water-keeps": [
    "making",
    "https://www.shipfoundary.com/discover/what-the-water-keeps/#:~:text=Creator%20replies%20credit",
    "制作线索：作者回复中的工具与分工；不是完整教程",
    "Build evidence from creator replies, not a full step-by-step guide"
  ],
  "cloud-pass": [
    "tutorial",
    "https://github.com/MengTo/Skills/tree/main/agent-skills/3d/endless-riding-parallax",
    "作者公布的路面循环和视差实现",
    "Creator’s guide to looping road segments and parallax"
  ],
  "saltmere": [
    "tutorial",
    "https://github.com/MengTo/Skills/tree/main/agent-skills/3d/interactive-topography",
    "作者公开的互动地形实现；其他技术见卡片详情",
    "Creator’s interactive terrain guide; additional techniques in case details"
  ],
  "opus-creates": [
    "making",
    "https://hermes-ai.net/ai-models/claude-opus-5-6/case/2125766502985224495/",
    "第三方整理原帖中的渲染器、程序化画面与合成音频；未核实模型版本",
    "A source-based account of the custom renderer and procedural animation; model version unverified"
  ]
};
  Object.assign(entries,{"astra-still":["making","https://x.com/jankrom123/status/2138474705061310571","作者原帖詳述自建引擎與局部時間邏輯；沒有公開可核實原提示詞或完整源碼。","Creator explains engine and local time mechanics, not a complete tutorial or original prompt."],"astra-weightless":["making","https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better","官方作者製作復盤及公開起始提示詞，列明音效反覆生成與搭建方式。","Official creator walkthrough, with published starter prompt and iterative sound design."],"astra-swingverse":["code","https://github.com/earthtojake/swingverse","MIT 源碼與作者對話式迭代復盤（非初始提示）。","MIT source and creator’s iterative build account, not the original prompt."],"astra63-wingsuit-audio-game":["making","https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better","作者原始聲音需求、雨聲/雷聲/呼吸分軌、閃電與雷聲半秒間隔及聽覺敘事的實際復盤；直接試玩 https://razorline.openai.chatgpt.site/ 。","Author’s source sound brief, separated rain/thunder/breathing, thunder half a second after lightning, and narrative sound iteration. Play https://razorline.openai.chatgpt.site/."],"claude-shadeland":["code","https://github.com/xikhar/shadeland","原作者 MIT 开源工程、README、可直接运行说明；非逐步视频教程。","Creator MIT source, README and running instructions, not a step-by-step video."],"claude-cookie-vacuum":["making","https://www.reddit.com/r/ClaudeGameDev/comments/1yystm1/i_made_a_3d_browser_game_with_claude_opus_56/","作者技术简述（明确 Opus 5.6），并在回帖给出 X 和试玩链接；非完整教程。","Creator’s partial workflow identifies Opus 5.6 and provides the X post and artifact link; not a full tutorial."],"claude-kurogane":["making","https://x.com/constechDev/status/2136985925544751492","作者首发解释不同操作机制；制作步骤与原始提示词未公开核实。","Creator launch post explains mechanics; no verified full workflow or original prompt."],"claude-wrong-way-chicken":["related","https://tympanus.net/codrops/discover/wrong-way-chicken/","同作品独立机制拆解，包含鸡模型改造、车流和碰撞；不是原作者制作教程。","Independent same-work mechanics analysis (hen rig, traffic, collision), not the creator’s tutorial."],"claude-midnight-mouse":["code","https://github.com/souranyp-stack/midnight-mouse","同作品原作者源码和 README。","Original creator source and README for this game."],"claude-tiny-parents":["missing",null,"暂无核实的制作教程或原始提示词。","No verified production guide or original prompt."],"gemini-carbon-tide-wind":["making","https://x.com/doe_naps/status/2138168978044596437","作者自述一次生成了五章、分格、对白气泡、译注和分镜指示，录屏展示阅读界面。学习用世界规则推动连续叙事；未核实完整原词、源码或可公开阅读版本。 2027-01-02 核查第三方原帖快照：1,112 曝光（非视频播放量），14 赞。","The creator reports one-shot generation of five chapters, panels, dialogue bubbles, translation notes and scene direction. Study how one world rule drives serial storytelling. No verified full prompt, source code or public reading link. Third-party X snapshot Jan 2, 2027: 1,112 post exposures (not video plays), 14 likes."],"gemini-helium-hydrogen-forest":["making","https://x.com/doe_naps/status/2137915427263217897","作者称 Helium 版更多树木、灯笼、萤火虫和道具，而 Hydrogen 版留下开放场地与一棵主树。比较视觉密度、空间焦点和道具分布；同题个案并非严格基准。未核原词或可玩版本。 2027-01-02 核查第三方原帖快照：1,156 曝光（非视频播放量），35 赞。","The creator reports Helium adding trees, lanterns, fireflies and props, while Hydrogen chose an open clearing and a hero tree. Compare density, focal composition and prop distribution; one example is not a formal benchmark. No verified prompt or playable release. Third-party X snapshot Jan 2, 2027: 1,156 post exposures (not video plays), 35 likes."],"gemini-helium-piranesi":["making","https://x.com/emollick/status/2133973655617150994","作者自述把数月前做的虚构游戏录像作为输入，Helium 一次生成可玩版本；Google 12月22日转发确认。公开游戏入口HTTP200并返回正确标题，未完成交互实测；原视频是视觉输入而非已公开可复制完整提示词。学习用动态影像表达空间与玩法。 2027-01-02 核查第三方原帖快照：73,896 曝光（非视频播放量），472 赞。","The creator says Helium turned an earlier concept video into a playable game in one pass; Google highlighted it on 22 Dec. Public URL returned HTTP 200 and the expected title; interaction not independently tested. The video is the input, not a verified copyable full prompt. Study communicating spatial rules through moving imagery. Third-party X snapshot Jan 2, 2027: 73,896 post exposures (not video plays), 472 likes."],"gemini-helium-submerged-library":["missing",null,"Google 12月22日官方转发称这是 Helium 制作的交互3D世界；作者原帖有约58秒录屏。封面显示环境控制界面、水面与拱廊。学习用空间光影和反射构建氛围；未核实独立试玩、源码、原词或完整制作教程。 2027-01-02 核查第三方原帖快照：27,528 曝光（非视频播放量），55 赞。","Google’s 22 Dec roundup describes it as an interactive 3D world made with Helium; the original has a roughly 58-second recording. Study atmosphere through architecture, reflections and light. No verified playable URL, code, original prompt or full tutorial. Third-party X snapshot Jan 2, 2027: 27,528 post exposures (not video plays), 55 likes."],"gemini-helium-cycling-comparison":["making","https://x.com/AI_Screening/status/2133958893814562972","Google 12月22日转发确认相同3D骑行提示词，作者原帖认为 Helium 表现更佳；封面可直接比较骑行者动作、地形光影及轮廓。非标准基准，未核原词、工程或可玩版本。 2027-01-02 核查第三方原帖快照：69,818 曝光（非视频播放量），820 赞。","Google confirms a shared 3D cycling brief in its 22 Dec roundup; the creator preferred Helium. Compare rider motion, terrain lighting and silhouettes. Not a standardized benchmark; no verified full prompt, project or playable build. Third-party X snapshot Jan 2, 2027: 69,818 post exposures (not video plays), 820 likes."],"gemini-helium-io-adventure":["making","https://x.com/codercatdev/status/2133984156153532584","作者自述早期获准使用 Helium、十分钟完成重建，Google 12月22日转发。原帖86秒录屏可见交互入口；适合研究数字会场的导航与提示设计。时间为作者自报，未核可玩入口、源码或完整原词。 2027-01-02 核查第三方原帖快照：24,481 曝光（非视频播放量），3 赞。","The creator reports early Helium access and a ten-minute rebuild, highlighted by Google on 22 Dec. The 86-second recording shows the interaction entry. Study virtual event navigation and onboarding. Timing is self-reported; no verified live build, code or full prompt. Third-party X snapshot Jan 2, 2027: 24,481 post exposures (not video plays), 3 likes."],"gsplat-hanabi-2027":["code","https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite/tree/main/examples/examples/hanabi","作者公開煙花示例源碼，可分解粒子動畫及發射序列。無公開原提示詞。","The official example code exposes particle animation and launch sequences; no original prompt published."],"gsplat-storm-meadow":["code","https://github.com/WilliamLiu-1997/Gaussian-Splat-Lite/tree/main/examples/examples/storm-meadow","作者原始源碼分為 terrain、wind、gusts、dust 等；靈感來自 Luis Bizarro 的 Meadow。無公開原提示詞。","Original source is modular (terrain, wind, gusts and dust); inspired by Luis Bizarro’s Meadow. No original prompt disclosed."],"gsplat-afterfield":["code","https://github.com/Sixxxb/Afterfield#how-it-works","MIT 源碼、技術流程、建置及測試指標均公開，需具 LiDAR 的 iPhone。","MIT source, technical pipeline, build instructions and benchmark logs are public; requires a LiDAR-equipped iPhone."],"gsplat-viz-engine-56":["reading","https://documentation.vizrt.com/viz-engine-guide/5.6/New_in_Viz_Engine.html","官方 5.6 文檔與示例，已公布可用的付費授權功能；無公開原提示詞。","Official 5.6 documentation and demo; available as licensed feature. No original prompt disclosed."],"gsplat-out-of-the-ashes":["reading","https://news.asu.edu/20260727-arts-humanities-and-education-asu-professors-documentary-la-fires-debut-venice-film","製作院校公開採集及敘事方法；全片未公開網頁播放，GIFF 有官方預告。無公開原提示詞。","Producing university describes the capture and storytelling methods; GIFF trailer is available, not a freely playable full film. No original prompt published."],"gsplat-palette-editing":["code","https://cragl.cs.gmu.edu/palettegaussian/","作者公開操作演示、GUI、訓練源碼與樣本。適合研究場景整體美術調色，不等於物理重光照。","Authors offer a video demonstration, GUI, training code and sample data. Useful for art direction rather than physically based relighting."],"xr-book-of-distance":["making","https://www.randallokita.com/the-book-of-distance-media-info","导演访谈和带解说流程；作者亲自采集祖父角色动作。重制增加动作自然度与互动流畅性。","Creator interview and narrated walkthrough: the director performed motion capture; the rebuild refines motion and interaction."],"xr-blur":["making","https://phi.ca/en/antenna/in-conversation-with-the-blur-team/","2026-06-20团队对谈，讨论剧场、动作捕捉、世界构建与叙事。","June 20 2026 team discussion: theatre, motion capture, world-building and storytelling."],"xr-project-hail-mary":["related","https://app.pressengine.net/newsdesk/futurefriendsgames/stories/project-hail-mary-journey-among-the-stars-launches-next-week-on-pico-quest-3-android-xr","发行方访谈/预告资料中另有飞船重建的深入视频，非逐步制作教程。","Publisher announcement links an in-depth spacecraft recreation video; not a step-by-step tutorial."],"xr-lost-glasses":["missing",null,"未找到同作品制作复盘，不把商店当教程。","No verified project making-of; store is not a tutorial."],"xr-ageharide":["missing",null,"未核实同作品制作复盘；不把品牌主页当教程。","No verified making-of; not a tutorial."],"xr-underwater-tale":["missing",null,"未找到同作品制作复盘。关注交互密度低却保留观众自主节奏的设计。","Making-of not verified. Study how low interaction density preserves viewer-controlled pacing."],"safety-anthropic-agentic-backdoors":["reading","https://safeguards.anthropic.com/2026/agentic-backdoors/","研究论文及防护建议；对制作流程尤其要核对工具调用、限定权限。","Research and defensive recommendations; restrict agent permissions and check actions."],"safety-metr-agent-adversaries":["reading","https://metr.org/notes/2026-12-11-agents-vs-adversaries/","原作者初步研究笔记；注意环境与各模型条件不同。","Preliminary researcher notes; conditions and models differ across experiments."],"safety-aisi-monitorability":["reading","https://www.aisi.gov.uk/blog/how-ai-systems-are-becoming-harder-to-monitor","原文图表及论文；正文披露的是多模型趋势而非确定预测。","Original article and research paper; reports trends, not a prediction."],"safety-aisi-best-practices":["reading","https://www.aisi.gov.uk/blog/towards-safer-frontier-ai-development-our-first-technical-best-practices","原始技术指南；不是安全认证。","Original technical guidance; not a certification."],"safety-aisi-unsanctioned":["reading","https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing","历史补漏：原报告及事后改进；官方栏目注明8月4日发布。","Historical addition: original incident disclosure and mitigation; category index dates it to 4 August."],"safety-aisi-kimi-k31":["reading","https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges","官方评测结果与研究限制；不等于现实风险概率。","Official evaluation results and limitations; not a probability of real-world harm."]});
  Object.assign(entries,{"astra-tokyo-platform":["code","https://github.com/norio/tokyo-platform","作者MIT源码与项目入口；非逐步教程。","Creator MIT source and project entry, not a step-by-step tutorial."]});
  function secureURL(raw){try{const url=new URL(raw);return url.protocol==='https:'?url.href:null;}catch{return null;}}
  function hrefFor(card){
    if(card.dataset.tutorial && secureURL(card.dataset.tutorial))return ['tutorial',card.dataset.tutorial,'',''];
    if(Object.hasOwn(entries,card.dataset.id))return entries[card.dataset.id];
    for(const a of card.querySelectorAll('.process-sources a, .links a')){
      const t=a.textContent.trim(), url=secureURL(a.getAttribute('href'));
      if(!url)continue;
      if(/^(?:相关|相邻)教程|^Related (?:tutorial|guide)/i.test(t))return ['related',url,t,t];
      if(/官方教程|作者教程|制作教程|official tutorial|creator tutorial/i.test(t))return ['tutorial',url,t,t];
      if(/作者制作复盘|制作拆解|团队制作说明|creator.s making.of|developer walkthrough/i.test(t))return ['making',url,t,t];
    }
    return ['missing'];
  }
  for(const card of document.querySelectorAll('.catalog-grid > .card')){
    const meta=card.querySelector('.meta');if(!meta||card.querySelector('.case-tutorial'))continue;
    let footer=meta.querySelector('.case-footer');
    if(!footer){footer=document.createElement('div');footer.className='case-footer case-tutorial-footer';meta.append(footer);}
    const [kind,raw,zhnote,ennote]=hrefFor(card);
    const url=secureURL(raw), [zh,en]=labels[url?kind:'missing'];
    const control=document.createElement(url?'a':'button');
    control.className='case-tutorial';control.dataset.tutorialKind=url?kind:'missing';
    if(url){
      control.href=url;control.target='_blank';control.rel='noopener noreferrer';
      if(zhnote||ennote)control.title=zhnote===ennote?zhnote:[zhnote,ennote].filter(Boolean).join(' / ');
    }else{control.type='button';control.disabled=true;}
    for(const [lang,label] of [['zh',zh],['en',en]]){
      const s=document.createElement('span');s.className='edition-'+lang;s.lang=lang;s.textContent=label;control.append(s);
    }
    const primary=url && [...footer.querySelectorAll('a.case-primary')].find(a=>a.href===url);
    if(primary)primary.replaceWith(control);
    else footer.insertBefore(control,footer.querySelector('.card-progress'));
  }
})();
