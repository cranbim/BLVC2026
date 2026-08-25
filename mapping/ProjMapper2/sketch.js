// Key controls
// E = toggle geom edit mode
// S = save geom to local json file
// R = reset geom to default
// L = load geom from hosted config file

var zoneMask;
var artwork;
var collage;
var masked;
var zones=[0,0,1,0,0,1,1];
// var showRing=
var clickMargin=150;
var editor;
var editing=false;
var infoRing;
var lastRestFromFile=false;

var imageList=[
  'squarish1_50.png',
  'squarish2_50.png',
  'star1_50.png',
  'star2_50.png',
  'text1_50.png',
  'text2_50.png'
  ];
var images=[];

var geomNom;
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

function preload(){
  geomNom=loadJSON("config.json");
  for(var i=0; i<imageList.length; i++){
    images[i]=loadImage(imageList[i]);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB);
  // pixelDensity(1);
  artwork=new Artwork(width,height);
  collage=new Collage(images,width, height);
  editor=new Editor(geomNom, geomNorm);
  geom=editor.reset(false);
  zoneMask=new MaskZone(width, height);
  zoneMask.renderZones(zones);
  masked=createImage(width, height);
  infoRing=new InfoRing( geom.ringMidX*width, 
                          geom.ringMidY*height,
                          (geom.ringInner+geom.ringOuter)*0.5*width*0.5,
                          (geom.ringOuter-geom.ringInner)*width*0.5,
                          geom.ringRatio);
  noCursor()
}

function draw() {
  background(0);
  artwork.render();
  // collage.render();
  // artwork.show(0,0,width, height);
  var m=zoneMask.img;
  masked.copy(artwork.img,0,0,width, height, 0,0,width, height);
  // masked.copy(collage.img,0,0,width, height, 0,0,width, height);
  masked.mask(m);
  if(editing){
    editor.show();
    geom=editor.update();
  } else {
    image(masked,0,0,width,height);
    if(zones[5]==2) infoRing.show();
  }
  // collage.render();
  // collage.show(0,0,width,height);
}

function mousePressed(){
  zoneControl(mouseX, mouseY);
  zoneMask.renderZones(zones);
}

function keyReleased(){
  console.log(key);
  if(key==="E"){
    if(editing){
      noCursor()
      // geom=editor.reset(lastRestFromFile);
      console.log(geom);
      refreshFromGeom();
    } else {
      cursor()
    }
    editing=!editing;
  }
  if(key==="S"){
    saveJSON(geom,'projGeom');
  }
  if(key==="R"){
    geom=editor.reset(false);
    lastRestFromFile=false;
    refreshFromGeom();
  }
  if(key==="L"){
    geom=editor.reset(true);
    lastRestFromFile=true;
    refreshFromGeom();
    // geom=loadJSON("config.json",dataLoaded);
  }
  if(key==="1"){
    zones[1]=(zones[1]+1)%2
    zoneMask.renderZones(zones);
  }
  if(key==="2"){
    zones[2]=(zones[2]+1)%2
    zoneMask.renderZones(zones);
  }
  if(key==="3"){
    zones[3]=(zones[3]+1)%2
    zoneMask.renderZones(zones);
  }
  if(key==="4"){
    zones[4]=(zones[4]+1)%2
    zoneMask.renderZones(zones);
  }
  if(key==="5"){
    zones[5]=(zones[5]+1)%3
    zoneMask.renderZones(zones);
  }
  if(key==="6"){
    zones[6]=(zones[6]+1)%2
    zoneMask.renderZones(zones);
  }
  if(key==="7"){
    zones=[0,1,1,1,1,0,0]
    zoneMask.renderZones(zones);
  }
  if(key==="8"){
    zones=[0,0,0,0,0,1,1]
    zoneMask.renderZones(zones);
  }
}

// function dataLoaded(){
//   refreshFromGeom();
//   console.log(geom);
// }

function refreshFromGeom(){
  zoneMask.renderZones(zones);
  infoRing.updateGeom(geom.ringMidX*width, 
                      geom.ringMidY*height,
                      (geom.ringInner+geom.ringOuter)*0.5*width*0.5,
                      (geom.ringOuter-geom.ringInner)*width*0.5,
                      geom.ringRatio);
}

function zoneControl(mx, my){
  // clickMargin=
  zones[0]=0;
  zones[1]=(mouseX>0 && mouseX<clickMargin && mouseY<clickMargin) ? abs(zones[1]-1) : zones[1];
  zones[2]=(mouseX>width-clickMargin && mouseX<width && mouseY<clickMargin) ? abs(zones[2]-1) : zones[2];
  zones[3]=(mouseX>width-clickMargin && mouseX<width && mouseY>height-clickMargin) ? abs(zones[3]-1) : zones[3];
  zones[4]=(mouseX>0 && mouseX<clickMargin && mouseY>height-clickMargin) ? abs(zones[4]-1) : zones[4];
  zones[5]=(dist(mx, my, width*geom.ringMidX, height*geom.ringMidY)<width*geom.ringOuter/2 && dist(mx, my, width*geom.ringMidX, height*geom.ringMidY)>width*geom.ringInner/2) ? abs(zones[5]-1) : zones[5];
  zones[6]=(dist(mx, my, width*geom.ringMidX, height*geom.ringMidY)<width*geom.ringInner/2) ? abs(zones[6]-1) : zones[6];
}


