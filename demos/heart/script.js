// Set these before creating a Plot or Turtle.
// "step-by-step" animates commands. "full-speed" draws them immediately.
Plot.running_mode = "full-speed";
Turtle.defaultFramerate = 40;
Plot.defaultBackground = "";
var plot = new Plot(700, 720, document.body, "turtle_canvas", undefined);
var t = new Turtle(plot);
simplify_usage("t");

function getRandomColor() {
    var r = Util.random(0, 255);
    var g = Util.random(0, 255);
    var b = Util.random(0, 255);
    pc(`rgb(${r}, ${g}, ${b})`);
}

function polarPoint(rad, ts) {
    center();
    goy(gety() - 200);
    pw(10);
    dir(ts);
    pu();
    fw(rad);
    pd();
    getRandomColor();
    fw(1);
}

function drawHeart() {
    var step = TWO_PI / 360;
    for (var alpha = PI; alpha < TWO_PI + PI; alpha += step) {
        let r = (Math.sin(alpha) * Math.sqrt(Math.abs(Math.cos(alpha)))) / (Math.sin(alpha) + 7 / 5);
        r -= 2 * Math.sin(alpha);
        r += 2;
        polarPoint(r * 100, alpha - PI, 300, 174);
    }
}

drawHeart();