
//based on...
// Hand Pose Detection with ml5.js
// https://thecodingtrain.com/tracks/ml5js-beginners-guide/ml5/hand-pose
// The isometric disturbance field is original work by @crispysmokedweb 2022-2026 all hand crafted

let video;
let handPose;
let hands = [];
let catPaw
let pawPoints=[]
let laser
let scl=1
let offX=0
let offY=0
let vw=640
let vh=480

var hr=0.5;
var vr=Math.sin(Math.PI/6)*0.5;
var cells=[];
var na=20;
var nd;
var step;


function preload() {
  // Initialize HandPose model with flipped video input
  handPose = ml5.handPose({ flipped: true });
  // catPaw=loadImage('catpaw_violet.png')
}

// function mousePressed() {
//   console.log(hands);
// }

function gotHands(results) {
  hands = results;
}

function calcGeometry(){
  if(windowWidth>windowHeight){
    // scl=windowHeight/vh
    scl=windowWidth/vw
    offY=0
    offX=(windowWidth-vw*scl)/2
  } else {
    scl=windowWidth/vw
    offX=0
    offY=(windowHeight-vh*scl)/2
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  calcGeometry()
  video = createCapture(VIDEO, { flipped: true });
  video.hide();

  // Start detecting hands
  handPose.detectStart(video, gotHands);
  // laser=new Laser(width/2, height/2, height*0.1)
  
  colorMode(HSB);
  // cells.push(new Cell(width/2, height/2,50,100));
  nd=floor((na*height/width)/sin(PI/12));
  step=vw/na;
  for(var j=-1; j<nd+1;j++){
    for(var i=0; i<na+1; i++){
      cells.push(new Cell((i+(j%2==0?0:0.5))*step,(j)*(step*sin(PI/12)),step,50));
    }
  }
}

//need to fix so cells always run
// if one or more hands, disturbs per hand

function draw() {
  push()
  translate(offX, offY)
  scale(scl)
  image(video, 0, 0);
  background(0,200)
  
  cells.forEach(function(c){
    c.show();
    if(mouseIsPressed){
      c.disturb(mouseX, mouseY,width*0.1);
    }
    c.run();
  });
  
  // Ensure at least one hand is detected
  pawPoints=[]
  if (hands.length > 0) {
    for (let hand of hands) {
      let anchorPoint
      let pawSize
      let pawAngle
      if (hand.confidence > 0.1) {
        anchorPoint={x: (hand.index_finger_mcp.x + hand.pinky_finger_mcp.x)/2,
                    y: (hand.index_finger_mcp.y + hand.pinky_finger_mcp.y)/2}
        pawSize=dist(hand.index_finger_mcp.x, hand.index_finger_mcp.y, hand.pinky_finger_mcp.x, hand.pinky_finger_mcp.y)
        pawAngle=atan2(hand.pinky_finger_mcp.y -hand.index_finger_mcp.y, hand.pinky_finger_mcp.x -hand.index_finger_mcp.x)
        pawPoints.push({x:anchorPoint.x, y:anchorPoint.y, s:pawSize, a:map(pawAngle,0,PI,0,1)})
        push()
        translate(anchorPoint.x, anchorPoint.y)
        if(hand.handedness == "Left"){
          rotate(PI+pawAngle)
        } else {
          rotate(pawAngle)
          
        }
        stroke(0,0.2)
        noFill()
        strokeWeight(pawSize*0.1)
        ellipse(0,0, pawSize*2,pawSize*2)
        line(-pawSize,0,pawSize,0)
        // scale(5*pawSize/width)
        // imageMode(CENTER)
        // image(catPaw,0,0)
        pop()
      }
    }
  }
    // laser.show()
    // laser.drift()
    // laser.follow()
    // laser.repel({x:-100, y: -100})         
    
    pawPoints.forEach(pp=>{
      cells.forEach(function(c){
        // c.show();
        c.disturb(pp.x, pp.y, pp.s, pp.a);
      });
      // fill(255)
      // text(nf(pp.a,2,2),pp.x, pp.y)
      // laser.repel(pp)         
    })
    // laser.run()
  
}

function Cell(x,y,ns,maxH){
  let s=ns
  var h=0;
  let v=0
  let decayMin=0.025
  let decayMax=0.1
  let decayNow=0.015
  let decayEase=0.0025
  // var a=0;//random(TWO_PI);
  // var rot=PI/100;
  let hueMod=0;
  let satMod=0;
  
  this.disturb=function(mx, my, gs,ga){
    let d=dist(x,y,mx,my)
    if(d<gs*4){
      h+=(-maxH*3.5*(1-d/(gs*4))-h)*gs*2/height
      // hueMod+=0.85*((1-d/(gs*4))-h)*gs/height
      hueMod+=(ga)*5.0*((1-d/(gs*4))-h)*gs/height
      satMod+=(ga)*0.1*((1-d/(gs*4))-h)*gs/height
    }
    decayNow=map(gs,width*0.02,width*0.5,decayMin, decayMax)
    
  }
  
  this.run=function(){
    // h=maxH*0.7-(noise(x/180,y/180+frameCount/180))*maxH*2;//sin(a)*maxH;
    // a+=rot;
    // if(d<width/4){
    //   h+=(-maxH*2.5*(1-d/(width/4))-h)/15
    // } else {
      // h+=(0-h)/5
      // v+=(0-h)*0.010//0.015
      v+=(0-h)*decayNow
      v*=0.97
      h+=v
    // }
    s=ns*((-h+maxH)/(maxH*2))
    // decayNow+=(decayMin-decayNow)/100
    if(decayNow>decayMin){
      decayNow-=decayEase
    }
    hueMod+=(0-hueMod)/50
    satMod+=(0-satMod)/100
  }
  
  this.show=function(){
    push();
    translate(x,y);
    if(true){//(h<0){
      drawTop(h,s);
      drawLTSide(h,s);
      drawRTSide(h,s);
    } else {
      // drawLBSide(h,s);
      // drawRBSide(h,s);
      // drawTop(h,s);      
    }
    pop();
  }
  
  
  function drawTop(h,s){
    noStroke();
    fill((360-50*h/maxH+hueMod)%360,satMod*60+40, 60+20*y/height);
    beginShape();
    vertex(-s*hr,h);
    vertex(0,-s*vr+h);
    vertex(s*hr,h);
    vertex(0,s*vr+h);
    endShape(CLOSE);
  }
  
  function drawLTSide(h,s){
    noStroke();
    fill((240+50*h/maxH+hueMod)%360,satMod*60,35+40*y/height);
    beginShape();
    vertex(-s*hr,s);
    vertex(0,s*vr+s);
    vertex(0,s*vr+h);
    vertex(-s*hr,h);
    endShape(CLOSE);
  }
  
  function drawRTSide(h,s){
    noStroke();
    fill((280-50*h/maxH+hueMod)%360,satMod*60,0+40*y/height);
    // fill(20,80,60+20*y/height);
    beginShape();
    vertex(0,s*vr+s);
    vertex(s*hr,s);
    vertex(s*hr,h);
    vertex(0,s*vr+h);
    endShape(CLOSE);
  }
    
  function drawLBSide(h,s){
    noStroke();
    fill(40,60,60);
    beginShape();
    vertex(-s*hr,0);
    vertex(0,-s*vr);
    vertex(0,-s*vr+h);
    vertex(-s*hr,h);
    endShape(CLOSE);
  }
  
  function drawRBSide(h,s){
    noStroke();
    fill(240,50,80);
    beginShape();
    vertex(0,-s*vr);
    vertex(s*hr,0);
    vertex(s*hr,h);
    vertex(0,-s*vr+h);
    endShape(CLOSE);
  }
}