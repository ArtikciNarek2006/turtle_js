# TurtleJS

TurtleJS draws on an HTML canvas with programmable turtle commands. The project includes the drawing core, examples, and a responsive editor.

- [Demo hub](demos/index.html)
- [Browser editor](editor/index.html)
- Getting-started guide in [English](docs/index.html) and [Հայերեն](docs/hy.html)
- [Polar heart](demos/heart/index.html)
- [Rotating pyramid](demos/pyramid/index.html)

## Open locally

Open `index.html` in a desktop or mobile browser. You can also serve this directory over HTTP with `python3 -m http.server`.

The editor gives user-written JavaScript an isolated preview frame. Select an example or write your own using `Plot` and `Turtle`. The editor shows the static settings it applies before running your code. Change Execution, Animation FPS, or Canvas background to rerun the whole program. Full speed draws each command immediately. Step by step animates the command queue. The editor provides `previewWidth`, `previewHeight`, `previewSize`, and `canvPos` as preview helpers. They belong to the editor wrapper. When using the core on a separate HTML page, pass your own dimensions and parent element.

```js
const plot = new Plot(previewSize, previewSize, canvPos);
const turtle = new Turtle(plot);
turtle.center();

for (let i = 0; i < 4; i++) {
    turtle.fw(90);
    turtle.tr(PI / 2);
}
```

The demos and editor use the shared scripts in `core/`. CodeMirror 5.65.2 is distributed under the [MIT license](editor/vendor/LICENSE).

After editing the shared core or preview runner, regenerate the embedded preview document with `python3 tools/build-preview.py`. The embedded document lets the editor keep its sandbox when opened from a local file.
