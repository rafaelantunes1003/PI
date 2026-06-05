let neve = [];
let botaoJanela;
let botaoCozinha;

function setup() {
  createCanvas(600, 400);
  
  // botao janela
  botaoJanela = createButton('Olhar Janela');
  botaoJanela.addClass('botaoJanela');
  botaoJanela.mousePressed(irParaJanela);

  // botao cozinha
  botaoCozinha = createButton('Ir para Cozinha ➔');
  botaoCozinha.addClass('botaoCozinha');
  botaoCozinha.mousePressed(irParaCozinha);

  noStroke();
  
  for(let i = 0; i < 30; i++){
    neve[i] = [];
    neve[i][0] = random(200, 400); 
    neve[i][1] = random(50, 230);  
    neve[i][2] = random(1, 4);
  }
}

function draw() {
  // parede
  background(115, 64, 34);
  stroke(80, 40, 15);
  weight = 2;
  strokeWeight(2);
  for (let x = 40; x < width; x += 40) {
    line(x, 0, x, 300);
  }
  noStroke();

  // chao
  fill(84, 43, 20);
  rect(0, 300, 600, 100);
  stroke(54, 23, 8);
  strokeWeight(3);
  line(0, 300, 600, 300); 
  line(300, 300, -100, 400);
  line(300, 300, 100, 400);
  line(300, 300, 300, 400);
  line(300, 300, 500, 400);
  line(300, 300, 700, 400);
  noStroke();

  // janela
  fill(54, 23, 8);
  rect(190, 40, 220, 200);
  fill(15, 20, 40); 
  rect(200, 50, 200, 180);


  fill(255, 220); 
  for(let i = 0; i < 30; i++) {
    let vel = map(neve[i][2], 1, 4, 0.3, 1.5);  
    let tam = map(neve[i][2], 1, 4, 2, 6); 
    
    circle(neve[i][0], neve[i][1], tam);
    
    neve[i][1] += vel; 
    
    if (neve[i][1] > 230){
      neve[i][0] = random(200, 400);
      neve[i][1] = 50;
    }
  }

  stroke(54, 23, 8);
  strokeWeight(6);
  line(300, 50, 300, 230); 
  line(200, 140, 400, 140); 
  noStroke();

  // lareira
  fill(140, 50, 50); // tijolo
  rect(30, 180, 120, 120);
  fill(30); // fundo do fogo
  rect(50, 220, 80, 80);
  
  // animacao
  let piscando = sin(frameCount * 0.2) * 5;
  
  fill(255, 69, 0); // fogo fora
  triangle(60, 300, 90, 230 + piscando, 120, 300);
  fill(255, 140, 0); // fogo meio
  triangle(70, 300, 90, 245 - piscando, 110, 300);
  fill(255, 215, 0); // fogo centro
  triangle(77, 300, 90, 260 + piscando, 103, 300);

  // lenha
  stroke(60, 30, 10);
  strokeWeight(2);
  fill(95, 52, 23);
  rect(65, 285, 50, 12); 
  rect(75, 275, 30, 12); 
  noStroke();

  // tapete
  fill(180, 40, 40); 
  ellipse(300, 360, 250, 60); 
  fill(230, 180, 50); 
  ellipse(300, 360, 180, 40);

  // quadro
  fill(54, 23, 8); 
  rect(470, 70, 90, 110);
  fill(34, 139, 34); 
  rect(480, 80, 70, 90);
  fill(200, 80, 80);
  triangle(490, 150, 515, 120, 540, 150); 
  fill(255, 255, 200);
  circle(530, 105, 12); 
}


function irParaJanela() {
  window.location.href = "janela.html";
}

function irParaCozinha() {
  window.location.href = "cozinha.html";
}