(() => {
  'use strict';
  const models=window.learningModels || {};
  const names={official:['官方资料','Official source'],creator:['作者自述','Creator-reported'],uncertain:['型号存疑','Model unverified'],unspecified:['','']};
  function dual(tag,cls,zh,en){
    const el=document.createElement(tag);el.className=cls;
    for(const [code,text] of [['zh',zh],['en',en]]) {
      const a=document.createElement('span');a.className='edition-'+code;a.lang=code==='en'?'en':'zh-Hans';a.textContent=text;el.append(a);
    }
    return el;
  }
  function extract(nodes) {return nodes.map(n=>n.textContent.trim().replace(/\s+/g,' ')).filter(Boolean).join(' ');}
  function recap(text,isEnglish){
    const cap=isEnglish?154:86;
    if(text.length<=cap) return text;
    const chunk=text.slice(0,cap+1);
    const natural = isEnglish ? [...chunk.matchAll(/[.!?](?:\s|$)/g)].at(-1)?.index
      : Math.max(chunk.lastIndexOf('。'),chunk.lastIndexOf('！'),chunk.lastIndexOf('？'),chunk.lastIndexOf('；'));
    if(natural>=cap*.63) return chunk.slice(0,natural+1).trim();
    const pause = isEnglish ? chunk.lastIndexOf(' ') : Math.max(chunk.lastIndexOf('，'),chunk.lastIndexOf('、'),chunk.lastIndexOf(' '));
    return chunk.slice(0,pause>=cap*.75?pause:cap).replace(/[，、,;； ]+$/,'')+'…';
  }
  function sourcePriority(a) {
    const t=a.textContent.trim();
    if(/完整体验|头显正片|试玩|在线演示|打开演示|成片|正片|Play|Watch|体验成品/i.test(t) && !/提案|新闻/.test(t))return 0;
    if(/官方制作过程|教程|工作流|Making of|Tutorial/.test(t))return 1;
    if(/项目官网|项目页|作者发布|原帖|作品官网|Source/.test(t))return 2;
    return 3;
  }
  const finance=document.querySelector('[data-funding-link]');
  if(finance) {
    const transfer=()=>{ const to=new URL(finance.href);const current=new URL(location.href);for(const name of ['lang','sort']){const value=current.searchParams.get(name);if(value && (name!=='sort'||value==='popular'))to.searchParams.set(name,value);else to.searchParams.delete(name);}finance.href=to; };
    finance.addEventListener('pointerdown',transfer);
    finance.addEventListener('focus',transfer);
    for(const button of document.querySelectorAll('[data-language]'))button.addEventListener('click',transfer);
    transfer();
  }
  for(const card of document.querySelectorAll('.catalog-grid > .card')){
    if(card.closest('.safety-topic'))continue;
    const meta=card.querySelector('.meta'),title=meta?.querySelector('h2');if(!meta||!title)continue;
    const entry=models[card.dataset.id] || {status:'unspecified',label:''};
    const [zh,en]=names[entry.status]||names.unspecified;
    const model=document.createElement('div');model.className='case-model';model.dataset.status=entry.status;
    model.append(dual('span','case-model-label','使用模型','AI model'));
    if(entry.label) {
      const v=document.createElement('span');v.className='case-model-value';v.textContent=entry.label;model.append(v);
    }else model.append(dual('span','case-model-value','未公开具体型号','Not disclosed'));
    if(zh) model.append(dual('span','case-model-status',zh,en));
    else if(entry.label) model.append(dual('span','case-model-status','具体版本未公开','Exact version not disclosed'));

    const credit=document.createElement('div');credit.className='case-credit';
    const date=meta.querySelector(':scope > .when'), by=meta.querySelector(':scope > .by');
    if(by) credit.append(by);if(date) credit.append(date);
    const originals=[...meta.querySelectorAll(':scope > p.edition-zh:not(.badge):not(.by):not(.when):not(.links)')];
    const english=[...meta.querySelectorAll(':scope > p.summary-en')];
    const intro=document.createElement('div');intro.className='case-teaser';
    const z=recap(extract(originals),false), e=recap(extract(english),true);
    if(z){const p=document.createElement('p');p.className='edition-zh';p.textContent=z;intro.append(p);}
    if(e){const p=document.createElement('p');p.className='edition-en summary-en';p.lang='en';p.textContent=e;intro.append(p);}
    const blocks=[...meta.children].filter(n=>!n.matches('h2,.attention,.card-progress,.credits'));
    const resources=[...meta.querySelectorAll(':scope > p.links a')];
    const main=resources.map((a,i)=>[a,sourcePriority(a),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2])[0]?.[0];
    const footer=document.createElement('div');footer.className='case-footer';
    if(main) {main.classList.add('case-primary');footer.append(main);}
    const detail=document.createElement('details');detail.className='case-detail';
    const head=dual('summary','case-detail-label','案例详情','Case details');
    detail.append(head);
    const body=document.createElement('div');body.className='case-detail-body';
    body.append(...blocks);
    detail.append(body);footer.append(detail);
    const progress=meta.querySelector('.card-progress');if(progress)footer.append(progress);
    const attention=meta.querySelector('.attention');
    meta.prepend(title,credit,model,intro);
    if(attention)meta.append(attention);
    meta.append(footer);
    card.classList.add('is-editorial');
  }
})();
