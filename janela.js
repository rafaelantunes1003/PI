let chuva = [];

function setup() {
  createCanvas(600, 400);
  noStroke();
  
  // Cria os flocos de neve que vão cair por toda a extensão do cenário lá fora
  for(let i = 0; i < 80; i++){
    chuva[i] = [];
    chuva[i][0] = random(0, width); // Podem começar em qualquer largura da tela
    chuva[i][1] = random(-400, height); // Espalhados na altura
    chuva[i][2] = random(1, 5); // Profundidade
  }
}

function draw() {

  background(10, 15, 30); 
  

  fill(255, 255, 240);
  circle(460, 80, 45);
  
 
  fill(255, 255, 220);
  circle(100, 60, 3);
  circle(250, 90, 2);
  circle(380, 50, 3);
  

  fill(225, 230, 240);
  rect(0, 220, 600, 180);

  // boneco
  fill(255); 
  circle(200, 290, 75); 
  circle(200, 235, 55); 
  circle(200, 195, 38);
  fill(0);
  circle(192, 192, 4); 
  circle(208, 192, 4); 
  circle(200, 225, 5); 
  circle(200, 242, 5); 
  fill(255, 120, 0);
  triangle(200, 195, 200, 201, 220, 198);
  fill(180, 40, 40);
  rect(184, 210, 32, 8, 3);
  rect(205, 215, 8, 22, 2);


  
  fill(255, 230); 
  for(let i = 0; i < 80; i++) {
    let vel = map(chuva[i][2], 1, 5, 0.6, 2.2);  
    let tam = map(chuva[i][2], 1, 5, 3, 10); 
    circle(chuva[i][0], chuva[i][1], tam);
    chuva[i][1] += vel;
    if (chuva[i][1] > 340){
      chuva[i][0] = random(0, width);
      chuva[i][1] = random(-20, -5);
    }
  }


  // janela
  stroke(65, 35, 15);
  strokeWeight(8);
  line(300, 40, 300, 340); 
  line(60, 170, 540, 170); 

  // parede
  fill(95, 50, 25); 
  rect(0, 0, 60, 400);       
  rect(540, 0, 60, 400);    
  rect(0, 0, 600, 40);       
  rect(0, 340, 600, 60);     
  stroke(45, 20, 10);
  strokeWeight(4);
  noFill();
  rect(60, 40, 480, 300); 
  noStroke();

  // caneca
  fill(0, 120, 180); 
  rect(380, 310, 45, 50, 4);
  stroke(0, 120, 180);
  strokeWeight(5);
  noFill();
  ellipse(377, 335, 15, 25);
  noStroke();
  fill(80, 45, 20); 
  ellipse(402, 310, 45, 10);
  
  // fumaca
  let fumaça = sin(frameCount * 0.12) * 3;
  stroke(255, 255, 255, 70); 
  strokeWeight(3);
  line(402, 295, 402 + fumaça, 270);
  line(395, 290, 395 - fumaça, 265);
  noStroke();
}