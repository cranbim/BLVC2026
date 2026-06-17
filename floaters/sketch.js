var fs=[];
var maxFS=50;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB);
}

function draw() {
  background(0,0,0);
  var remove=-1;
  fs.forEach(function(f,i){
    f.show();
    if(!f.run()){
      remove=i;
    }
  });
  if(remove>-1){
    fs.splice(remove,1);
  }
  if(fs.length<maxFS && random(10)<5){
    var x=random(width);
    var y=random(height);
    var a=atan2(height/2-y, width/2-x);
    fs.push(new FloaterSquiggle(x, y,a,height/5,50,height/40));
  }
}

function FloaterSquiggle(x,y,a,len,n,disp){
  var step=len/n;
  var verts=[];
  var noiseBase1=random(10);
  var noiseBase2=random(10);
  var hilightLen=floor(len/4);
  var start=0;
  var end=0;
  var ttsMax=20;
  var tts=ttsMax;
  var tteMax=50;
  var tte=tteMax;
  var alph=0;
  var drift=0.5;
  var driftX=random(-drift,drift);
  var driftY=random(-drift,drift);
  var colBase=random(360);
  let growing=true
  let startFromVert=0
  let thBase=2
  let growBase=1.05
  let thPlus=3
  let growPlus=1.3
  
  for(var i=0; i<n; i++){
    // verts.push(noise(noiseBase1+(frameCount+i)*0.1,noiseBase2)-0.5);
  }
  
  this.run=function(){
    thBase*=growBase
    if(growing){
      if(verts.length<n){
        for(var i=0; i<4; i++){
          verts.push(noise(noiseBase1+x+(frameCount+i*1.5)*0.1,noiseBase2)-0.5);
        }
      } else {
        growing=false
      }
    } else {
      if(startFromVert<verts.length-1){
        startFromVert+=3
      }
    }
    x+=driftX;
    y+=driftY;
    if(end<n-1){
      end+=25;
    }
    if(end>hilightLen){
      if(start<n-1){
        start+=5;
      }
    }
    alph=0;
    if(tts>0){
      tts--;
      alph=1-0.5*tts/ttsMax;
    } else {
      if(tte>0){
        tte--;
        alph=tte/tteMax;
      }
    }
    // console.log(alph);
    return tte>0;
  }
  
  this.show=function(){
    push();
    translate(x,y);
    rotate(a);
    translate(-len,0);
    noFill();
    for(var j=0; j<5; j++){
      stroke((colBase+50*j+frameCount*10)%360,90,80,alph*0.3);
      strokeWeight(thBase+(thPlus-j)*thPlus);
      beginShape();
      for(let i=0; i<verts.length; i++){
        vertex(i*step,verts[i]*disp)
      }
      // verts.forEach(function(v,i){
      //   vertex(i*step,v*disp);
      // });
      endShape();
    }

    // stroke(0,alph*255);
    // stroke(0,alph);
    // strokeWeight(3);
    noFill();
    beginShape();
    for(let i=startFromVert; i<verts.length; i++){
      vertex(i*step,verts[i]*disp)
    }
    // verts.forEach(function(v,i){
    //   vertex(i*step,v*disp);
    // });
    endShape();
    // stroke(255,alph*255);
    stroke(0,0,100,alph);
    strokeWeight(1);
    noStroke()
    noFill();
    beginShape();
    for(let i=startFromVert; i<verts.length; i++){
      vertex(i*step,verts[i]*disp)
    }
    // verts.forEach(function(v,i){
    //   vertex(i*step,v*disp);
    // });
    endShape();
    stroke(0,0,100,alph);
    strokeWeight(2);
    noFill();
    beginShape();
    for(let i=startFromVert; i<verts.length; i++){
      vertex(i*step,verts[i]*disp)
    }
    // for(var i=start; i<end; i++){
    //   vertex(i*step,verts[i]*disp);
    // }
    endShape();
    pop();
  }
}