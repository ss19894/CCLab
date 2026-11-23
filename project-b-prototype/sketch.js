

let files = [];
let opened = null;
let waveTime = 0;
let waveStrength = 1;
let particles = [];
let showWarning = false;
function setup() {
  createCanvas(1000, 600);

  files.push(new MemoryFile("my_lifee", 150, 120, color(230, 180, 120)));
  files.push(new MemoryFile("forgotten_memories", 150, 245, color(210, 155, 175)));
  files.push(new MemoryFile("places_we_left_behind", 150, 370, color(165, 165, 205)));
}

function draw() {
  background(190);

  fill(65, 75, 72);
  rect(40, 25, 920, 550, 20);

  // Computer screen
  fill(0, 100, 90);
  rect(65, 50, 870, 490);

  drawGlitches();
  drawWaves();

  // Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();

    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }


  fill(230, 255, 240);
  noStroke();
  textAlign(LEFT);
  textSize(18);
  text("MEMORY ARCHIVE", 710, 85);

  // System information
  fill(100, 255, 150);
  textSize(11);
  text("SYSTEM STATUS: ONLINE", 710, 115);
  text("ARCHIVE YEAR: 2089", 710, 135);
  text("STORAGE: 94% FULL", 710, 155);


  for (let file of files) {
    file.display();
  }
  drawTrash();

  if (opened !== null) {
    opened.displayWindow();
  }

  if (showWarning) {
    drawWarning();
  }
}

function drawGlitches() {
  if (random(1) < 0.08) {
    noStroke();

    fill(0, 255, 80, 200);
    rect(random(65, 900), random(50, 530), 40, 5);

    fill(0, 20, 10, 220);
    rect(random(65, 900), random(50, 530), 60, 8);
  }

  fill(100, 255, 130, 190);
  textSize(12);
  textAlign(LEFT);

  text("10101010", 700, 350);
  text("01001101", 120, 490);
  text("11001010", 820, 300);
  text("00110101", 550, 120);
  text("10110010", 250, 510);

  if (random(1) < 0.05) {
    fill(0, 255, 90);
    text("010101 110010", random(100, 800), random(100, 500));
  }

  if (random(1) < 0.04) {
    stroke(100, 255, 130);
    strokeWeight(2);
    line(65, random(50, 530), 935, random(50, 530));
  }
}

function drawWaves() {
  waveTime += 0.025;

  noFill();

  for (let w = 0; w < 5; w++) {

    stroke(0, 220, 255, 15);
    strokeWeight(18);
    drawWaveLine(w);
    stroke(0, 220, 255, 35);
    strokeWeight(9);
    drawWaveLine(w);
    stroke(120, 255, 220, 180);
    strokeWeight(2);
    drawWaveLine(w);
  }

  waveStrength = lerp(waveStrength, 1, 0.03);
}


function drawWaveLine(w) {
  beginShape();

  for (let x = 65; x < 935; x += 5) {
    let y = 290 +
      sin(x * 0.012 + waveTime + w * 0.7) *
      (25 * waveStrength) +
      sin(x * 0.025 - waveTime) * 12;

    y += w * 18;

    vertex(x, y);
  }

  endShape();
}
class MemoryFile {
  constructor(name, x, y, folderColor) {
    this.name = name;
    this.x = x;
    this.y = y;
    this.folderColor = folderColor;
  }

  display() {
    noStroke();
    fill(this.folderColor);

    beginShape();
    vertex(this.x, this.y + 5);
    vertex(this.x + 22, this.y + 5);
    vertex(this.x + 30, this.y + 13);
    vertex(this.x + 58, this.y + 13);
    vertex(this.x + 58, this.y + 48);
    vertex(this.x, this.y + 48);
    endShape(CLOSE);
    stroke(255, 255, 255, 120);
    strokeWeight(2);
    line(this.x + 3, this.y + 18,
      this.x + 54, this.y + 18);
    noFill();
    stroke(70, 70, 70, 120);
    strokeWeight(1);

    beginShape();
    vertex(this.x, this.y + 5);
    vertex(this.x + 22, this.y + 5);
    vertex(this.x + 30, this.y + 13);
    vertex(this.x + 58, this.y + 13);
    vertex(this.x + 58, this.y + 48);
    vertex(this.x, this.y + 48);
    endShape(CLOSE);
    noStroke();
    fill(255);
    textAlign(CENTER);
    textSize(13);
    text(this.name, this.x + 29, this.y + 68);
  }

  clicked(mx, my) {
    return (
      mx > this.x &&
      mx < this.x + 58 &&
      my > this.y &&
      my < this.y + 48
    );
  }

  displayWindow() {
    fill(192);
    stroke(50);
    rect(300, 170, 400, 240);
    fill(0, 0, 128);
    rect(300, 170, 400, 30);

    fill(255);
    noStroke();
    textAlign(LEFT);
    textSize(14);
    text(this.name, 315, 190);

    // Close button
    fill(200);
    stroke(80);
    rect(665, 175, 25, 20);

    fill(0);
    noStroke();
    text("X", 672, 190);
    fill(255);
    stroke(100);
    rect(320, 220, 360, 170);

    fill(0);
    noStroke();
    textAlign(LEFT);
    textSize(16);
    text("Memory: " + this.name, 340, 255);

    textSize(13);
    text("Your saved memories appear here...", 340, 290);
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-3, 3);
    this.vy = random(-3, 3);
    this.size = random(3, 7);
    this.alpha = 255;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 4;
    this.size *= 0.98;
  }

  display() {
    noStroke();

    fill(0, 220, 255, this.alpha * 0.2);
    circle(this.x, this.y, this.size * 4);


    fill(150, 250, 255, this.alpha);
    circle(this.x, this.y, this.size);
  }

  finished() {
    return this.alpha <= 0;
  }
}



function drawTrash() {
  // Bin body
  fill(190);
  stroke(70);
  rect(830, 420, 45, 55, 3);

  // Lid
  fill(150);
  rect(825, 415, 55, 7, 2);

  // Handle
  rect(842, 408, 18, 5);

  // Bin lines
  stroke(100);
  line(842, 430, 842, 465);
  line(853, 430, 853, 465);
  line(864, 430, 864, 465);

  fill(255);
  noStroke();
  textAlign(CENTER);
  textSize(13);
  text("Recycle Bin", 852, 490);
}

function drawWarning() {
  fill(192);
  stroke(50);
  rect(275, 190, 450, 220);

  fill(0, 0, 128);
  rect(275, 190, 450, 30);

  fill(255);
  noStroke();
  textAlign(LEFT);
  textSize(14);
  text("Memory Archive - Warning", 290, 210);
  textSize(35);
  fill(220, 170, 0);
  text("!", 310, 280);
  fill(0);
  textSize(15);
  text("Are you sure you want to delete", 355, 260);
  text("these memories?", 355, 285);

  textSize(12);
  text("Some moments cannot be recovered.", 355, 320);

  // Buttons
  fill(220);
  stroke(80);
  rect(450, 350, 85, 30);
  rect(550, 350, 85, 30);

  fill(0);
  noStroke();
  textAlign(CENTER);
  textSize(13);
  text("Cancel", 492, 370);
  text("Delete", 592, 370);
}

function mousePressed() {
  if (showWarning) {
    if (mouseX > 450 && mouseX < 535 &&
      mouseY > 350 && mouseY < 380) {
      showWarning = false;
    }
    if (mouseX > 550 && mouseX < 635 &&
      mouseY > 350 && mouseY < 380) {
      showWarning = false;
    }

    return;
  }
  if (opened !== null) {
    if (mouseX > 665 && mouseX < 690 &&
      mouseY > 175 && mouseY < 195) {
      opened = null;
    }
    return;
  }
  for (let file of files) {
    if (file.clicked(mouseX, mouseY)) {
      opened = file;
      return;
    }
  }
  if (mouseX > 820 && mouseX < 885 &&
    mouseY > 405 && mouseY < 500) {
    showWarning = true;
    return;
  }
  if (mouseX > 65 && mouseX < 935 &&
    mouseY > 50 && mouseY < 540) {

    for (let i = 0; i < 30; i++) {
      particles.push(new Particle(mouseX, mouseY));
    }

    waveStrength = 2.5;
  }
}

