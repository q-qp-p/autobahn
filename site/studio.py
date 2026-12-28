"""Build the revised landing pages inside the published Studio navigation and theme."""

import json
import re
from html import escape
from pathlib import Path


SOURCE = Path(__file__).parent / "studio"
STYLESHEET = '  <link rel="stylesheet" href="/assets/studio-pages.css">'
INSTALLER = '  <script defer src="/assets/installer.js"></script>'
DESCRIPTIONS = {
    "get": ("Download Autobahn for Windows, macOS or Linux. "
            "Choose a model for your computer and start a chat."),
    "home": ("Run AI on your own computer. Autobahn recommends a model for your hardware, "
             "installs it and lets you use it from your other devices."),
}


def metadata(head, description):
    """Keep the social preview and structured data in sync with the page."""
    head = re.sub(r'((?:name|property)="(?:og:|twitter:)?description" content=")[^"]*"',
                  lambda m: m[1] + escape(description) + '"', head)
    before, tag, rest = head.partition('<script type="application/ld+json">')
    body, end, after = rest.partition("</script>")
    data = json.loads(body)
    for entry in data["@graph"]:
        if entry["@type"] in ("SoftwareApplication", "WebSite", "WebPage", "CollectionPage"):
            entry["description"] = description
    encoded = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    return before + tag + encoded + end + after


def build(out):
    for name, description in DESCRIPTIONS.items():
        route = "" if name == "home" else name
        path = out / route / "index.html"
        shell = path.read_text(encoding="utf-8")
        head, start, body = shell.partition('<main id="main">')
        _, end, foot = body.partition("</main>")
        if not start or not end or '/assets/studio.js' not in head:
            raise ValueError(f"Expected a Studio page at {name}")
        head = metadata(head, description)
        head = head.replace("<body>", '<body class="studio-page">')
        if STYLESHEET not in head:
            head = head.replace("</head>", STYLESHEET + "\n</head>")
        if name == "get" and INSTALLER not in head:
            head = head.replace("</head>", INSTALLER + "\n</head>")
        content = (SOURCE / f"{name}.html").read_text(encoding="utf-8").strip()
        path.write_text(head + content + foot, encoding="utf-8", newline="\n")

    for asset in ("studio-pages.css", "installer.js"):
        (out / "assets" / asset).write_bytes((SOURCE / asset).read_bytes())
