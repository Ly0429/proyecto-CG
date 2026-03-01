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
let radius = 90;
let ballX = containerX + radius; // Esto hace que empiece en donde se toca el borde
let speed = 2;
let rotationAngle = 0;
let mode = "night";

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

//-------------------------------------------------------------------------



function drawBackgroundCircles(opacity) {

    let centerY = containerY + containerHeight / 2;

    ctx.fillStyle = "white";

    let circleRadius = 100;
    let spacing = 60;

    let capsuleWidth = circleRadius * 3;
    let capsuleHeight = circleRadius * 2;

    // Primer cápsula
    ctx.globalAlpha = opacity * 0.15;
    drawCapsule(containerX + 160, centerY, capsuleWidth, capsuleHeight);

    // Segunda cápsula
    ctx.globalAlpha = opacity * 0.12;
    drawCapsule(containerX + 160 + spacing, centerY, capsuleWidth, capsuleHeight);

    // Tercera cápsula
    ctx.globalAlpha = opacity * 0.08;
    drawCapsule(containerX + 160 + spacing * 2, centerY, capsuleWidth, capsuleHeight);

    ctx.globalAlpha = 1;
}

function drawCapsule(x, y, width, height) {

    let r = height / 2;

    ctx.beginPath();

    // Línea superior
    ctx.moveTo(x - width / 2 + r, y - height / 2);
    ctx.lineTo(x + width / 2 - r, y - height / 2);

    // Curva derecha
    ctx.arc(
        x + width / 2 - r,
        y,
        r,
        -Math.PI / 2,
        Math.PI / 2
    );

    // Línea inferior
    ctx.lineTo(x - width / 2 + r, y + height / 2);

    // Curva izquierda
    ctx.arc(
        x - width / 2 + r,
        y,
        r,
        Math.PI / 2,
        -Math.PI / 2
    );

    ctx.closePath();
    ctx.fill();
}

// ----------------------------------------------------------------------
// Dibujamos el circulo y craters que se ven en la pantalla

function drawBall(color, percentage) {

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

    let craterOpacity = 0;

    // Solo aparecen después de la mitad hacia la noche
    if (percentage < 0.5) {

        craterOpacity = (0.5 - percentage) / 0.5;

    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#d4d2d2";
    ctx.globalAlpha = craterOpacity * 0.8;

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

    ctx.globalAlpha = 1;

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
    }

    // Toca lado izquierdo
    if (ballX <= leftLimit) {
        ballX = leftLimit;  // evita que se salga, ya que se corrige la posicion luego se invierte y cambia el modo
        speed *= -1;
    }

    rotationAngle += speed * 0.02;
}

//-------------------------------------------------------------------------------------------------------

function mixColors(color1, color2, factor) {

    let r1 = parseInt(color1.substring(1, 3), 16);
    let g1 = parseInt(color1.substring(3, 5), 16);
    let b1 = parseInt(color1.substring(5, 7), 16);

    let r2 = parseInt(color2.substring(1, 3), 16);
    let g2 = parseInt(color2.substring(3, 5), 16);
    let b2 = parseInt(color2.substring(5, 7), 16);

    let r = Math.floor(r1 + (r2 - r1) * factor);
    let g = Math.floor(g1 + (g2 - g1) * factor);
    let b = Math.floor(b1 + (b2 - b1) * factor);

    return `rgb(${r},${g},${b})`;
}

// ---------------------------------------------------------------------------------------------------------------------------------------
// Animacion

function animate() {

    update();

    let leftLimit = containerX + radius;
    let rightLimit = containerX + containerWidth - radius;

    // porcentaje horizontal (0 izquierda, 1 derecha)
    let percentage = (ballX - leftLimit) / (rightLimit - leftLimit);

    // Opacidades inversas
    let nightOpacity = 0; // cuando está a la izquierda = noche visible
    let dayOpacity = 0;       // cuando está a la derecha = día visible

    if (percentage <= 0.5) {
        nightOpacity = 1 - (percentage / 0.5);
    }

    // DÍA: aparece después de la mitad
    if (percentage > 0.5) {
        dayOpacity = (percentage - 0.5) / 0.5;
    }

    // Colores base
    let nightColor = "#0b1a3a";
    let dayColor = "#1e90ff";

    let nightSky = "#000000";
    let daySky = "#87ceeb";

    // Mezcla progresiva
    let containerColor = mixColors(nightColor, dayColor, percentage);
    let skyColor = mixColors(nightSky, daySky, percentage);

    // Fondo
    ctx.fillStyle = skyColor;
    ctx.fillRect(0, 0, width, height);

    // Bola cambia progresivamente también
    let ballColor = mixColors("#dddddd", "#ffff00", percentage);

    drawContainer(containerColor);
    drawBackgroundCircles(nightOpacity);

    // Nubes de noche  
    ctx.globalAlpha = nightOpacity;
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(containerX + 480, containerY + 170, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 520, containerY + 150, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 560, containerY + 170, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(containerX + 360, containerY + 155, 25, 0, Math.PI * 2);
    ctx.arc(containerX + 395, containerY + 140, 35, 0, Math.PI * 2);
    ctx.arc(containerX + 430, containerY + 155, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(containerX + 500, containerY + 70, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 550, containerY + 60, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 590, containerY + 80, 30, 0, Math.PI * 2);
    ctx.fill();



    // Nubes de dia
    ctx.globalAlpha = dayOpacity;
    ctx.beginPath();
    ctx.arc(containerX + 60, containerY + 150, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 100, containerY + 150, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 140, containerY + 170, 30, 0, Math.PI * 2);
    ctx.fill();

    // Nube mediana abajo izquierda
    ctx.beginPath();
    ctx.arc(containerX + 150, containerY + 155, 25, 0, Math.PI * 2);
    ctx.arc(containerX + 180, containerY + 140, 35, 0, Math.PI * 2);
    ctx.arc(containerX + 210, containerY + 155, 25, 0, Math.PI * 2);
    ctx.fill();

    // Nube arriba izquierda
    ctx.beginPath();
    ctx.arc(containerX + 90, containerY + 70, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 120, containerY + 60, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 150, containerY + 80, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;

    drawBall(ballColor, percentage);

    requestAnimationFrame(animate);
}

animate();