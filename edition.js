(() => {
  'use strict';
  const translations=window.learningTranslations || {};
  const metrics=window.learningMetrics || {};
  const root=document.documentElement;
  const panels=[...document.querySelectorAll('.topic')];
  if (!panels.length) return;
  const names={
    'ai-safety':['AI Safety','Explore AI safety through documentaries, real incidents and original research. Distinguish first-hand disclosures, controlled experiments and personal views.'],
    claude:['Claude Projects','How creators use Claude in short films, practical workflows and explorable 3D worlds.'],
    gemini:['Gemini Projects','Explore worlds, play games, and watch films made with Gemini. Independent and Google projects appear together, newest first.'],
    openai:['OpenAI Projects','Independent projects and OpenAI showcases, with original demos and production resources.'],
    gsplat:['Gaussian Splatting','Scan real places, build virtual worlds, and explore 3D imagery from the inside.'],
    pico:['PICO Space Pro · Vibe Lab','Spatial apps and interactive storytelling. Vibe Lab releases, PICO Store projects and prototypes are labeled separately.'],
    seedance:['Seedance Space · Immersive Cinema','Headset films and performances that have screened or been released. Flat previews are not the immersive editions.']
  };
  const textItems=[];
  const texts={};
  const zh='zh-Hans';
  const clean=(val)=>typeof val==='string'?val.trim():'';
  function bilingual(node,en) {
    if(!node||!en||node.textContent.trim()===en.trim()) return;
    const old=document.createElement('span');old.className='edition-zh';old.lang=zh;
    while(node.firstChild) old.append(node.firstChild);
    const next=document.createElement('span');next.className='edition-en';next.lang='en';next.textContent=en;
    node.append(old,next);
  }
  function dynamic(node,zhText,enText) {
    if(node) textItems.push({node,zhText,enText});
  }
  function englishLink(a) {
    const s=a.textContent.trim();
    if (!/[\u3400-\u9fff]/.test(s)) return s;
    if(s==='作者原文') return 'Read the original';
    const opts=[
      [/资料|来源|项目原图/, 'Source'],[/首发|原帖|发帖|公告|发布帖/, 'Original post'],
      [/访谈|对谈/,'Interview'],[/论文/,'Paper'],[/幕后|花絮|制作过程|制作说明/,'Making of'],
      [/教程|工作流|分步|步骤|教学/,'Tutorial'],[/试玩|演示|实机/,'Demo'],
      [/正片|成片/,'Watch'],[/预告/,'Trailer'],[/下载/,'Download'],
      [/开源|仓库|源码/,'Source code'],[/官网|作品页|项目页/,'Project site'],[/原图/,'Original image'],[/技能/,'Skill']
    ];
    return opts.find(([r])=>r.test(s))?.[1] || 'Reference';
  }
  function packedMetric(id) {
    const v=metrics[id];
    if(!v || !/^https?:\/\//.test(v.source)) return null;
    const n={};
    for(const k of ['likes','comments','shares','upvotes','stars','views']) if(Number.isSafeInteger(v[k]) && v[k]>=0) n[k]=v[k];
    const interact=['likes','comments','shares','upvotes','stars'];
    const measured=interact.some(k=>Object.hasOwn(n,k));
    if(!measured && !Object.hasOwn(n,'views')) return null;
    return {source:v.source,date:v.date, platform:v.platform, n, group:measured?2:1, points:measured?interact.reduce((s,k)=>s+(n[k]||0),0):n.views, views:n.views||0};
  }
  const labels={likes:['赞','likes'],comments:['评论','comments'],shares:['转发','shares'],upvotes:['赞同','upvotes'],stars:['星标','stars'],views:['播放','views']};
  const sectionData=[];
  const byRelease=window.learningByRelease;
  // Resource-backed editorial fallback, not a fabricated engagement score.
  function studyEvidence(card) {
    const names=[...card.querySelectorAll('.links a[href]')].map(a=>a.textContent.trim());
    const complete=names.some(n=>/头显正片|完整体验|试玩|正片|成片|在线体验|体验成品|play the game|watch the film/i.test(n));
    const reusable=names.some(n=>/教程|工作流|源码|仓库|开源|制作拆解|幕后|制作过程|制作说明|访谈|tutorial|workflow|making of|source code|interview/i.test(n));
    const source=names.some(n=>/官方|原帖|原文|原始|官网|作者|项目页|作品页|official|creator/i.test(n));
    return Number(complete)*4 + Number(reusable)*2 + Number(source);
  }
  bilingual(document.querySelector('.brand > span'),'AI Creative Learning');
  bilingual(document.querySelector('[data-tab="gsplat"]'),'Gaussian Splatting');
  bilingual(document.querySelector('[data-tab="ai-safety"]'),'AI Safety');
  dynamic(document.querySelector('.skip-link'),'跳到内容','Skip to content');
  dynamic(document.querySelector('.backup-tools > summary'),'本机学习记录与备份','Local learning history and backup');
  const helper=document.querySelector('.backup-tools > p');
  dynamic(helper,helper?.textContent,'Study progress stays in this browser. Older backup files are supported.');
  dynamic(document.querySelector('#export-study'),'导出备份','Export backup');
  const importLabel=document.querySelector('.import-button');
  if(importLabel?.firstChild?.nodeType===3) {
    const original=importLabel.firstChild;
    const span=document.createElement('span');
    span.textContent=original.textContent;original.replaceWith(span);
    dynamic(span,'导入备份','Import backup');
  }
  for(const panel of panels) {
    const [title,desc]=names[panel.id]||['',''];
    const h=panel.querySelector('h1');h.classList.add('title-with-edition');bilingual(h,title);
    bilingual(panel.querySelector('.topic-description'),desc);
    dynamic(panel.querySelector('.topic-notes > summary'),'收录标准与更新记录','Selection notes and update history (Chinese)');
    dynamic(panel.querySelector('.empty-state'),'没有找到符合条件的项目。','No matching projects.');
    if(panel.id==='ai-safety') dynamic(panel.querySelector('.empty-state'),'没有找到符合条件的资料。','No matching resources.');
    const search=panel.querySelector('[data-search]'), count=panel.querySelector('[data-count]'), grid=panel.querySelector('.catalog-grid');
    const cards=[...grid.querySelectorAll('.card')];
    const info=[];
    cards.forEach((card,order)=>{
      const t=translations[card.dataset.id],meta=card.querySelector('.meta'),study=studyEvidence(card);
      if(meta && !meta.querySelector('.when') && card.dataset.datePrecision==='unknown'){
        const date=document.createElement('p');date.className='when';date.textContent='发布日期待核实';
        meta.querySelector('.by, h2')?.after(date);
      }
      if(t && meta){
        bilingual(meta.querySelector('h2'),clean(t.title));
        for(const p of [...meta.children].filter(n=>n.tagName==='P'&&!n.matches('.links,.by,.when') && !(t.badge && n.matches('.badge')))) p.classList.add('edition-zh');
        if(t.badge) bilingual(meta.querySelector('.badge'),t.badge);
        const summary=document.createElement('p');
        summary.className='edition-en summary-en';summary.lang='en';summary.textContent=clean(t.summary);
        const anchor=[...meta.children].find(n=>n.matches('details,.links,.card-progress'));
        meta.insertBefore(summary,anchor||null);
        for(const link of card.querySelectorAll('.links a')) {
          if(link.querySelector('.edition-en')) continue;
          const en=englishLink(link);
          if(en!==link.textContent.trim()) bilingual(link,en);
        }
        const date=meta.querySelector('.when'), published=card.dataset.published;
        if(date) {
          const old=date.textContent.trim();
          const dateTags=[...new Set(old.match(/\d{4}-\d{2}-\d{2}/g)||[])];
          const en=dateTags.length>1 ? dateTags.join(' · Updated ')
            : dateTags[0] || published || (/未知|待核实|未确认/.test(old)?'Publication date unverified':'');
          if(en) bilingual(date,en);
        }
        const caption=card.querySelector('figcaption');
        if(caption && !caption.querySelector('.edition-en') && /[\u3400-\u9fff]/.test(caption.textContent)){
          const en=/非实拍|概念/.test(caption.textContent)?'Concept illustration (not captured footage)'
          :/官方/.test(caption.textContent)?'Official artwork or footage (see source)'
          :/作者|原帖/.test(caption.textContent)?'Creator artwork or footage (see source)':'Image credit in Chinese';
          bilingual(caption,en);
        }
        for(const d of card.querySelectorAll('details.more > summary')) if(!d.querySelector('.edition-en')) dynamic(d,d.textContent,'Production notes and sources (Chinese)');
      }
      const m=packedMetric(card.dataset.id);
      const indicator=document.createElement('div');indicator.hidden=true;indicator.className='attention';
      const summary=document.createElement('span');
      indicator.append(summary);
      if(m) {
        const source=document.createElement('a');
        source.href=m.source;source.target='_blank';source.rel='noopener noreferrer';
        indicator.append(source);
        dynamic(source,m.date ? '来源 · '+m.date : '来源',m.date ? 'Source · '+m.date : 'Source');
      }
      (meta||card).append(indicator);
      info.push({card,m,order,study,indicator,summary});
    });
    sectionData.push({panel,search,count,grid,info,note:panel.querySelector('.rank-note')});
    // Localized summaries are present before the first search interaction.
  }
  let language='zh', sort='latest';
  function copy(zhText,enText){return language==='en'?enText:language==='bi'?zhText+' / '+enText:zhText;}
  const format=()=>new Intl.NumberFormat(language==='en'?'en':'zh-CN');
  function syncURL(){
    const u=new URL(location.href);
    if(language==='zh') u.searchParams.delete('lang'); else u.searchParams.set('lang',language);
    if(sort==='latest') u.searchParams.delete('sort');else u.searchParams.set('sort',sort);
    history.replaceState(null,'',u);
  }
  function apply(reorder) {
    root.dataset.edition=language;root.lang=language==='en'?'en':zh;
    for(const {node,zhText,enText} of textItems) node.textContent=language==='en'?enText:zhText;
    for(const b of document.querySelectorAll('[data-language]')) b.setAttribute('aria-pressed',String(b.dataset.language===language));
    const fundingLink=document.querySelector('[data-funding-link]');
    if(fundingLink){
      const dest=new URL(fundingLink.href);
      if(language==='zh')dest.searchParams.delete('lang');else dest.searchParams.set('lang',language);
      if(sort==='oldest'||sort==='popular')dest.searchParams.set('sort',sort);else dest.searchParams.delete('sort');
      fundingLink.href=dest.href;
    }
    const f=format();
    for(const {panel,search,count,grid,info,note} of sectionData) {
      search.placeholder=copy('搜作品、作者或工具','Search projects, creators or tools');
      search.setAttribute('aria-label',copy('搜索本栏案例','Search this section'));
      for(const b of panel.querySelectorAll('[data-order]')) {
        b.setAttribute('aria-pressed',String(b.dataset.order===sort));
        const orderLabels={latest:['最新','Newest'],oldest:['最早','Oldest'],popular:['综合最佳','Best overall'],views:['最多观看','Most viewed']};
        b.textContent=copy(...orderLabels[b.dataset.order]);
      }
      const items=panel.querySelector('[data-latest]');
      items.textContent=items.getAttribute('aria-pressed')==='true' ? copy('显示全部','Show all') : copy('本轮新增','New this round');
      if(reorder){
        const list=[...info].sort((a,b)=>{
          const latest=byRelease(a.card,b.card)||a.order-b.order;
          if(sort==='latest')return latest;
          if(sort==='oldest')return byRelease(a.card,b.card,true)||a.order-b.order;
          if(sort==='views'){
            const av=a.m?.n.views ?? -1, bv=b.m?.n.views ?? -1;
            return bv-av || latest;
          }
          return (b.m?.group||0)-(a.m?.group||0)||(b.m?.points||0)-(a.m?.points||0)||(b.m?.views||0)-(a.m?.views||0)||b.study-a.study||latest;
        });
        for(const entry of list) grid.append(entry.card);
      }
      const seen=info.filter(x=>!x.card.hidden).length;
      const q=seen===info.length?String(seen):seen+' / '+info.length;
      const isSafety=panel.id==='ai-safety';
      count.textContent=isSafety ? copy(q+' 条资料',q+' resources') : copy(q+' 个项目',q+' projects');
      if(isSafety) search.placeholder=copy('搜片名、文章或作者','Search films, articles or authors');
      const known=info.filter(x=>sort==='views'?x.m && x.m.n.views!==undefined:!!x.m).length;
      const chronological=sort==='latest'||sort==='oldest';
      note.hidden=false;
      note.textContent=chronological
        ? copy('按原始发布日期'+(sort==='oldest'?'从早到晚':'从新到旧')+'排；日期未核实的资料放最后。','Sorted by original publication date, '+(sort==='oldest'?'oldest':'newest')+' first. Unverified dates come last.')
        : sort==='views'
          ? known
            ? copy('按公开观看或原帖浏览量排序。X 浏览不等于视频播放；没有数据的按日期排在后面。','Sorted by public views or post impressions. X counts are not video plays. Undocumented counts follow by date.')
            : copy('这栏暂无可核实观看量，按日期排列。','No verified view counts in this section. Ordered by date.')
          : known
            ? copy('先按公开互动量，再列仅有观看量的项目。没有热度数据的按正片或试玩、教程或制作资料、原始出处排序，不冒充热度。','Public interactions first, then views-only results. Unranked cases follow by full work/playable access, production resources and original sources.')
            : copy('这栏暂无可核实热度，按学习资料排序：先看有正片或可试玩的，再看教程、幕后及原始出处。','No verified popularity figures in this section. Full works and playable demos first, then tutorials, production notes and original sources.');
      for(const entry of info){
        entry.indicator.hidden=chronological;
        entry.summary.textContent=entry.m?Object.entries(entry.m.n).map(([k,n])=>f.format(n)+' '+(k==='views' && (entry.m.platform==='x' || /^https?:\/\/(?:www\.)?(?:x|twitter)\.com/.test(entry.m.source)) ? (language==='en'?'post views':'帖文浏览') : labels[k][language==='en'?1:0])).join(' · '):copy('暂无可核实数据','No verified data');
        const b=entry.card.querySelector('.study-button');
        if(b){
          const done=b.getAttribute('aria-pressed')==='true';
          b.textContent=done?copy('✓ 已学','✓ Learned'):copy('标为已学','Mark learned');
          if(language==='en') b.setAttribute('aria-label',(done?'Unmark learned: ':'Mark learned: ')+(translations[entry.card.dataset.id]?.title||'project'));
        }
      }
    }
    const active=panels.find(x=>!x.hidden);
    if(active) document.title=(language==='en'?names[active.id][0]:(active.querySelector('h1 .edition-zh')||active.querySelector('h1')).textContent)+(language==='en'?' · AI Creative Learning':' · AI 影像学习');
  }
  function stateFromURL(){
    const q=new URLSearchParams(location.search);
    language=['en','bi'].includes(q.get('lang'))?q.get('lang'):'zh';
    sort=['oldest','popular','views'].includes(q.get('sort')) ? q.get('sort') : 'latest';
  }
  stateFromURL();apply(true);
  for(const b of document.querySelectorAll('[data-language]')) b.addEventListener('click',()=>{language=b.dataset.language;syncURL();apply(false);});
  for(const b of document.querySelectorAll('[data-order]')) b.addEventListener('click',()=>{
    sort=b.dataset.order;syncURL();apply(true);
  });
  for(const x of sectionData){
    x.search.addEventListener('input',()=>apply(false));
    x.panel.querySelector('[data-latest]').addEventListener('click',()=>apply(false));
    x.grid.addEventListener('click', e=>{if(e.target.closest('.study-button')) apply(false);});
  }
  document.addEventListener('catalog:tab',()=>apply(false));
  window.addEventListener('popstate',()=>{stateFromURL();apply(true);});
})();
