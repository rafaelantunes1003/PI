let neve = [];

function setup() {
  createCanvas(600, 400);
  noStroke();

  for(let i = 0; i < 25; i++){
    neve[i] = [];
    neve[i][0] = random(380, 540); 
    neve[i][1] = random(60, 200);  
    neve[i][2] = random(1, 4);
  }
}

function draw() {
 
  background(115, 64, 34); 


  stroke(80, 40, 15);
  strokeWeight(2);
  for (let x = 40; x < width; x += 40) {
    line(x, 0, x, 260);
  }
  noStroke();

 
  fill(84, 43, 20);
  rect(0, 260, 600, 140);
  
 
  stroke(54, 23, 8);
  strokeWeight(3);
  line(0, 260, 600, 260); 
  line(300, 260, -100, 400);
  line(300, 260, 100, 400);
  line(300, 260, 300, 400);
  line(300, 260, 500, 400);
  line(300, 260, 700, 400);
  noStroke();


  fill(54, 23, 8); 
  rect(370, 50, 180, 160);
  fill(15, 20, 40); 
  rect(380, 60, 160, 140);


  fill(255, 220);
  for(let i = 0; i < 25; i++) {
    let vel = map(neve[i][2], 1, 4, 0.4, 1.5);  
    let tam = map(neve[i][2], 1, 4, 2, 6); 
    circle(neve[i][0], neve[i][1], tam);
    neve[i][1] += vel; 
    if (neve[i][1] > 200){
      neve[i][0] = random(380, 540);
      neve[i][1] = 60;
    }
  }
  
 
  stroke(54, 23, 8);
  strokeWeight(5);
  line(460, 60, 460, 200);
  line(380, 130, 540, 130);
  noStroke();

  // cortina
  fill(160, 30, 30);
  rect(375, 55, 170, 25); // Topo
  triangle(375, 80, 410, 55, 410, 140); 
  triangle(545, 80, 510, 55, 510, 140); 


  // armario
  fill(84, 43, 20); 
  rect(20, 20, 180, 90);
  fill(54, 23, 8); 
  rect(25, 25, 82, 80);
  rect(113, 25, 82, 80);
  fill(255, 215, 0); 
  circle(95, 65, 5);
  circle(125, 65, 5);

  
  fill(84, 43, 20);
  rect(0, 240, 350, 90);
  fill(230, 225, 210); 
  rect(0, 230, 360, 10);

  // gavetas
  fill(54, 23, 8);
  rect(20, 250, 90, 70);
  rect(130, 250, 90, 70);
  rect(240, 250, 100, 70);
  fill(30); 
  rect(250, 260, 80, 50);
  

  fill(255, 215, 0);
  rect(55, 255, 20, 4);
  rect(165, 255, 20, 4);
  rect(275, 255, 30, 5);

  // guirlanda
  fill(20, 80, 35); 
  circle(280, 95, 70);
  fill(115, 64, 34); 
  circle(280, 95, 35);
  
  // enfeites
  fill(200, 40, 40);
  circle(265, 75, 6);
  circle(295, 75, 6);
  circle(260, 110, 6);
  circle(300, 110, 6);
  fill(220, 30, 30);
  triangle(280, 65, 265, 55, 265, 70); 
  triangle(280, 65, 295, 55, 295, 70); 
  rect(277, 62, 6, 6); 

  // meias
  desenharMeia(40, 240);
  desenharMeia(80, 240);

  // bancada
  // prato
  fill(220, 220, 220);
  ellipse(180, 232, 50, 10);
  // bolachas
  fill(170, 110, 60);
  circle(170, 230, 8); 
  circle(182, 229, 7); 
  circle(192, 231, 8); 
  fill(255);
  circle(170, 230, 2);
  circle(182, 229, 2);

  // caneca
  fill(200, 40, 40); 
  rect(290, 205, 22, 26, 2);
  fill(240, 240, 240); 
  ellipse(301, 205, 22, 6);

  fill(255, 150, 0, 15);
  rect(0, 0, width, height);
}


function desenharMeia(x, y) {
  fill(180, 40, 40); 
  rect(x, y, 16, 25); 
  rect(x, y + 15, 24, 11, 4); 
  fill(255); 
  rect(x - 2, y, 20, 6, 2);
}