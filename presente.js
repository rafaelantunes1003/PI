let estrelas = []; 
let quantidadeEstrelas = 100; 


let presenteX = 0;
let presenteY = 0;
let presenteTamanho = 180; 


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
  

  fill(255, 255, 200);
  noStroke();
  for (let i = 0; i < estrelas.length; i++) {
    let brilho = map(sin(frameCount * 0.05 + i), -1, 1, 120, 255); 
    fill(255, 255, 200, brilho);
    circle(estrelas[i].x, estrelas[i].y, estrelas[i].tam);
  }
  

  fill(240, 240, 220);
  circle(width - 100, 100, 60);

  presenteX = width / 2 - presenteTamanho / 2;
  presenteY = height - 120 - presenteTamanho; 


  fill(200, 0, 0);
  rect(presenteX, presenteY, presenteTamanho, presenteTamanho, 6);


  fill(218, 165, 32);
  rect(presenteX, presenteY + presenteTamanho / 2 - 12, presenteTamanho, 24);
  rect(presenteX + presenteTamanho / 2 - 12, presenteY, 24, presenteTamanho);


  stroke(218, 165, 32);
  strokeWeight(10);
  noFill();
  ellipse(width / 2 - 25, presenteY - 5, 45, 30);
  ellipse(width / 2 + 25, presenteY - 5, 45, 30);
  noStroke();


  fill(255); 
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
  rect(0, height - 120, width, 120);


  fill(15, 23, 62); 
  textAlign(CENTER);
  textSize(22);
  text("Clique no presente para abrir!", width / 2, height - 40);
}


function mouseClicked() {
  if (mouseX >= presenteX && mouseX <= presenteX + presenteTamanho &&
      mouseY >= presenteY && mouseY <= presenteY + presenteTamanho) {
    
    alert("Não tinha nada!");
  }
}