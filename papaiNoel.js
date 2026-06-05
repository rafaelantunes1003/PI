let estrelas = []; 
let quantidadeEstrelas = 100; 


let neve = [];
let quantidadeFlocos = 100;

function setup() {
  createCanvas(windowWidth, windowHeight);
  

  for (let i = 0; i < quantidadeEstrelas; i++) {
    let x = random(0, windowWidth);
    let y = random(0, windowHeight - 150); 
    let tam = random(1.5, 4.5); 
    estrelas.push({ x: x, y: y, tam: tam });
  }


  for (let i = 0; i < quantidadeFlocos; i++) {
    neve[i] = [];
    neve[i][0] = random(windowWidth);  
    neve[i][1] = random(windowHeight); 
    neve[i][2] = random(1, 5);          
  }
}

function draw() {
  background(15, 23, 62);
  
  // estrelas
  fill(255, 255, 200);
  noStroke();
  for (let i = 0; i < estrelas.length; i++) {
    let brilho = map(sin(frameCount * 0.05 + i), -1, 1, 120, 255); 
    fill(255, 255, 200, brilho);
    circle(estrelas[i].x, estrelas[i].y, estrelas[i].tam);
  }
  
  // lua 
  fill(240, 240, 220);
  circle(width - 100, 100, 60);

  // papai noel se mexendo
  let flutuacao = sin(frameCount * 0.05) * 15; 
  let noelY = height / 2 + flutuacao; 
  
  let movimentoHorizontal = sin(frameCount * 0.005); 
  let noelX = map(movimentoHorizontal, -1, 1, -150, width + 150);

  // renas
  desenharRenaFrente(noelX - 90, noelY + 80);
  desenharRenaFrente(noelX + 90, noelY + 80);
  
  stroke(218, 165, 32); 
  strokeWeight(2);
  line(noelX - 50, noelY + 30, noelX - 80, noelY + 80);
  line(noelX + 50, noelY + 30, noelX + 80, noelY + 80);
  noStroke();

  // treno
  stroke(220);
  strokeWeight(4);
  noFill();
  
  arc(noelX - 45, noelY + 55, 20, 30, HALF_PI, PI); 
  line(noelX - 55, noelY + 35, noelX - 55, noelY + 70);
  
  arc(noelX + 45, noelY + 55, 20, 30, 0, HALF_PI);
  line(noelX + 55, noelY + 35, noelX + 55, noelY + 70);
  
  line(noelX - 55, noelY + 55, noelX - 40, noelY + 40);
  line(noelX + 55, noelY + 55, noelX + 40, noelY + 40);
  noStroke();


  fill(180, 0, 0);
  rect(noelX - 60, noelY + 10, 120, 35, 5); 
  fill(218, 165, 32); 
  rect(noelX - 65, noelY + 8, 130, 6, 3);

 
  fill(139, 90, 43);
  circle(noelX - 25, noelY + 5, 45);
  fill(0, 150, 0); 
  rect(noelX - 40, noelY - 20, 15, 15);

  // papai noel
  fill(200, 0, 0);
  ellipse(noelX, noelY + 10, 55, 50);
  
  fill(20);
  rect(noelX - 26, noelY + 15, 52, 8);
  fill(218, 165, 32); 
  rect(noelX - 6, noelY + 12, 12, 14, 2);

 
  fill(200, 0, 0);
  rect(noelX - 35, noelY + 5, 12, 20, 4);
  fill(255); 
  circle(noelX - 29, noelY + 25, 10);

  
  fill(200, 0, 0);
  push();
  translate(noelX + 25, noelY + 5);
  rotate(-0.8); 
  rect(0, -15, 12, 22, 4);
  fill(255); 
  circle(6, -15, 12);
  pop();

  
  fill(245);
  ellipse(noelX, noelY - 2, 38, 30);
  triangle(noelX - 19, noelY - 2, noelX, noelY + 22, noelX + 19, noelY - 2);

  fill(255, 218, 185);
  circle(noelX, noelY - 12, 26);

  fill(30);
  circle(noelX - 6, noelY - 14, 3);
  circle(noelX + 6, noelY - 14, 3);
 
  fill(255, 150, 150);
  circle(noelX, noelY - 10, 6);
  fill(255, 180, 180, 150);
  circle(noelX - 8, noelY - 10, 5);
  circle(noelX + 8, noelY - 10, 5);

  fill(255);
  ellipse(noelX - 5, noelY - 6, 12, 6);
  ellipse(noelX + 5, noelY - 6, 12, 6);

  fill(200, 0, 0);
  arc(noelX, noelY - 22, 26, 20, PI, 0); 
  triangle(noelX + 10, noelY - 24, noelX + 22, noelY - 14, noelX, noelY - 24);

  fill(255);
  rect(noelX - 14, noelY - 25, 28, 6, 2); 
  circle(noelX + 24, -13 + noelY, 10);     

  fill(255); 
  noStroke();
  for (let i = 0; i < quantidadeFlocos; i++) {
    let vel = map(neve[i][2], 1, 5, 0.5, 2.5);  
    let tam = map(neve[i][2], 1, 5, 3, 10); 
    
    circle(neve[i][0], neve[i][1], tam);
    
    neve[i][1] += vel; 
    
    if (neve[i][1] > height) {
      neve[i][0] = random(width);
      neve[i][1] = random(-10, -5);
    }
  }


  fill(240, 245, 255);
  rect(0, height - 100, width, 100);

 
  fill(15, 23, 62);
  textAlign(CENTER);
  textSize(24);
  text("HO HO HO! FELIZ NATAL!", width / 2, height - 40);
}


function desenharRenaFrente(x, y) {
  stroke(100, 50, 10);
  strokeWeight(3);
  line(x - 6, y + 10, x - 8, y + 25);
  line(x + 6, y + 10, x + 8, y + 25);
  noStroke();

  fill(139, 69, 19);
  ellipse(x, y, 28, 32);
  
  fill(210, 180, 140);
  ellipse(x, y + 2, 18, 20);

  fill(139, 69, 19);
  circle(x, y - 22, 18);
  
  fill(110, 50, 10);
  ellipse(x, y - 18, 10, 8);
  
  if (frameCount % 20 < 10) {
    fill(255, 0, 0);
  } else {
    fill(180, 0, 0);
  }
  circle(x, y - 19, 5);

  fill(255);
  circle(x - 5, y - 24, 4);
  circle(x + 5, y - 24, 4);
  fill(0);
  circle(x - 5, y - 24, 2);
  circle(x + 5, y - 24, 2);

  fill(139, 69, 19);
  ellipse(x - 10, y - 26, 5, 10);
  ellipse(x + 10, y - 26, 5, 10);

  stroke(90, 45, 10);
  strokeWeight(2);
  line(x - 5, y - 30, x - 12, y - 42);
  line(x - 9, y - 36, x - 5, y - 40);
  line(x + 5, y - 30, x + 12, y - 42);
  line(x + 9, y - 36, x + 5, y - 40);
  noStroke();
  
  fill(34, 139, 34);
  rect(x - 9, y - 12, 18, 4, 1);
  fill(218, 165, 32);
  circle(x, y - 10, 5);
}