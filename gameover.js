
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const width = canvas.width;
const height = canvas.height;


// -------------------------------

let groundY = height - 80;


// ----------------------------------------------------
// Las estrellas del fondo

let stars = [];

for (let i = 0; i < 80; i++) {

    stars.push({

        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2

    });

}


// ------------------------------------------------------------------------------------
// el jugador que seria un cubo 

let player = {

    x: 120,
    y: groundY - 40,
    size: 40,

    velocityY: 0,
    rotation: 0,

    jumping: false,
    jumpCount: 0

};


// -----------------------------------------------------------------------------------------------------------------
//7Esto lo que hace esque se vaya hacia abajo o el piso
let gravity = 0.6;
let jumpForce = -12;


// -------------------------------------------------------------------------------------------------------------------
// Estos son los controles

let keys = {};

window.addEventListener("keydown", function (e) {

    keys[e.key] = true;

    if (gameOver && e.key === "R") {
        restartGame();
    }

});

window.addEventListener("keyup", function (e) {

    keys[e.key] = false;

});


// --------------------------------------------------------------------------------------------------------------
// Los obstaculos

let obstacles = [];

let gameSpeed = 6;

function createObstacle() {

    obstacles.push({

        x: width + 60,
        size: 40,
        speed: gameSpeed

    });

}

setInterval(createObstacle, 1400);


// -----------------------------------------------------------------------------------------------------
//Las particulas como en el juego real

let particles = [];

function createParticles() {

    for (let i = 0; i < 6; i++) {

        particles.push({

            x: player.x + player.size / 2,
            y: player.y + player.size,

            vx: Math.random() * 4 - 2,
            vy: Math.random() * -3,

            life: 30

        });

    }

}

function updateParticles() {

    particles.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.2;

        p.life--;

    });

    particles = particles.filter(p => p.life > 0);

}

function drawParticles() {

    ctx.fillStyle = "#22c55e";

    particles.forEach(p => {

        ctx.fillRect(p.x, p.y, 4, 4);

    });

}


// ------------------------------------------------------------------------------------------------------
// Que aparezca el SCORE

let score = 0;


// ------------------------------------------------------------------------------------------
// Que aparezca el GAME OVER cuando pierde

let gameOver = false;


// --------------------------------------------------------------------------------------
// Actualizar el jugador si pierde

function updatePlayer() {

    if ((keys[" "] || keys["ArrowUp"]) && player.jumpCount < 2) {

        player.velocityY = jumpForce;

        player.jumpCount++;

        player.jumping = true;

        createParticles();

    }

    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.jumping) {
        player.rotation += 0.15;
    }

    if (player.y >= groundY - player.size) {

        player.y = groundY - player.size;

        player.velocityY = 0;

        player.jumping = false;

        player.rotation = 0;

        player.jumpCount = 0;

    }

}


// --------------------------------------------------------------------------------------------
// Actualizar los triagunlos osea los obstaculos

function updateObstacles() {

    obstacles.forEach(obs => { //guarda los obstaculos

        obs.x -= gameSpeed; //obs los mueve

    });

    obstacles = obstacles.filter(obs => obs.x + obs.size > 0);

}


// ---------------------------------------------------------------------------------
// Aqui colisoona con los triangulos 

function checkCollision() {

    for (let obs of obstacles) {

        if ( //condiciones para colissionar

            player.x < obs.x + obs.size && //izquierdo
            player.x + player.size > obs.x && //derecho
            player.y < groundY && //vertical
            player.y + player.size > groundY - obs.size

        ) {

            gameOver = true;

        }

    }

}


// -------------------------------------------------------------------------------------------------------
// Fondo 

function drawBackground() {

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "white";

    stars.forEach(star => {

        star.x -= 0.3;

        if (star.x < 0) {

            star.x = width;
            star.y = Math.random() * height;

        }

        ctx.fillRect(star.x, star.y, star.size, star.size);

    });

}


// -------------------------------------------------------------------------------
// El suelo

let groundOffset = 0;

function drawGround() {

    ctx.fillStyle = "#222";
    ctx.fillRect(0, groundY, width, height - groundY);

    ctx.strokeStyle = "#555";
    ctx.lineWidth = 2;

    for (let i = -groundOffset; i < width; i += 40) {

        ctx.beginPath();

        ctx.moveTo(i, groundY);
        ctx.lineTo(i + 20, groundY + 20);
        ctx.stroke();

    }

    groundOffset += gameSpeed; // dibuja las lineas y hace que se muevan 

    if (groundOffset > 40) {
        groundOffset = 0;
    }

}


// ----------------------------------------------------------------------------------------
// Aqui se dibuja el cuadrado osea el jugador

function drawPlayer() {

    ctx.save();

    ctx.translate(
        player.x + player.size / 2,
        player.y + player.size / 2
    );

    ctx.rotate(player.rotation);

    ctx.fillStyle = "#22c55e";

    ctx.fillRect(
        -player.size / 2,
        -player.size / 2,
        player.size,
        player.size
    );

    ctx.restore();

}


// ---------------------------------------------------------------------------------------------------------------
// se dibujan los triangulos 

function drawObstacles() {

    ctx.fillStyle = "#ef4444";

    obstacles.forEach(obs => {

        ctx.beginPath();

        ctx.moveTo(obs.x, groundY);
        ctx.lineTo(obs.x + obs.size, groundY);
        ctx.lineTo(obs.x + obs.size / 2, groundY - obs.size);

        ctx.closePath();
        ctx.fill();

    });

}


// ---------------------------------------------------------------------------
// se ve el SCORE

function drawScore() {

    ctx.fillStyle = "white";
    ctx.font = "30px Arial";

    ctx.fillText("Score: " + score, 20, 40);

}


// ----------------------------------------------------------------------------------------------------
// El game GAME OVER

function drawGameOver() {

    ctx.fillStyle = "white";
    ctx.font = "60px Arial";
    ctx.textAlign = "center";

    ctx.fillText("GAME OVER", width / 2, height / 2);

    ctx.font = "25px Arial";

    ctx.fillText(
        "Press R to Restart", // aqui se muestra lo de oprimir la r 
        width / 2,
        height / 2 + 50
    );

}


// -------------------------------------------------------------------------------
// Reinicia el juego 

function restartGame() {

    obstacles = [];
    particles = [];

    score = 0;
    gameOver = false;

    gameSpeed = 6;

    player.y = groundY - player.size;
    player.velocityY = 0;
    player.rotation = 0;
    player.jumpCount = 0;

}


// --------------------------------------------------------------------------------------------------

function animate() {

    drawBackground();

    if (!gameOver) { //verifica si el juego termino

        updatePlayer(); //este actualiza 
        updateObstacles();
        updateParticles();

        checkCollision();

        score++;

        if (score % 500 === 0) {
            gameSpeed += 0.5;
        }

    }

    drawGround(); //este dibuja
    drawPlayer();
    drawParticles();
    drawObstacles();
    drawScore();

    if (gameOver) {
        drawGameOver();
    }

    requestAnimationFrame(animate);

}

animate();