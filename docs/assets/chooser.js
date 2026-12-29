(() => {
  const panel = document.querySelector('#hardware');
  if (!panel) return;
  const profiles = Array.from(panel.querySelector('template').content.querySelectorAll('a'));
  const systems = panel.querySelector('.match-tabs');
  const memory = panel.querySelector('.match-sizes');
  const picker = panel.querySelector('select');
  const status = panel.querySelector('[role=status]');
  const more = panel.querySelector('.match-result .btn');
  const setup = more.getAttribute('href');
  const choices = {
    Mac: { chip: 'Apple M4', size: 16 },
    Windows: { chip: 'RTX 40 series · 12 GB', size: 32 },
    Linux: { chip: 'RTX 40 series · 12 GB', size: 32 }
  };
  let system = 'Mac';
  const labels = (group, active) => {
    for (const button of group.children) {
      button.setAttribute('aria-pressed', String(button.value === active));
    }
  };
  function render() {
    const { chip, size } = choices[system];
    const mac = system === 'Mac';
    // Hidden but still in place: "Other or not sure" must not move anything on the page (founder, 29 December 2026).
    panel.querySelector('#match-ram').style.visibility = chip ? '' : 'hidden';
    labels(memory, String(size));
    const entry = profiles.find(a => a.dataset.system === system && a.dataset.chip === chip &&
      Number(a.dataset.memory) === size);
    const device = chip && size ? (mac ? chip + ' · ' + size + ' GB' : chip + ' · ' + size + ' GB RAM') : system;
    status.querySelector('h3').textContent = entry ? entry.textContent : 'Check in Autobahn';
    status.querySelector('.match-caption').textContent = entry ? 'Example for everyday use' : 'Your setup';
    status.querySelector('p').textContent = entry ? device :
      'We don’t have an example for this setup. Autobahn can match a model to your hardware during setup.';
    more.href = entry ? entry.getAttribute('href') : setup;
    more.textContent = entry ? 'Model benchmarks' : 'How setup works';
  }
  function show(next) {
    system = next;
    const mac = system === 'Mac';
    labels(systems, system);
    const available = profiles.filter(a => a.dataset.system === system);
    const names = new Set(available.map(a => a.dataset.chip));
    panel.querySelector('label').textContent = mac ? 'Chip' : 'Graphics card and VRAM';
    panel.querySelector('#match-memory').textContent = mac ? 'Unified memory' : 'System RAM';
    picker.replaceChildren(...Array.from(names, n => new Option(n,n)), new Option('Other or not sure',''));
    if (!names.has(choices[system].chip)) choices[system].chip = '';
    picker.value = choices[system].chip;
    showSizes();
  }
  function showSizes() {
    const current = choices[system];
    const sizes = profiles.filter(a => a.dataset.system === system && a.dataset.chip === current.chip)
      .map(a => Number(a.dataset.memory)).sort((a, b) => a - b);
    // A chip without the chosen memory size gets its next size up, so every choice shows a result at once.
    if (sizes.length && current.size !== 0 && !sizes.includes(current.size)) current.size = sizes.find(s => s > current.size) ?? sizes.at(-1);
    memory.replaceChildren(...[...sizes,0].map(size => {
      const button = document.createElement('button');
      button.type = 'button';
      button.value = String(size);
      button.textContent = size ? size + ' GB' : 'Other';
      return button;
    }));
    render();
  }
  picker.addEventListener('change', () => {
    choices[system].chip = picker.value;
    if (choices[system].size === 0) choices[system].size = null;
    showSizes();
  });
  memory.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    choices[system].size = Number(button.value);
    render();
  });
  systems.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) show(button.value);
  });
  show(system);
  panel.querySelector('[data-choices]').hidden = false;
})();
