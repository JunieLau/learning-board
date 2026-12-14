// Card-level tutorial destinations. A bare project or video link is not a tutorial.
(() => {
  const labels={"tutorial":["教程","Tutorial"],"making":["制作过程","Making-of"],"code":["源码与说明","Source & notes"],"notes":["提示词来源","Prompt source"],"related":["相关教程","Related guide"],"reading":["研究资料","Research"],"replica":["复做拆解","Recreation"],"missing":["暂无教程","No guide yet"]};
  const entries={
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
  "astra63-sutro-baths": [
    "notes",
    "https://www.tripo3d.ai/3d-prompts/sutro-baths-4k-flythrough",
    "浴场复原提示词资料页；不视为作者完整复盘",
    "Published prompt reference, not the creator’s complete workflow"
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
  "splat-walk": [
    "related",
    "https://www.youtube.com/watch?v=4k7oZA1oZlw",
    "Michael Rubloff 的类似效果复现教程；非原开发者制作复盘",
    "Michael Rubloff’s walkthrough for a similar effect, not the original making-of"
  ],
  "wascape": [
    "making",
    "https://www.wascape.com/devlog",
    "开发者技术日志",
    "Developer’s technical blog"
  ],
  "voxel-collision": [
    "related",
    "https://developer.playcanvas.com/user-manual/supersplat/studio/collision/",
    "SuperSplat 官方碰撞制作文档",
    "Official SuperSplat collision guide"
  ],
  "supersplat-24m": [
    "code",
    "https://github.com/playcanvas/supersplat",
    "官方仓库与上手说明",
    "Official repository and setup"
  ],
  "memory-orb": [
    "related",
    "https://github.com/xibihe/walk-into-memory",
    "开源底座与复现说明；不是完整原项目教程",
    "Open-source rendering base, not the full project tutorial"
  ],
  "pico-alice-garden": [
    "making",
    "https://ringhyacinth.github.io/hyacinth.im-site/alice-garden-pico/",
    "创作方早期提案与原型",
    "Creator’s early proposal and prototypes"
  ],
  "pico-vibelab-workflow": [
    "tutorial",
    "https://developer.picoxr.com/blog/vibelab-ai-workflow/",
    "PICO 官方工作流",
    "PICO’s workflow tutorial"
  ],
  "pico-yume": [
    "making",
    "https://www.youtube.com/watch?v=sRwMlbFAf3Y",
    "YUME 团队工作流分享",
    "YUME team’s workflow talk"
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
  "pico-welcome-space": [
    "tutorial",
    "https://www.youtube.com/watch?v=bj4j3f16fpM",
    "官方教学演示",
    "Official walkthrough"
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
  "seedance-submerged": [
    "tutorial",
    "https://developer.apple.com/videos/play/meet-with-apple/230/",
    "Apple：沉浸式影片拍摄与导演讲解",
    "Apple’s filmmaking session"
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
  ]
};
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
    footer.insertBefore(control,footer.querySelector('.card-progress'));
  }
})();
