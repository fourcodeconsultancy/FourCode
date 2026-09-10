# @animatorkit/editor

A visual editor for [anime.js](https://animejs.com) animations. Tweak easing curves, durations, delays, stagger values, keyframes, and more in real time, then save the changes back to your source code as plain anime.js.

Requires `animejs` 5.0.0 or later.

## Getting started

The editor is built on [tweaks](https://github.com/juliangarnier/tweaks) to render the panel and run a small dev-only server that writes each SAVE back into your source files, so the editor needs that server running alongside your app.

Install the editor from its tarball:

```bash
npm install ./animatorkit-editor-0.3.1.tgz
```

Then pick the setup that matches your project:

### Within an existing Vite server setup

Vite projects need no separate server. The editor plugin loads the editor on every served page and mounts saving and [docked mode](#docked-mode) on the vite dev server origin:

```js
// vite.config.js
import { defineConfig } from 'vite';
import editor from '@animatorkit/editor/vite';

export default defineConfig({ plugins: [editor()] });
```

The plugin is dev only, builds ship untouched, no page loads the editor outside `vite dev`.

#### Using the editor

The editor is automatically loaded on every served page and reads every running anime.js animation, timeline, and `utils.set` call that has an id defined:

```js
import { animate, spring, stagger, random } from 'animejs';

animate('.box', {
  id: 'my animation', // Required for the editor to register it
  x: 200,
  scale: stagger(0.1, { from: 'center' }),
  rotate: random({ min: 0, max: 90 }),
  ease: spring({ bounce: 0.5, duration: 628 }),
  duration: 1000,
});
```

You write idiomatic anime.js and the editor recognizes each `animate`, `utils.set`, and `createTimeline` call as an editable tweak.

### Without a Vite server

Run the tweaks dev server in your project folder:

```bash
cd your/animation/code/directory
npx tweaks # any port works, the panel finds the server on its own
```

`npx tweaks` starts the save server the editor talks to: a small local process that parses your source, locates the exact call a changed value came from, and rewrites just that value in place. It also serves [docked mode](#docked-mode). It does not serve your app, so run your own dev server alongside it.

#### Using the editor

Import the editor in your code. The import wires the editor to anime and opens the panel, no setup call:

```js
import { animate, spring, stagger, random } from 'animejs';
import '@animatorkit/editor';

animate('.box', {
  id: 'my animation', // Required for the editor to register it
  x: 200,
  scale: stagger(0.1, { from: 'center' }),
  rotate: random({ min: 0, max: 90 }),
  ease: spring({ bounce: 0.5, duration: 628 }),
  duration: 1000,
});
```

### Saving to source

Whichever setup, hitting SAVE writes your changes into the file they came from: change `x: 60` to `73` in the panel, hit SAVE, and `x: 73` is written to your source.

To place a change, the server searches your project for the call it came from. Without a config it searches the whole project, every `.js`, `.ts`, `.jsx`, `.tsx`, and `.html` file outside `node_modules`, which works out of the box.
On a larger project, narrow the search with a config file so each save is faster and pinned to the file it came from. Run `npx tweaks init` to scaffold a `tweaks.config.json` at your project root, then point `scan.roots` at the files holding your animations:

```json
{
  "$schema": "./node_modules/tweaks/config.schema.json",
  "scan": { "roots": ["src/animations"] }
}
```

`scan.roots` takes any mix of folders, files, and glob patterns, relative to the project root:

- One folder, searched recursively: `"roots": ["src"]`
- One file: `"roots": ["src/anim.js"]`
- Several folders: `"roots": ["src", "lib"]`
- Folders and files together: `"roots": ["src", "demos/hero.js"]`
- One file per subfolder: `"roots": ["examples/*/index.js"]`
- Anywhere in the tree: `"roots": ["src/**/*.anim.js"]`

Anything outside `roots` is never searched, so a save there fails with a reason instead of touching the wrong file. The server reads the config at startup, restart `npx tweaks` or the vite dev server after editing it.

### Give animations an id

The panel edits the calls you name. An `animate`, `utils.set`, or `createTimeline` whose params carry no `id` never appears: no panel row, no unsaved change, nothing for SAVE to write. The call still runs as written. Give an `id` to the animations you want to tune and leave your setup calls unnamed, and keep each `id` unique so the editor reliably matches controls to animations even as your code evolves.

A timeline child with no `id` still occupies its row so the timeline reads in source order, but the row is disabled and reads `<target> missing id` instead of a name. Give that child an `id` to edit it.

### Configuring the editor

`editor.config(params)` tunes editor behavior and panel settings, and applies live:

```js
import { editor } from '@animatorkit/editor';

editor.config({
  warnings: false,    // silence console.warn output from the library
  fps: 30,            // render loop target frames per second
  debounceTimer: 300, // ms debounce on persistence writes
  three: { camera, renderer }, // scene access for the three.js gizmo, see Transform gizmo
});
```

## What you can edit

The panel edits the native anime.js you authored:

- **Values** as sliders with inferred bounds, plain numbers, unit strings like `'200px'`, and colors.
- **Keyframes**, the full array and each keyframe's `to`, `from`, `duration`, `delay`, and `ease`.
- **Easing** with a visual curve editor, built-in curves (`'outQuad'`, `'out(2)'`, `'inOutCubic'`) and the standalone factories `spring`, `cubicBezier`, `steps`, `irregular`, and `linear`.
- **Stagger**, the value or range with units, plus `reversed`, `from`, `grid`, `axis`, `start`, `ease`, `jitter`, and `seed`.
- **Random**, `min`, `max`, `decimals`, `seed`, and per target sampling.
- **Timing**, `duration`, `delay`, `loop`, `alternate`, `reversed`, `playbackRate`, and `composition`.
- **Timeline** positions, labels, and child placement.
- **Transforms** directly on the element with an on-page gizmo, translate, scale, rotate, and the transform origin, in 2D or 3D, on DOM, SVG, and three.js targets.

## Saving emits native anime.js

When you save, the editor rewrites your source as the same native anime.js, no editor imports:

- Animated values save as plain literals, a number, a unit string, or a color.
- The easing factories, `random`, and `stagger` save as bare calls imported by name from `animejs`, built-in ease curves save as plain strings.
- A timeline position saves as a bare argument.

## Shipping without the editor

Because the editor edits and saves idiomatic anime.js, the saved animation runs on anime alone. With the vite plugin there is nothing to remove, it loads the editor in dev only so builds already ship clean. If you imported the editor by hand, drop the `import '@animatorkit/editor'` line for production and the animation ships with no editor code, no panel, no overhead, and drop the [docked mode](#docked-mode) script tag too if you added one.

## Using with timelines

Timelines edit the same way, give the timeline and each child its own `id`:

```js
import { createTimeline, stagger, spring } from 'animejs';
import '@animatorkit/editor';

createTimeline({ id: 'my timeline', loop: true })
  .add('.box-a', {
    id: 'a',
    y: [-60, 60],
    ease: 'outElastic(1, 0.3)',
    duration: 800,
  })
  .add('.box-b', {
    id: 'b',
    x: 100,
    ease: spring({ bounce: 0.4 }),
    duration: 600,
    delay: stagger(100),
  }, '-=400');
```

## Timeline interactions

In the timeline panel, drag a segment to move it or drag its right edge to resize, without selecting it first. Drags snap to the timeline grid, toggle the ruler button in the controls or press Shift + G to drag freely, or hold Cmd while dragging to snap even with snapping off. Cmd + click a segment to clamp the scrubber to its range. Right-click a tween segment for its menu (append or prepend a tween, move it left or right, clamp to it, jump to its start or end, or delete it; the last tween deletes the whole property). Right-click an animation, iteration, or child segment to clamp it or jump to its edges, or right-click a property in the sidebar to delete it.

Double-click a segment or a row's sidebar button to expand or minimize that row, or Shift + E to toggle every selected row. Double-click a keyframe to park the playhead on it. Drag over the timeline to marquee-select keyframes.

Cmd + wheel (Ctrl + wheel outside macOS), or the toolbar zoom controls, zooms at a fixed time-to-pixel scale, so a given duration always renders the same width regardless of the animation length. Shift + wheel scrolls horizontally. Minimize the panel to fit the whole timeline for scrubbing.

## Docked mode

The panel bar's dock button reloads the page into a resizable shell: your page runs unchanged inside an iframe sized by the real leftover viewport while the panel and the timeline take real space beside it, so viewport units and media queries stay honest. The timeline docks into the bottom or the left pane, sized by a drag gutter, and a bar button moves it between the two. The mode is remembered per tab, the float button reloads back to the plain page, and the embedded page's scroll position survives its reloads, the save flow included.

Docked mode needs the docked boot on the page. The vite plugin injects it automatically, above vite's HMR client, so a save reloads the embedded page while the panel and its layout stay put. Anywhere else, add one script tag as early in the head as you can, right after the charset meta, and until it is present the dock button opens a setup section holding the tag ready to copy:

```html
<script src="http://localhost:7348/__tweaks__/iframe.js"></script>
```

## Transform gizmo

Selecting a single animation, tween, or keyframe raises a transform gizmo over the animated element in your page, a fixed size pivot cluster on the transform origin: arrows translate, knobs scale, rings rotate, and the center circle translates freely. A controls row in the Target folder switches the subject between target and pivot (`D`) and the space between 2D and 3D transforms (`E`), the pivot subject drags the transform origin, keyframed with the target held in place. Each gesture writes a keyframe at the playhead, and dragging a transform the row does not animate yet adds it.

Hold `Shift` to follow one axis, `Alt` to scale both axes from one knob, `Cmd` to snap onto grids. The gizmo tracks the element through parent transforms, nested 3D, perspective, and playback. A three.js `Object3D` animated through anime's three adapter raises the same gizmo inside your scene, pass `three: { camera, renderer }` to `editor.config`.

## Keyboard shortcuts

When the editor panel is open:

| Shortcut | Action |
|----------|--------|
| Shift + Space | Play / Pause |
| Shift + R | Restart |
| Shift + S | Toggle slow motion |
| Shift + C | Toggle clamp, snapping to the selected segment when enabled |
| Shift + L | Toggle loop |
| Shift + G | Toggle grid snapping for segment drag and seek |
| Shift + E | Expand or minimize every selected row |
| Cmd + Alt + E | Expand or minimize every row |
| Shift + K | Insert or remove a keyframe at the playhead on the active row |
| Shift + N | Add a property to the selected animation |
| Shift + Left / Right | Seek backward / forward |
| Cmd + Shift + Left | Go to the selected segment start, else the animation start |
| Cmd + Shift + Right | Go to the selected segment end, else the animation end |
| Shift + A | Append a tween after the selected one |
| Shift + P | Prepend a tween before the selected one |
| Cmd + A | Select every segment of the selected animation or timeline |
| Cmd + C / Cmd + V | Copy the selected keyframes / paste them after the copied block |
| Cmd + D | Duplicate the selected keyframes |
| Cmd + Alt + C / Cmd + Alt + V | Copy / paste the selected tween's parameters |
| Backspace | Delete the selected keyframes |
| Cmd + Backspace | Delete the selected tween, or its property when it is the last tween |
| Cmd + Shift + E | Toggle focus between the tweaks editor and the selected segment |
| D / E | Gizmo, switch the subject target or pivot / the space 2D or 3D |
| Esc | Deselect, close an open editor, then toggle the panel |

## License

See [LICENSE.md](./LICENSE.md)
