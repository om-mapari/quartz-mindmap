# Quartz 5 Mindmap Plugin

An interactive Mindmap plugin for **Quartz 5** that automatically parses Markdown headings and lists into visual, zoomable, and pannable mindmaps powered by [Markmap](https://markmap.js.org/) (D3.js). 

It features an inline local sidebar mindmap view, a full-screen portal modal overlay, custom keybindings, and full compatibility with Quartz's native styling and links.

---

## Features

- **Local Sidebar Panel (`mode: "view"`)**: Renders a compact mindmap panel directly within your page layout (e.g. left or right sidebar).
- **Global Modal Overlay**: Toggles a beautiful, full-screen interactive mindmap with a backdrop-blur.
- **Interactive Controls**: Zoom in/out, fit to window, collapse/expand nodes recursively, toggle fullscreen, and close via an on-screen toolbar.
- **Keyboard Shortcuts**:
  - `Ctrl + M` or `Cmd + M`: Toggles the global fullscreen mindmap modal.
  - `F` or `f`: Cycles fullscreen states (opens the modal / toggle fullscreen mode / exit).
  - `Escape`: Closes the fullscreen modal.
- **Rich Media & Content**: Automatically renders links, custom Callouts, images, audio, video, and Mermaid diagrams inside mindmap node blocks.
- **Verification Manifest**: Conforms to the official Quartz Community plugin specifications.

---

## Installation

Add the plugin to your Quartz 5 digital garden using the CLI:
```bash
npx quartz plugin add github:om-mapari/quartz-v5-mindmap
```

This will clone the plugin, bundle it, and automatically register a default configuration entry in your `quartz.config.yaml` and update `quartz.lock.json`.

---

## Configuration

You can configure the plugin in your `quartz.config.yaml`. To have exactly one entry managing both the local sidebar view and the keyboard-triggered global modal view, register it as follows:

```yaml
  - source: github:om-mapari/quartz-v5-mindmap
    enabled: true
    options:
      mode: view
      localOptions:
        colorFreezeLevel: 2
        duration: 500
        maxWidth: 0
        initialExpandLevel: -1
        zoom: true
        pan: true
        spacingHorizontal: 80
        spacingVertical: 5
        scrollForPan: false
        zoomInIcon: true
        zoomOutIcon: true
        resetIcon: true
        recurseIcon: false
        showMindmapOnAllPages: true
      globalOptions:
        colorFreezeLevel: 2
        duration: 500
        maxWidth: 0
        initialExpandLevel: -1
        zoom: true
        pan: true
        spacingHorizontal: 80
        spacingVertical: 7
        paddingX: 20
        scrollForPan: false
        zoomInIcon: true
        zoomOutIcon: true
        resetIcon: true
        recurseIcon: true
        expandIcon: true
        closeIcon: true
    order: 50
    layout:
      position: right
      priority: 25
```

### Options Reference

#### Global Configuration (`options`)
- **`mode`**: `"view"` (local inline view), `"button"` (renders only the toggle icon), or `"global"` (renders only the keyboard/button modal portal).

#### Local & Global Options (`localOptions` / `globalOptions`)
- **`colorFreezeLevel`**: Depth level at which colors freeze. Default `2`.
- **`duration`**: Node animation transition duration in milliseconds. Default `500`.
- **`maxWidth`**: Maximum node width in pixels. Default `0` (auto).
- **`initialExpandLevel`**: Initial node expand depth limit. `-1` expands all nodes.
- **`zoom` / `pan`**: Enables zoom and pan behavior. Default `true`.
- **`spacingHorizontal` / `spacingVertical`**: Layout spacing between nodes.
- **`scrollForPan`**: Use scroll events to pan the mindmap canvas. Default `false`.
- **`showMindmapOnAllPages`**: (Local view only) Set to `false` to restrict mindmaps to only pages where `mindmap: true` is set in the frontmatter. Default `true`.

---

## Development

To make changes to this plugin:

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/om-mapari/quartz-v5-mindmap.git
   cd quartz-v5-mindmap
   npm install
   ```
2. Build the plugin after making edits:
   ```bash
   npm run build
   ```

---

## License

MIT © [Om Mapari](https://github.com/om-mapari)
