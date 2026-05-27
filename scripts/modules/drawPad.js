export class DrawPad {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.isDraw = false;
        
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.canvas.addEventListener('mousedown', this.start.bind(this));
        this.canvas.addEventListener('mousemove', this.move.bind(this));
        this.canvas.addEventListener('mouseup', this.end.bind(this));
        this.canvas.addEventListener('mouseout', this.end.bind(this));
    }

    start(e) {
        this.isDraw = true;
        this.lastX = e.offsetX;
        this.lastY = e.offsetY;
    }

    move(e) {
        if (!this.isDraw) return;
        this.ctx.beginPath();
        this.ctx.moveTo(this.lastX, this.lastY);
        this.ctx.lineTo(e.offsetX, e.offsetY);
        this.ctx.stroke();
        this.lastX = e.offsetX;
        this.lastY = e.offsetY;
    }

    end() {
        this.isDraw = false;
    }

    clear() {
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    getImage() {
        return this.canvas.toDataURL();
    }
}