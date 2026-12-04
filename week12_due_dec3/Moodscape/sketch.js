//Use 4 facial expressions ("Neutral", "Mouth open", "Smile", and "Pucker lips") to trigger different sounds, each evoking a distinct mood
let model;
let mCamera;
let mResults = [];
let modelUrl = "https://teachablemachine.withgoogle.com/models/gxv0S_cGU/";
let sounds = [null, null, null, null];

function preload() {
  model = ml5.imageClassifier(modelUrl + "model.json");
  mCamera = createCapture(VIDEO, { flipped: true });
  mCamera.hide();
  
//each facial expression activates a sound that reflects its corresponding mood or atmosphere
  sounds[0] =  loadSound('ocean.wav');
  sounds[1] =  loadSound('plans.wav');
  sounds[2] =  loadSound('angelchoir.wav');
  sounds[3] =  loadSound('lofi.wav');

}

function doneDetecting(results) {
  mResults = results;
  console.log (mResults[0].label);

  //Sound is triggered by facial expressions
   if (mResults[0].label === "Neutral") {
  if (sounds[0].isPlaying() === false) {
    sounds[1].stop();
    sounds[2].stop();
    sounds[3].stop();
    sounds[0].play();
  }
}
  if (mResults[0].label === "Mouth open") {
    if (sounds[1].isPlaying() === false) {
    sounds[0].stop();
    sounds[2].stop();
    sounds[3].stop();
    sounds[1].play();
  }
}
  if (mResults[0].label === "Smile") {
    if (sounds[2].isPlaying() === false) {
    sounds[0].stop();
    sounds[1].stop();
    sounds[3].stop();
    sounds[2].play();
  }
}
  if (mResults[0].label === "Pucker lips") {
    if (sounds[3].isPlaying() === false) {
    sounds[0].stop();
    sounds[1].stop();
    sounds[2].stop();
    sounds[3].play();
  }
}

 model.classify(mCamera, doneDetecting);
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  model.classify(mCamera, doneDetecting);
  textSize(50);
}

function mousePressed(){
  userStartAudio();
  }

function draw() {
  background("#BFFF00");
  image(mCamera, 0, 0);

 if (mResults.length > 0) {
  text(mResults[0].label, 0, height - 8);
}
  
}
