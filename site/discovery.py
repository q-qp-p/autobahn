"""Static Studio hardware and engine guides. Uses only public specifications and file listings."""
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).parent / "discovery"
BASE = "https://autolocal.app/"
SPECS = json.loads((ROOT / "hardware.json").read_text(encoding="utf-8"))
PROFILES = (
    ("gpu", "PC with a graphics card", "Graphics memory (VRAM)", [6, 8, 12, 16, 24]),
    ("mac", "Mac with Apple silicon", "Unified memory", [8, 16, 24, 32, 48, 64]),
    ("cpu", "PC without a graphics card", "System memory (RAM)", [8, 16, 24, 32, 48, 64]),
)
FILES = [(4, 2.5), (8, 5.03), (14, 9), (32, 19.8)]
ENGINE = "How Autobahn runs AI on your computer"
FINDER = "Can my computer run local AI?"
FIT = "guides/hardware-fit"
ASSETS = '''  <link rel="stylesheet" href="/assets/discovery.css">
  <script defer src="/assets/discovery.js"></script>
'''


def link(label, url, cls="more"):
    return f'<a class="{cls}" href="{escape(url)}">{escape(label)}</a>'


def chips(sizes, active):
    return "".join(f'<button type="button" aria-pressed="{str(size == active).lower()}" '
                   f'data-gb="{size}">{size} GB</button>' for size in sizes)


def chart(memory, kind, sizes=None, *, heading="h2"):
    """The shaded portion is the part of a file beyond nominal installed capacity."""
    scale = max(24, memory)
    picker = ""
    if sizes:
        options = "".join(
            f'<option value="{size}"{" selected" if size == memory else ""}>{size} GB</option>'
            for size in sizes)
        picker = f'<select hidden aria-label="Memory in gigabytes" data-capacity>{options}</select>'
    rows = []
    for model, size in FILES:
        href = f"https://huggingface.co/Qwen/Qwen3-{model}B-GGUF/tree/main"
        rows.append(f'''<li data-size="{size}">
          {link(f"Qwen3 {model}B", href, "weight-name")}
          <div class="weight-track" aria-hidden="true">
            <i style="width:{min(memory,size)/scale*100:.4f}%"></i>
            <b style="width:{max(0,size-memory)/scale*100:.4f}%"></b>
          </div>
          <span>{size} GB</span>
        </li>''')
    return f'''<div class="size-panel" data-kind="{kind}">
      <div class="chart-title"><{heading}>Model file sizes</{heading}>{picker}</div>
      <ul class="weight-rows" style="--limit:{memory/scale*100:.4f}%">{"".join(rows)}</ul>
      <div class="size-key"><span class="limit-key" aria-live="polite">{memory} GB {kind}</span>
        <span class="over-key"{" hidden" if memory >= 19.8 else ""}>Exceeds memory</span></div>
      <p>GGUF files (Q4_K_M). Leave room for the engine and your chat.</p>
    </div>'''


def library():
    def row(path, label):
        return f'<li><a href="/hardware/{path}/">{label}</a></li>'
    return f'''<div class="machine-library" id="hardware-guides">
      <div><h2>By computer</h2><ul>
      {row("apple-m4", "Apple M4 Mac")}{row("rtx-3060", "GeForce RTX 3060")}
      {row("rtx-4090", "GeForce RTX 4090")}{row("cpu-only", "PC without a dedicated GPU")}
      </ul></div>
      <div><h2>By graphics memory</h2><ul>
      {"".join(row(f"{n}gb-vram", f"{n} GB of VRAM") for n in PROFILES[0][3])}
      </ul></div>
    </div>'''


def model_picker(*, embedded=False):
    return f'''<div class="fit-grid" data-fit>
      <div class="fit-form">
        <label for="system-kind">Computer</label>
        <select id="system-kind">
          {"".join(f'<option value="{key}" data-label="{kind}" data-sizes="{",".join(map(str,sizes))}">{label}</option>' for key,label,kind,sizes in PROFILES)}
        </select>
        <div class="fit-name" id="memory-label">Graphics memory (VRAM)</div>
        <div class="memory-picks" role="group" aria-labelledby="memory-label">{chips(PROFILES[0][3],8)}</div>
        <div class="fit-answer" aria-live="polite" aria-atomic="true">
          <p>Try Qwen3 8B for short chats. For long documents, 4B leaves more room for text.</p>
          {link("8 GB guide", "/hardware/8gb-vram/")}
        </div>
        <details class="find-memory"><summary>How do I check my memory?</summary>
          <p data-hint>On Windows, open Task Manager. Under Performance, choose GPU and look for dedicated GPU memory.</p>
        </details>
      </div>
      {chart(8, "VRAM", heading="h3" if embedded else "h2")}
    </div>'''


def finder():
    return f'''<div class="guide-heading"><h1>{FINDER}</h1></div>
    {model_picker()}
    <div class="fit-cta">{link("Get Autobahn", "/get/", "btn")}{link("How Autobahn runs AI", "/engine/")}</div>
    {library()}'''


def guide(info):
    flavor = {"mac":"unified memory","cpu":"RAM","gpu":"VRAM"}[info.get("type","gpu")]
    sources = " ".join(link(label, url) for label, url in info["links"])
    advice = ' data-mac-advice' if info.get('type') == "mac" else ''

    return f'''<div class="hardware-story">
      <div class="guide-head">
        <h1>{escape(info["title"])}</h1>
        <p{advice}>{escape(info["summary"])}</p>
        <div class="fit-cta">{link("Get Autobahn", "/get/", "btn")}{link("Other hardware", "/guides/hardware-fit/")}</div>
      </div>
      {chart(info["memory"],flavor,info.get("sizes"))}
    </div>
    <div class="guide-body">
      <div><h2>{escape(info["question"])}</h2><p>{escape(info["answer"])}</p></div>
      <div><h2>{escape(info["second"])}</h2><p>{escape(info["test"])}</p></div>
    </div>
    <details class="guide-references">
      <summary>Sources and related guides</summary>
      <div class="links">{sources}
        {link("Compatible engines", "/engine/#compatibility")}
        {link("Run a benchmark", "/benchmarks/start/")}</div>
    </details>'''


def page(shell, route, heading, title, description, body):
    """Use Studio's public page furniture and replace its route-specific fields."""
    canonical = urljoin(BASE, route + "/")
    section = "Hardware" if route.startswith("hardware/") else "Guides"
    parent = f"/{section.lower()}/"
    shell = shell.replace('data-page="guides/setup/"', f'data-page="{route}/"')
    if section == "Hardware":
        shell = shell.replace('href="/guides/" aria-current="page"', 'href="/guides/"')
        shell = shell.replace('href="/benchmarks/">Performance', 'href="/benchmarks/" aria-current="page">Performance', 1)
    head, rest = shell.split('<main id="main">', 1)
    foot = rest.split("</main>", 1)[1]
    head = re.sub(r"<title>.*?</title>", f"<title>{escape(title)}</title>", head)
    for field, value in [("description", description), ("og:description", description),
                         ("twitter:description", description), ("og:title", heading),
                         ("twitter:title", heading), ("og:url", canonical)]:
        head = re.sub(fr'((?:property|name)="{field}" content=")[^"]*"', lambda m:m[1]+escape(value)+'"', head)
    head = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{canonical}">', head)
    start, payload = head.split('<script type="application/ld+json">', 1)
    structured, end = payload.split("</script>", 1)
    org = next(x for x in json.loads(structured)["@graph"] if x["@type"] == "Organization")
    crumbs = [("Home", "/"), (section, parent), (heading, f"/{route}/")]
    data = {"@context":"https://schema.org", "@graph":[org, {
        "@type":"WebPage", "name":heading, "url":canonical, "description":description,
        "inLanguage":"en", "publisher":{"@id":org["@id"]}},
        {"@type":"BreadcrumbList", "itemListElement":[
            {"@type":"ListItem", "position":i, "name":text, "item":urljoin(BASE, url)}
            for i,(text,url) in enumerate(crumbs,1)]}]}
    head = start + '<script type="application/ld+json">' + json.dumps(data,ensure_ascii=False) + "</script>" + end
    head = head.replace("<body>",'<body class="studio-page">').replace("</head>", ASSETS + "</head>")
    return head + f'<main id="main" class="discovery">\n{body}\n</main>' + foot


def build(out):
    shell = (out / "guides/setup/index.html").read_text(encoding="utf-8")
    pages = {
        FIT: (FINDER, "Can my computer run local AI? Model size calculator | Autobahn",
              "Compare model downloads with the memory on your Mac, graphics card or PC.", finder()),
        "engine": (ENGINE, "How Autobahn selects a local AI inference engine | Autobahn",
                   "Find an inference engine for your hardware and see how Autobahn sets up a local model.",
                   (ROOT / "engine.html").read_text(encoding="utf-8").strip()),
    }
    for slug, info in SPECS.items():
        name = info["title"]
        pages[f"hardware/{slug}"] = (name, name + " | Autobahn", info["summary"], guide(info))
    for route, fields in pages.items():
        path = out / route / "index.html"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(page(shell, route, *fields), encoding="utf-8", newline="\n")
    for asset in ["discovery.css", "discovery.js"]:
        (out / "assets" / asset).write_bytes((ROOT / asset).read_bytes())
    sitemap = out / "sitemap.xml"
    xml = sitemap.read_text(encoding="utf-8")
    for route in sorted(pages):
        url = urljoin(BASE, route + "/")
        if f"<loc>{url}</loc>" not in xml:
            xml = xml.replace("</urlset>", f"  <url><loc>{url}</loc></url>\n</urlset>")
    sitemap.write_text(xml, encoding="utf-8", newline="\n")
    summary = out / "llms.txt"
    data = summary.read_text(encoding="utf-8").split("\n## Choosing local hardware\n")[0].rstrip()
    data = re.sub(r'^- \[Can my computer run local AI\?\].*$', f"- [{FINDER}]({BASE}{FIT}/)", data, flags=re.M)
    data = re.sub(r"^Autobahn is a complete, privacy-focused.*$",
                  "Autobahn sets up local AI models and inference engines on Windows, macOS and Linux. "
                  "Other apps can use a model through its local server.", data, flags=re.M)
    data = re.sub(r"^- Full-stack optimization: .*?\n", "", data, flags=re.M)
    data = re.sub(r"^- Multi-engine automatic setup: .*",
                  "- Available engines depend on the hardware, operating system and model.", data, flags=re.M)
    data = data.replace("It installs the best AI model and the fastest engine for your hardware and keeps improving them.",
                        "It recommends a model and an engine for your hardware.")
    data = data.replace("speed and math accuracy by model and graphics card",
                        "historical speed results from 20 December 2026 predate a timing correction in v0.1.15")
    data += "\n\n## Choosing local hardware\n\n" + "\n".join(
        f"- [{fields[0]}]({BASE}{route}/)" for route,fields in pages.items() if route != FIT)
    summary.write_text(data + "\n", encoding="utf-8", newline="\n")
    print(f"Built {len(pages)} Studio guides, including the hardware finder and engine overview.")
