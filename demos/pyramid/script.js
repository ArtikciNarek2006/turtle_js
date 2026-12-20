// Set these before creating a Plot or Turtle.
// "step-by-step" animates commands. "full-speed" draws them immediately.
Plot.running_mode = "full-speed";
Turtle.defaultFramerate = 40;
Plot.defaultBackground = "";
var plot = new Plot(700, 640, document.body, "turtle_canvas", undefined);
var t = new Turtle(plot);
simplify_usage("t");
var points = [
    [0, 0, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
];


function rotateX(point, angle) {
    var [x, y, z] = point;
    return [
        x,
        y * Math.cos(angle) - z * Math.sin(angle),
        z * Math.cos(angle) + y * Math.sin(angle)
    ];
}

function rotateY(point, angle) {
    var [x, y, z] = point;
    return [
        x * Math.cos(angle) - z * Math.sin(angle),
        y,
        z * Math.cos(angle) + x * Math.sin(angle),
    ];
}

function rotateZ(point, angle) {
    var [x, y, z] = point;
    return [
        x * Math.cos(angle) - y * Math.sin(angle),
        y * Math.cos(angle) + x * Math.sin(angle),
        z
    ];
}


function draw() {
    id = window.requestAnimationFrame(draw);
    try {
        // Let the previous frame finish before queuing another one.
        if (!plot.runOnCall && t.command_i < t.commands_count) return;
        t.commands.length = 0;
        t.commands_count = 0;
        t.command_i = 0;
        clear();
        for (var i = 0; i < points.length; i++) {
            window.point(points[i][0] * exp + 350, points[i][2] * exp + plot.canvas.height / 2, 5);
        }
        var y = plot.canvas.height / 2;
        line(points[0][0] * exp + 350, points[0][2] * exp + y, points[1][0] * exp + 350, points[1][2] * exp + y);
        line(points[0][0] * exp + 350, points[0][2] * exp + y, points[2][0] * exp + 350, points[2][2] * exp + y);
        line(points[0][0] * exp + 350, points[0][2] * exp + y, points[3][0] * exp + 350, points[3][2] * exp + y);
        line(points[0][0] * exp + 350, points[0][2] * exp + y, points[4][0] * exp + 350, points[4][2] * exp + y);
        line(points[1][0] * exp + 350, points[1][2] * exp + y, points[2][0] * exp + 350, points[2][2] * exp + y);
        line(points[2][0] * exp + 350, points[2][2] * exp + y, points[3][0] * exp + 350, points[3][2] * exp + y);
        line(points[3][0] * exp + 350, points[3][2] * exp + y, points[4][0] * exp + 350, points[4][2] * exp + y);
        line(points[4][0] * exp + 350, points[4][2] * exp + y, points[1][0] * exp + 350, points[1][2] * exp + y);
		for (var i = 0; i < points.length; i++) {
            points[i] = rotateZ(points[i], 0.01);
            //points[i] = rotateX(points[i], d_angle);
        }
    } catch (e) {
        console.error(e);
        window.cancelAnimationFrame(id);
    }
}

var exp = 150;
var lm = [0, 0], d_angle = 0.05;
window.onmousedown = (e) => {
    lm = [e.offsetX, e.offsetY];
    window.onmousemove = (e) => {
        var dx = Math.sign(e.offsetX - lm[0]), dy = -Math.sign(e.offsetY - lm[1]);
        console.log(dx, dy);
        for (var i = 0; i < points.length; i++) {
            points[i] = rotateZ(points[i], d_angle * dx);
            points[i] = rotateX(points[i], d_angle * dy);
        }
        lm = [e.offsetX, e.offsetY];
    }
}

window.onmouseup = () => { window.onmousemove = undefined; }

var id = window.requestAnimationFrame(draw);

