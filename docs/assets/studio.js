// Behaviour shared by every page: the phone menu, app pictures behind named choices, full-size pictures, copy buttons.
// All text and pictures are already in the page, so it reads completely without this file.

const root = document.documentElement;
const get = (id) => document.getElementById(id);

// Visit counter (founder, 27 December 2026: "can we gather how people reach us?"): Cloudflare Web Analytics, free and
// without cookies. Public site only, so staging and local previews are never counted. The privacy page names what it
// records (site/pages.py, legal); change that sentence together with this.
if (location.hostname === 'autolocal.app') {
  const counter = document.createElement('script');
  counter.type = 'module';
  counter.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  counter.dataset.cfBeacon = '{"token": "77e97134d79b4a9db885369a81647dff"}';
  document.head.append(counter);
}

// Named choices show their own picture and caption. One set per `data-viewer`.
document.addEventListener('click', (event) => {
  const choice = event.target.closest('[data-show]');
  if (choice) show(choice.closest('[data-viewer]'), choice.dataset.show);
});
function show(viewer, name) {
  for (const button of viewer.querySelectorAll('[data-show]')) button.setAttribute('aria-pressed', String(button.dataset.show === name));
  for (const part of viewer.querySelectorAll('[data-view]')) part.hidden = part.dataset.view !== name;
}

// Phone menu: Escape, a click outside or leaving it with the keyboard closes it.
const menu = get('menu');
const nav = get('nav');
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', (event) => {
  const opening = !nav.classList.contains('open');
  showMenu(opening);
  if (opening && !event.detail) nav.querySelector('a').focus();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !nav.classList.contains('open')) return;
  showMenu(false);
  menu.focus();
});
for (const kind of ['click', 'focusin']) {
  document.addEventListener(kind, (event) => {
    if (!menu.contains(event.target) && !nav.contains(event.target)) showMenu(false);
  });
}

// Full-size app picture, loaded only when someone opens it.
const dialog = get('zoom');
const box = get('expanded');
const large = get('enlarged');
function scale(zoomed) {
  box.dataset.zoom = zoomed ? 'yes' : 'no';
  get('fit').textContent = zoomed ? 'Fit to window' : 'Zoom in';
}
document.addEventListener('click', (event) => {
  const picture = event.target.closest('.shot');
  if (!picture || document.body.classList.contains('editing')) return;
  const image = picture.querySelector('img');
  large.src = image.dataset[root.dataset.theme + 'Full'];
  large.alt = image.alt;
  large.width = image.width;
  large.height = image.height;
  scale(false);
  dialog.showModal();
});
get('fit').addEventListener('click', () => scale(box.dataset.zoom !== 'yes'));
large.addEventListener('click', () => scale(box.dataset.zoom !== 'yes'));
get('close-zoom').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

// The contact address stands reversed in the page so mail collectors cannot read it. The first pointer, focus or click
// turns it into a normal mail link that can also be copied; without this file it is still shown correctly by studio.css.
for (const link of document.querySelectorAll('.mail')) {
  const reveal = () => {
    const address = [link.dataset.user, link.dataset.domain].map((part) => [...part].reverse().join('')).join('@');
    link.href = `mailto:${address}`;
    link.textContent = address;
    link.removeAttribute('aria-label');
  };
  for (const kind of ['mouseenter', 'focus', 'click']) link.addEventListener(kind, reveal, { once: true });
}

// The download page asks GitHub for the latest release and shows a button for every file, the visitor's own system first and
// in the accent colour (founder, 27 December 2026). A new system appears as soon as its file is in the release. When GitHub
// does not answer, the written button to the release page stays, so nothing here may remove it before the list is complete.
const INSTALLERS = [['.exe', 'Windows', 'Installer'], ['.dmg', 'macOS', 'Intel'], ['.deb', 'Linux', 'Ubuntu and Debian'], ['.AppImage', 'Linux', 'AppImage'], ['.apk', 'Android', 'APK']];

// The visitor's system by its name in INSTALLERS, or '' when there is no file for it. Android also says "Linux", and an iPad
// says "Mac", so the order of the questions matters.
function visitorSystem() {
  const agent = navigator.userAgent;
  if (/Android/.test(agent)) return 'Android';
  if (/iPhone|iPad|CrOS/.test(agent) || (/Mac/.test(agent) && navigator.maxTouchPoints > 1)) return '';
  if (/Windows/.test(agent)) return 'Windows';
  if (/Mac/.test(agent)) return 'macOS';
  return /Linux/.test(agent) ? 'Linux' : '';
}

function element(tag, properties, ...children) {
  const made = Object.assign(document.createElement(tag), properties);
  made.append(...children);
  return made;
}

async function listDownloads(place) {
  const page = place.querySelector('a').href;
  place.classList.add('waiting');
  try {
    const answer = await fetch(page.replace('://github.com/', '://api.github.com/repos/'), { signal: AbortSignal.timeout(6000) });
    const release = await answer.json();
    // Files the app itself uses for updates have other endings and are not for visitors.
    const files = INSTALLERS.flatMap(([ending, system, kind]) => release.assets.filter((file) => file.name.endsWith(ending)).map((file) => {
      const arm = /aarch64|arm64/i.test(file.name);
      return { system, link: file.browser_download_url, detail: `${system === 'macOS' && arm ? 'Apple silicon' : arm ? `${kind}, ARM` : kind}, ${Math.round(file.size / 1048576)} MB` };
    }));
    if (!files.length) return;
    const own = visitorSystem();
    const list = (mine) => element('ul', {}, ...files.filter((file) => (file.system === own) === mine).map((file) => element('li', {},
      element('a', { className: mine ? 'btn' : 'btn quiet', href: file.link },
        element('strong', { textContent: mine ? `Download for ${file.system}` : file.system }), element('span', { textContent: file.detail })))));
    const notes = element('a', { href: release.html_url, target: '_blank', rel: 'noopener', textContent: 'Release notes' });
    place.replaceChildren(...[list(true), list(false)].filter((part) => part.children.length),
      element('p', {}, `Version ${release.tag_name.replace(/^v/, '')}. `, notes));
  } catch {
    // No connection, GitHub's hourly limit or an unexpected answer: the button to the release page is still there.
  } finally {
    place.classList.remove('waiting');
  }
}
if (get('downloads')) listDownloads(get('downloads'));

// Commands and instructions can be copied in one click.
for (const block of document.querySelectorAll('.code')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Copy';
  block.append(button);
}
document.addEventListener('click', async (event) => {
  const button = event.target.closest('.copy');
  if (!button) return;
  await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent);
  button.textContent = 'Copied';
  setTimeout(() => { button.textContent = 'Copy'; }, 1800);
});
