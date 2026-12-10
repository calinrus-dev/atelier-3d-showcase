# Atelier 3D

Atelier 3D is a licensed Windows x64 desktop studio for interior design. Edit rooms and finishes, compare costs with a client, and deliver scaled vector floor plans, quantities, images, 1080p video and project reports.

[![Public showcase tests](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml/badge.svg)](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml) [![Latest release](https://img.shields.io/github/v/release/calinrus-dev/atelier-3d-showcase?include_prereleases)](https://github.com/calinrus-dev/atelier-3d-showcase/releases) [![Public code: MIT](https://img.shields.io/badge/showcase%20code-MIT-blue.svg)](LICENSE)

[Explore the studio in English](https://calinrus-dev.github.io/atelier-3d-showcase/) · [Ver el estudio en español](https://calinrus-dev.github.io/atelier-3d-showcase/es/) · [Try the keyboard demo](https://calinrus-dev.github.io/atelier-3d-showcase/demo/) · [Product page on calinrus.com](https://calinrus.com/en/products#atelier-3d)

![Serena sample living room in Atelier 3D with oak parquet, linen seating and warm side lighting](assets/serena-interior.png)

## Windows downloads

| Version | Windows x64 | Integrity |
| --- | --- | --- |
| [1.3.0 prerelease](https://github.com/calinrus-dev/atelier-3d-showcase/releases/tag/v1.3.0) | [Download the 1.3 installer](https://github.com/calinrus-dev/atelier-3d-showcase/releases/download/v1.3.0/Atelier-3D-1.3.0-Windows-x64-setup.exe) | [SHA256SUMS.txt for 1.3](https://github.com/calinrus-dev/atelier-3d-showcase/releases/download/v1.3.0/SHA256SUMS.txt) |
| [1.0.0 stable](https://github.com/calinrus-dev/atelier-3d-showcase/releases/tag/v1.0.0) | [Download the 1.0 installer](https://github.com/calinrus-dev/atelier-3d-showcase/releases/download/v1.0.0/Atelier-3D-1.0.0-Windows-x64-setup.exe) | [SHA256SUMS.txt for 1.0](https://github.com/calinrus-dev/atelier-3d-showcase/releases/download/v1.0.0/SHA256SUMS.txt) |

The installers are distributed without an Authenticode signature. Use PowerShell `Get-FileHash -Algorithm SHA256 <downloaded-file>` to check a download against its release manifest. Install the app and open its activation screen. Request an evaluation license by private message with your machine code, Windows version, CPU/GPU and the workflow you want to test. [Contact Calin Rus on LinkedIn](https://www.linkedin.com/in/calinrus-dev/).

The optional 1.3 project agent connects a model provider or an MCP server. Review proposed edits before applying them. Budget figures and notebook text each require permission for the current message. [Agent executable](https://github.com/calinrus-dev/atelier-3d-showcase/releases/download/v1.3.0/atelier-agent.exe) · [Agent CycloneDX component inventory](https://github.com/calinrus-dev/atelier-3d-showcase/releases/download/v1.3.0/atelier-agent.cdx.json)

## Working in 1.3

- **Measure and study the room.** Attach dimensions to model geometry, choose plan or 3D distance and carry the updated measurement into a scaled PDF plan. Set location, date, time and orientation for a solar study.
- **Compare client proposals.** Inspect the changed line items and totals by room. In the Serena sample, a fabric choice takes the sofa estimate from €1,450 to €1,720. The client can return their choice for the studio to export the chosen quantities and budget.
- **Write the handover documents.** Keep notes and finish schedules with the project. Set the studio, recipient, accent colour and page size, then export to Word or PDF. The published walkthrough excludes the notebook.
- **Prepare HD photos.** Refine the image and reuse its prepared scene for a new output resolution. Standard light sampling is the default. Radiance-cascade path guiding is optional and experimental.

On Intel Iris Xe, median linear RGB error at ten seconds increased with path guiding in both test rooms. In the emitter room it went from 0.05305 to 0.05456. In the window-lit room it went from 0.006582 to 0.011338. Each test used three paired seeds, five bounces, 80 × 80 pixels and an independent 4,096-sample reference.

[![Editor and room hierarchy in the Serena sample](assets/serena-studio.png)](assets/serena-studio.png)

## Public shortcut sample

The public JavaScript module demonstrates keyboard normalization for Ctrl, ⌘ and the numpad, aliases for default bindings, reserved chords and conflict detection. The commercial product source, engine and license issuer are private.

[Shortcut module](samples/shortcuts.js) · [Tests](test/shortcuts.test.mjs) · [Continuous integration](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml)

```sh
node --test test/*.test.mjs
```

## Design notes

- Tauri hosts the React and TypeScript editor in the system WebView. The Rust desktop boundary and WebGL renderer are tested together across editor workflows.
- The scene, project tree and selected object's properties sit side by side. Keyboard shortcuts and focus order support precise work in this dense layout.
- Scaled PDF plans and CSV quantities carry units and project context into the documents delivered outside the viewer.

[![Public showcase tests](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml/badge.svg)](https://github.com/calinrus-dev/atelier-3d-showcase/actions/workflows/verify.yml)

## License

The public showcase site, interactive demo, `samples/shortcuts.js`, and test suite in this repository are licensed under [MIT](LICENSE). Compiled Windows desktop installers (`Atelier-3D-*-setup.exe`, `atelier-agent.exe`) and the private application source code remain commercial, all rights reserved.
