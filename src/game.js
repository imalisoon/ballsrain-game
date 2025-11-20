let canvas = document.getElementById("canvas-id");
let ctx = canvas.getContext("2d");

player = {
    x: 10, y: 0,
    width: 20, height: 20,
    color: "rgb(255, 0, 0)",
    dX: 1, dY: 0,
    speed: 2,
};

function update() {
    if (player.x + player.width >= canvas.width) {
        player.dX = -1;
    }

    if (player.x <= 0) {
        player.dX = 1;
    }

    player.x += player.dX * player.speed;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = player.color;
    ctx.fillRect(
        player.x, player.y,
        player.width, player.height
    );
}

function gameloop() {
    update();
    draw();
    requestAnimationFrame(gameloop);
}

gameloop();

