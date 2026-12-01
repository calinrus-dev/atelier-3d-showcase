# Atelier 3D

Desktop 3D interior design studio: scene editing, PBR materials, lighting,
walkthroughs, and delivery as images, 1080p video, vector PDF floor plans to
scale and CSV measurements.

**Tauri · Rust · React · TypeScript · WebGL** · v1.0, Windows x64. Closed
source, licensed.

**[Download v1.0 for Windows x64](https://github.com/calinrus-dev/atelier-3d-showcase/releases/tag/v1.0.0)**
· Evaluation licenses and QA: [message me on LinkedIn](https://www.linkedin.com/in/calinrus-dev/)
with your Windows version, CPU/GPU and the workflow you want to test.

The installer is not Authenticode-signed; verify it against `SHA256SUMS.txt`
(`Get-FileHash -Algorithm SHA256`).

![Atelier 3D editor: scene tree, viewport and properties](assets/editor.png)

| | |
|---|---|
| ![Presentation mode](assets/presentation.png) | ![Studio render](assets/studio-render.png) |
| Presentation mode | Render from a sample scene |

## Public sample: shortcut map

The editor's shortcut module, extracted and runnable without the app: key
normalization (Ctrl/⌘, numpad), aliases that only apply to default bindings,
reserved navigation/browser chords and conflict detection.

[Live demo](https://calinrus-dev.github.io/atelier-3d-showcase/) ·
[`samples/shortcuts.js`](samples/shortcuts.js) ·
[`test/shortcuts.test.mjs`](test/shortcuts.test.mjs)

[![Tests](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml/badge.svg)](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml)

```sh
node --test test/*.test.mjs
```

## Design notes

- **Tauri + WebView renderer** instead of bundling Chromium. Cost: testing
  WebView differences and the UI ↔ native boundary.
- **Dense layout**: scene, tree and properties next to the work; relies on
  focus order and shortcuts rather than more buttons.
- **Deliverables outside the viewer**: PDF and CSV force units, scale and
  traceability to survive export.

The sample proves the shortcut logic only, not 3D performance, licensing or
exports. Product source, engine and keys are private.
