class Util {
    static #radToDeg_exp = (180 / Math.PI);
    static #degToRad_exp = (Math.PI / 180);
    static #round_temp = 10 ** 10;
    static #exit_handlers = [
        'copy', 'cut', 'paste', 'beforeunload', 'blur', 'change', 'click', 'contextmenu', 'dblclick', 'focus', 'keydown', 'keypress', 'keyup', 'mousedown', 'mousemove',
        'mouseout', 'mouseover', 'mouseup', 'resize', 'scroll', 'DOMNodeInserted', 'DOMNodeRemoved', 'DOMNodeRemovedFromDocument', 'DOMNodeInsertedIntoDocument', 'DOMAttrModified',
        'DOMCharacterDataModified', 'DOMElementNameChanged', 'DOMAttributeNameChanged', 'DOMActivate', 'DOMFocusIn', 'DOMFocusOut', 'online', 'offline', 'textInput', 'abort', 'close',
        'dragdrop', 'load', 'paint', 'reset', 'select', 'submit', 'unload'
    ];

    /**
     * 
     * @param {number} num Number, that will be rounded.
     * @param {*} numbersAfterComma Count of numbers after comma(,).
     * @returns Rounded number.
     */
    static round(num, numbersAfterComma = 0) {
        numbersAfterComma = (numbersAfterComma > 10) ? Util.#round_temp : (10 ** numbersAfterComma);
        return Math.round(num * numbersAfterComma) / numbersAfterComma;
    }

    /**
     * random
     * @param {number} min Minimum value of generated random number.
     * @param {number} max Maximum value of generated random number.
     * @param {number} numbers_after_comma Count of numbers after comma(,).
     * @returns Random number in range [min, max].
     */
    static random(min, max, numbersAfterComma = 0) {
        return Util.round((Math.random() * (max - min) + min), numbersAfterComma);
    }

    /**
     * greatest common divider
     * @param {number} a
     * @param {number} b 
     * @returns Greatest common divider of a and b numbers.
     */
    static gcd(a, b) {
        if (!b) { return a; };
        return Util.gcd(b, a % b);
    }

    /**
     * Radians to Degrees
     * @param {number} radians Angle value in radians.
     * @returns Angle value in degrees equivalent to radians angle.
     */
    static radToDeg(radians) { return radians * Util.#radToDeg_exp; }

    /**
     * Degrees to Radians
     * @param {number} degrees Angle value in degrees.
     * @returns Angle value in radians equivalent to degrees angle.
     */
    static degToRad(degrees) { return degrees * Util.#degToRad_exp; }

    /**
     * @param {string} message text to be writed in console.
     */
    static exit(message) {
        var i, max_i = Util.#exit_handlers.length;
        if (typeof message === 'string') { console.error(message); }
        window.addEventListener('error', (e) => { e.preventDefault(); e.stopPropagation(); }, false);
        for (i = 0; i < max_i; i += 1) { window.addEventListener(Util.#exit_handlers[i], (e) => { e.stopPropagation(); }, true); }
        if (window.stop) { window.stop(); }
        throw '';
    }

    static isNum(val) { return !isNaN(val); }
    static isStr(val) { return (typeof val) == "string"; }
    static isBool(val) { return (typeof val) == "boolean"; }
    static cheekTypes(values, types_cheek_funcs) {
        for (var i = 0, max_i = values.length; i < max_i; i += 1) {
            if (!(types_cheek_funcs[i](values[i]))) {
                return false;
            }
        }
        return true;
    }
}

const HALF_PI = Math.PI / 2, TWO_PI = Math.PI * 2,
    QUARTER_PI = Math.PI / 4, PI = Math.PI, DEG_30 = Math.PI / 6;
