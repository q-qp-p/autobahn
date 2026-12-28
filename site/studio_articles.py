"""Render the existing Studio guide URLs using the shared navigation and footer."""

import json
import re
from html import escape
from pathlib import Path

SOURCE = Path(__file__).parent / "studio"


def reference(slug):
    return (SOURCE / "references" / f"{slug}.html").read_text(encoding="utf-8").strip()


def article(slug, info):
    title, lead = escape(info["title"]), escape(info["lead"])
    if photo := info.get("photo"):
        # Decorative. Keep all instructions in text, including on narrow screens.
        visual = (f'<img class="article-photo" alt="" src="/assets/{photo}-small.webp" '
                  f'srcset="/assets/{photo}-small.webp 900w, /assets/{photo}.webp 1500w" '
                  'sizes="(max-width:760px) 94vw, 42vw" width="1500" height="1000">')
    else:
        visual = reference(slug)  # Existing interactive screenshots and theme variants.
    intro = (f'<header class="article-intro">\n'
             f'  <div><h1>{title}</h1><p>{lead}</p></div>\n  {visual}\n</header>')
    if sections := info.get("sections"):
        answers = "\n".join(
            f'<section><h2>{escape(question)}</h2><p>{escape(reply)}</p></section>'
            for question, reply in sections.items())
        links = "\n".join(f'<a href="{escape(url)}" class="more">{escape(label)}</a>'
                          for url, label in info["links"].items())
        body = f'<div class="article-answers">\n{answers}\n</div>\n<div class="links">{links}</div>'
        kind = "everyday"
    else:
        body = f'<div class="prose">\n{reference(slug)}\n</div>'
        kind = "reference"
    return f'<main id="main">\n<article class="guide-article {kind}">\n{intro}\n{body}\n</article>\n</main>'


def article_head(head, title, lead):
    head = re.sub(r"<title>.*?</title>", lambda m: f"<title>{escape(title)} | Autobahn</title>", head)
    for field, value in (("title", title), ("description", lead)):
        head = re.sub(fr'((?:name|property)="(?:og:|twitter:)?{field}" content=")[^"]*"',
                      lambda m: m[1] + escape(value) + '"', head)
    before, tag, rest = head.partition('<script type="application/ld+json">')
    payload, end, after = rest.partition("</script>")
    data = json.loads(payload)
    # Keep question markup only when visitors can see the same question and answer.
    graph = data["@graph"]
    if not title.endswith("?"):
        graph[:] = [node for node in graph if node["@type"] != "FAQPage"]
    for node in graph:
        if node["@type"] == "TechArticle":
            node.update(name=title, headline=title, description=lead)
        elif node["@type"] == "HowTo":
            node.update(name=title, description=lead)
        elif node["@type"] == "FAQPage":
            node["mainEntity"] = [{"@type": "Question", "name": title,
                                   "acceptedAnswer": {"@type": "Answer", "text": lead}}]
        elif node["@type"] == "BreadcrumbList":
            node["itemListElement"][-1]["name"] = title
    return before + tag + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + end + after


def build(out, stylesheet):
    entries = json.loads((SOURCE / "articles.json").read_text(encoding="utf-8"))
    paths = {p.parent.name: p for p in (out / "guides").glob("*/index.html")
             if p.parent.name != "hardware-fit"}
    if paths.keys() != entries.keys():
        raise ValueError(f"Check the Studio articles: {sorted(paths.keys() ^ entries.keys())}")
    summary = out / "llms.txt"
    listing = summary.read_text(encoding="utf-8")
    for slug, info in entries.items():
        path = paths[slug]
        head, start, body = path.read_text(encoding="utf-8").partition('<main id="main">')
        _, end, foot = body.partition("</main>")
        if not start or not end or '/assets/studio.js' not in head:
            raise ValueError(f"Missing Studio shell at {slug}")
        head = article_head(head, info["title"], info["lead"])
        head = head.replace("<body>", '<body class="studio-page">')
        if stylesheet not in head:
            head = head.replace("</head>", stylesheet + "\n</head>")
        path.write_text(head + article(slug, info) + foot, encoding="utf-8", newline="\n")
        listing = re.sub(fr"^- \[.*?\]\((https://autolocal\.app/guides/{slug}/)\).*$",
                         lambda m: f'- [{info["title"]}]({m[1]}): {info["lead"]}', listing, flags=re.M)
    summary.write_text(listing, encoding="utf-8", newline="\n")
    print(f"Built {len(entries)} Studio guide articles.")
