let keys = []

export default class GameEngine {
    constructor(canvasRef) {
        this.canvas = canvasRef;
        this.ctx = this.canvas.getContext("2d");

        this.running = true;

        this.canvas.width = 1920;
        this.canvas.height = 1080;
    }

    start() {

        const loop = () => {
            if(!this.running) return;
            this.clsr();
            this.update();
            this.render();

            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }

    stop() {
        this.running = false;
    }

    clsr() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    update() {
        // Update logic here
    }

    render() {
        this.ctx.fillStyle = "blue";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
}
