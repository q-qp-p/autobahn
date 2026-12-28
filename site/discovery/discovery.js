// Compare published file sizes. The visitor chooses their hardware.
(() => {
  const panel = document.querySelector('[data-fit]');
  const chart = document.querySelector('.size-panel');
  const params = new URLSearchParams(location.search);
  const macModel = gb => gb <= 8 ? '4B' : gb <= 16 ? '8B' : gb <= 24 ? '14B' : '32B';

  function draw(gb, label) {
    const rows = chart.querySelector('.weight-rows');
    const scale = Math.max(24, gb);
    rows.style.setProperty('--limit', 100 * gb / scale + '%');
    let over = false;
    for (const row of rows.children) {
      const size = Number(row.dataset.size);
      over ||= size > gb;
      row.querySelector('i').style.width = 100 * Math.min(gb, size) / scale + '%';
      row.querySelector('b').style.width = 100 * Math.max(0, size - gb) / scale + '%';
    }
    chart.querySelector('.limit-key').textContent = gb + ' GB ' + label;
    chart.querySelector('.over-key').hidden = !over;
  }

  // Only accept capacities offered by this guide. A direct visit uses the example in the HTML.
  const capacity = document.querySelector('[data-capacity]');
  if (capacity) {
    if ([...capacity.options].some(o => o.value === params.get('gb'))) {
      capacity.value = params.get('gb');
    }
    const change = () => {
      const gb = Number(capacity.value);
      draw(gb, chart.dataset.kind);
      const lead = document.querySelector('[data-mac-advice]');
      if (lead) {
        const heading = document.querySelector('.guide-head h1');
        heading.textContent = gb === 8 ? 'Local AI on a Mac' : 'Local AI on an M4 Mac';
        lead.textContent = 'On a ' + gb + ' GB Mac, try Qwen3 ' + macModel(gb) +
          ' first. Your model shares memory with macOS and your apps.';
      }
    };
    capacity.addEventListener('change', () => {
      change();
      const url = new URL(location.href);
      url.searchParams.set('gb', capacity.value);
      history.replaceState(null, '', url);
    });
    capacity.hidden = false;
    change();
  }

  if (panel) {
    const select = panel.querySelector('#system-kind');
    const choices = panel.querySelector('.memory-picks');
    const answer = panel.querySelector('.fit-answer');
    const hint = panel.querySelector('[data-hint]');
    const tips = {
      6: 'Try Qwen3 4B first. Its 2.5 GB file leaves room for a longer chat.',
      8: answer.querySelector('p').textContent,
      12: 'Try Qwen3 8B for long documents. For short questions, compare it with 14B.',
      16: 'Start with Qwen3 14B. The 32B file alone exceeds 16 GB.',
      24: 'Try Qwen3 32B for short questions. For longer chats, the 14B model leaves more room.'
    };
    const hints = {
      gpu: hint.textContent,
      mac: 'Open the Apple menu and choose About This Mac. Look for Memory.',
      cpu: 'Use your total RAM. On Windows, open Task Manager, choose Performance, then Memory.'
    };
    const last = {gpu: 8, mac: 16, cpu: 16};

    function update(gb) {
      const kind = select.value;
      last[kind] = gb;
      for (const button of choices.children) {
        button.setAttribute('aria-pressed', Number(button.dataset.gb) === gb ? 'true' : 'false');
      }
      draw(gb, {gpu:'VRAM',mac:'unified memory',cpu:'RAM'}[kind]);
      hint.textContent = hints[kind];
      let text, url, title;
      if (kind === 'gpu') {
        text = tips[gb];
        url = '/hardware/' + gb + 'gb-vram/';
        title = gb + ' GB guide';
      } else if (kind === 'mac') {
        text = 'Start with Qwen3 ' + macModel(gb) + '. Keep your usual apps open while you try it.';
        url = '/hardware/apple-m4/?gb=' + gb;
        title = 'Mac memory guide';
      } else {
        text = 'Start with Qwen3 4B. Time a reply before trying a larger model on your CPU.';
        url = '/hardware/cpu-only/?gb=' + gb;
        title = 'CPU guide';
      }
      answer.querySelector('p').textContent = text;
      answer.querySelector('a').href = url;
      answer.querySelector('a').textContent = title;
    }

    function chooseSystem() {
      const profile = select.selectedOptions[0];
      panel.querySelector('#memory-label').textContent = profile.dataset.label;
      choices.replaceChildren(...profile.dataset.sizes.split(',').map(size => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.gb = size;
        button.textContent = size + ' GB';
        return button;
      }));
      update(last[select.value]);
    }
    select.addEventListener('change', chooseSystem);
    choices.addEventListener('click', event => {
      const button = event.target.closest('button[data-gb]');
      if (button) update(Number(button.dataset.gb));
    });
    chooseSystem();
    panel.classList.add('interactive');
  }

  const directory = document.querySelector('.engine-table');
  if (directory) {
    const field = directory.querySelector('input');
    const rows = [...directory.querySelectorAll('tbody tr')];
    field.closest('label').hidden = false;
    function filter() {
      const words = field.value.trim().toLowerCase().split(/\s+/);
      for (const row of rows) {
        const text = [...row.cells].map(cell => cell.textContent).join(' ').toLowerCase();
        row.hidden = !words.every(word => text.includes(word));
      }
      directory.querySelector('.no-match').hidden = rows.some(row => !row.hidden);
    }
    field.addEventListener('input', filter);
    filter();
  }
})();
