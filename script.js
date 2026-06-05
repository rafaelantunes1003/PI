let neve = [];
let botaoEntrar;
let botaoArvore;

function setup() {
  createCanvas(600, 400);
  
  
  // botao porta
  botaoEntrar = createButton('Entrar');
  botaoEntrar.addClass('botaoCasa');
  botaoEntrar.mousePressed(irParaInterior);

  //botão da arvore
  botaoArvore = createButton('Ver a árvore');
  botaoArvore.addClass('botaoArvore');
  botaoArvore.mousePressed(irParaArvore);

  noStroke(); 
  for(let i = 0; i < 100; i++){
    neve[i] = [];
    neve[i][0] = random(width);
    neve[i][1] = random(height);
    neve[i][2] = random(1,5); 
  }
}

function draw() {

  background(15, 20, 40); 
  
  // estrelas
  fill(255, 255, 200);
  noStroke();
  circle(100, 50, 3);
  circle(250, 80, 4);
  circle(450, 40, 3);
  circle(550, 90, 5);
  
  // lua
  fill(240, 240, 220);
  circle(500, 70, 50);

  // casa
  fill(160, 82, 45); // parede
  rect(150, 180, 180, 120);
  
  fill(120, 20, 20); // porta
  rect(220, 230, 40, 70);
  
  fill(255, 215, 0); // maçaneta
  circle(230, 265, 6);

  // janela
  fill(255, 240, 150); 
  rect(170, 200, 35, 35);
  stroke(160, 82, 45); // linha da janela
  line(187, 200, 187, 235);
  line(170, 217, 205, 217);
  noStroke();

  // teto
  fill(180, 40, 40); // Tcor do teto
  triangle(130, 180, 240, 110, 350, 180);
  
  fill(255); // neve no teto
  triangle(145, 180, 240, 115, 335, 180); 

  // arvore de natal
  fill(34, 139, 34); // folha
  triangle(400, 300, 450, 220, 500, 300); 
  triangle(410, 240, 450, 170, 490, 240); 
  triangle(420, 180, 450, 120, 480, 180); 

  // pisca
  if (frameCount % 30 < 15) {
    fill(255, 50, 50); 
  } else {
    fill(255, 255, 50); 
  }
  circle(450, 115, 12); 
  
  // detalhes da arvore
  fill(255, 100, 100); circle(435, 260, 8);
  fill(100, 100, 255); circle(465, 250, 8);
  fill(255, 255, 100); circle(450, 200, 8);
  fill(100, 255, 100); circle(440, 160, 8);

  // boneco de neve
  fill(255);
  circle(80, 280, 40); 
  circle(80, 250, 30); 
  circle(80, 226, 20); 
  fill(0);
  circle(76, 223, 2);
  circle(84, 223, 2);
  fill(255, 140, 0); 
  triangle(80, 226, 80, 229, 88, 227.5);

  // neve
  fill(255); 
  for(let i = 0; i < 100; i++)
  {
    let vel = map(neve[i][2], 1, 5, 0.5, 2.5);  
    let tam = map(neve[i][2], 1, 5, 3, 10); 
    
    circle(neve[i][0], neve[i][1], tam);
    
    neve[i][1] += vel; 
    
    if (neve[i][1] > height){
      neve[i][0] = random(width);
      neve[i][1] = random(-10, -5);
    }
  }

  // chao
  fill(240, 245, 255);
  rect(0, 300, 600, 100);
}


function irParaInterior() {
  window.location.href = "interiorCasa.html";
}

function irParaArvore() {
  window.location.href = "arvore.html";
}