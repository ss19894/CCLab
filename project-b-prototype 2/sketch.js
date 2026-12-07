

let files = [];
let opened = null;
let waveTime = 0;
let waveStrength = 1;
let particles = [];
let showWarning = false;
let ending = false;
let fadeAmount = 0;
let bgImage;
let life1;
let memory1;
let memory2;
let place1;
let place2;


async function setup() {
  createCanvas(1000, 600);
  bgImage = await loadImage("Wallpaper.png");
  life1 = await loadImage("Life1.png");
  memory1 = await loadImage("Memory1.png");
  memory2 = await loadImage("Memory2.png");
  place1 = await loadImage("Place1.png");
  place2 = await loadImage("Place2.png");

  files.push(new MemoryFile("my_lifee", 100, 100, color(230, 180, 120)));
  files.push(new MemoryFile("forgotten_memories", 100, 200, color(210, 155, 175)));
  files.push(new MemoryFile("places_we_left_behind", 100, 300, color(165, 165, 205)));
  
}

  //


function draw() {
  background(190);

  //ill(65, 75, 72);
  rect(40, 25, 920, 550, 20);

  // Wallpaper
  image(bgImage, 65, 50, 870, 460);

  // Animated waves
  drawWaves();

  // Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();

    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }

  // Files and Windows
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

  // Windows Taskbar
  drawTaskbar();

  // Ending sequence
  if (ending) {
    noStroke();
    fill(0, fadeAmount);
    rect(65, 50, 870, 490);

    fadeAmount = min(fadeAmount + 3, 255);

    if (fadeAmount >= 255) {
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(20);

      text("Though stored memories are deleted,", 500, 280);
      text("they will forever stay in your heart...", 500, 310);
    }
  }
}

function drawTaskbar() {
  fill(192);
  noStroke();
  rect(65, 510, 870, 30);

  stroke(255);
  line(65, 510, 935, 510);

  fill(200);
  stroke(100);
  strokeWeight(1);
  rect(70, 514, 60, 22, 2);

  stroke(255);
  line(71, 515, 128, 515);
  line(71, 515, 71, 534);

  stroke(100);
  line(129, 515, 129, 535);
  line(71, 535, 129, 535);

  fill(0);
  noStroke();
  textSize(12);
  textAlign(LEFT, CENTER);
  text("Start", 85, 525);

  stroke(100);
  line(850, 518, 850, 534);

  stroke(255);
  line(851, 518, 851, 534);

  fill(0);
  noStroke();
  textSize(11);
  textAlign(CENTER, CENTER);
  text("1000 years from now...", 500, 525);
}

function drawWaves() {
  waveTime += 0.025;
  noFill();

  for (let w = 0; w < 3; w++) {
    stroke(0, 200, 255, 15);
    strokeWeight(12);
    drawWaveLine(w);

    stroke(255, 255, 255, 40);
    strokeWeight(2);
    drawWaveLine(w);
  }

  waveStrength = lerp(waveStrength, 1, 0.03);
}

function drawWaveLine(w) {
  beginShape();

  for (let x = 65; x < 935; x += 5) {
    let y = 250 +
      sin(x * 0.012 + waveTime + w * 0.7) *
      (15 * waveStrength) +
      sin(x * 0.025 - waveTime) * 8;

    y += w * 12;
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
    line(this.x + 3, this.y + 18, this.x + 54, this.y + 18);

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
    textAlign(CENTER, TOP);
    textSize(11);
    text(this.name, this.x + 29, this.y + 52);
  }

  clicked(mx, my) {
    return (
      mx > this.x &&
      mx < this.x + 58 &&
      my > this.y &&
      my < this.y + 55
    );
  }

  displayWindow() {
    fill(192);
    stroke(50);
    strokeWeight(1);
    rect(300, 140, 400, 240);

    // Window Title Bar
    fill(0, 0, 128);
    rect(300, 140, 400, 25);

    fill(255);
    noStroke();
    textAlign(LEFT, CENTER);
    textSize(13);
    text(this.name, 310, 152);

    // Close button
    fill(192);
    stroke(50);
    rect(672, 143, 20, 18);

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(12);
    text("X", 682, 152);

    // Window Content Area
    fill(255);
    stroke(100);
    rect(310, 175, 380, 190);

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    text("Your saved memories:", 500, 195);

    // Pictures for each folder
    if (this.name === "my_lifee") {
      drawFittedImage(life1, 330, 215, 340, 135);
    }

    else if (this.name === "forgotten_memories") {
      drawFittedImage(memory1, 325, 215, 165, 135);
      drawFittedImage(memory2, 510, 215, 165, 135);
    }

    else if (this.name === "places_we_left_behind") {
      drawFittedImage(place1, 325, 215, 165, 135);
      drawFittedImage(place2, 510, 215, 165, 135);
    }
  }
}

// Fit pictures without stretching
function drawFittedImage(img, x, y, maxW, maxH) {
  if (!img) return;

  let imageScale = min(maxW / img.width, maxH / img.height);

  let w = img.width * imageScale;
  let h = img.height * imageScale;

  image(
    img,
    x + (maxW - w) / 2,
    y + (maxH - h) / 2,
    w,
    h
  );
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
  let tx = 840;
  let ty = 400;

  fill(190);
  stroke(70);
  rect(tx, ty + 15, 40, 50, 3);

  fill(150);
  rect(tx - 3, ty + 10, 46, 5, 2);

  rect(tx + 13, ty + 5, 14, 5);

  stroke(100);
  line(tx + 12, ty + 25, tx + 12, ty + 55);
  line(tx + 20, ty + 25, tx + 20, ty + 55);
  line(tx + 28, ty + 25, tx + 28, ty + 55);

  fill(255);
  noStroke();
  textAlign(CENTER, TOP);
  textSize(11);
  text("Recycle Bin", tx + 20, ty + 68);
}

function drawWarning() {
  fill(192);
  stroke(50);
  rect(275, 170, 450, 180);

  fill(0, 0, 128);
  rect(275, 170, 450, 25);

  fill(255);
  noStroke();
  textAlign(LEFT, CENTER);
  textSize(13);
  text("Memory Archive - Warning", 285, 182);

  textSize(28);
  fill(220, 170, 0);
  text("!", 305, 235);

  fill(0);
  textSize(14);
  text("Are you sure you want to delete these memories?", 345, 220);

  textSize(11);
  text("Some moments cannot be recovered.", 345, 245);

  // Buttons
  fill(200);
  stroke(80);
  rect(500, 300, 85, 25);
  rect(595, 300, 85, 25);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);
  text("Cancel", 542, 312);
  text("Delete", 637, 312);
}

function mousePressed() {
  // Stop clicking during ending
  if (ending) return;

  if (showWarning) {
    // Cancel
    if (mouseX > 500 && mouseX < 585 &&
        mouseY > 300 && mouseY < 325) {
      showWarning = false;
    }

    // Delete and start ending
    else if (mouseX > 595 && mouseX < 680 &&
             mouseY > 300 && mouseY < 325) {
      showWarning = false;
      ending = true;
    }

    return;
  }

  if (opened !== null) {
    if (mouseX > 672 && mouseX < 692 &&
        mouseY > 143 && mouseY < 161) {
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

  // Recycle Bin click area
  if (mouseX > 835 && mouseX < 885 &&
      mouseY > 400 && mouseY < 480) {
    showWarning = true;
    return;
  }

  // Click inside screen generates particles
  if (mouseX > 65 && mouseX < 935 &&
      mouseY > 50 && mouseY < 510) {

    for (let i = 0; i < 30; i++) {
      particles.push(new Particle(mouseX, mouseY));
    }

    waveStrength = 2.5;
  }

}
