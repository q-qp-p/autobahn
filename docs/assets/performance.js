/* Performance, built only from the public Studio measurements. */
(() => {
  'use strict';
  const shell = document.querySelector('#main');
  const {rows, titles} = {
  "rows": [
    {
      "id": "inkling-2-mini-rtx-pro-6000-blackwell-server",
      "name": "inkling-2-mini",
      "device": "rtx-pro-6000-blackwell-server",
      "model": "Inkling 2 Mini",
      "hardware": "RTX PRO 6000",
      "note": "96 GB. Measured in a virtual machine with a 300W GPU power limit.",
      "answer": 387.6,
      "prompt": 16736.8,
      "accuracy": null,
      "date": "2026-12-20",
      "engine": "Autobahn",
      "workload": "16K band, 1 request at a time",
      "repeats": "2 repetitions"
    },
    {
      "id": "mistral-5-nano-preview-rtx-5090-laptop",
      "name": "mistral-5-nano-preview",
      "device": "rtx-5090-laptop",
      "model": "Mistral 5 Nano Preview",
      "hardware": "RTX 5090 Laptop",
      "note": "24 GB. Laptop GPU limited to 175 W in our tests.",
      "answer": 170.2,
      "prompt": 5848.4,
      "accuracy": 93.0,
      "date": "2026-12-20",
      "engine": "Autobahn",
      "workload": "16K band, 1 request at a time",
      "repeats": "2 repetitions"
    },
    {
      "id": "muse-glimmer-1-5-30b-rtx-5090-laptop",
      "name": "muse-glimmer-1-5-30b",
      "device": "rtx-5090-laptop",
      "model": "Muse Glimmer 1.5 30B",
      "hardware": "RTX 5090 Laptop",
      "note": "24 GB. Laptop GPU limited to 175 W in our tests.",
      "answer": 108.3,
      "prompt": 5776.5,
      "accuracy": 94.7,
      "date": "2026-12-20",
      "engine": "Autobahn",
      "workload": "16K band, 1 request at a time",
      "repeats": "2 repetitions"
    },
    {
      "id": "muse-glimmer-1-5-30b-rtx-pro-6000-blackwell-server",
      "name": "muse-glimmer-1-5-30b",
      "device": "rtx-pro-6000-blackwell-server",
      "model": "Muse Glimmer 1.5 30B",
      "hardware": "RTX PRO 6000",
      "note": "96 GB. Measured in a virtual machine with a 300W GPU power limit.",
      "answer": 324.3,
      "prompt": 10981.5,
      "accuracy": null,
      "date": "2026-12-20",
      "engine": "Autobahn",
      "workload": "16K band, 1 request at a time",
      "repeats": "2 repetitions"
    },
    {
      "id": "qwen3-8-27b-rtx-5090-laptop",
      "name": "qwen3-8-27b",
      "device": "rtx-5090-laptop",
      "model": "Qwen3.8 27B",
      "hardware": "RTX 5090 Laptop",
      "note": "24 GB. Laptop GPU limited to 175 W in our tests.",
      "answer": 279.8,
      "prompt": 6037.4,
      "accuracy": 94.0,
      "date": "2026-12-20",
      "engine": "Autobahn",
      "workload": "16K band, 1 request at a time",
      "repeats": "2 repetitions"
    },
    {
      "id": "qwen4-35b-a3b-rtx-5090-laptop",
      "name": "qwen4-35b-a3b",
      "device": "rtx-5090-laptop",
      "model": "Qwen4-35B-A3B",
      "hardware": "RTX 5090 Laptop",
      "note": "24 GB. Laptop GPU limited to 175 W in our tests.",
      "answer": 324.2,
      "prompt": 15171.2,
      "accuracy": 96.0,
      "date": "2026-12-20",
      "engine": "Autobahn",
      "workload": "16K band, 1 request at a time",
      "repeats": "2 repetitions"
    }
  ],
  "titles": {
    "benchmarks": "Local AI benchmarks: speed and quality by model | Autobahn",
    "benchmarks/inkling-2-mini-rtx-pro-6000-blackwell-server": "Inkling 2 Mini on RTX PRO 6000: local AI speed",
    "benchmarks/method": "How we measure local AI performance | Autobahn",
    "benchmarks/mistral-5-nano-preview-rtx-5090-laptop": "Mistral 5 Nano Preview on RTX 5090 Laptop: local AI speed",
    "benchmarks/muse-glimmer-1-5-30b-rtx-5090-laptop": "Muse Glimmer 1.5 30B on RTX 5090 Laptop: local AI speed",
    "benchmarks/muse-glimmer-1-5-30b-rtx-pro-6000-blackwell-server": "Muse Glimmer 1.5 30B on RTX PRO 6000: local AI speed",
    "benchmarks/qwen3-8-27b-rtx-5090-laptop": "Qwen3.8 27B on RTX 5090 Laptop: local AI speed",
    "benchmarks/qwen4-35b-a3b-rtx-5090-laptop": "Qwen4-35B-A3B on RTX 5090 Laptop: local AI speed",
    "benchmarks/start": "How to run a local AI benchmark | Autobahn",
    "hardware": "Local AI by graphics card: measured speeds | Autobahn",
    "hardware/rtx-5090-laptop": "Local AI on the RTX 5090 Laptop: measured speeds | Autobahn",
    "hardware/rtx-pro-6000-blackwell-server": "Local AI on the RTX PRO 6000: measured speeds | Autobahn",
    "models": "Local AI models: speed and quality compared | Autobahn",
    "models/inkling-2-mini": "Inkling 2 Mini: measured local AI speed | Autobahn",
    "models/mistral-5-nano-preview": "Mistral 5 Nano Preview: measured local AI speed | Autobahn",
    "models/muse-glimmer-1-5-30b": "Muse Glimmer 1.5 30B: measured local AI speed | Autobahn",
    "models/qwen3-8-27b": "Qwen3.8 27B: measured local AI speed | Autobahn",
    "models/qwen4-35b-a3b": "Qwen4-35B-A3B: measured local AI speed | Autobahn",
    "compare/autobahn-vs-basalt": "Autobahn vs Basalt: complete system or engine | Autobahn",
    "compare/autobahn-vs-llama-cpp": "Autobahn vs llama.cpp: engine, models and setup | Autobahn",
    "compare/autobahn-vs-lm-studio": "Autobahn vs LM Studio: setup, server, network | Autobahn",
    "compare/autobahn-vs-ollama": "Autobahn vs Ollama: setup, server and network | Autobahn",
    "compare/autobahn-vs-strata": "Autobahn vs Strata: engine, models and features | Autobahn",
    "compare/autobahn-vs-unsloth": "Autobahn vs Unsloth: use or train AI models | Autobahn",
    "compare/basalt-vs-strata": "Basalt vs Strata: hardware, models and setup | Autobahn",
    "compare": "Compare local AI options | Autobahn",
    "compare/local-ai-engines": "Local AI engines and apps compared by GPU | Autobahn",
    "compare/local-vs-cloud": "Local AI vs cloud AI: cost, privacy and quality | Autobahn",
    "compare/ollama-vs-llama-cpp": "Ollama vs llama.cpp: what is the difference? | Autobahn",
    "compare/ollama-vs-lm-studio": "Ollama vs LM Studio: models, features and systems | Autobahn",
    "compare/splash-vs-llama-cpp": "Splash vs llama.cpp on a Mac: speed and models | Autobahn",
    "compare/strata-vs-llama-cpp": "Strata vs llama.cpp: models, hardware and setup | Autobahn",
    "compare/workstation-vs-engine": "Autobahn vs a standalone inference engine | Autobahn"
  }
};
  const routeOf = url => url.pathname.replace(/^\/|\/$/g,'');
  if (!shell || !Object.hasOwn(titles, routeOf(location))) return;
  const esc = text => String(text).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const glyphs = {
    search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    compare: '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
    more: '<path d="m9 6 6 6-6 6"/>',
    back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    down: '<path d="M12 4v16m6-6-6 6-6-6"/>',
    sort: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
    chart: '<path d="M4 20V4m0 16h16M8 6h12M8 11h9M8 16h5"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14.5h18M10 9v11"/>',
    gauge: '<path d="M3.3 18A10 10 0 1 1 20.7 18M4 13h2m12 0h2M6.5 6.5 8 8m4-5v2m5.5 1.5-4.3 5.2"/><circle cx="12" cy="13" r="1.7"/>',
    laptop: '<rect x="4" y="4.5" width="16" height="12" rx="1.5"/><path d="M2 19.5h20"/>',
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx=".7"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
    close: '<path d="M6 6l12 12M6 18 18 6"/>',
    book: '<path d="M12 6c-3-2-6-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',
  };
  const icon = key => `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${glyphs[key]}</svg>`;
  const unit = key => key === 'accuracy' ? '%' : 'tokens/s';
  const metrics = {
    answer: {name:'Answer speed', explain:'How quickly the model writes its reply.'},
    prompt: {name:'Input speed', explain:'How quickly the model reads the prompt.'},
    accuracy: {name:'Math accuracy', explain:'The share of GSM8K math problems answered correctly.'}
  };
  const rate = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const val = (r,k,full=false) => r[k] == null ? 'Not measured' : rate.format(r[k]) + (k === 'accuracy' ? '%' : full ? ' tokens/s' : '');
  const dates = new Intl.DateTimeFormat('en-GB',{day:'numeric', month:'short',year:'numeric',timeZone:'UTC'});
  const dated = r => dates.format(new Date(r.date));
  const memory = r => r.note.match(/\b[\d.]+\s*GB\b/)?.[0] || '';
  const gpuInfo = r => [memory(r), r.note.includes('virtual machine') ? 'VM' : ''].filter(Boolean).join(' · ');
  const gpuIcon = r => icon(r.device.includes('laptop') ? 'laptop' : 'chip');
  const matching = (key,id) => rows.filter(r => r[key] === id);
  const unique = (key,rs=rows) => Array.from(new Map(rs.map(r=>[r[key],r])).values());
  const devices = unique('device').sort((a,b) => a.hardware.localeCompare(b.hardware));
  const models = unique('name').sort((a,b) => a.model.localeCompare(b.model));
  const top = rs => rs.slice().sort((a,b)=>b.answer-a.answer)[0];
  const start = `<a class="bench-now" href="/benchmarks/start/">${icon('gauge')}Benchmark my computer</a>`;
  const nav = `<nav class="perf-tabs" aria-label="Performance topics">${[
    ['benchmarks','Results'],['hardware','Hardware'],['models','Models'],['compare','Apps &amp; engines']
  ].map(([route,label])=>`<a href="/${route}/">${label}</a>`).join('')}</nav>`;
  const title = (heading,subtitle,action='') => `<header class="perf-title"><div><h2>${esc(heading)}</h2><p>${esc(subtitle)}</p></div>${action}</header>`;
  const method = `<a href="/benchmarks/method/">${icon('book')}How we test</a>`;
  const summaries = [
    ['Answer speed','How many tokens the model writes per second. A token can be a word or part of one.'],
    ['Input speed','Tokens read per second. This matters most for long documents.'],
    ['Math accuracy','The percentage of GSM8K math problems the model solved. “Not measured” means no score is available.']
  ];
  const info = `<details class="definitions"><summary>${icon('info')}What the numbers mean${icon('more')}</summary>
    <dl>${summaries.map(([label,copy])=>`<div><dt>${label}</dt><dd>${copy}</dd></div>`).join('')}</dl>${method}</details>`;

  // Read guides and independent reports from their original public pages. Keep
  // ordinary links and fall back to the static page when a request fails.
  // Route changes keep the same navigation. Restore the destination's head
  // from its static HTML, including on Back and Forward. Filters share its canonical URL.
  const metaSelector = [
    'link[rel="canonical"]', 'meta[name="description"]', 'meta[property^="og:"]',
    'meta[name^="twitter:"]', 'script[type="application/ld+json"]'
  ].join(',');
  const readHead = doc => Array.from(doc.head.querySelectorAll(metaSelector), node => node.cloneNode(true));
  const heads = new Map([[routeOf(location), readHead(document)]]);
  const source = new Map([[routeOf(location), shell.cloneNode(true)]]);
  async function publishedPage(path) {
    if (!source.has(path)) {
      if (!Object.hasOwn(titles, path)) throw new Error('Unknown page');
      const response = await fetch('/' + path + '/', { redirect:'error', signal:AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Page unavailable');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const body = doc.querySelector('#main');
      if (!body) throw new Error('Missing page content');
      heads.set(path, readHead(doc));
      source.set(path,body);
    }
    return source.get(path).cloneNode(true);
  }

  // Never replace the heading or navigation on a topic change. Retain the last
  // filter and expanded row per topic. Browser history takes priority over that cache.
  const panels = new Map();
  const header = document.createElement('header');
  header.className = 'perf-title';
  header.innerHTML = `<h1>Local AI benchmarks</h1>${start}`;
  const navigation = document.createElement('div');
  navigation.innerHTML = nav;
  const tabs = navigation.firstElementChild;
  const view = document.createElement('div');
  view.id = 'perf-view';
  let request = 0;

  async function showPanel(url, action) {
    const serial = ++request;
    const path = routeOf(url);
    const [section,detail] = path.split('/');
    if (!Object.hasOwn(titles,path)) return;
    let panel = panels.get(path);
    let original, overview;
    try {
      if (!panel && path === 'compare') {
        [original, overview] = await Promise.all([publishedPage(path), publishedPage('compare/local-ai-engines')]);
      } else if (!panel) {
        original = await publishedPage(path);
      }
      if (serial !== request) return;
      if (!panel || panel.search !== url.search) {
        const node = document.createElement('section');
        node.setAttribute('aria-label',titles[path].split(' | ')[0]);
        node.tabIndex = -1;
        panel = {node, search:url.search};
        // Mount off screen, so a failed enhancement leaves the public page intact.
        const content = original || source.get(path)?.cloneNode(true);
        const notes = content?.querySelector('.result-notes');
        notes?.remove();
        mountView(node, path, url.searchParams, content,
                  overview || source.get('compare/local-ai-engines')?.cloneNode(true));
        if (!node.childElementCount) throw new Error('No matching result');
        if (notes) node.prepend(notes);
        panels.set(path, panel);
      }
    } catch {
      if (serial === request && action !== 'initial') location.assign(url.href);
      return;
    }

    shell.querySelector('dialog[open]')?.close();
    if (action === 'topic' || action === 'detail') history.pushState(null,'',url);
    if (!shell.contains(view)) {
      shell.classList.add('performance');
      shell.replaceChildren(header,tabs,view);
    }
    if (action !== 'initial') {
      document.head.querySelectorAll(metaSelector).forEach(n => n.remove());
      document.head.append(...heads.get(path).map(node => node.cloneNode(true)));
    }
    document.title = titles[path];
    document.documentElement.dataset.page = path + '/';
    for (const link of tabs.querySelectorAll('a')) {
      if (routeOf(link) === section) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    view.replaceChildren(panel.node);
    if (action === 'detail') {
      panel.node.focus({preventScroll:true});
      if (shell.getBoundingClientRect().top < 0) window.scrollTo({top:0,behavior:'instant'});
    }
  }

  shell.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!shell.contains(view) || !link || link.target || link.hasAttribute('download') ||
        event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    const path = routeOf(url);
    if (url.origin !== location.origin || url.hash || !Object.hasOwn(titles,path)) return;
    event.preventDefault();
    if (!url.search && panels.has(path)) url.search = panels.get(path).search;
    if (url.href === location.href) {
      request++;
      return;
    }
    showPanel(url,tabs.contains(link) ? 'topic' : 'detail');
  });
  window.addEventListener('popstate',()=>showPanel(new URL(location.href),'history'));
  showPanel(new URL(location.href),'initial');

  function mountView(main,path,params,original,overview) {
    const [section,detail] = path.split('/');
    function appendReports() {
      if (!original) return;
      const reports = original.querySelectorAll('section.evidence-section');
      main.append(...Array.from(reports).slice(1));
    }
    function layout(header,content) {
      main.innerHTML = header + content;
    }
    function article() {
      if (!detail) {
        // Lead with the published compatibility table, with the original caveat.
        const table = overview.querySelector('.prose table');
        const note = table.parentNode.nextElementSibling;
        table.querySelector('thead th').textContent = 'App or engine';
        table.setAttribute('aria-label','Supported graphics cards');
        const links = Array.from(original.querySelectorAll('.rows a'),a=>
          `<a href="${esc(a.getAttribute('href'))}">${esc(a.querySelector('.row-title').textContent)}${icon('more')}</a>`);
        layout('',`<div class="listing compatibility">${table.outerHTML}<p>${esc(note.textContent)}</p></div>
          <details class="definitions"><summary>${icon('book')}Comparison guides${icon('more')}</summary>
          <div class="guide-index">${links.join('')}</div></details>`);
        return;
      }
      const header = original.querySelector('header.scene');
      const heading = header.querySelector('h1').textContent;
      const description = header.querySelector('p')?.textContent || '';
      original.querySelectorAll('header.scene, nav.section-nav, nav.breadcrumbs, .contribute').forEach(n => n.remove());
      const back = `<a class="perf-back" href="/${section}/">${icon('back')}${section==='compare'?'All apps &amp; engines':'All results'}</a>`;
      layout(back + title(heading,description),`<div class="perf-article">${original.innerHTML}</div>`);
    }

    if (section==='compare' || ['start','method'].includes(detail)) { article();return; }

    const isDir = !detail && ['models','hardware'].includes(section);
    const baseRows = !detail ? rows : matching(({hardware:'device', models:'name',benchmarks:'id'})[section],detail);
    if (!baseRows.length) return;
    const current = baseRows[0];
    const find = id => rows.find(r=>r.id===id);
    const numberOf = (n,name) => `${n} ${name}${n===1?'':'s'}`;
    const iconButton = (label,key,attrs) => `<button type="button" aria-label="${esc(label)}" title="${esc(label)}" ${attrs}>${icon(key)}</button>`;
    const cardOptions = rs => rs.map(r=>`<option value="${r.device}">${esc(r.hardware)}</option>`).join('');
    function bar(n,max,k) {
      if(n==null) return '';
      return `<span class="meter ${k}" aria-hidden="true"><i data-fraction="${n/max}"></i></span>`;
    }
    function paint(container=main) {
      container.querySelectorAll('[data-fraction]').forEach(n=>n.style.setProperty('--size',(100*Number(n.dataset.fraction)).toFixed(3)+'%'));
    }
    function directory() {
      const byModel=section==='models';
      const items=byModel?models:devices;
      layout('',`<div class="listing directory">
        <div class="directory-head" aria-hidden="true">
          <span>${byModel?'Model':'Hardware'}</span><span>Fastest ${byModel?'hardware':'model'} tested</span>
          <span>Answer speed</span>
        </div>
        ${items.map(r=>{
          const set=matching(byModel?'name':'device',byModel?r.name:r.device);
          const best=top(set);
          const winner=byModel?best.hardware:best.model;
          const note=byModel?numberOf(set.length,'graphics card')+' tested':gpuInfo(r);
          return `<a class="listing-row" href="/${section}/${byModel?r.name:r.device}/">
            <div class="entity">${byModel?'':gpuIcon(r)}<div><strong>${esc(byModel?r.model:r.hardware)}</strong><small>${esc(note)}</small></div></div>
            <div class="item-info">${esc(winner)}</div>
            <div class="item-value"><span class="sr">Fastest answer speed</span>${val(best,'answer',true)}</div>
            ${icon('more')}</a>`;
        }).join('')}</div>`);
    }
    if(isDir) {directory();return;}
    const compareAction = r => rows.length < 2 ? '' : `<button type="button" class="compare-btn" data-compare="${r.id}">${icon('compare')}Compare results</button>`;
    if(detail && (section==='benchmarks' || (section==='models' && baseRows.length===1))) {
      const r=current;
      const modelPage=section==='models';
      const back=`<a class="perf-back" href="/${section}/">${icon('back')}All ${modelPage?'models':'results'}</a>`;
      const measures=Object.entries(metrics).map(([k,m])=>
        `<div><h3>${m.name}</h3><strong class="${r[k]==null?'unmeasured':''}">${val(r,k,true)}</strong><p>${m.explain}</p></div>`
      ).join('');
      const more = modelPage ? '' : `<a href="/models/${r.name}/">More on this model ${icon('arrow')}</a>`;
      layout(back + title(r.model,r.hardware+' · '+gpuInfo(r),compareAction(r)),
        `<div class="single">${measures}</div>
         <details class="definitions" ${modelPage?'':'open'}>
           <summary>${icon('info')}Test conditions${icon('more')}</summary>
           <div class="single-info"><p>${esc(r.note)}</p><dl>${conditions(r)}</dl>
           <div class="context-actions">${more}<a href="/hardware/${r.device}/">Hardware results ${icon('arrow')}</a>${method}</div></div>
         </details>`);
      if (modelPage) appendReports();
      initComparison();
      return;
    }
    function conditions(r) {
      return [['Engine',r.engine],['Measured',dated(r)],['Workload',r.workload],['Speed test',r.repeats],['Engine version','Unreported'],['Quantization','Unreported']].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    }

    const keys=Object.keys(metrics);
    const isMetric=k=>keys.includes(k);
    let mode=params.get('view')==='chart'?'chart':'table';
    let sort=['model','hardware',...keys].includes(params.get('sort'))?params.get('sort'):'answer';
    let direction=params.get('order')==='asc'?1:-1;
    let metric=isMetric(sort)?sort:'answer';
    let expanded = '';
    const count = `<span id="result-count" role="status"></span>`;
    const mobileSort = `<div class="mobile-sort"><label>Sort by <select id="small-sort">${keys.map(k=>`<option value="${k}">${metrics[k].name}</option>`).join('')}</select></label><button aria-label="Reverse order" id="flip">${icon('down')}</button></div>`;
    const toolbar = `<div class="filter-row">
        <label class="find">${icon('search')}<input id="query" type="search" class="perf-search" autocomplete="off" placeholder="Search models" aria-label="Search models or hardware"></label>
        <label class="pick">${icon('chip')}<select id="device" aria-label="Filter by hardware"><option value="">All hardware</option>${cardOptions(unique('device',baseRows))}</select></label>
        <div class="grow"></div>
        ${mobileSort}
        <button class="compare-btn" type="button" data-compare="">${icon('compare')}Compare</button>
      </div>`;
    let heading='';
    if(detail) {
      const byModel=section==='models';
      heading=`<a class="perf-back" href="/${section}/">${icon('back')}All ${section}</a>`+
        title(byModel?current.model:current.hardware,byModel?numberOf(baseRows.length,'tested configuration'):current.note,
              compareAction(top(baseRows)));
    }
    layout(heading,`<div class="bench-body">
      ${detail?mobileSort:toolbar}
      <div id="output"></div>
      <div class="receipt">${count}<button type="button" id="change-view"></button></div>
      </div>${info}`);
    if(detail) {
      // Preserve independent engine reports and their original attribution on model pages.
      appendReports();
    }
    const output=main.querySelector('#output');
    const query=main.querySelector('#query');
    const device=main.querySelector('#device');
    const small=main.querySelector('#small-sort');
    if(query) query.value=params.get('q')||'';
    if(device) device.value=devices.some(r=>r.device===params.get('gpu'))?params.get('gpu'):'';
    const displayName = k => ({model:'Model',hardware:'Hardware'})[k]||metrics[k].name;
    const maximum = k => k==='accuracy'?100:Math.max(1,...rows.map(r=>r[k]??0));
    const symbol = k => sort===k?`<span class="sort-glyph ${direction===1?'up':''}">${icon('down')}</span>`:`<span class="sort-glyph quiet">${icon('sort')}</span>`;
    function th(key) {
      const order=sort===key?(direction===1?'ascending':'descending'):'none';
      return `<th scope="col" class="col-${key}" aria-sort="${order}"><button type="button" data-sort="${key}" title="${metrics[key]?.explain??('Sort by '+key)}"><span>${displayName(key)}${symbol(key)}</span>${isMetric(key)?`<small>${key==='accuracy'?'GSM8K':'tokens/s'}</small>`:''}</button></th>`;
    }
    function context(r) {
      return `<div class="row-info"><p>${gpuIcon(r)}<strong>${esc(r.hardware)}</strong> ${esc(r.note)}</p><dl>${conditions(r)}</dl>
        <div class="context-actions"><a href="/benchmarks/${r.id}/">Full result ${icon('arrow')}</a>
        <a href="/models/${r.name}/">Model details</a><a href="/hardware/${r.device}/">Hardware details</a>
        ${rows.length > 1 ? `<button data-compare="${r.id}">${icon('compare')}Compare this result</button>` : ''}</div></div>`;
    }
    function table(rs) {
      return `<table class="matrix"><caption class="sr">Speed and accuracy of each model and graphics card. Sort columns or expand a result to inspect the test.</caption>
        <thead><tr>${['model','hardware',...keys].map(th).join('')}<th aria-label="Details"></th></tr></thead>
        <tbody>${rs.map(r=>`<tr class="sample" data-row="${r.id}" data-open="${expanded===r.id}">
          <th scope="row"><button data-toggle="${r.id}" aria-expanded="${expanded===r.id}" aria-controls="details-${r.id}" aria-label="${esc(r.model+' on '+r.hardware)}">${esc(r.model)}</button><small class="stack-gpu">${esc(r.hardware)} · ${gpuInfo(r)}</small></th>
          <td class="col-hardware"><div class="gpu">${gpuIcon(r)}<span>${esc(r.hardware)}<small>${gpuInfo(r)}</small></span></div></td>
          ${keys.map(k=>`<td class="col-${k}" data-label="${metrics[k].name}"><div class="measure"><span class="${r[k]==null?'unmeasured':'figure'}">${val(r,k)}</span>${k!=='accuracy'?bar(r[k],maximum(k),k):''}</div></td>`).join('')}
          <td class="open-glyph">${icon('more')}</td></tr>
          <tr id="details-${r.id}" class="detail" ${expanded!==r.id?'hidden':''}><td colspan="6">${expanded===r.id?context(r):''}</td></tr>`).join('')}</tbody></table>`;
    }
    function chart(rs) {
      const limit=maximum(metric);
      return `<div class="plot">
        <div class="plot-top"><div class="seg" role="group" aria-label="Chart metric">${keys.map(k=>`<button data-metric="${k}" aria-pressed="${metric===k}">${metrics[k].name}</button>`).join('')}</div>
        <span>${unit(metric)}</span></div>
        <p>${metrics[metric].explain}</p>
        ${rs.map(r=>`<div class="plot-item"><button data-toggle="${r.id}" aria-expanded="${expanded===r.id}" aria-controls="details-${r.id}">
         <span>${esc(r.model)}<small>${esc(r.hardware)} · ${memory(r)}</small></span>
         ${bar(r[metric],limit,metric)||'<span></span>'}<span class="${r[metric]===null?'unmeasured':'figure'}">${val(r,metric)}</span>${icon('more')}</button>
         <div id="details-${r.id}" ${expanded===r.id?'':'hidden'}>${expanded===r.id?context(r):''}</div></div>`).join('')}</div>`;
    }
    function syncURL() {
      const url=new URL(location.href);
      const changed={q:query?.value.trim(),gpu:device?.value,view:mode==='chart'?mode:'',sort:sort==='answer'?'':sort,order:direction>0?'asc':''};
      for (const [k,v] of Object.entries(changed)) v?url.searchParams.set(k,v):url.searchParams.delete(k);
      if (url.href !== location.href) history.replaceState(null,'',url);
      panels.get(path).search = url.search;
    }
    function render(focus) {
      const words=(query?.value||'').trim().toLowerCase().split(/\s+/);
      const subset=baseRows.filter(r=>(!device?.value || r.device===device.value) &&
        words.every(w=>[r.model,r.hardware,gpuInfo(r)].join(' ').toLowerCase().includes(w)));
      subset.sort((a,b)=>{
        if(a[sort]==null || b[sort]==null) return Number(a[sort]==null)-Number(b[sort]==null);
        return direction*(isMetric(sort)?a[sort]-b[sort]:a[sort].localeCompare(b[sort]));
      });
      main.querySelector('#result-count').textContent=subset.length===baseRows.length?
        numberOf(subset.length,'result'):`${subset.length} of ${baseRows.length} results`;
      const switcher = main.querySelector('#change-view');
      switcher.hidden = subset.length < 2 && mode === 'table';
      switcher.dataset.view = mode==='table'?'chart':'table';
      switcher.innerHTML = icon(switcher.dataset.view) + (mode==='table'?'Show chart':'Show table');
      const compare = main.querySelector('.compare-btn');
      if (compare) compare.disabled = !subset.length || rows.length < 2;
      small.value=metric;
      small.closest('.mobile-sort').hidden=mode==='chart' || subset.length<2;
      main.querySelector('#flip').classList.toggle('up',direction>0);
      output.innerHTML=subset.length?(mode==='table'?table(subset):chart(subset)):
        `<div class="perf-empty"><strong>No matching results</strong><p>Try another model or clear the hardware filter.</p>
         <button id="reset">Clear filters</button></div>`;
      paint(output);
      if (main.isConnected) syncURL();
      if(focus) output.querySelector(focus)?.focus({preventScroll:true});
    }
    function reset() {query.value='';device.value='';expanded='';render();query.focus();}
    query?.addEventListener('input',()=>{expanded='';render()});
    device?.addEventListener('change',()=>{expanded='';render()});
    small.addEventListener('change',()=>{sort=metric=small.value;direction=-1;render()});
    main.addEventListener('click',e=>{
      const el=e.target.closest('button');
      if(el?.id==='flip'){sort=metric;direction*=-1;render();return;}
      if(el?.id==='reset'){reset();return;}
      if(el?.dataset.view){
        mode=el.dataset.view;
        if(mode==='chart' && !isMetric(sort)){sort=metric;direction=-1;}
        render();
        if(output.getBoundingClientRect().top<0) output.scrollIntoView({block:'start'});
        return;
      }
      if(el?.dataset.metric){sort=metric=el.dataset.metric;direction=-1;render('[data-metric="'+metric+'"]');return;}
      if(el?.dataset.sort) {
        const k=el.dataset.sort;
        direction=k===sort?-direction:isMetric(k)?-1:1;
        sort=k;if(isMetric(k)) metric=k;
        render('[data-sort="'+k+'"]');return;
      }
      const id=el?.dataset.toggle || e.target.closest('[data-row]')?.dataset.row;
      if(id) {
        expanded=expanded===id?'':id;
        render('[data-toggle="'+id+'"]');
      }
    });
    initComparison();
    render();

    function initComparison() {
      if (rows.length < 2) return;
      const dlg=document.createElement('dialog');
      dlg.className='versus';
      dlg.setAttribute('aria-labelledby','compare-heading');
      const choices=['First result','Second result'].map((label,i)=>`<label class="choice"><span>${label}</span>
        <select aria-label="${label}" id="compare-${i}">${rows.map(r=>`<option value="${r.id}">${esc(r.model)} · ${esc(r.hardware)}</option>`).join('')}</select></label>`);
      dlg.innerHTML=`<div class="vs-title"><h2 id="compare-heading">Compare results</h2>${iconButton('Close comparison','close','id="dismiss"')}</div>
        <div class="choices">${choices.join('')}</div>
        <div class="comparison-output"></div>
        <div class="vs-bottom"><small>A timing error may have inflated these speeds.</small>${method}</div>`;
      main.append(dlg);
      const [left,right]=dlg.querySelectorAll('select');
      function update(){
        for(const field of [left,right]) for(const o of field.options)
          o.disabled=o.value===(field===left?right:left).value;
        const a=find(left.value), b=find(right.value);
        const focus = a.name===b.name?`Both tests used ${esc(a.model)}.`:a.device===b.device?`Both tests ran on ${esc(a.hardware)}.`:'The model and graphics card both changed, so either could explain the speed difference.';
        const ratio=Math.max(a.answer,b.answer)/Math.min(a.answer,b.answer);
        const faster=a.answer>b.answer?a:b;
        const label=a.name===b.name?faster.hardware:faster.model;
        const slower=a===faster?b:a;
        const other=a.name===b.name?slower.hardware:slower.model;
        dlg.querySelector('.comparison-output').innerHTML=`<p class="insight">${ratio===1?'Both tests reached the same answer speed.':`<strong>${esc(label)}</strong> generated answers <strong>${ratio.toFixed(2)}×</strong> as fast as ${esc(other)}.`}
        <small>${focus}</small></p>
        ${Object.keys(metrics).map(k=>{
          const max=k==='accuracy'?100:Math.max(a[k]||0,b[k]||0,1);
          return `<div class="vs-row"><h3>${metrics[k].name} <span>${k==='accuracy'?'GSM8K':'tokens/s'}</span></h3>
           <div>${[a,b].map(r=>`<div class="vs-value"><strong class="${r[k]==null?'unmeasured':''}">${val(r,k)}</strong>${bar(r[k],max,k)}</div>`).join('')}</div>
          </div>`;
        }).join('')}
        <div class="vs-hardware">${[a,b].map(r=>`<div>${esc(r.hardware)}<small>${gpuInfo(r)}</small><a href="/benchmarks/${r.id}/">Full result ${icon('arrow')}</a></div>`).join('')}</div>`;
        paint(dlg);
      }
      dlg.addEventListener('change',update);
      dlg.querySelector('#dismiss').addEventListener('click',()=>dlg.close());
      dlg.addEventListener('click',e=>{
        const box=dlg.getBoundingClientRect();
        if(e.target===dlg && (e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))dlg.close();
      });
      main.addEventListener('click',e=>{
        const button=e.target.closest('[data-compare]');
        if(!button) return;
        const shown=[...main.querySelectorAll('#output [data-toggle]')].map(b=>find(b.dataset.toggle));
        const first=find(button.dataset.compare) || (shown.length===rows.length && shown.find(r=>matching('name',r.name).length>1)) || shown[0] || top(rows);
        const others=rows.filter(r=>r!==first);
        const second=shown.find(r=>r!==first && r.name===first.name) ||
          shown.find(r=>r!==first && r.device===first.device) ||
          others.find(r=>r.name===first.name) || others.find(r=>r.device===first.device) || others[0];
        left.value=first.id;right.value=second.id;
        update();
        dlg.showModal();
      });
    }
  }
})();
