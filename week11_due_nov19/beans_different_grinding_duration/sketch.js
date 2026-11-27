const data = // each coffee duration and the days I used the grinder in the weak
[{"grindingduration":15,"daysofweek":"Mon"},
{"grindingduration":17,"daysofweek":"Wed"},
{"grindingduration":10,"daysofweek":"Fri"},
{"grindingduration":8,"daysofweek":"Sun"}];

let grindingSound;

function preload(){
  grindingSound = loadSound('beans(1).mp3');
}

function setup() {
  noLoop();
  createCanvas(400, 400);
  //textAlign(CENTER);
  textAlign(CENTER, CENTER);
   
}

function mousePressed(){
  userStartAudio();
  //grindingSound.play();

  data.forEach((constobject, index) => {
  let duration = constobject.grindingduration;
  let size = map(duration, 8, 17, 20, height/4);
  let xPos = map(index, 0, data.length - 1, 50, 350);
  let distance = dist(mouseX, mouseY, xPos, height / 2);//(mouse, center of the circle);only play the audio when mouse is within size/2 inside the circle
  console.log(distance);

  if (distance < size / 2) {
 // grindingSound.play(); 
 grindingSound.stop();
  grindingSound.play(0, 1, 1, 0, constobject.grindingduration);//let the audio played each day the same time as their duation
}

  });
}


function draw() {
  background(200);

  //stroke(300, 20, 255);

  data.forEach((constobject, index) => {
//console.log(constobject.grindingduration);
let duration = constobject.grindingduration;
    console.log(duration);
    //let size = map(grindingduration, min(grindingduration), max(grindingduration), 20, height / 4);
    //= map(15, 8, 17, 20, 100)
    let size = map(duration, 8, 17, 20, height/4);
    console.log(size);

    let xPos = map(index, 0, data.length - 1, 50, 350);

    fill("white");
    stroke(300, 20, 255);
    circle(xPos, height / 2, size);
    
   
    fill(10);
    noStroke();
    textSize(12);
    text(constobject.daysofweek, xPos, 280);//line 20
    
        textSize(9);
        text("▶", xPos, height / 2);

    //text(constData.daysofWeek[index], xPos, 280);
 
    //console.log(constobject.daysofweek);//to see why there's no text rn/if text's content have been read
     fill(255, 20, 255);
     text(duration + "sec", xPos, 305);
     textSize(8);

  });
}