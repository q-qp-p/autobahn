<h1 align="center">
  <a href="https://autolocal.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/autobahn-wordmark-dark.svg">
      <img src="docs/assets/autobahn-wordmark.svg" width="290" alt="Autobahn">
    </picture>
  </a>
</h1>

<h3 align="center">Autobahn makes your computer the most productive local AI workstation.</h3>

<p align="center">
  Run local LLMs on Windows, macOS and Linux.<br>
  Connect them to Claude Code, Codex or OpenCode.
</p>

<p align="center">
  <a href="https://autolocal.app/get/"><strong>Download</strong></a> &nbsp;·&nbsp;
  <a href="https://autolocal.app/guides/">Guides</a> &nbsp;·&nbsp;
  <a href="#performance">Benchmarks</a>
</p>

<p align="center">
  <a href="https://github.com/tebjan/autobahn/releases/latest"><img src="https://img.shields.io/github/v/release/tebjan/autobahn?style=flat-square&amp;color=8EDBE8&amp;labelColor=25282D&amp;label=Release" alt="Latest release"></a>
  <a href="https://github.com/tebjan/autobahn"><img src="https://img.shields.io/github/stars/tebjan/autobahn?style=flat-square&amp;color=F2F1EE&amp;labelColor=25282D&amp;label=Stars" alt="GitHub stars"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/showcase-2x/quotes-dark.png">
  <img src="docs/assets/showcase-2x/quotes-light.png" width="100%" alt="Autobahn compares two workshop venues for 18 people and shows when the cheaper room is worth booking.">
</picture>

## Your first chat

1. Install the Autobahn alpha for Windows, macOS or Linux.
2. Download the model Autobahn recommends for your graphics card and memory.
3. Paste two quotes into a chat and ask, “Which venue costs less for 18 people if we need a projector?”

Autobahn sets up the engine and runs the model on your computer. You can [attach documents](https://autolocal.app/docs/chats-and-tasks/), schedule a [weekly review](https://autolocal.app/docs/workflows/) or [connect your phone](https://autolocal.app/docs/getting-started/) to the same model.

## Connect a coding agent

Start a model in Autobahn. Paste this prompt into [Claude Code, Codex or OpenCode](https://autolocal.app/guides/install-with-ai-agent/) to connect it to your local model.

```text
Run "autobahn clients list"
to find your client name.
Run "autobahn clients connect"
with that name.
```

Autobahn saves your previous settings. To restore them, run `autobahn clients disconnect` with the same name.

## Performance

We tested four models on an RTX 5090 Laptop GPU (24 GB, 175 W). We sent one request at a time with about 16,000 input tokens. Both speeds are in tokens per second.

| Model | Answer | Input |
| :--- | ---: | ---: |
| [Qwen4-35B-A3B](https://autolocal.app/benchmarks/qwen4-35b-a3b-rtx-5090-laptop/) | 324.2 | 15,171.2 |
| [Qwen3.8 27B](https://autolocal.app/benchmarks/qwen3-8-27b-rtx-5090-laptop/) | 279.8 | 6,037.4 |
| [Mistral 5 Nano Preview](https://autolocal.app/benchmarks/mistral-5-nano-preview-rtx-5090-laptop/) | 170.2 | 5,848.4 |
| [Muse Glimmer 1.5 30B](https://autolocal.app/benchmarks/muse-glimmer-1-5-30b-rtx-5090-laptop/) | 108.3 | 5,776.5 |

[All benchmarks](https://autolocal.app/benchmarks/) · [How we measure](https://autolocal.app/benchmarks/method/)

### Benchmark your computer

Open **Devices**, select this computer and choose an installed model under **Benchmark**. Select **Start**, then **View** to read the report.

Your result stays on your computer unless you choose **Send**. We publish [reviewed summaries](https://autolocal.app/benchmarks/start/) and keep individual reports private.

## How Autobahn started

Autobahn started with a week of tuning GPU kernels on a laptop. By the end of that week, eight coding agents were running on it in parallel, generating over 700 tokens per second in total.

We’ve been programming GPUs for over two decades. We still tune kernels by hand, and our optimization agents work on new ones around the clock.

## Contributing

This repository contains the [website source](site/) and hosts [app releases](https://github.com/tebjan/autobahn/releases). It doesn’t include the source code for the desktop app or inference engine.

For website fixes, edit [`site/`](site/README.md) and open a pull request. Report app issues on [Discord](https://discord.gg/A2TcnRJXmQ). Include your operating system, Autobahn version and steps to reproduce the problem.
