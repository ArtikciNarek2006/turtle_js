const canvPos = document.getElementById('stage');
const previewSize = 480;
const util = Util;

function clear() {
    canvPos.replaceChildren();
}

function reply(type, message) {
    window.parent.postMessage({ type, message }, '*');
}

window.addEventListener('message', event => {
    if (event.source !== window.parent || event.data?.type !== 'turtle-run') return;
    const { source } = event.data;
    if (typeof source !== 'string') return;

    try {
        clear();
        Plot.running_mode = 'full-speed';
        new Function(source)();
        reply('turtle-complete', 'Drawing started.');
    } catch (error) {
        reply('turtle-error', error instanceof Error ? error.message : String(error));
    }
});

window.addEventListener('error', event => {
    reply('turtle-error', event.message);
});
