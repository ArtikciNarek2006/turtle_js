class Plot {
    static running_mode = "step-by-step";
    static defaultBackground = "";
    runOnCall = "";
    #plot_id = 0;
    #render_frame;
    /**
     * @param {number} width - width of plot.
     * @param {number} height - height of plot.
     * @param {string} parent - default: [document.body]
     * @param {string} parent - parent node of the canvas of plot.
     * @param {string} className - default: ["turtle_canvas"]
     * @param {string} className - className of created canvas
     * @param {string} id - default: [undefined]. If [undefined] canvas id will be numerated
     * @param {string} id - id of created canvas. 
     */
    constructor(width, height, parent = document.body, className = "turtle_canvas", id) {
        this.#render_frame = () => {
            this.frame_id = window.requestAnimationFrame(this.#render_frame.bind(this));
            try {
                if ((Date.now() - this.old_time) >= this.frameTime) {
                    this.old_time = Date.now();

                    // drawing turtles
                    this.drawed_frames_count = 0;
                    this.ctx.putImageData(this.old_image_data, 0, 0);
                    var command, args;
                    for (var i = 0; i < this.turtles_count; i += 1) {
                        if (this.turtles[i].command_i < this.turtles[i].commands_count) {
                            if ((this.drawed_frames_count % this.turtles[i].fps) == 0) {
                                [command, args] = this.turtles[i].commands[this.turtles[i].command_i];
                                this.turtles[i].runNextCommand = true;
                                this.turtles[i][command](...args);
                                this.turtles[i].runNextCommand = false;
                                this.turtles[i].command_i += 1;
                            }
                        }
                    }
                    this.drawed_frames_count += 1;

                    // drawing skins
                    this.old_image_data = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
                    for (var i = 0; i < this.turtles_count; i += 1) {
                        this.turtles[i].draw_skin();
                    }
                }
            } catch (e) {
                console.error(e);
                window.cancelAnimationFrame(this.frame_id);
            }

        }
        
        this.canvas = document.createElement("canvas");
        this.size = [width, height];
        this.canvas.width = width;
        this.canvas.height = height;
        this.canvas.className = className;
        this.canvas.style.backgroundColor = Plot.defaultBackground;
        this.index = this.#plot_id;
        this.#plot_id += 1;
        this.canvas.id = (id == undefined) ? `canvas_${this.#plot_id}` : id;
        parent.appendChild(this.canvas);

        this.ctx = this.canvas.getContext("2d");
        this.ctx.lineCap = "square";
        this.ctx.imageSmoothingEnabled = false;

        this.turtles = [];
        this.turtles_count = 0;
        this.drawed_frames_count = 0;
        this.frameTime = 100;
        this.old_image_data = this.ctx.createImageData(width, height);
        this.old_time = Date.now();

        if (Plot.running_mode == "step-by-step") {
            this.runOnCall = false;
            this.frame_id = window.requestAnimationFrame(this.#render_frame.bind(this));
        } else if (Plot.running_mode == "full-speed") {
            this.runOnCall = true;
        } else {
            console.error("Invalid value of Plot.running_mode. Right values are 'step-by-step' or 'full-speed'.");
            return;
        }
    }

    change_frame_time() {
        this.frameTime = this.turtles[0].frameTime || this.frameTime;
        var max_i = this.turtles.length;
        for (var i = 1; i < max_i; i += 1) {
            this.frameTime = Util.gcd(this.frameTime, this.turtles[i].frameTime);
        }
        console.log("Plot log:", this.index, "frameTime_changed:", this.frameTime);
    }

    /**
     * @param {number} width - new width of plot.
     * @param {number} height - new height of plot.
     */
    resize(width, height) {
        var data = this.ctx.getImageData(0, 0, width, height);
        this.canvas.width = width;
        this.canvas.height = height;
        this.size = [width, height];
        this.ctx.putImageData(data, 0, 0);
    }

    /**
     * @param {string} color - color of the plot's background.
     * @param {string} color - color mode HEX or keywords.
     */
    fill(color) { this.canvas.style.backgroundColor = color; }

    /**
     * @param {string} shape - The shape of Turtles brush.
     * @param {string} shape - Value can be "line", "circle", "square".
     * @param {string} shape - change affect to turtles drawings after command call.
     */
    drawShape(shape){
        if(shape == "line"){
            this.ctx.lineCap = "butt";
        }else if(shape == "circle"){
            this.ctx.lineCap = "round";
        }else if(shape == "square"){
            this.ctx.lineCap = "square";
        }else{
            Util.exit('Invalid shape name. Right shape names: ["line", "circle", "square"]');
        }
    }
}
