### Screen Recorder

**Private, offline browser screen recorder**

Record your screen in the browser, pause and resume anytime, then export as MP4 or GIF — all without leaving your device.

- **Works 100% offline** — no internet, no uploads; the recording never leaves your device
- **Install as a web app** — add it to your home screen and launch it like a native app
- **Unlimited recording time** — record as long as you need, with no watermarks
- **Save as MP4 or GIF** — export high-quality video or lightweight looping clips
- **Pause and resume** — stop when needed and continue later without starting over
- **Private by design** — microphone + system audio, 1080p @ 60 FPS, fully client-side

### Features

Record in three simple steps:

1. **Choose your screen** — a tab, a window, or your entire screen
2. **Record and pause** — start, pause when needed, and resume anytime
3. **Save and share** — download MP4 or GIF directly to your device

### Tech Stack

- Next.js
- React
- TailwindCSS
- DaisyUI
- Zustand (state management)

### Project Structure

Monorepo powered by [Turbo](https://turbo.build/).

```
browser-screen-recorder/
├── apps/next-record-app/      # Recorder frontend (landing + recorder UI)
└── services/aws-nextjs-static-deploy/   # AWS CDK deployment (git submodule)
```

- `apps/next-record-app` — the recorder web app (landing page, recorder, i18n, theme, dark mode)
- `services/aws-nextjs-static-deploy` — deploys the built app as static site to AWS (git submodule)

### Getting Started

```bash
# Install dependencies
yarn install

# Run the app
yarn dev
```

### Design PNGs

`yarn design` reads `design.svg` and renders every `<!-- script-hook: to-png <path> -->` page to `<path>`, combining it with the design system page.
