"""Build the revised landing pages inside the published Studio navigation and theme."""

import json
import re
from html import escape
from pathlib import Path

import discovery
import studio_articles


SOURCE = Path(__file__).parent / "studio"
STYLESHEET = '  <link rel="stylesheet" href="/assets/studio-pages.css">'
INSTALLER = '  <script defer src="/assets/installer.js"></script>'
DESCRIPTIONS = {
    "guides": ("Find out which AI models your computer can run, how much local AI costs "
               "and what stays on your device."),
    "get": ("Download Autobahn for Windows, macOS or Linux. "
            "Choose a model for your computer and start a chat."),
    "home": ("Run AI on your own computer. Autobahn recommends a model for your hardware, "
             "installs it and lets you use it from your other devices."),
}


def guide_directory(out):
    def icon(path):
        return ('<svg aria-hidden="true" fill="none" height="20" width="20" viewBox="0 0 24 24" '
                'stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" '
                f'stroke-width="1.7"><path d="{escape(path)}"></path></svg>')

    groups = json.loads((SOURCE / "guides.json").read_text(encoding="utf-8"))
    html = ['<main id="main">', '  <div class="guide-heading"><h1>Local AI, explained</h1></div>',
            '  <div class="guide-groups">']
    arrow = icon("m9 6 6 6-6 6")
    links = {}
    for group in groups:
        html.extend(['    <section>', f'      <h2>{icon(group["icon"])}{escape(group["title"])}</h2>',
                     '      <ul>'])
        for slug, label in group["links"].items():
            if not re.fullmatch(r"[a-z0-9-]+", slug) or slug in links:
                raise ValueError(f"Invalid or duplicate guide: {slug}")
            links[slug] = label
            html.append(f'        <li><a href="/guides/{slug}/"><span>{escape(label)}</span>{arrow}</a></li>')
        html.extend(['      </ul>', '    </section>'])
    published = {p.parent.name for p in (out / "guides").glob("*/index.html")}
    if published != links.keys():
        raise ValueError(f"Check the Studio guide list: {sorted(published ^ links.keys())}")
    html.extend(['  </div>', '</main>'])
    html.insert(-1, '  <p class="engine-link"><a class="more" href="/engine/">How Autobahn runs AI on your computer</a></p>')
    return "\n".join(html), links


def metadata(head, description, links):
    """Keep the social preview and structured data in sync with the page."""
    head = re.sub(r'((?:name|property)="(?:og:|twitter:)?description" content=")[^"]*"',
                  lambda m: m[1] + escape(description) + '"', head)
    before, tag, rest = head.partition('<script type="application/ld+json">')
    body, end, after = rest.partition("</script>")
    data = json.loads(body)
    for entry in data["@graph"]:
        if entry["@type"] == "ItemList" and links:
            base = next(item["url"] for item in data["@graph"] if item["@type"] == "CollectionPage")
            entry["itemListElement"] = [
                {"@type": "ListItem", "position": pos, "name": label, "url": f"{base}{slug}/"}
                for pos, (slug, label) in enumerate(links.items(), start=1)
            ]
        if entry["@type"] in ("SoftwareApplication", "WebSite", "WebPage", "CollectionPage"):
            entry["description"] = description
    encoded = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    return before + tag + encoded + end + after


def score_rows(rows):
    """Use like-for-like math results. The older speeds have an unresolved timing issue."""
    sample = [r for r in rows if r["device"] == "rtx-5090-laptop" and r["accuracy"] is not None]
    if not sample:
        raise ValueError("Check the homepage benchmark example against the public results")
    return "\n".join(
        f'<tr><th scope="row"><a href="/benchmarks/{escape(r["id"])}/">{escape(r["model"])}</a></th>'
        f'<td>{r["accuracy"]:.1f}%</td></tr>'
        for r in sorted(sample, key=lambda r: r["accuracy"], reverse=True)
    )


def build(out, rows):
    for name, description in DESCRIPTIONS.items():
        route = "" if name == "home" else name
        path = out / route / "index.html"
        shell = path.read_text(encoding="utf-8")
        head, start, body = shell.partition('<main id="main">')
        _, end, foot = body.partition("</main>")
        if not start or not end or '/assets/studio.js' not in head:
            raise ValueError(f"Expected a Studio page at {name}")
        links = {}
        if name == "guides":
            content, links = guide_directory(out)
        else:
            content = (SOURCE / f"{name}.html").read_text(encoding="utf-8").strip()
        if name == "home":
            content = content.replace("<!-- model-picker -->", discovery.model_picker(embedded=True))
            content = content.replace("<!-- score-rows -->", score_rows(rows))
            if discovery.ASSETS not in head:
                head = head.replace("</head>", discovery.ASSETS + "</head>")
        head = metadata(head, description, links)
        head = head.replace("<body>", '<body class="studio-page">')
        if STYLESHEET not in head:
            head = head.replace("</head>", STYLESHEET + "\n</head>")
        if name == "get":
            head = head.replace('<a class="btn" href="/get/">Get Autobahn</a>', '')
            if INSTALLER not in head:
                head = head.replace("</head>", INSTALLER + "\n</head>")
        path.write_text(head + content + foot, encoding="utf-8", newline="\n")

    studio_articles.build(out, STYLESHEET)
    for asset in ("studio.css", "studio-pages.css", "installer.js"):
        (out / "assets" / asset).write_bytes((SOURCE / asset).read_bytes())
