# dwg-viewer-example

Live examples showing how to view **2D DWG, DXF, and PDF drawings** in the browser with the **x-viewer** WebGL / Three.js SDK.

**Try it:** [online viewer](https://cad.thingraph.site/) ·
[live SDK demos](https://dwg.thingraph.site/) ·
[VS Code: DWG Viewer](https://marketplace.visualstudio.com/items?itemName=thingraph.dwg-viewer) ·
[VS Code: CAD Viewer](https://marketplace.visualstudio.com/items?itemName=thingraph.cad-viewer) ·
[Google Drive](https://drive.thingraph.site/) — all built with `@x-viewer/core`.

## Run examples locally

```bash
npm install
npm start
```

Open `http://localhost:8080` in your browser.

---

## Install in your own project

`three` is a peer dependency so your app and x-viewer share a single copy of Three.js.

```bash
npm install three @x-viewer/core @x-viewer/plugins @x-viewer/dwg
```

Or use the drop-in `<x-viewer>` Web Component or React wrapper:

```bash
npm install three @x-viewer/element @x-viewer/dwg
# or for React 18/19:
npm install three @x-viewer/react @x-viewer/dwg
```

### Quick Start – Viewer2d (DWG / DXF)

```typescript
import { Viewer2d } from "@x-viewer/core";
import { enableDwgSupport } from "@x-viewer/dwg";

// Enable browser-side DWG parsing (loaded lazily on first DWG file)
enableDwgSupport();

const viewer = new Viewer2d({
    containerId: "myCanvas",
    enableSpinner: true,
    enableLayoutBar: true,
});

// Load open-licensed SHX / TrueType / OpenType fonts (included in ./libs/fonts/)
await viewer.setFont([
    "/fonts/hershey-simplex.shx",
    "/fonts/LiberationSans-Regular.ttf",
    "/fonts/NotoSansSC-Regular.otf",
]);

await viewer.loadModel(
    {
        modelId: "plan",
        name: "sample",
        src: "/drawings/sample.dwg",
    },
    (event) => {
        if (event.total > 0) {
            const progress = ((event.loaded * 100) / event.total).toFixed(0);
            console.log(`${event.type}: ${progress}%`);
        }
    }
);

viewer.goToHomeView();
```

### Quick Start – `<x-viewer>` Web Component

```html
<x-viewer
    src="./models/dwg/dwg_1.dwg"
    fonts="./libs/fonts/hershey-simplex.shx,./libs/fonts/LiberationSans-Regular.ttf"
    style="display: block; width: 100%; height: 600px;"
></x-viewer>

<script type="module">
    import "@x-viewer/element";
    import { enableDwgSupport } from "@x-viewer/dwg";
    enableDwgSupport();
</script>
```

---

## Packages & Licensing

| Package | Description | License |
|---|---|---|
| `@x-viewer/core` | Core 2D/3D WebGL viewer engine (`Viewer2d`, `Viewer3d`, DXF parser) | Proprietary — **free for commercial use** (closed source; no reverse engineering or competing SDK resale) |
| `@x-viewer/plugins` | Toolbar (built-in Tabler SVG icons), measurement, markup, layers, section, PDF/IFC/STEP/3DM loaders | MIT |
| `@x-viewer/ui` | Reusable UI components and i18n helpers | MIT |
| `@x-viewer/element` | `<x-viewer>` Web Component for any framework | MIT |
| `@x-viewer/react` | React 18/19 component wrapper | MIT |
| `@x-viewer/builder` | Parametric 3D scene utilities | MIT |
| `@x-viewer/editor` | 2D/3D scene editor | MIT |
| `@x-viewer/dwg` | Browser-side DWG support (Web Worker + WASM) | GPL-3.0-or-later **or** Commercial ([DWG-LICENSE.md](./DWG-LICENSE.md)) |
| `@x-viewer/compare` | Drawing revision comparison & PDF diff report | Commercial (private preview — not yet published to npm; contact us for early access) |

Example code in this repository is licensed under the [MIT License](./LICENSE).
For details on Thingraph's commercial DWG parsing license (powered by MLightCAD `@mlightcad/dwg-converter`), see [DWG-LICENSE.md](./DWG-LICENSE.md).

---

## Key Features

- **2D CAD & PDF**: Load and view DWG, DXF, and vector PDF drawings entirely in the browser with layouts, layers, SHX/TTF/OTF fonts, hatches, dimensions, and paper space viewports.
- **Measurement & Markups**: Distance, area, angle, and coordinate measurements with object snapping (metric and imperial units), markups, hotpoints, undo/redo, and screenshots.
- **Zero-CSS icons**: `@x-viewer/plugins` bundles inline Tabler SVG icons (MIT) — no external icon fonts required.
- **Clean open fonts**: Sample fonts in `libs/fonts/` are freely licensed (`hershey-simplex.shx`, `LiberationSans-Regular.ttf`, `NotoSansSC-Regular.otf`).

### Snapshots

- Load and view drawings
  <br><img src="images/snapshots/load_and_view.gif" width="400">
- Switch between layouts
  <br><img src="images/snapshots/layouts.gif" width="400">
- Distance measurement
  <br><img src="images/snapshots/measure_dist.gif" width="400">
- Fill patterns
  <br><img src="images/snapshots/fill_patterns.gif" width="400">
- Markups
  <br><img src="images/snapshots/markups.gif" width="400">

---

## Feedback and support

- **Bug?** [Open an issue](https://github.com/thingraph1/dwg-viewer-example/issues/new/choose) with the drawing
  (zip it, GitHub doesn't accept `.dwg`/`.dxf` directly) and a screenshot of how it should look.
  This is the place for the SDK, the online viewers, and the VS Code extensions.
- **Question or idea?** [Discussions](https://github.com/thingraph1/dwg-viewer-example/discussions)
- **Drawing can't be public, or commercial license?** [thingraph@outlook.com](mailto:thingraph@outlook.com)
- **Security issue?** [Report it privately](https://github.com/thingraph1/dwg-viewer-example/security/advisories/new)
- **Website:** [www.thingraph.site](https://www.thingraph.site/)
