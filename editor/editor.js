const examples = {
    spiral: `const plot = new Plot(previewSize, previewSize, canvPos);
const turtle = new Turtle(plot);
turtle.center();

for (let i = 0; i < 140; i++) {
    turtle.pc('hsl(' + (i * 3 + 105) + ', 74%, 68%)');
    turtle.pw(2.5);
    turtle.fw(i * 2.5);
    turtle.tr(91 * PI / 180);
}`,
    polygon: `const plot = new Plot(previewSize, previewSize, canvPos);
const turtle = new Turtle(plot);
turtle.center();
turtle.pc('#a3edbc');
turtle.pw(4);

for (let i = 0; i < 6; i++) {
    turtle.fw(105);
    turtle.tr(TWO_PI / 6);
}`,
    heart: `const plot = new Plot(previewSize, previewSize, canvPos);
const turtle = new Turtle(plot);
turtle.pw(5);

for (let i = 0; i < 360; i++) {
    const angle = i * TWO_PI / 360;
    const x = 240 + 10 * 16 * Math.sin(angle) ** 3;
    const y = 220 - 10 * (13 * Math.cos(angle) -
        5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
    turtle.pu();
    turtle.go(x, y);
    turtle.pd();
    turtle.pc('hsl(' + (i + 300) + ', 78%, 69%)');
    turtle.fw(1);
}`
};

const example = document.getElementById('example');
const runButton = document.getElementById('run');
const theme = document.getElementById('theme');
const preview = document.getElementById('preview');
const status = document.getElementById('status');
const textarea = document.getElementById('source');
const mode = document.getElementById('mode');
const framerate = document.getElementById('framerate');
const background = document.getElementById('background');
const setupCode = document.getElementById('setup-code');
textarea.value = examples[example.value];
const editor = CodeMirror.fromTextArea(textarea, {
    lineNumbers: true,
    lineWrapping: true,
    mode: 'javascript',
    theme: theme.value,
    extraKeys: { 'Ctrl-Enter': run, 'Cmd-Enter': run }
});
editor.getInputField().setAttribute('aria-label', 'Turtle JavaScript');

let frame;
function setStatus(message, isError = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', isError);
}

function run() {
    if (!framerate.reportValidity()) return;
    const settings = {
        mode: mode.value,
        framerate: framerate.valueAsNumber,
        background: background.value
    };
    setupCode.textContent = [
        `Plot.running_mode = "${settings.mode}";`,
        `Turtle.defaultFramerate = ${settings.framerate};`,
        `Plot.defaultBackground = "${settings.background}";`
    ].join('\n');

    setStatus('Running…');
    const source = editor.getValue();
    const nextFrame = document.createElement('iframe');
    nextFrame.title = 'Turtle drawing preview';
    nextFrame.setAttribute('sandbox', 'allow-scripts');
    nextFrame.addEventListener('load', () => {
        if (frame === nextFrame) {
            nextFrame.contentWindow.postMessage({ type: 'turtle-run', source, settings }, '*');
        }
    }, { once: true });
    nextFrame.srcdoc = previewDocument;
    frame = nextFrame;
    preview.replaceChildren(nextFrame);
}

window.addEventListener('message', event => {
    if (event.source !== frame?.contentWindow || event.origin !== 'null') return;
    const { type, message } = event.data ?? {};
    if (typeof message !== 'string') return;
    if (type === 'turtle-complete') setStatus(message);
    if (type === 'turtle-error') setStatus(message, true);
});
runButton.addEventListener('click', run);
theme.addEventListener('change', () => {
    editor.setOption('theme', theme.value);
    document.body.dataset.editorTheme = theme.value;
});
for (const input of [mode, framerate, background]) {
    input.addEventListener('change', run);
}
example.addEventListener('change', () => {
    editor.setValue(examples[example.value]);
    run();
});
run();
