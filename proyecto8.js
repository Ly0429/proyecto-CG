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

let tiltAngle = 0;
let ballVelocity = 0;

let keys = {}; // Variables para los controladores
window.addEventListener("keydown", function (e) {
    keys[e.key] = true;
});

window.addEventListener("keyup", function (e) {
    keys[e.key] = false;
});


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

function drawBall(color, percentage) {

    let centerY = containerY + containerHeight / 2;

    ctx.save();


    ctx.translate(ballX, centerY);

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

    ctx.restore(); // (quita el brillo para lo demás)
}


// ----------------------------------------------------------------------
//Esta funcion hace lo de los movimientos

function update() {

    // Inclinación con teclas
    if (keys["ArrowRight"]) {
        tiltAngle += 0.02;
    }

    if (keys["ArrowLeft"]) {
        tiltAngle -= 0.02;
    }

    // límite de inclinación para que se mueva ****
    tiltAngle = Math.max(-0.4, Math.min(0.4, tiltAngle));

    // la velocidad del circulo
    ballVelocity += tiltAngle * 0.4;
    ballVelocity *= 0.96;

    ballX += ballVelocity;

    let leftLimit = containerX + radius;
    let rightLimit = containerX + containerWidth - radius;

    if (ballX < leftLimit) {
        ballX = leftLimit;
        ballVelocity *= -0.5;
    }

    if (ballX > rightLimit) {
        ballX = rightLimit;
        ballVelocity *= -0.5;
    }

    rotationAngle += ballVelocity * 0.05;
}

//-------------------------------------------------------------------------------------------------------
//Aqui fucciono los colores para lo de la noche con el dia 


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
//------------------------------------------------------------------------------------------------------
//estrellas fugases

let shootingStars = [
    {
        x: containerX + 200,
        y: containerY + 50,
        speedX: 4,
        speedY: 2,
        length: 80
    },
    {
        x: containerX + 350,
        y: containerY + 80,
        speedX: 3,
        speedY: 1.5,
        length: 60
    }
];





//----------------------------------------------------------------------------------------------------------------
//estrellas

let stars = [];

let margin = 20;

for (let i = 0; i < 80; i++) {
    stars.push({ //guarda las estrellas
        x: containerX + margin + Math.random() * (containerWidth - margin * 2),
        y: containerY + margin + Math.random() * (containerHeight - margin * 2),
        size: Math.random() * 1 + 0.2 
    });
}
function drawStars(opacity) { //cre las estrellas

    ctx.globalAlpha = opacity;
    ctx.fillStyle = "white";

    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;
}

//--------------------------------------------------------------------------------------
//estrellas fugases

function drawShootingStars(opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;

    ctx.strokeStyle = "#6f7a8a";
    ctx.lineWidth = 2;

    shootingStars.forEach(star => { //dibuja la estrella, osea la cola y la cabeza

        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x - star.length, star.y - star.length * 0.4);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(star.x, star.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#6f7a8a";
        ctx.fill();

        star.x += star.speedX;
        star.y += star.speedY;

        if (star.x > containerX + containerWidth - margin ||
            star.y > containerY + containerHeight - margin) {

            star.x = containerX + margin + Math.random() * (containerWidth - margin * 2);
            star.y = containerY + margin + Math.random() * (containerHeight - margin * 2);
        }
    });

    ctx.restore();
}

// ---------------------------------------------------------------------------------------------------------------------------------------
//pajaros

function drawBirds(opacity) {

    ctx.globalAlpha = opacity;
    ctx.strokeStyle = "#222";
    ctx.lineWidth = 2;

    function bird(x, y) {
        ctx.beginPath();
        ctx.arc(x, y, 10, Math.PI, 0);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x + 20, y, 10, Math.PI, 0);
        ctx.stroke();
    }

    bird(containerX + 200, containerY + 80);
    bird(containerX + 300, containerY + 60);
    bird(containerX + 340, containerY + 120);

    ctx.globalAlpha = 1;
}



//----------------------------------------------------------------------------------------------
// Animacion

function animate() {

    update();

    let leftLimit = containerX + radius;
    let rightLimit = containerX + containerWidth - radius;

    let percentage = (ballX - leftLimit) / (rightLimit - leftLimit);


    let nightOpacity = 0; // cuando está a la izquierda = noche 
    let dayOpacity = 0;       // cuando está a la derecha = día 

    if (percentage <= 0.5) {
        nightOpacity = 1 - (percentage / 0.5);
    }

    // dia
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

    // este es el cuirculo cambia progresivamente también
    let ballColor = mixColors("#dddddd", "#ffff00", percentage);




    // Rota la capsula
    ctx.save();

    let centerX = containerX + containerWidth / 2;
    let centerY = containerY + containerHeight / 2;

    ctx.translate(centerX, centerY);
    ctx.rotate(tiltAngle);
    ctx.translate(-centerX, -centerY);
    drawContainer(containerColor);


    // Nubes de noche  
    ctx.globalAlpha = nightOpacity;
    ctx.fillStyle = "#6f7a8a";
    ctx.beginPath();
    ctx.arc(containerX + 480, containerY + 180, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 520, containerY + 170, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 560, containerY + 180, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(containerX + 360, containerY + 180, 25, 0, Math.PI * 2);
    ctx.arc(containerX + 395, containerY + 170, 35, 0, Math.PI * 2);
    ctx.arc(containerX + 430, containerY + 180, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(containerX + 260, containerY + 180, 25, 0, Math.PI * 2);
    ctx.arc(containerX + 295, containerY + 170, 35, 0, Math.PI * 2);
    ctx.arc(containerX + 330, containerY + 180, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(containerX + 450, containerY + 150, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 500, containerY + 140, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 540, containerY + 150, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(containerX + 550, containerY + 130, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 580, containerY + 110, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 615, containerY + 120, 30, 0, Math.PI * 2);
    ctx.fill();

    // Nubes de dia
    ctx.globalAlpha = dayOpacity;
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(containerX + 100, containerY + 150, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 135, containerY + 160, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 170, containerY + 170, 30, 0, Math.PI * 2);
    ctx.fill();

    // Nube mediana abajo izquierda
    ctx.beginPath();
    ctx.arc(containerX + 250, containerY + 155, 25, 0, Math.PI * 2);
    ctx.arc(containerX + 280, containerY + 140, 35, 0, Math.PI * 2);
    ctx.arc(containerX + 310, containerY + 155, 25, 0, Math.PI * 2);
    ctx.fill();

    // Nube arriba izquierda
    ctx.beginPath();
    ctx.arc(containerX + 90, containerY + 70, 30, 0, Math.PI * 2);
    ctx.arc(containerX + 120, containerY + 60, 40, 0, Math.PI * 2);
    ctx.arc(containerX + 150, containerY + 80, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;


    //Aqui ya dibujo las cosas que van en la capsula
    drawStars(nightOpacity);
    drawShootingStars(nightOpacity);
    drawBirds(dayOpacity);
    drawBall(ballColor, percentage);


    ctx.restore();

    requestAnimationFrame(animate);
}

animate();