//using health data to create sound effect combining the clock in week6 (eg. the energy level can determine the pitch of the sound)

//filter through the health data using code here
//take out data and map to some sounds or images before next week
//reference: p5.Oscillator
//using energy level data

//below: 24hrs active energy data
// Hourly active energy data from Apple Health
// December 15, 2026, unit: kcal

let hourlyEnergyData = [
  0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0,
  0, 31.207, 2.172, 0.643, 4.613, 7.901,
  0, 20.12, 32.551, 0, 0, 0
];
let osc;
let startTime;
let soundHour = -1;
let soundPlaying = false;
let soundButton;
let oscStarted = false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  maxDiameter = min(width, height) * 0.9;
  minDiameter = maxDiameter / 30;

  console.log(hourlyEnergyData);

  osc = new p5.Oscillator("sine");
  osc.amp(0);

  soundButton = createButton("Listen to my energy");
soundButton.position(20, 20);
soundButton.mousePressed(playEnergy);

}


//data mapping

let minDiameter;
let maxDiameter;
let started = false;


// A day was divided into 24 circles，every 3600 second a new bubles was generated. （There are 86400 seconds in a 24-hour day.）
const maxNumCircles = 24;
const SECONDS_PER_DAY = 86400;
const SECONDS_PER_CIRCLE = SECONDS_PER_DAY / maxNumCircles;

// I breathe one every 3.6 seconds, so I breathe about 17 times per minute. 86400/3.6=24000 times breath a day.
const BREATHS_PER_MINUTE = 17;
const BREATH_PERIOD = 3.6;

// 
const POP_DURATION = 2;


function getCircle(i) {
  randomSeed(i * 977 + 13);

  //let energy = hourlyEnergyData[i];

  return {
    x: random(-10, 10),
    y: random(-10, 10),
    //d: map(energy, 0, max(hourlyEnergyData), minDiameter, maxDiameter),//energy=0->mindiameter; energy=32.551->maxdiameter
   d: random(minDiameter, maxDiameter),
    hueShift: random(-40, 40),
    segments: floor(random(2, 5)),
    gap: random(0.2049, 0.9),
    rotation: random(TWO_PI),
  };
}

// breath period
function breath(secs, phaseOffset) {
  return (1 - cos((TWO_PI * (secs + phaseOffset)) / BREATH_PERIOD)) / 2;
}


function drawBubble(c, scale, baseHue, gap, burst) {
  let h = (baseHue + 180 + c.hueShift + 360) % 360;
  let d = c.d * scale;
  noFill();
  stroke(h, 45, 100, 95);
  strokeWeight(1.5);
  strokeCap(ROUND);

  push();
  translate(width / 2, height / 2);

  if (gap <= 0) {
    ellipse(c.x, c.y, d, d);
  } else {
    let span = TWO_PI / c.segments;
    for (let k = 0; k < c.segments; k++) {
      let a0 = c.rotation + k * span + gap / 2;
      let a1 = c.rotation + (k + 1) * span - gap / 2;
      let mid = (a0 + a1) / 2;
      let ox = cos(mid) * burst;
      let oy = sin(mid) * burst;
      arc(c.x + ox, c.y + oy, d, d, a0, a1);
    }
  }
  pop();
}


function drawBrokenRing(x, y, d, segments, gap, rotation) {
  let span = TWO_PI / segments;
  for (let k = 0; k < segments; k++) {
    let a0 = rotation + k * span + gap / 2;
    let a1 = rotation + (k + 1) * span - gap / 2;
    arc(x, y, d, d, a0, a1);
  }
}

function drawHead(baseHue, b) {
  let h = (baseHue + 180 + b * 60) % 360;
  let s = 1 + 0.03 * b;

  noFill();
  stroke(h, 15, 55, 100);
  strokeWeight(2);

  push();
  translate(width / 2, height / 2 + 15);
  scale(s);
  drawBrokenRing(0, 0, 220, 4, 0.5, 0.3); 
  drawBrokenRing(-90, -105, 105, 3, 0.7, 2.0); 
  drawBrokenRing(90, -105, 105, 3, 0.7, 4.2); 
  pop();
}

function mouseClicked() {
  started = !started;
}

  function playEnergy(event) {
  event.stopPropagation();
  userStartAudio();

  if (soundPlaying) {
    soundPlaying = false;
    osc.amp(0, 0.2);
    return;
  }

  osc.start();
  startTime = millis();
  soundHour = -1;
  soundPlaying = true;
  osc.amp(0.1, 0.2);
}

function updateEnergySound() {
  if (!soundPlaying) return;

  let elapsed = millis() - startTime;
  let currentHour = floor(elapsed / 1000);

  if (currentHour >= 24) {
    osc.amp(0, 0.2);
    soundPlaying = false;
    return;
  }

  if (currentHour !== soundHour) {
    soundHour = currentHour;

    let energy = hourlyEnergyData[soundHour];
    let frequency = map(
      energy, 0, max(hourlyEnergyData), 150, 600
    );

    osc.freq(frequency, 0.2);
  }
}

function drawInfo() {
  push();

  let x = 25;
  let y = height - 356;

  // small pastel bubbles
  noFill();
  strokeWeight(1);

  for (let i = 0; i < 6; i++) {
    stroke(180 + i * 25, 25, 75);
    circle(x + 5 + i * 15, y, 5 + i * 2);
  }

  // title
  noStroke();
  fill(0, 0, 25);
  textAlign(LEFT, TOP);
  textFont("monospace");
  textSize(15);

  text("Breath & Energy", x, y + 18);

  // subtitle
  textSize(11);
  fill(0, 0, 45);
  text("24 hours · 24,000 breaths · 24 seconds",
    x, y + 40);

  // breath clock
  fill(0, 0, 30);
  textSize(12);
  text("Breath Clock", x, y + 66);

  textSize(11);
  textLeading(15);

  text(
    "A real-time clock based on my personal breathing\n" +
    "rhythm of approximately 17 breaths per minute.\n" +
    "Each bubble expands and contracts every 3.6 seconds.\n" +
    "A new bubble grows over each hour, bursts, and\n" +
    "leaves behind a fragmented ring. The bubbles\n" +
    "accumulate throughout the day, while the background\n" +
    "color cycles through 360° of hue every 24 hours.",
    x, y + 85
  );

  // active energy
  textSize(12);
  text("Active Energy", x, y + 202);

  textSize(11);

  text(
    "A day of active energy expenditure recorded by\n" +
    "Apple Health, translated into 24 seconds of sound.\n" +
    "Each second represents one hour, with the total\n" +
    "energy expended through physical activity mapped\n" +
    "to pitch. Higher energy, higher pitch.",
    x, y + 221
  );

  fill(0, 0, 50);
textStyle(ITALIC);
textSize(10);

text("Click the canvas to reveal my breath.",
  x, y + 306);

text("Listen to my energy to hear my day.",
  x, y + 321);

  pop();
}

function draw() {
  updateEnergySound();
  let now = new Date();
  let secs =
    now.getHours() * 3600 +
    now.getMinutes() * 60 +
    now.getSeconds() +
    now.getMilliseconds() / 1000;
  let dayFrac = secs / SECONDS_PER_DAY;

  let baseHue = dayFrac* 360;
  background(baseHue, 18, 100);
  drawHead(baseHue, breath(secs, 0));
 
  drawInfo();//
  
  if (!started) return;

  let progress = dayFrac * maxNumCircles;
  let fullCircles = floor(progress);
  let partial = progress - fullCircles;
  let secsSinceBirth = partial * SECONDS_PER_CIRCLE;

 
  for (let i = 0; i < fullCircles; i++) {
    let c = getCircle(i);
    let b = breath(secs, -i * 0.05);
    let scale = 1 + 0.03 * b;

    let burst = 0;
    if (i === fullCircles - 1 && secsSinceBirth < POP_DURATION) {
      let t = secsSinceBirth / POP_DURATION;
      burst = 25 * pow(1 - t, 2);
    }
    

    drawBubble(c, scale, baseHue, c.gap, burst);
  }

  if (fullCircles < maxNumCircles) {
    let c = getCircle(fullCircles);
    let b = breath(secs, -fullCircles * 0.05);
    let scale = partial * (1 + 0.03 * b);

    drawBubble(c, scale, baseHue, 0, 0);
  }
}
  
