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
const preview = document.getElementById('preview');
const status = document.getElementById('status');
const textarea = document.getElementById('source');
textarea.value = examples[example.value];
const editor = CodeMirror.fromTextArea(textarea, {
    lineNumbers: true,
    lineWrapping: true,
    mode: 'javascript',
    theme: 'dracula',
    extraKeys: { 'Ctrl-Enter': run, 'Cmd-Enter': run }
});
editor.getInputField().setAttribute('aria-label', 'Turtle JavaScript');

let frame;
function setStatus(message, isError = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', isError);
}

function run() {
    setStatus('Running…');
    const source = editor.getValue();
    const nextFrame = document.createElement('iframe');
    nextFrame.title = 'Turtle drawing preview';
    nextFrame.setAttribute('sandbox', 'allow-scripts');
    nextFrame.addEventListener('load', () => {
        if (frame === nextFrame) {
            nextFrame.contentWindow.postMessage({ type: 'turtle-run', source }, '*');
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
example.addEventListener('change', () => {
    editor.setValue(examples[example.value]);
    run();
});
run();
