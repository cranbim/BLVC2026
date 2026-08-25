var w,h;
var step,vStep;
var spots=[];
var noiseProgress=20;

function setup() {
  createCanvas(windowWidth, windowHeight);
  w=40;
  step=width/w;
  vStep=step*sin(PI/3);
  h=floor(height/vStep);
  colorMode(HSB);
}

function draw() {
  background(0,0,0);
  noFill();
  var s,sw;
  
  // for(var j=0; j<h; j++){
  //   for(var i=0; i<w; i++){
  //     // stroke(0,100,100);
  //     // strokeWeight(5);
  //     var xOff=(noise(i/5 + frameCount/100,j/10)-0.5)*step*0.01;
  //     var yOff=(noise(i/5 ,j/10+ frameCount/150)-0.5)*step*0.025;
  //     var sw1=r2/5;
  //     noStroke();
  //     fill(0,0,0);
  //     ellipse((i+(j%2===0?0.5:0)+xOff)*step, (j+0.5+yOff)*vStep, step);
  //   }
  // }
  for(var j=0; j<h; j++){
    for(var i=0; i<w; i++){
      var scaleUp=(noise(i/noiseProgress*0.7 ,j/noiseProgress*0.7+ frameCount/250)+0.5);
      var r1=noise(i/noiseProgress, j/noiseProgress+frameCount/30)*step*0.8*scaleUp;
      var r2=noise(i/noiseProgress, j/noiseProgress-frameCount/40)*step*0.9*scaleUp;
      var r3=noise(i/noiseProgress+frameCount/50, j/noiseProgress)*step*1*scaleUp;
      var xOff=(noise(i/(noiseProgress*0.5) + frameCount/100,j/(noiseProgress*0.5))-0.5)*step*0.08;
      var yOff=(noise(i/(noiseProgress*0.5) ,j/(noiseProgress*0.5)+ frameCount/150)-0.5)*step*0.08;
      var sw1=r2/4;
      var sw2=r3/4;
      var sw3=r1/4;
      push();
      noFill();
      stroke(340,80,80,1);
      strokeWeight(sw1);
      ellipse((i+(j%2===0?0.5:0)+xOff)*step, (j+0.5+yOff)*vStep, r1);
      stroke(50,80,80,1);
      strokeWeight(sw2);
      ellipse((i+(j%2===0?0.5:0)+xOff)*step, (j+0.5+yOff)*vStep, r2);
      stroke(200,80,80,1);
      strokeWeight(sw3);
      ellipse((i+(j%2===0?0.5:0)+xOff)*step, (j+0.5+yOff)*vStep, r3);
      pop();
    }
  }
}