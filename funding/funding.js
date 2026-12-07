(()=> {
  'use strict';
  const data=window.fundingSnapshot;
  if (!data?.funding || !data?.studio) return;
  const root=document.documentElement, q=id=>document.getElementById(id);
  const url=new URL(location.href);
  const buy=q('finance-order'), search=q('finance-search'), filter=q('finance-filter'), grid=q('finance-grid');
  const english=['en','bi'].includes(url.searchParams.get('lang'))?url.searchParams.get('lang'):'zh';
  const orderFromURL=()=> {
    const choice=new URL(location.href).searchParams.get('sort');
    return ['popular','oldest'].includes(choice)?choice:'newest';
  };
  buy.value=orderFromURL();
  let language=english, mode=url.hash==='#fbrc-audit'?'fbrc-audit':'deals', wanted=url.searchParams.get('card'), rendered=false;
  const kinds={all:['全部资料','All records'],deck:['融资演示','Pitch decks'],investment:['投资公告','Investment'],filing:['监管披露','Filings'],reference:['跨界参考','References'],china:['中国团队','China'],report:['行业报告','Industry report']};
  const statusLabels={all:['全部核查','All audit records'],funded:['公司融资','Corporate funding'],investors:['仅披露投资方','Investors disclosed'],deck:['公开 Deck','Public deck'],support:['资助、债务或公共支持','Grants, debt or public support'],excluded:['非目标范围','Out of scope'],project:['项目资金','Project financing'],public:['公共资助','Public funding'],debt:['债务与贷款','Debt and loans'],undisclosed:['未披露','Not disclosed'],unverified:['未核实','Unverified'],other:['其他','Other']};
  function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined&&text!==null)e.textContent=text;return e;}
  const copy=(zh,en)=>language==='en'?en:language==='bi'?zh+' / '+en:zh;
  const keep= x=>Array.isArray(x)?x:[];
  function external(s) {
    try{const u=new URL(s); return ['https:','http:'].includes(u.protocol)?u.href:null;}catch(_){return null;}
  }
  function link(s,label,cls){
    const dest=external(s);if(!dest)return null;
    const a=el('a',cls,label);a.href=dest;a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function links(items,cls='links'){
    const row=el('p',cls);
    for(const v of keep(items)){
      const a=link(typeof v==='string'?v:v.url,typeof v==='string'?v:v.label || v.url);
      if(a)row.append(a);
    }
    return row;
  }
  function teaser(value){const s=String(value||'');if(s.length<105)return s;const b=s.slice(0,106),i=Math.max(b.lastIndexOf('。'),b.lastIndexOf('；'));return i>=65?b.slice(0,i+1):b.slice(0,105)+'…';}
  function lines(container,title,copy){if(copy)container.append(el('h3','',title),el('p','',copy));}
  function artwork(title,asset){
    const figure=el('figure'), frame=el('div','finance-heroart'), fallback=el('span','finance-cover-fallback',String(title).split(/[｜|]/)[0]);
    frame.append(fallback);figure.append(frame);
    const credit=el('figcaption','',copy('资料标题 · 非官方封面','Title treatment, not official artwork'));
    if(asset?.url && external(asset.url)){
      const img=el('img');img.src=external(asset.url);img.alt=asset.alt || title;img.loading='lazy';img.decoding='async';
      img.style.objectFit=asset.fit==='cover'?'cover':'contain';
      if(/^#[\da-f]{3,8}$/i.test(asset.bg||''))frame.style.background=asset.bg;
      img.style.opacity='0';
      img.addEventListener('load',()=>{
        img.style.opacity='1';fallback.hidden=true;
        const a=link(asset.href,asset.credit||title,'finance-cover-credit');
        credit.replaceChildren(a||document.createTextNode(asset.credit||title));
      },{once:true});
      frame.append(img);
    }
    figure.append(credit);return figure;
  }
  function buildCase(id,name,asset,key,date,amount,intro,more,sourceLinks,affiliated=[],images=[],typeLabel){
    const card=el('article','card finance-card');card.id=id;
    card.append(artwork(name,asset));
    const meta=el('div','meta');
    meta.append(el('p','badge',key),el('h2','',name));
    if(date)meta.append(el('p','when',date));
    if(amount)meta.append(el('p','finance-money',amount));
    meta.append(el('p','',teaser(intro)));
    const foot=el('div','case-footer');
    const selected=keep(sourceLinks).find(s=>external(s.url));
    if(selected)foot.append(link(selected.url,selected.label||copy('查看来源','View source'),'case-primary'));
    const detail=el('details','case-detail');detail.append(el('summary','',copy('资料详情','Full record')));
    const body=el('div','case-detail-body');lines(body,copy('资料说明','Original research note'),intro);
    lines(body,copy('资料类型','Record type'),typeLabel);
    lines(body,copy('给创作者的启发','Takeaway for creators'),more);
    const list=links(sourceLinks);if(list.childElementCount){body.append(el('h3','',copy('原始资料与出处','Primary sources')),list);}
    if(images.length>1){
      const gallery=el('div','finance-gallery');
      for(const asset of images.slice(1))gallery.append(artwork(asset.name||name,asset));
      body.append(gallery);
    }
    for(const cid of affiliated) {
      if(!data.funding.items.some(i=>i.id===cid))continue;
      const a=el('a','',data.studio.audit.cardTitles?.[cid]||copy('打开融资卡','Funding record'));
      const to=new URL(location.pathname,location.origin);
      to.searchParams.set('card',cid);if(language!=='zh')to.searchParams.set('lang',language);if(buy.value!=='newest')to.searchParams.set('sort',buy.value);to.hash='deals';
      a.href=to.href;
      const div=el('p','links');div.append(a);body.append(div);
    }
    detail.append(body);foot.append(detail);meta.append(foot);card.append(meta);return card;
  }
  function deal(item,covers) {return buildCase(item.id,item.name,covers[item.id],item.tag,item.date,item.amount,item.summary,item.insight,item.links,[],[],item.typeLabel);}
  function auditCard(row,index,related=false){
    const images=keep(row.images);
    return buildCase((row.key||'audit-record-'+index),row.name,images[0],(related?[row.statusLabel,row.origin]:[row.statusLabel,row.group]).filter(Boolean).join(' · '),row.date||row.asOf,row.amount,row.summary,null,row.links,keep(row.cardIds),images);
  }
  function getDate(item) {
    const d=String(item.sortDate||data.funding.overrides?.[item.id]||item.date||'').match(/^((?:19|20)\d{2})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?(?![\d-])/u);
    return d?(+d[1]*10000)+(+d[2]||0)*100+(+d[3]||0):0;
  }
  // Ranking is about evidence, not deal size or invented popularity.
  function quality(row) {
    const refs=keep(row.links).filter(x=>external(x.url));
    const official=refs.some(x=>{
      const host=new URL(x.url).hostname;
      const label=String(x.label||'');
      return /(^|\.)(sec\.gov|hkexnews\.hk|sse\.com\.cn|szse\.cn|edinet-fsa\.go\.jp|cninfo\.com\.cn)$/.test(host)||
        /原始融资 Deck|官方附件|投资笔记|投资公告|公司新闻稿|官方公告|创始人公开信|原始投资简报/.test(label);
    });
    return Number(official)*8 + Math.min(new Set(refs.map(x=>new URL(x.url).hostname)).size,3);
  }
  function compare(a,b){
    if(buy.value==='popular'){
      const q=quality(b)-quality(a);
      if(q)return q;
    }
    const m=getDate(a),n=getDate(b);
    if(!m||!n)return Number(!m)-Number(!n);
    return buy.value==='oldest'?m-n:n-m;
  }
  function options() {
    const old=filter.value;
    const defs=mode==='deals'?kinds:statusLabels;
    const ids=mode==='deals'?[...new Set(data.funding.items.map(x=>x.category))]:[...new Set(data.studio.audit.rows.map(x=>x.status))];
    filter.replaceChildren(...['all',...ids].map(k=>{
      const opt=el('option','',copy(...(defs[k]||[k,k])));opt.value=k;return opt;
    }));
    if([...filter.options].some(o=>o.value===old))filter.value=old;
  }
  function scope() {
    const info=q('finance-info');
    info.hidden=mode!=='fbrc-audit';
    info.replaceChildren();
    if(info.hidden)return;
    const a=data.studio.audit;
    info.append(el('p','',a.title),el('p','',a.intro),el('p','',a.preview));
    if(a.asOf)info.append(el('p','',copy('核查截至 ','Audit as of ')+a.asOf));
    const detail=el('details');detail.append(el('summary','',copy('核查范围与限制','Scope and limitations')),el('p','',a.scopeNote));
    info.append(detail,links(a.sources));
  }
  function render() {
    const words=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches=x=>words.every(term=>JSON.stringify(x).toLowerCase().includes(term));
    const f=filter.value || 'all';const studio=mode==='fbrc-audit';
    const rank=q('finance-rank-note');
    rank.hidden=false;
    rank.textContent=buy.value==='popular'
      ? copy('综合最佳按资料可核查性排序：监管披露、当事方发布或原始文件优先，再看出处完整度；不按融资金额排名。','Best overall prioritizes filings, first-party disclosures and original documents, then source coverage. Deal size does not affect rank.')
      : copy('按公开日期'+(buy.value==='oldest'?'从早到晚':'从新到旧')+'排；未核实日期放最后。','Sorted by public date, '+(buy.value==='oldest'?'oldest':'newest')+' first. Unverified dates come last.');
    q('finance-empty').textContent=copy('没有符合条件的资料。','No matching records.');
    const context=q('finance-context');context.hidden=true;
    const related=q('finance-related');related.hidden=true;
    const relatedGrid=q('finance-related-grid');
    let nodes=[],total=0;
    if(!studio) {
      const items=data.funding.items.filter(x=>(f==='all'||x.category===f)&&matches(x));
      items.sort(compare);
      nodes=items.map(i=>deal(i,data.funding.covers));total=items.length;
      const more=f==='all'?keep(data.funding.related).filter(matches).sort(compare):[];
      related.hidden=!more.length;
      related.querySelector('summary').textContent=copy('报告外补充｜官网地图与延伸核查','Outside the PDF | Map and supplemental research');
      q('finance-related-note').textContent=copy('以下不计入 FBRC 原 PDF 的访谈名单。','These records are not part of the original report interviews.');
      relatedGrid.replaceChildren(...more.map((r,index)=>auditCard(r,index,true)));
      if(words.length&&more.length)related.open=true;
    } else {
      const rows=data.studio.audit.rows.map((r,index)=>({r,index})).filter(({r})=>(f==='all'||f===r.status)&&matches(r));
      const reports=data.studio.items.filter(x=>f==='all'&&matches(x));
      const entries=[...reports.map(r=>({r,report:true})),...rows.filter(x=>!x.r.contextOnly)];
      nodes=entries.sort((a,b)=>compare(a.r,b.r)).map(({r,report,index})=>report?deal(r,data.studio.covers):auditCard(r,index));
      const bg=rows.filter(x=>x.r.contextOnly).sort((a,b)=>compare(a.r,b.r));context.hidden=!bg.length;
      context.querySelector('summary').textContent=copy('原文具名提及 · 非独立访谈','Named in the PDF · not separately interviewed');
      context.querySelector('ul').replaceChildren(...bg.map(({r})=>{
        const li=el('li','',r.name+'（'+r.group+'）：'+r.summary);li.append(links(r.links));return li;
      }));total=rows.filter(({r})=>!r.contextOnly).length+reports.length;
    }
    grid.replaceChildren(...nodes);
    q('finance-count').textContent=copy(total+' 条资料',total+' records');
    q('finance-empty').hidden=total>0||!related.hidden||!context.hidden;
    if (wanted && !rendered) {
      const card=q(wanted);
      if(card) {
        if(related.contains(card))related.open=true;
        const detail=card.querySelector('details');if(detail)detail.open=true;
        requestAnimationFrame(()=>card.scrollIntoView({block:'start'}));
      }
    }
    rendered=true;
  }
  function apply(){
    root.dataset.edition=language;root.lang=language==='en'?'en':'zh-Hans';
    for(const b of document.querySelectorAll('[data-language]'))b.setAttribute('aria-pressed',String(b.dataset.language===language));
    for(const x of document.querySelectorAll('[data-fin-view]')) {
      if(x.dataset.finView===mode)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');
    }
    for(const nav of document.querySelectorAll('.nav-shell > .brand,.section-tabs > a:not([aria-current])')){
      const n=new URL(nav.href);
      if(language==='zh')n.searchParams.delete('lang');else n.searchParams.set('lang',language);
      if(buy.value==='popular'||buy.value==='oldest')n.searchParams.set('sort',buy.value);else n.searchParams.delete('sort');
      nav.href=n.href;
    }
    const b=document.querySelector('.brand > span');
    if(b)b.textContent=language==='en'?'AI Creative Learning':'AI 影像学习';
    search.placeholder=copy('搜公司、投资人或关键词','Search companies, investors or keywords');
    buy.options[0].textContent=copy('最新','Newest');buy.options[1].textContent=copy('综合最佳','Best overall');buy.options[2].textContent=copy('最早','Oldest');
    options();scope();render();
  }
  for(const button of document.querySelectorAll('[data-language]'))button.addEventListener('click',()=>{
    language=button.dataset.language;
    const u=new URL(location.href);
    if(language==='zh')u.searchParams.delete('lang');else u.searchParams.set('lang',language);
    history.replaceState(null,'',u);
    apply();
  });
  for(const a of document.querySelectorAll('[data-fin-view]'))a.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    event.preventDefault();mode=a.dataset.finView;filter.value='all';search.value='';
    const u=new URL(location.href);u.hash=mode;u.searchParams.delete('card');history.pushState(null,'',u);apply();
  });
  window.addEventListener('popstate',()=>{mode=location.hash==='#fbrc-audit'?'fbrc-audit':'deals';buy.value=orderFromURL();filter.value='all';search.value='';apply();});
  buy.addEventListener('change',()=>{
    const u=new URL(location.href);
    if(buy.value==='newest')u.searchParams.delete('sort');else u.searchParams.set('sort',buy.value);
    history.replaceState(null,'',u);apply();
  });
  filter.addEventListener('change',render);search.addEventListener('input',render);
  try {
    apply();
    q('fbrc-audit').hidden=true;
    document.querySelector('.finance-tools').hidden=false;
  } catch (error) {
    console.error('Could not enable funding filters; static records remain available.',error);
  }
})();
