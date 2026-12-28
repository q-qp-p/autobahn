// Use Studio's platform detection and keep the GitHub release link if unavailable.
(async () => {
  const box = document.getElementById('install-options');
  const fallback = box.querySelector('a');
  const download = () => fallback.querySelector('svg').cloneNode(true);
  const el = (tag, cls, ...children) => element(tag, {className: cls}, ...children);
  const link = (url, cls, ...children) => element('a', {className:cls,href:url}, ...children);
  try {
    const response = await fetch('https://api.github.com/repos/tebjan/autobahn/releases/latest',
      {signal:AbortSignal.timeout(6000)});
    if (!response.ok) return;
    const release = await response.json();
    const files = INSTALLERS.flatMap(([ext,platform,kind]) => release.assets
      .filter(asset => asset.name.endsWith(ext) && asset.browser_download_url.startsWith('https://github.com/tebjan/autobahn/releases/download/'))
      .map(asset => {
        const version = asset.name.match(/(?:^|[_-])v?(\d+\.\d+\.\d+)(?=[._-])/i)?.[1];
        const chip = /arm64|aarch64/i.test(asset.name);
        return {platform,url:asset.browser_download_url,
          system:chip ? (platform === 'macOS'?'Apple silicon':kind+' ARM') : kind,
          size:Math.round(asset.size / 1048576)+' MB', version:version ? 'v'+version : ''};
      }));
    if (!files.length) return;
    const selected = visitorSystem();
    const desktop = files.filter(f=>f.platform === selected);
    const others = files.filter(f=>f.platform !== selected);
    const list = (items) => el('ul','packages',...items.map(f=>el('li','',
      link(f.url,'file',el('div','',el('strong','',f.platform+' · '+f.system),
        el('span','', [f.version,f.size].filter(Boolean).join(' · '))),download()))));
    const content = [];
    if (desktop.length === 1) {
      const current = desktop[0];
      content.push(link(current.url,'btn primary-download', download(),'Download for '+current.platform));
      content.push(el('p','package-info',[current.system,current.size,current.version].filter(Boolean).join('  ·  ')));
      if (current.platform==='macOS') document.getElementById('install-help').textContent =
        'Open the .dmg file. Drag Autobahn into Applications, then launch it from that folder.';
    } else {
      content.push(list(desktop.length ? desktop : others));
    }
    const meta=el('div','release-meta',link(release.html_url,'','Release notes'));
    if (others.length && desktop.length) {
      const toggle=el('summary','', 'Other platforms');
      const more = el('details','other-systems',toggle,list(others));
      meta.prepend(more);
    }
    content.push(meta);
    box.replaceChildren(...content);
  } catch {
    // The static link always points to the latest release.
  }
})();
