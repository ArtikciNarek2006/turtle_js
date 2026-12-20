class Turtle {
    static defaultFramerate = 5;
    static #image_src = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhLS0gQ3JlYXRlZCB3aXRoIElua3NjYXBlIChodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy8pIC0tPgo8c3ZnCiAgIHhtbG5zOnN2Zz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiCiAgIHZlcnNpb249IjEuMCIKICAgeD0iMCIKICAgeT0iMCIKICAgd2lkdGg9IjI1NiIKICAgaGVpZ2h0PSIyNTYiCiAgIHZpZXdCb3g9IjAgMCAyNTYgMjU2IgogICBpZD0ia3R1cnRsZV9pY29uX3N2ZyIKICAgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CiAgIDxkZWZzIGlkPSJkZWZzMTUzNiI+CiAgICAgPGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXJHcmFkaWVudENvbG9ycyI+CiAgICAgICA8c3RvcCBzdHlsZT0ic3RvcC1jb2xvcjojMDY3YTA3O3N0b3Atb3BhY2l0eToxLjAwIiBvZmZzZXQ9IjAiIGlkPSJzdG9wMCIgLz4KICAgICAgIDxzdG9wIHN0eWxlPSJzdG9wLWNvbG9yOiNhOWVlYTg7c3RvcC1vcGFjaXR5OjAuNzUiIG9mZnNldD0iMSIgaWQ9InN0b3AxIiAvPgogICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgICAgPGxpbmVhckdyYWRpZW50IGlkPSJsaW5lYXJHcmFkaWVudCIKICAgICAgIHgxPSItMjAyIgogICAgICAgeTE9IjUyIgogICAgICAgeDI9Ii03NiIKICAgICAgIHkyPSIyNDgiCiAgICAgICB4bGluazpocmVmPSIjbGluZWFyR3JhZGllbnRDb2xvcnMiCiAgICAgICBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIKICAgICAgIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoMSwwLDAsMSwyOTgsNykiIC8+CiAgIDwvZGVmcz4KICAgPHBhdGggaWQ9Imt0dXJ0bGVfcGF0aCIKICAgICBkPSJNIDEwNy41Mjg0MCw1LjE3MDM2MzMgTCAxMDcuNTI4NDAsMjUuNjQxOTY5IEwgODcuMDU2ODAwLDI1LjY0MTk2OSBMIDg3LjA1NjgwMCw0Ni4xMTM1NzUgTCA4Ny4wNTY4MDAsNjYuNTg1MTgxIEwgMTA3LjUyODQwLDY2LjU4NTE4MSBMIDEwNy41Mjg0MCw4Ny4wNTY3ODYgTCA4Ny4wNTY4MDAsODcuMDU2Nzg2IEwgODcuMDU2ODAwLDEwNy41MjgzOSBMIDY2LjU4NTE5NCwxMDcuNTI4MzkgTCA2Ni41ODUxOTQsMTI4LjAwMDAwIEwgNDYuMTEzNTg4LDEyOC4wMDAwMCBMIDQ2LjExMzU4OCwxNDguNDcxNjEgTCA0Ni4xMTM1ODgsMTY4Ljk0MzIwIEwgNDYuMTEzNTg4LDE4OS40MTQ4MiBMIDY2LjU4NTE5NCwxODkuNDE0ODIgTCA2Ni41ODUxOTQsMjA5Ljg4NjQxIEwgODcuMDU2ODAwLDIwOS44ODY0MSBMIDg3LjA1NjgwMCwyMzAuMzU4MDMgTCAxMDcuNTI4NDAsMjMwLjM1ODAzIEwgMTI4LjAwMDAwLDIzMC4zNTgwMyBMIDE0OC40NzE2MSwyMzAuMzU4MDMgTCAxNjguOTQzMjAsMjMwLjM1ODAzIEwgMTY4Ljk0MzIwLDIwOS44ODY0MSBMIDE4OS40MTQ4MywyMDkuODg2NDEgTCAxODkuNDE0ODMsMTg5LjQxNDgyIEwgMjA5Ljg4NjQzLDE4OS40MTQ4MiBMIDIwOS44ODY0MywxNjguOTQzMjAgTCAyMDkuODg2NDMsMTQ4LjQ3MTYxIEwgMjA5Ljg4NjQzLDEyOC4wMDAwMCBMIDE4OS40MTQ4MywxMjguMDAwMDAgTCAxODkuNDE0ODMsMTA3LjUyODM5IEwgMTY4Ljk0MzIwLDEwNy41MjgzOSBMIDE2OC45NDMyMCw4Ny4wNTY3ODYgTCAxNDguNDcxNjEsODcuMDU2Nzg2IEwgMTQ4LjQ3MTYxLDY2LjU4NTE4MSBMIDE2OC45NDMyMCw2Ni41ODUxODEgTCAxNjguOTQzMjAsNDYuMTEzNTc1IEwgMTY4Ljk0MzIwLDI1LjY0MTk2OSBMIDE0OC40NzE2MSwyNS42NDE5NjkgTCAxNDguNDcxNjEsNS4xNzAzNjMzIEwgMTI4LjAwMDAwLDUuMTcwMzYzMyBMIDEwNy41Mjg0MCw1LjE3MDM2MzMgeiBNIDE4OS40MTQ4MywxMDcuNTI4MzkgTCAyMDkuODg2NDMsMTA3LjUyODM5IEwgMjA5Ljg4NjQzLDg3LjA1Njc4NiBMIDIzMC4zNTgwMiw4Ny4wNTY3ODYgTCAyMzAuMzU4MDIsNjYuNTg1MTgxIEwgMjA5Ljg4NjQzLDY2LjU4NTE4MSBMIDE4OS40MTQ4Myw2Ni41ODUxODEgTCAxODkuNDE0ODMsODcuMDU2Nzg2IEwgMTg5LjQxNDgzLDEwNy41MjgzOSB6IE0gMTg5LjQxNDgzLDIwOS44ODY0MSBMIDE4OS40MTQ4MywyMzAuMzU4MDMgTCAxODkuNDE0ODMsMjUwLjgyOTY0IEwgMjA5Ljg4NjQzLDI1MC44Mjk2NCBMIDIzMC4zNTgwMiwyNTAuODI5NjQgTCAyMzAuMzU4MDIsMjMwLjM1ODAzIEwgMjA5Ljg4NjQzLDIzMC4zNTgwMyBMIDIwOS44ODY0MywyMDkuODg2NDEgTCAxODkuNDE0ODMsMjA5Ljg4NjQxIHogTSA2Ni41ODUxOTQsMjA5Ljg4NjQxIEwgNDYuMTEzNTg4LDIwOS44ODY0MSBMIDQ2LjExMzU4OCwyMzAuMzU4MDMgTCAyNS42NDE5ODMsMjMwLjM1ODAzIEwgMjUuNjQxOTgzLDI1MC44Mjk2NCBMIDQ2LjExMzU4OCwyNTAuODI5NjQgTCA2Ni41ODUxOTQsMjUwLjgyOTY0IEwgNjYuNTg1MTk0LDIzMC4zNTgwMyBMIDY2LjU4NTE5NCwyMDkuODg2NDEgeiBNIDY2LjU4NTE5NCwxMDcuNTI4MzkgTCA2Ni41ODUxOTQsODcuMDU2Nzg2IEwgNjYuNTg1MTk0LDY2LjU4NTE4MSBMIDQ2LjExMzU4OCw2Ni41ODUxODEgTCAyNS42NDE5ODMsNjYuNTg1MTgxIEwgMjUuNjQxOTgzLDg3LjA1Njc4NiBMIDQ2LjExMzU4OCw4Ny4wNTY3ODYgTCA0Ni4xMTM1ODgsMTA3LjUyODM5IEwgNjYuNTg1MTk0LDEwNy41MjgzOSB6ICIKICAgc3R5bGU9Im9wYWNpdHk6MTtmaWxsOnVybCgjbGluZWFyR3JhZGllbnQpO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpldmVub2RkO3N0cm9rZTojMDAwMDAwO3N0cm9rZS13aWR0aDo4LjU7c3Ryb2tlLWxpbmVjYXA6c3F1YXJlO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2UtbWl0ZXJsaW1pdDo0O3N0cm9rZS1kYXNoYXJyYXk6bm9uZTtzdHJva2Utb3BhY2l0eToxO292ZXJmbG93OnZpc2libGUiIC8+Cjwvc3ZnPgo=";
    #plot; #ctx;
    #x; #y; #angle; #angleMode; #lineWidth;
    #isPenDown; #penColor;
    #skin; #isSkinShow; #skinRotation; #skinDrawSettings;
    #font; frameTime; fps; runNextCommand = false;
    #angleInRad; #animate; #init_commands;
    constructor(plot) {
                this.#angleInRad = (angle = this.#angle) => { return (this.#angleMode == "RAD") ? angle : Util.degToRad(angle); }

        this.#animate = (func_name, args) => {
            this.commands.push([func_name, args]);
            this.commands_count += 1;
        }

        this.#init_commands = () => {
            // create all commands with short commands
            this.forward = this.fw;
            this.backward = (length) => { this.fw(-length); }
            this.bw = this.backward;
    
            this.turnright = this.tr;
            this.tl = (angle) => { this.tr(-angle); }
            this.turnleft = this.tl;
            this.direction = this.dir;

            this.center = () => { this.go(this.#plot.canvas.width / 2, this.#plot.canvas.height / 2); }
            this.gox = (x) => { this.go(x, this.#y); }
            this.goy = (y) => { this.go(this.#x, y); }

            this.pendown = this.pd;
            this.penup = this.pu;
            this.penwidth = this.pw;
            this.pencolor = this.pc;
            this.fontsize = this.fs;

            this.skinhide = this.sh;
            this.skinshow = this.ss;
        }
        
        if (!(plot instanceof Plot)) {
            Util.exit("Invalid argument of Turtle object value.");
        }
        this.#plot = plot;
        this.#ctx = this.#plot.ctx;
        this.#plot.turtles.push(this);
        this.#plot.turtles_count += 1;

        this.commands = [];
        this.commands_count = 0;
        this.command_i = 0;

        this.runNextCommand = true;
        this.framerate(Turtle.defaultFramerate);
        this.reset();
        this.#init_commands();
    }

    framerate(fps) {
        if (isNaN(fps)) {
            Util.exit("Invalid framerate value` " + fps + " .");
        }
        this.frameTime = Math.ceil(1000 / fps);
        this.fps = fps;
        this.#plot.change_frame_time();
    }

    /**
     * @param {number} x 
     * @param {number} y 
     * @param {number} angle rotation angle in radians.
     */
    draw_skin(x = this.#x, y = this.#y, angle = this.#angleInRad()) {
        if (this.#isSkinShow) {
            this.#ctx.translate(x, y);
            this.#ctx.rotate(angle + this.#skinRotation);
            this.#ctx.drawImage(this.#skin, ...this.#skinDrawSettings);
            this.#ctx.rotate(-angle - this.#skinRotation);
            this.#ctx.translate(-x, -y);
        }
    }

    /**
     * 
     * @param {string} src - source of image in base64 format.
     * @param {number} skin_width width of image. Height will be calculated automaticaly.
     * @param {number} skin_rotation rotation of image.
     */
    set_skin(src, skin_width, skin_rotation = (this.#angleMode == "RAD" ? HALF_PI : 90)) {
        if (this.runNextCommand) {
            this.#skin = new Image();
            this.#skin.src = src;
            if (this.#angleMode == "RAD") {
                this.#skinRotation = skin_rotation;
            } else {
                this.#skinRotation = Util.degToRad(skin_rotation);
            }
            var skin_height = this.#skin.width * skin_width / this.#skin.height;
            this.#skinDrawSettings = [-skin_width / 2, -skin_height / 2, skin_width, skin_height];
            this.#skin.onload = (() => {
                var skin_width = this.#skinDrawSettings[2];
                var skin_height = this.#skin.width * skin_width / this.#skin.height;
                this.#skinDrawSettings = [-skin_width / 2, -skin_height / 2, skin_width, skin_height];
            }).bind(this);
        } else { this.#animate("set_skin", [src, skin_width, skin_rotation]); }
    }

    reset() {
        if (this.runNextCommand) {
            this.#x = this.#ctx.canvas.width / 2;
            this.#y = this.#ctx.canvas.height / 2;
            this.#angle = 0;
            this.#angleMode = "RAD";
            this.#lineWidth = 2;
            this.#isPenDown = true;
            this.#penColor = "#000000";

            this.#isSkinShow = true;
            this.set_skin(Turtle.#image_src, 40, HALF_PI, true);

            this.runNextCommand = this.#plot.runOnCall;

            this.#font = "15px Arial";
        } else { this.#animate("reset", []); }
    }

    clear() {
        if (this.runNextCommand) {
            this.#plot.old_image_data = this.#ctx.createImageData(this.#ctx.canvas.width, this.#ctx.canvas.height);
            this.#ctx.clearRect(0, 0, this.#ctx.canvas.width, this.#ctx.canvas.height);
        } else { this.#animate("clear", []); }
    }

    fw(distance) {
        if (this.runNextCommand) {
            var newx = this.#x + Math.cos(this.#angle) * distance, newy = this.#y + Math.sin(this.#angle) * distance;
            if (this.#isPenDown) {
                this.#ctx.beginPath();
                this.#ctx.strokeStyle = this.#penColor;
                this.#ctx.lineWidth = this.#lineWidth;
                this.#ctx.moveTo(this.#x, this.#y);
                this.#ctx.lineTo(newx, newy);
                this.#ctx.stroke();
            }
            this.#x = newx;
            this.#y = newy;
        } else { this.#animate("fw", [distance]); }
    }

    line(x1, y1, x2, y2) {
        if (this.runNextCommand) {
            if (this.#isPenDown) {
                this.#ctx.beginPath();
                this.#ctx.strokeStyle = this.#penColor;
                this.#ctx.lineWidth = this.#lineWidth;
                this.#ctx.moveTo(x1, y1);
                this.#ctx.lineTo(x2, y2);
                this.#ctx.stroke();
            }
        } else { this.#animate("line", [x1, y1, x2, y2]); }
    }

    point(x, y, r){
        if (this.runNextCommand) {
            if (this.#isPenDown) {
                this.#ctx.beginPath();
                this.#ctx.strokeStyle = this.#penColor;
                this.#ctx.lineWidth = this.#lineWidth;
                this.#ctx.arc(x, y, r, 0, TWO_PI);
                this.#ctx.stroke();
            }
        } else { this.#animate("point", [x, y, r]); }
    }

    tr(angle) {
        if (this.runNextCommand) {
            this.#angle += this.#angleInRad(angle);
        } else { this.#animate("tr", [angle]); }
    }

    dir(angle) {
        if (this.runNextCommand) {
            this.#angle = this.#angleInRad(angle);
        } else { this.#animate("dir", [angle]); }
    }

    go(x, y) {
        if (this.runNextCommand) {
            this.#x = x;
            this.#y = y;
        } else { this.#animate("go", [x, y]); }
    }

    pu() {
        if (this.runNextCommand) {
            this.#isPenDown = false;
        } else { this.#animate("pu", []); }
    }

    pd() {
        if (this.runNextCommand) {
            this.#isPenDown = true;
        } else { this.#animate("pd", []); }
    }

    pw(width) {
        if (this.runNextCommand) {
            this.#lineWidth = width;
        } else { this.#animate("pw", [width]); }
    }

    pc(color) {
        if (this.runNextCommand) {
            this.#penColor = color;
        } else { this.#animate("pc", [color]); }
    }

    ss() {
        if (this.runNextCommand) {
            this.#isSkinShow = true;
        } else { this.#animate("ss", []); }
    }

    sh() {
        if (this.runNextCommand) {
            this.#isSkinShow = false;
        } else { this.#animate("sh", []); }
    }

    fs(fontSize) {
        if (this.runNextCommand) {
            this.#font = fontSize + "px Arial";
        } else { this.#animate("fs", [fontSize]); }
    }

    print(text, color = this.#penColor) {
        if (this.runNextCommand) {
            this.#ctx.beginPath();
            this.#ctx.fillStyle = color;
            this.#ctx.font = this.#font;
            this.#ctx.fillText(text, this.#x, this.#y);
        } else { this.#animate("print", [text, color]); }
    }

    getx() { return this.#x; }
    gety() { return this.#y; }
    getpw() { return this.#lineWidth; }
    getpc() { return this.#penColor; }
    getpenstatus() { return this.#isPenDown ? "down" : "up"; }
    getdirection() { return this.#angleInRad(); }
}


/**
 * Simplifying by making turtles commands global.
 * @param {string} var_name name of turtle varable in string.
 */
function simplify_usage(var_name) {
    window.framerate = (...args) => { return window[var_name].framerate(...args) };
    window.draw_skin = (...args) => { return window[var_name].draw_skin(...args) };
    window.set_skin = (...args) => { return window[var_name].set_skin(...args) };
    window.reset = (...args) => { return window[var_name].reset(...args) };
    window.clear = (...args) => { return window[var_name].clear(...args) };
    window.fw = (...args) => { return window[var_name].fw(...args) };
    window.tr = (...args) => { return window[var_name].tr(...args) };
    window.dir = (...args) => { return window[var_name].dir(...args) };
    window.go = (...args) => { return window[var_name].go(...args) };
    window.pu = (...args) => { return window[var_name].pu(...args) };
    window.pd = (...args) => { return window[var_name].pd(...args) };
    window.pw = (...args) => { return window[var_name].pw(...args) };
    window.pc = (...args) => { return window[var_name].pc(...args) };
    window.ss = (...args) => { return window[var_name].ss(...args) };
    window.sh = (...args) => { return window[var_name].sh(...args) };
    window.sh = (...args) => { return window[var_name].sh(...args) };
    window.fs = (...args) => { return window[var_name].fs(...args) };
    window.print = (...args) => { return window[var_name].print(...args) };
    window.getx = (...args) => { return window[var_name].getx(...args) };
    window.gety = (...args) => { return window[var_name].gety(...args) };
    window.getpw = (...args) => { return window[var_name].getpw(...args) };
    window.getpc = (...args) => { return window[var_name].getpc(...args) };
    window.getpenstatus = (...args) => { return window[var_name].getpenstatus(...args) };
    window.getdirection = (...args) => { return window[var_name].getdirection(...args) };
    window.forward = (...args) => { return window[var_name].forward(...args) };
    window.backward = (...args) => { return window[var_name].backward(...args) };
    window.bw = (...args) => { return window[var_name].bw(...args) };
    window.turnright = (...args) => { return window[var_name].turnright(...args) };
    window.tl = (...args) => { return window[var_name].tl(...args) };
    window.turnleft = (...args) => { return window[var_name].turnleft(...args) };
    window.direction = (...args) => { return window[var_name].direction(...args) };
    window.center = (...args) => { return window[var_name].center(...args) };
    window.gox = (...args) => { return window[var_name].gox(...args) };
    window.goy = (...args) => { return window[var_name].goy(...args) };
    window.pendown = (...args) => { return window[var_name].pendown(...args) };
    window.penup = (...args) => { return window[var_name].penup(...args) };
    window.penwidth = (...args) => { return window[var_name].penwidth(...args) };
    window.pencolor = (...args) => { return window[var_name].pencolor(...args) };
    window.fontsize = (...args) => { return window[var_name].fontsize(...args) };
    window.skinhide = (...args) => { return window[var_name].skinhide(...args) };
    window.skinshow = (...args) => { return window[var_name].skinshow(...args) };
    window.line = (...args) => { return window[var_name].line(...args) };
    window.point = (...args) => { return window[var_name].point(...args) };
}

