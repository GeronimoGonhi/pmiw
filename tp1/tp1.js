////https://www.youtube.com/watch?v=CimN_IjhG1c
let yellowTemple;
let dis = 0;
////Mejor organizado
let medio1 = 498.5, medio2 = 600.5, medio3 = 702;
let tamSq1 = 383, tamSq2 = 355, tamSq3 = 310;
let altRec1 = 101, altRec2 = 54;
let larRect1 = 380, larRect2 = 250;
let colorManager = 1;
let colorActual; ////declarado en setup

function setup() {
  createCanvas(800, 400);
  colorActual = color(255, 222, 1); //// ahora sí
}

function preload() {
  yellowTemple = loadImage("data/tumblr.jpg");
}

function draw() {
  background(148, 146, 204);
  fill(35, 45, 30);
  square(600, height/2, 387);
  print("X: " + mouseX);
  print("Y: " + mouseY);
  rectMode(CENTER);
  image(yellowTemple, 0, 0, 400, height);
  obra();
  let valorDevuelto = calcularDistancia(600, height/2);
  movimiento(valorDevuelto);
  colores();
}

function obra() {
  cuadrados();

  noStroke();
  fill(35, 45, 30);
  rect(medio1, height/2, 95, 305);
  rect(medio2, height/2, 95, 305);
  rect(medio3, height/2, 95, 305);

  rectangulos(medio1);
  rectangulos(medio2);
  rectangulos(medio3);
}

function cuadrados() {
  rectMode(CENTER);
  for (let i = tamSq2; i<tamSq1; i+=4) {
    for (let j = tamSq3; j<tamSq2; j+=8) {
      fill(0, 0);
      square(600, height/2, i);
      square(600, height/2, j);
    }
  }
  noStroke();
  fill(35, 45, 30);
  rect(medio1, height/2, 95, 305);
  rect(medio2, height/2, 95, 305);
  rect(medio3, height/2, 95, 305);
}

function rectangulos(medio) {
  for (let i = altRec2, j = larRect2; i < altRec1 && j < larRect1; i += 6, j += 8) {
    for (let l = 25, t = 215; l < altRec2 && t < larRect2; l += 4, t += 4) {
      stroke(colorActual);
      fill(0, 0);
      rect(medio, height/2, i, j);
      rect(medio, height/2, l, t);

      fill(colorActual);
      rect(medio, height/2, 20, 215);
    }
  }
}

function calcularDistancia( centroX, centroY) { ////function no float
  let dis = dist(mouseX, mouseY, centroX, centroY);
  let desplazamiento = map(dis, 295, 450, 50, 100);
  return desplazamiento;
}

function movimiento( valorMovimiento) {
  if (mouseX > 400) {
    if (mouseIsPressed) { ////mouse(Is)Pressed
      medio1 = 498.5 + valorMovimiento;
      medio3 = 702.5 - valorMovimiento;
    } else {
      medio1 = 498.5;
      medio3 = 702.5;
    }
  } else {
    medio1 = 498.5;
    medio3 = 702.5;
  }
}

function colores() {
  if (colorManager == 1) {
    colorActual = color(255, 222, 1);
  } else if (colorManager == 2) {
    colorActual = color(255, 0, 0);
  } else if (colorManager == 3) {
    colorActual = color(0, 255, 222);
  } else if (colorManager == 4) {
    colorActual = color(255, 100, 50);
  } else if (colorManager == 5) {
    colorActual = color(0, 255, 0);
  } else if (colorManager == 6) {
    colorActual = color(138, 43, 226);
  } else if (colorManager == 7) {
    colorActual = color(255, 105, 180);
  } else if (colorManager == 8) {
    colorActual = color(0, 128, 255);
  } else if (colorManager == 9) {
    colorActual = color(255, 165, 0);
  } else if (colorManager == 10) {
    colorActual = color(200, 0, 130);
  } else if (colorManager == 11) {
    colorActual = color(0, 255, 127);
  } else if (colorManager == 12) {
    colorActual = color(220, 20, 60);
  }
}


function keyReleased() {
  if (key==' ') {
    colorManager +=1;
    if (colorManager>12) {
      colorManager =12;
    }
  }
}
function mouseClicked() {
  if (mouseX>0 && mouseX< 400) {
    colorManager =1;
  }
}
