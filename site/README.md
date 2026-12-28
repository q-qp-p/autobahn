# Autobahn website

The public website is generated into `docs/` from this folder. Run `python site/build.py` with Python 3.12 or newer from the repository root, with `AUTOBAHN_WEBSITE_DATA_DIR` set to the required input directory. The static pages, assets and sitemap are checked into the repository so publication needs no dependency installation or build.

## Studio pages

Run `python site/build.py --studio` to rebuild the Studio pages and performance views using the checked-in public data. Edit the page content and styles in `site/studio/` and the descriptions in `site/studio.py`. The renderer reuses the existing Studio document head, navigation, footer and theme in `docs/`. The shared header, responsive widths and selected controls live in `site/studio/studio.css`. Edit the short guides and technical introductions in `site/studio/articles.json`. Their command blocks, reference tables and app screenshots live in `site/studio/references/`. To update the benchmark instructions or measurement notes, edit the corresponding template in `site/benchmarks/`.

## Hardware and engine guides

Use the full Studio command above to generate these pages. The hardware finder uses published file sizes in GB. Its bars compare a download with the selected capacity. Actual runtime memory depends on the engine, cache, precision, context and other work on the computer. Each file links to its source. Verify the sizes, engine requirements and hardware links again when updating the guides in `site/discovery/`. Keep hardware guides outside the measured-results directory in the Performance UI.

The six December 20 speed records predate the change described in [v0.1.15](https://github.com/tebjan/autobahn/releases/tag/v0.1.15). Before promoting a result, confirm which timer produced it or rerun on equivalent hardware. Record the runner and version, model revision, quantization, power limit, concurrency, prompt and output lengths, repetitions and aggregation. Publish reviewed aggregates only. Compare engines only on matched runs.

## Studio performance views

Run `python site/build.py --studio-performance` after changing the performance JS or CSS, or refreshing the published Studio pages. This standalone step reads the display values already in `docs/` and needs no measurement archive. It leaves the static pages readable without JavaScript. The normal full build targets the older project-site layout.

Preview with `python -m http.server 8000 --bind 127.0.0.1 --directory docs` and open `/benchmarks/`. Check the four topics, filters, sorting, Back, chart and comparison on desktop and phone in light and dark modes.

## Full website

Regenerate the 1200×630 Open Graph PNG and optimized JPEG, plus the PNG icons, with `python site/social_card.py` (Pillow and PyMuPDF), then rebuild the website to refresh the image URL in social metadata. The generator uses the existing office photograph, wordmark, primary icon and bundled typeface.

Build from reviewed aggregate evidence. The generated static pages present human-readable hardware and model directories and quality and speed comparisons. Raw JSON and CSV, individual run details and detailed receipts remain private. Keep private engine builds, hostnames, file paths, prompts and unreleased product information out of this repository. Regenerate the site when approved aggregate evidence or releases change. Publication requires no data downloads.

Pages uses the `Publish website` workflow with the dedicated self-hosted Windows runner label `autobahn-pages`. Push and deployment require explicit owner approval. The repository owner starts publication manually from the main branch. A deployment uploads only `docs/`.
