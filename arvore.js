let estrelas = []; 
let quantidadeEstrelas = 35; 

let botaoPresente;
let botaoNoel;

function setup() {
  createCanvas(400, 500);
  
  
  // botão presente
  botaoPresente = createButton('Ver o presente');
  botaoPresente.addClass('botaoPresente');
  botaoPresente.mousePressed(irParaPresente);

  // botão papai noel
  botaoNoel = createButton('Visitar o Papai Noel');
  botaoNoel.addClass('botaoNoel');
  botaoNoel.mousePressed(irParaNoel);
 
  

  while (estrelas.length < quantidadeEstrelas) {
    let x = random(0, width);
    let y = random(0, 420); 
    let larguraNaAltura = map(y, 70, 400, 15, 130);
    if (y <= 70 || x < 200 - larguraNaAltura || x > 200 + larguraNaAltura) {
      estrelas.push({ x: x, y: y, tam: random(1.5, 4) });
    }
  }
}

function draw() {
  background(15, 20, 40);

  // estrelas
  fill(255, 255, 200);
  noStroke();
  for (let i = 0; i < estrelas.length; i++) {
    circle(estrelas[i].x, estrelas[i].y, estrelas[i].tam);
  }

  //papai noel
  let noelX = 250; 
  let noelY = 110; 
  desenharPapaiNoel(noelX, noelY);

  //chão
  fill(245);
  rect(0, 420, 400, 80);

  // estrela
  fill(255, 255, 0);
  circle(200, 85, 30);

  // tronco
  fill(120, 70, 20);
  rect(180, 340, 40, 80);

  // árvore
  fill(0, 140, 0);
  triangle(200, 90, 140, 180, 260, 180);
  triangle(200, 140, 120, 250, 280, 250);
  triangle(200, 210, 100, 330, 300, 330);
  triangle(200, 270, 80, 400, 320, 400);

  // luzes da arvore piscando
  if (frameCount % 40 < 20) { fill(255, 0, 0); } else { fill(255, 255, 0); }
  circle(170, 170, 12);

  if (frameCount % 50 < 25) { fill(0, 0, 255); } else { fill(255, 0, 255); }
  circle(230, 190, 12);

  if (frameCount % 60 < 30) { fill(0, 255, 0); } else { fill(255, 100, 0); }
  circle(200, 230, 12);

  if (frameCount % 70 < 35) { fill(255, 255, 0); } else { fill(0, 255, 255); }
  circle(150, 250, 12);

  if (frameCount % 80 < 40) { fill(255, 0, 255); } else { fill(255, 255, 255); }
  circle(250, 270, 12);

  if (frameCount % 90 < 45) { fill(255, 100, 0); } else { fill(0, 255, 0); }
  circle(180, 300, 12);

  if (frameCount % 100 < 50) { fill(255, 0, 0); } else { fill(0, 0, 255); }
  circle(230, 330, 12);

  if (frameCount % 110 < 55) { fill(255, 255, 0); } else { fill(255, 0, 255); }
  circle(140, 340, 12);

  if (frameCount % 120 < 60) { fill(0, 255, 255); } else { fill(255, 0, 0); }
  circle(260, 350, 12);

  // presente
  fill(255, 0, 0);
  rect(120, 380, 40, 40);

  fill(255, 255, 0);
  rect(137, 380, 6, 40);
  rect(120, 397, 40, 6);

  fill(0, 0, 255);
  rect(240, 385, 45, 35);

  fill(255);
  rect(258, 385, 6, 35);
  rect(240, 400, 45, 6);
}
function desenharPapaiNoel(x, y) {
  noStroke();
  
  // rena da frente
  fill(139, 69, 19); 
  rect(x + 110, y - 5, 25, 15, 4); 
  rect(x + 125, y - 18, 8, 15, 2); 
  fill(255, 0, 0); 
  circle(x + 134, y - 16, 4);
  
  // cordas
  stroke(200, 150, 0);
  strokeWeight(1);
  line(x + 35, y + 5, x + 80, y + 2);
  line(x + 80, y + 2, x + 115, y + 2);
  noStroke();

  // rena de tras
  fill(139, 69, 19);
  rect(x + 75, y - 5, 25, 15, 4); 
  rect(x + 90, y - 18, 8, 15, 2); 
  
  // treno
  fill(180, 0, 0); 
  arc(x + 20, y, 45, 30, 0, 10); 
  fill(220, 160, 0); 
  rect(x - 5, y, 8, 10, 2);
  
  // saco
  fill(160, 120, 90); 
  circle(x + 10, y + 2, 22);
  
  // papai noel
  fill(255, 0, 0); 
  circle(x + 26, y + 2, 16); 
  fill(255, 220, 200); 
  circle(x + 26, y - 4, 12);
  fill(255); 
  arc(x + 28, y - 2, 10, 8, 0, 10);
  fill(255, 0, 0); 
  triangle(x + 21, y - 8, x + 31, y - 8, x + 23, y - 16);
}


function irParaPresente() {
  window.location.href = "presente.html";
}

function irParaNoel() {
  window.location.href = "papaiNoel.html";
}