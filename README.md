<p align="center">
  <img src="https://raw.githubusercontent.com/silasantosh/video-engine/main/assets/video-engine-banner.png" alt="Video Engine. The engine behind in-media." width="100%">
</p>

<p align="center">
  <img alt="CI" src="https://img.shields.io/github/actions/workflow/status/silasantosh/video-engine/ci.yml?branch=main&style=for-the-badge&label=CI">
  <img alt="Remotion" src="https://img.shields.io/badge/built%20with-Remotion-6B3A8E?style=for-the-badge">
  <img alt="Licence" src="https://img.shields.io/badge/licence-MIT-6B3A8E?style=for-the-badge">
  <img alt="Free" src="https://img.shields.io/badge/cost-free%20to%20run-6B3A8E?style=for-the-badge">
</p>

This is the video engine behind [in-media](https://in-media.in), a personal project. Write a video as plain text in `content/shorts.json`. The engine reads it, adds a voice, and renders a vertical 1080x1920 video on free GitHub Actions.

<p align="center">
  <img src="https://raw.githubusercontent.com/silasantosh/video-engine/main/assets/sample-frame.png" alt="A rendered sample frame" width="240">
</p>

## 🎯 What it does

| | Step | What happens |
|:-:|:--|:--|
| 📝 | Write | One entry per video in `content/shorts.json` or `content/longs.json` |
| 🔊 | Voice | `scripts/tts.mjs` makes the narration |
| 🎬 | Render | Remotion builds the video from `src/` |
| 🤖 | Automate | Add a scheduled GitHub Action to render on a timer |
| ✅ | Check | `npm run validate` catches bad content before it renders |

## 🚀 Try it

| Step | Do this |
|:-:|:--|
| 1️⃣ | `npm ci` |
| 2️⃣ | `npm run dev` to open the Remotion studio |
| 3️⃣ | `npm run render` to make `out/ic-short.mp4` |

## 🧪 Checks

| Command | What it checks |
|:--|:--|
| `npm run typecheck` | TypeScript has no errors |
| `npm run validate` | The content files have the right fields |
| `npm test` | 5 tests on the content rules |

The same three run on every push (see `.github/workflows/ci.yml`).

## ⚙️ Settings

| File | Use |
|:--|:--|
| `config/project.json` | Account name, worker URL and timezone for publishing |
| `.env.example` | The secrets that publishing needs. Keep real values in GitHub Actions secrets, never in files |

## 🗂️ Layout

| Path | What it is |
|:--|:--|
| `content/` | The video scripts (2 sample videos) |
| `src/` | Remotion compositions |
| `scripts/` | Voice, validation and publishing |
| `tests/` | Content tests |
| `public/` | The logo used in videos |
| `.github/workflows/` | CI and a secret scan |

## 🤝 Contribute

Small fixes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).
