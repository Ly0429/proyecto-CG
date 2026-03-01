const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const width = canvas.width;
const height = canvas.height;

// ----------------------------------------------------------------------
// Estas son las variables de la capsula
let containerX = 120;
let containerY = 150;
let containerWidth = 650;
let containerHeight = 220;


// ----------------------------------------------------------------------
// Variables del ciculo
let radius = 80;
let ballX = containerX + radius; // Esto hace que empiece en donde se toca el borde
let speed = 2;
let mode = "night"; // estado inicial
let rotationAngle = 0;

// ----------------------------------------------------------------------
// Aqui dibuje la capsula y lo que esta dentro de ella 

function drawContainer(backgroundColor) {

    ctx.lineWidth = 8;
    ctx.strokeStyle = "#222";
    ctx.fillStyle = backgroundColor;

    ctx.beginPath();

    // Parte superior
    ctx.moveTo(containerX + containerHeight / 2, containerY);
    ctx.lineTo(containerX + containerWidth - containerHeight / 2, containerY);

    // Curva derecha
    ctx.arc(
        containerX + containerWidth - containerHeight / 2,
        containerY + containerHeight / 2,
        containerHeight / 2,
        -Math.PI / 2,
        Math.PI / 2 // esto dibuja media circunferencia para crear la capsula
    );

    // Parte inferior
    ctx.lineTo(containerX + containerHeight / 2, containerY + containerHeight);

    // Curva izquierda, el arc dibuja las curvas
    ctx.arc(
        containerX + containerHeight / 2,
        containerY + containerHeight / 2,
        containerHeight / 2,
        Math.PI / 2,
        -Math.PI / 2
    );

    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}


// ----------------------------------------------------------------------
// Dibujamos el circulo y craters que se ven en la pantalla

function drawBall(color) {

    let centerY = containerY + containerHeight / 2;

    ctx.save();

    // Mover el origen al centro de la bola
    ctx.translate(ballX, centerY);

    // Rotar el sistema de coordenadas
    ctx.rotate(rotationAngle);

    ctx.beginPath();
    ctx.fillStyle = color;



    // Brillo
    ctx.shadowColor = color;
    ctx.shadowBlur = 25;


    // Dibujar la bola centrada en (0,0)
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Craters

    if (mode === "night") {

        ctx.shadowBlur = 0;
        ctx.fillStyle = "#bbb";
        ctx.globalAlpha = 0.8;

        // Cráter 1
        ctx.beginPath();
        ctx.arc(-25, -20, 15, 0, Math.PI * 2);
        ctx.fill();

        // Cráter 2
        ctx.beginPath();
        ctx.arc(20, 10, 10, 0, Math.PI * 2);
        ctx.fill();

        // Cráter 3
        ctx.beginPath();
        ctx.arc(-10, 25, 8, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore(); // Restaura el estado (quita el brillo para lo demás)
}


// ----------------------------------------------------------------------
//Esta funcion hace lo de los movimientos

function update() {

    ballX += speed; // el movimiento

    let leftLimit = containerX + radius;
    let rightLimit = containerX + containerWidth - radius; // aqui ya coloco los limites, en esta parte el radio esta en negativo para que no se salga de la capsula

    // Toca lado derecho
    if (ballX >= rightLimit) {
        ballX = rightLimit;  // evita que se salga
        speed *= -1;
        mode = "day";
    }

    // Toca lado izquierdo
    if (ballX <= leftLimit) {
        ballX = leftLimit;  // evita que se salga, ya que se corrige la posicion luego se invierte y cambia el modo
        speed *= -1;
        mode = "night";
    }

    rotationAngle += speed * 0.02;
}


// ---------------------------------------------------------------------------------------------------------------------------------------
// Animacion

function animate() {

    //ctx.clearRect(0, 0, width, height); //Esto lo que hace es que se limpie la pantalla
    if (mode === "night") {
        ctx.fillStyle = "black";
    } else {
        ctx.fillStyle = "#87ceeb"; // cielo día
    }
    ctx.fillRect(0, 0, width, height);

    update();

    let ballColor;
    let backgroundColor;

    if (mode === "day") {
        ballColor = "yellow";
        backgroundColor = "#1e90ff"; // cambia los colores segun el modo en el que este el circulo
    } else {
        ballColor = "#ddd";
        backgroundColor = "#0b1a3a"; // azul noche
    }

    drawContainer(backgroundColor);
    drawBall(ballColor); // Dibnuja el contenedor y luego el circulo



    requestAnimationFrame(animate); // Esto hace que sea infinito
}

animate();