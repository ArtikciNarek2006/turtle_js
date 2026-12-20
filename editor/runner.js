const canvPos = document.getElementById('stage');
const previewWidth = 480;
const previewHeight = 480;
const previewSize = Math.min(previewWidth, previewHeight);
const util = Util;

function clear() {
    canvPos.replaceChildren();
}

function reply(type, message) {
    window.parent.postMessage({ type, message }, '*');
}

window.addEventListener('message', event => {
    if (event.source !== window.parent || event.data?.type !== 'turtle-run') return;
    const { source, settings } = event.data;
    if (typeof source !== 'string') return;

    try {
        clear();
        if (!settings || !['full-speed', 'step-by-step'].includes(settings.mode) ||
            !Number.isInteger(settings.framerate) || settings.framerate < 1 || settings.framerate > 60 ||
            typeof settings.background !== 'string' || !/^#[0-9a-f]{6}$/i.test(settings.background)) {
            throw new Error('Invalid run settings.');
        }
        Plot.running_mode = settings.mode;
        Turtle.defaultFramerate = settings.framerate;
        Plot.defaultBackground = settings.background;
        new Function(source)();
        reply('turtle-complete', 'Drawing started.');
    } catch (error) {
        reply('turtle-error', error instanceof Error ? error.message : String(error));
    }
});

window.addEventListener('error', event => {
    reply('turtle-error', event.message);
});
