var zoneMask;
var artwork;
var masked;
var zones=[0,0,1,1,1,0,0];
var clickMargin=100;
var editor;
var editing=false;
var infoRing;

var geomNorm={
  xMid:0.5,
  yMid:0.5,
  rot:0,
  ringMidX:0.5,
  ringMidY:0.5,
  ringRatio:1.0,
  ringOuter:0.5,
  ringInner:0.25
};

var geom={};

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB);
  // pixelDensity(1);
  artwork=new Artwork(width,height);
  editor=new Editor(geomNom);
  geom=editor.reset();
  zoneMask=new MaskZone(width, height);
  zoneMask.renderZones(zones);
  masked=createImage(width, height);
  infoRing=new InfoRing( geom.ringMidX*width, 
                          geom.ringMidY*height,
                          (geom.ringInner+geom.ringOuter)*0.5*width*0.5,
                          (geom.ringOuter-geom.ringInner)*width*0.5,
                          geom.ringRatio);
}

function draw() {
  background(0);
  artwork.render();
  // artwork.show(0,0,width, height);
  var m=zoneMask.img;
  masked.copy(artwork.img,0,0,width, height, 0,0,width, height);
  masked.mask(m);
  if(editing){
    editor.show();
    geom=editor.update();
  } else {
    image(masked,0,0,width,height);
    infoRing.show();
  }
}

function mousePressed(){
  zoneControl(mouseX, mouseY);
  zoneMask.renderZones(zones);
}

function keyReleased(){
  // console.log(key);
  if(key==="E"){
    if(editing){
      console.log(geom);
      zoneMask.renderZones(zones);
      infoRing.updateGeom(geom.ringMidX*width, 
                          geom.ringMidY*height,
                          (geom.ringInner+geom.ringOuter)*0.5*width*0.5,
                          (geom.ringOuter-geom.ringInner)*width*0.5,
                          geom.ringRatio);
    }
    editing=!editing;
  }
  if(key==="S"){
    saveJSON(geom,'projGeom');
  }
  // zoneMask.renderZones(zones);
}

function zoneControl(mx, my){
  zones[0]=0;
  zones[1]=(mouseX>0 && mouseX<clickMargin && mouseY<clickMargin) ? abs(zones[1]-1) : zones[1];
  zones[2]=(mouseX>width-clickMargin && mouseX<width && mouseY<clickMargin) ? abs(zones[2]-1) : zones[2];
  zones[3]=(mouseX>width-clickMargin && mouseX<width && mouseY>height-clickMargin) ? abs(zones[3]-1) : zones[3];
  zones[4]=(mouseX>0 && mouseX<clickMargin && mouseY>height-clickMargin) ? abs(zones[4]-1) : zones[4];
  zones[5]=(dist(mx, my, width*geom.ringMidX, height*geom.ringMidY)<width*geom.ringOuter/2 && dist(mx, my, width*geom.ringMidX, height*geom.ringMidY)>width*geom.ringInner/2) ? abs(zones[5]-1) : zones[5];
  zones[6]=(dist(mx, my, width*geom.ringMidX, height*geom.ringMidY)<width*geom.ringInner/2) ? abs(zones[6]-1) : zones[6];
}


