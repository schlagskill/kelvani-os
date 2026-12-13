# Kelvani OS

A desktop that runs in a browser tab. The mountain landscape is drawn from scratch with Canvas, from the tree silhouettes to the reflections on the lake. No external images, libraries, or accounts are required.

![Kelvani OS desktop with a sunset over a mountain lake and a floating app dock](images/desktop.jpg)

## Run locally

With Node.js installed, open a terminal in the project directory and run

```sh
node server.cjs
```

Open [localhost:8798](http://localhost:8798/) in a recent desktop browser. Press Ctrl+C in the terminal to stop the server. The interface is in German.

## Explore the desktop

![Files, Notes and Control Center open on the desktop](images/workspace.jpg)

- Open **Notizen** to write a note. Find it in **Dateien**, mark it with a star, or export it as a text file.
- Drag a title bar to move a window. Double-click it to maximize or restore it. Reopen minimized apps from the dock.
- Use **Zeichnen** to sketch and save a PNG. Drawings are temporary until exported.
- Open the switches in the top right to adjust brightness, change the landscape palette or hide the clock.
- Type `help` in **Terminal** to see its built-in commands. Try `ls` or `open Kalender`. This is a simulated shell with no access to system commands.

## Storage and privacy

Notes, favorites and display preferences live in the current browser's local storage for this origin. There is no cloud sync. Clearing site data removes those records. Export important notes before switching browsers or clearing storage.

## Project layout

| File | Purpose |
| --- | --- |
| `index.html`, `style.css` | Desktop layout, menus and window styles |
| `os.js` | Window management, apps and local storage |
| `icons.js` | Dock icons drawn with inline SVG |
| `wall.js` | Procedural landscape renderer |
| `server.cjs` | Local HTTP server bound to the loopback interface |
