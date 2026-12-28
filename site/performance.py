"""Build the performance enhancement from Studio's published HTML, without run data."""

import json
import re
from html import unescape
from pathlib import Path


SOURCE = Path(__file__).parent
TOPICS = ("benchmarks", "hardware", "models", "compare")
STUDIO = '  <script defer src="/assets/studio.js"></script>'
ASSETS = '''
  <link rel="stylesheet" href="/assets/performance.css">
  <script defer src="/assets/performance.js"></script>'''


def text(markup, tag):
    match = re.search(fr"<{tag}>([^<]*)</{tag}>", markup)
    if not match:
        raise ValueError(f"Missing Studio {tag}")
    return unescape(match[1])


def measurement(key, body, devices):
    """Only copy values printed on a published model/hardware result page."""
    fields = {name: unescape(value) for name, value in
              re.findall(r"<dt>([^<]+)</dt><dd>([^<]+)</dd>", body)}

    def number(field, unit):
        value = fields[field]
        if value == "Not measured":
            return None
        if not value.endswith(unit):
            raise ValueError(f"Unexpected {field} unit on {key}")
        return float(value.removesuffix(unit).replace(",", ""))

    pairs = [device for device in devices if key.endswith("-" + device)]
    if len(pairs) != 1:
        raise ValueError(f"Ambiguous hardware on {key}")
    device = pairs[0]
    return dict(id=key, name=key.removesuffix("-" + device), device=device,
                model=text(body, "h1"), hardware=text(body, "p").split(" ·")[0],
                note=text(body.split('</dl>')[-1], "p"),
                answer=number("Answer generation", " tokens/s"),
                prompt=number("Prompt processing", " tokens/s"),
                accuracy=number("GSM8K", "% accuracy"), date=fields["Measured"],
                engine=fields["Engine"], workload=fields["Prompt and concurrency"],
                repeats=fields["Speed test"])


def reference_links(route, page):
    """Keep these links available in both the static and the enhanced view."""
    page = re.sub(r"<!--studio-note-->.*?<!--/studio-note-->", "", page, flags=re.S)
    section, _, detail = route.partition("/")
    if section == "compare" or detail in {"method", "start"}:
        return page
    descriptions = {
        "hardware": "See which models to try on your computer. Compare graphics cards in the December tests. Some speeds may be too high.",
        "models": "Compare local models by hardware, input speed and math accuracy. The December speed tests predate a timing correction.",
        "benchmarks": "Compare local AI models by graphics card or test your own computer. Some December results may overstate speed.",
    }
    if route in descriptions:
        previous = re.search(r'<meta name="description" content="([^"]+)">', page)
        if previous:
            page = page.replace(previous[1], descriptions[route])
    banner = ""
    if route == "hardware":
        banner = (
            '<div class="hardware-paths"><div><h2>Can my computer run local AI?</h2>'
            '<a class="finder-link" href="/guides/hardware-fit/">Check model sizes</a></div>'
            '<div class="guide-shortcuts"><span>Hardware guides</span>'
            '<a href="/hardware/rtx-3060/">RTX 3060</a><a href="/hardware/rtx-4090/">RTX 4090</a>'
            '<a href="/hardware/apple-m4/">Apple M4</a><a href="/hardware/cpu-only/">CPU only</a></div></div>'
        )
    warning = ('<aside class="timing-note">Speeds from 20 Dec 2026 may be too high. '
               '<a href="/benchmarks/method/">What changed</a></aside>')
    note = f'<!--studio-note--><div class="result-notes">{banner}{warning}</div><!--/studio-note-->'
    return re.sub(r'(<nav class="section-nav"[^>]*>.*?</nav>)', lambda m:m[1]+note, page, count=1, flags=re.S)


def build(out):
    files = {path.parent.relative_to(out).as_posix(): path
             for topic in TOPICS for path in sorted((out / topic).rglob("index.html"))
             if 'class="discovery"' not in path.read_text(encoding="utf-8")}
    devices = [route.split("/")[1] for route in files if route.startswith("hardware/")]
    titles, rows, pages = {}, [], {}
    for route, path in files.items():
        if not re.fullmatch(r"[a-z0-9-]+(?:/[a-z0-9-]+)?", route):
            raise ValueError(f"Unexpected route {route}")
        page = path.read_text(encoding="utf-8")
        if page.count(STUDIO) != 1:
            raise ValueError(f"Expected a Studio page at {route}")
        if route in ("benchmarks/start", "benchmarks/method"):
            article = (SOURCE / f"{route}.html").read_text(encoding="utf-8").strip()
            before, start, body = page.partition('<main id="main">')
            _, end, after = body.partition("</main>")
            if not start or not end:
                raise ValueError(f"Missing main content at {route}")
            page = before + article + after
        titles[route] = text(page, "title")
        if route.startswith("benchmarks/") and route not in ("benchmarks/start", "benchmarks/method"):
            body = page.split('<main id="main">', 1)[1].split("</main>", 1)[0]
            row = measurement(route.split("/")[1], body, devices)
            if not row["answer"] or row["answer"] < 0:
                raise ValueError(f"Missing answer speed on {route}")
            if "models/" + row["name"] not in files:
                raise ValueError(f"Missing model page for {route}")
            rows.append(row)
        pages[path] = reference_links(route, page).replace(ASSETS, "").replace(STUDIO, STUDIO + ASSETS)
    if not rows or not set(TOPICS).issubset(files):
        raise ValueError("Incomplete Studio performance pages")

    script = (SOURCE / "performance.js").read_text(encoding="utf-8")
    summary = json.dumps(dict(rows=rows, titles=titles), ensure_ascii=False, allow_nan=False, indent=2)
    script = script.replace("/* PUBLIC_SUMMARY */ null", summary)
    (out / "assets/performance.js").write_text(script, encoding="utf-8", newline="\n")
    css = (SOURCE / "performance.css").read_text(encoding="utf-8")
    (out / "assets/performance.css").write_text(css, encoding="utf-8", newline="\n")
    for path, page in pages.items():
        path.write_text(page, encoding="utf-8", newline="\n")
    print(f"Built {len(rows)} public results and {len(pages)} Studio pages.")
    return rows
