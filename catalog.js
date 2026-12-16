(() => {
  'use strict';
  const sections = [...document.querySelectorAll('.topic[data-board]')];
  if (!sections.length) return;
  const byId = new Map(sections.map(panel => [panel.id, panel]));
  const tabs = [...document.querySelectorAll('[data-tab]')];
  let current = '';
  const prefKey = 'learning-web-study-v1';
  const cycles = {"openai": "2026-12-16-creative", "claude": "2026-12-16-creative", "gemini": "2026-12-15-tuesday", "gsplat": "2026-12-16-creative", "pico": "2026-12-15-tuesday", "seedance": "2026-12-16-creative", "ai-safety": "2026-12-16-creative"};
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key)) || null; }
    catch (_) { return null; }
  };
  const record = value => value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const saved = record(read(prefKey));
  const old = record(read('learning-board-local-v1'));
  const state = Object.create(null);
  const renderStudy = new Map();
  function clean(value, ids) {
    const learned = {};
    const notes = {};
    const base = record(value);
    for (const id of ids) {
      if (record(base.learned)[id] === true) learned[id] = true;
      const n = record(base.notes)[id];
      if (typeof n === 'string' && n.trim()) notes[id] = n.slice(0, 2000);
    }
    return {learned, notes};
  }
  const remember = () => {
    try { localStorage.setItem(prefKey, JSON.stringify(state)); return true; }
    catch (_) { return false; }
  };
  const idsFor = new Map();
  function release(card) {
    const {published, datePrecision} = card.dataset;
    if(!published || datePrecision==='unknown' || !/^(?:19|20)\d{2}(?:-\d{2}(?:-\d{2})?)?(?:T.*)?$/.test(published)) return -Infinity;
    const iso=published.length===4?published+'-01-01':published.length===7?published+'-01':published;
    const stamp=Date.parse(iso.length===10?iso+'T00:00:00+08:00':iso);
    return Number.isFinite(stamp)?stamp:-Infinity;
  }
  const byRelease=(a,b,oldest=false)=> {
    const x=release(a), y=release(b);
    if(x===y) return 0;
    // Unverified dates come last in both chronological directions.
    if(!Number.isFinite(x)) return 1;
    if(!Number.isFinite(y)) return -1;
    return oldest ? x-y : y-x;
  };
  window.learningByRelease=byRelease;
  for (const section of sections) {
    const panelId = section.id;
    const grid = section.querySelector('.catalog-grid');
    const cards = [...grid.querySelectorAll('.card[data-id]')];
    const ids = cards.map(card => card.dataset.id);
    idsFor.set(panelId, ids);
    const former = record(read('learning-board-freeform-v1-'+panelId));
    state[panelId] = clean(saved[panelId] || {
      learned:{...record(old.learned),...record(former.learned)},
      notes:{...record(old.notes),...record(former.notes)}
    }, ids);
    cards.sort((a,b) => byRelease(a,b) || Number(a.dataset.tie || 0) - Number(b.dataset.tie || 0));
    const search = section.querySelector('[data-search]');
    const onlyButton = section.querySelector('[data-latest]');
    const cycle = cycles[panelId];
    onlyButton.hidden = !cycle || !cards.some(c => c.dataset.cycle === cycle);
    const count = section.querySelector('[data-count]');
    const empty = section.querySelector('.empty-state');
    const haystack = new Map();
    for (const card of cards) {
      grid.append(card);
      const id = card.dataset.id;
      haystack.set(id, card.textContent.replace(/\s+/g,' ').toLowerCase());
      const title = card.querySelector('h2')?.textContent || id;
      const wrap = document.createElement('div');
      wrap.className = 'card-progress';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'study-button';
      const refresh = () => {
        const done = state[panelId].learned[id] === true;
        button.setAttribute('aria-pressed', String(done));
        button.setAttribute('aria-label', (done ? '取消已学：' : '标为已学：') + title);
        button.textContent = done ? '✓ 已学' : '标为已学';
      };
      renderStudy.set(panelId + ':' + id, refresh);
      button.addEventListener('click', () => {
        if (state[panelId].learned[id] === true) delete state[panelId].learned[id];
        else state[panelId].learned[id] = true;
        const saved = remember();
        refresh();
        if (!saved) count.textContent = '当前浏览器不允许保存学习记录';
      });
      wrap.append(button);
      (card.querySelector('.meta') || card).append(wrap);
      refresh();
    }
    const trackPicker = section.querySelector('[data-track-filter]');
    const promptPicker = section.querySelector('[data-prompt-filter]');
    const trackEmpty = section.querySelector('[data-track-empty]');
    let latest = false;
    const filter = () => {
      const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const card of cards) {
        const type = trackPicker?.value;
        const promptType = promptPicker?.value;
        const matchesPrompt = !promptType || window.learningPrompts?.[card.dataset.id]?.kind === promptType;
        const match = matchesPrompt && (!type || (card.dataset.track || '').split(' ').includes(type)) && (!latest || card.dataset.cycle === cycle) && words.every(term => card.textContent.toLowerCase().includes(term));
        card.hidden = !match;
        if (match) shown++;
      }
      const countLabel = shown === cards.length ? shown : `${shown} / ${cards.length}`;
      const locale = document.documentElement.dataset.edition || 'zh';
      count.textContent = locale === 'en' ? `${countLabel} projects` : locale === 'bi' ? `${countLabel} 个项目 / ${countLabel} projects` : `${countLabel} 个项目`;
      const explain = shown === 0 && trackPicker?.value === 'emotion';
      if (trackEmpty) trackEmpty.hidden = !explain;
      empty.hidden = shown !== 0 || explain;
    };
    search.addEventListener('input',filter);
    for (const picker of [trackPicker,promptPicker].filter(Boolean)) {
      const options = [...picker.options].map(o=>[o,o.textContent,o.dataset.en]);
      const localise = () => {
        const lang=document.documentElement.dataset.edition;
        for(const [option,zh,en] of options) option.textContent=lang==='en'?en:lang==='bi'?zh+' / '+en:zh;
      };
      new MutationObserver(localise).observe(document.documentElement,{attributes:true,attributeFilter:['data-edition']});
      picker.addEventListener('change',filter);
      localise();
    }
    onlyButton.addEventListener('click', () => {
      latest = !latest;
      onlyButton.setAttribute('aria-pressed', String(latest));
      onlyButton.textContent = latest ? '显示全部' : '本轮新增';
      filter();
    });
  }

  const hashId = () => location.hash.slice(1);
  const fromURL = () => {
    if (byId.has(hashId())) return hashId();
    const hint = new URLSearchParams(location.search).get('board');
    return byId.has(hint) ? hint : 'claude';
  };
  const reveal = (id, scroll = false) => {
    if (id === current) return;
    current = id;
    for (const section of sections) section.hidden = section.id !== id;
    for (const tab of tabs) {
      if (tab.dataset.tab === id) {
        tab.setAttribute('aria-current','page');
        const scroller = tab.parentElement;
        if (tab.offsetLeft + tab.offsetWidth > scroller.offsetLeft + scroller.clientWidth + scroller.scrollLeft ||
            tab.offsetLeft < scroller.offsetLeft + scroller.scrollLeft) tab.scrollIntoView({block:'nearest',inline:'nearest'});
      } else tab.removeAttribute('aria-current');
    }
    const heading = byId.get(id).querySelector('h1');
    document.title = heading.textContent + ' · AI 影像学习';
    if (scroll) window.scrollTo(0,0);
    document.dispatchEvent(new CustomEvent('catalog:tab',{detail:id}));
  };
  const navigate = (event,id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (hashId() !== id) {
      const url = new URL(location.href);
      url.searchParams.delete('board');
      url.hash = id;
      history.pushState(null,'',url);
    }
    reveal(id,true);
    window.scrollTo(0,0);
  };
  for (const tab of tabs) tab.addEventListener('click', event => navigate(event,tab.dataset.tab));
  document.querySelector('.brand').addEventListener('click',event => navigate(event,'claude'));
  window.addEventListener('hashchange',() => { if (byId.has(hashId()) || !hashId()) reveal(fromURL(),true); });
  window.addEventListener('popstate',() => reveal(fromURL(),true));
  document.documentElement.classList.add('js');
  reveal(fromURL(),byId.has(hashId()));
  if (hashId() === 'memory-orb' && fromURL() === 'gsplat') {
    const feature = document.getElementById('memory-orb');
    // Run after the edition script has applied the initial sort.
    window.addEventListener('load', () => {
      if (hashId() !== 'memory-orb') return;
      feature?.querySelector('details.credits')?.setAttribute('open', '');
      feature?.scrollIntoView({block:'start'});
    }, {once:true});
  }


  const status = document.querySelector('#backup-status');
  document.querySelector('#export-study').addEventListener('click', () => {
    const data = JSON.stringify({version:2, boards:state}, null, 2);
    const url = URL.createObjectURL(new Blob([data],{type:'application/json'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-learning-study-backup.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    status.textContent = '已导出五个栏目的本机学习记录。';
  });
  document.querySelector('#import-study').addEventListener('change', async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      if (file.size > 500000) throw Error('size');
      const data = JSON.parse(await file.text());
      const incoming = data?.version === 2 && data.boards ? record(data.boards)
        : data?.v === 1 && (data.learned || data.notes) ? {[current]:data} : null;
      if (!incoming) throw Error('format');
      for (const [id,ids] of idsFor) {
        if (!incoming[id]) continue;
        const cleanData = clean(incoming[id],ids);
        Object.assign(state[id].learned,cleanData.learned);
        Object.assign(state[id].notes,cleanData.notes);
        for (const cardId of ids) renderStudy.get(id+':'+cardId)?.();
      }
      status.textContent = remember() ? '已合并学习记录，没有覆盖旧画布位置。' : '当前浏览器不允许保存。';
    } catch (_) { status.textContent = '这份备份无法导入。'; }
  });
})();
