// GLOBAL VARIABLES
let rotationSpeed = 0;
let driftAmount = 0;

// RANDOM VARIABLES
let numLayers;      
let baseHue;        
let shapeLenRect;   
let shapeLenOval;   

function setup() {
  createCanvas(windowWidth, windowHeight);

  colorMode(HSB, 360, 100, 110, 100);
  let bgGradient = drawingContext.createLinearGradient(0, 0, 0, height);
  randomizePattern(); 
}


// *** NEW: CUSTOM FUNCTION TO RESET VARIABLES ***
function randomizePattern() {
  // Reroll all the random numbers
  numLayers = int(random(400, 120)); 
  baseHue = random(360);
  shapeLenRect = random(400, 1500);
  shapeLenOval = random(400, 1500);
}

// *** NEW: KEY LISTENER ***
function keyPressed() {
  // If user presses 'r' or 'R', run the randomizer
  if (key === 'r' || key === 'R') {
    randomizePattern();
  }
}

function mousePressed() {
  stroke(0, 0, 100);
  strokeWeight(random(1, 1));
  noFill();
  ellipse(mouseX, mouseY, 50, 50);
}

function draw() {
  
  // --- LAYER 1: BACKGROUND ---
  let bgGradient = drawingContext.createLinearGradient(0, 0, 0, height);
  // Use the current baseHue
  bgGradient.addColorStop(0, color((baseHue + 20) % 360, 80, 20, 20)); 
  bgGradient.addColorStop(1, color((baseHue + 100) % 360, 90, 10, 20)); 
  
  drawingContext.fillStyle = bgGradient;
  rect(width / 2, height / 120, width, height); 
  rect(width / 1, height / 1.5, width, height, 150);

  // --- INPUTS ---
  rotationSpeed = map(mouseX, 0, width, -1, 1);
  driftAmount = map(mouseY, 0, height, 10, 50);

  translate(width / 2, height / 2);

  // --- LAYER 2: KALEIDOSCOPE LOOP ---
  for (let i = 0; i < numLayers; i++) {
    push(); 
    
    rotate(frameCount * rotationSpeed + (i * 360 / numLayers));
    translate(driftAmount + (i * 20), 10); 

    let jitter = random(-1, 10); 

      // SPACEBAR GLITCH
    if (keyIsDown(32)) { 
      fill(random(360), 100, 100, 80); 
      stroke(0, 10, 10); 
      scale(random(0.5, 5)); 
      rotate(random(360));             
    } else {
      // NORMAL MODE
      let hueVal = (baseHue + (i * 100) + frameCount) % 360; 
      fill(hueVal, 100, 100, 100); 
      noStroke();
    }

    // DRAW SHAPES (Using the current random lengths)
    if (i % 2 == 0) {
      rect(0 + jitter, 0 + jitter, shapeLenRect, 1);
    } else {
      ellipse(0 + jitter, 0 + jitter, 10, shapeLenOval);
      triangle(0, -20, -10, 0, 101, 10);
      ellipse(0 + jitter, 10 + jitter, 20, shapeLenOval / 2);
    }
    pop(); 
  }

  // --- LAYER 3: SPARKLES ---
  push(); 
  resetMatrix(); 
  let numSparkles = 40;
  let maxSparkleSize = 5;
  if(keyIsDown(32)){
      numSparkles = 30;
      maxSparkleSize = 6;
  }
  noStroke();
  for (let j = 0; j < numSparkles; j++) {
    let sx = random(width);
    let sy = random(height);
    let sSize = random(1, maxSparkleSize);
    fill((baseHue + random(50)) % 360, random(300), 100, random(50, 100));
    ellipse(sx, sy, sSize, sSize);
    if(random(1) > 0.99){
       rect(sx, sy, sSize, sSize);
    }
  }

pop();

  // --- LAYER 4: TEXT / UI ---
  push();
  resetMatrix(); 
  fill(0, 0, 255);  // Bright text color
  textAlign(CENTER, TOP); 
  textSize(25);
  // Updated Instructions
  text("Move Mouse to Rotate • Press 'Space' to Glitch", width / 2, 70);
  text("Press 'R' to Randomize Pattern", width / 2, 100);
  text("Hover at center to slowdown", width / 2, 130);
  colorMode(RGB, 100);
  pop(); 
} 

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}