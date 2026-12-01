var gaps=[];
var numGaps=1000;
var showInfo=true;
var centre,origin;
var maxW=5;
let baseOn=true
let beamOn=true
let ease=100

function setup() {
  noCursor()
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB);
  centre=createVector(width/2, height/2);
  origin=createVector(0,0);
  // for(var i=0; i<numGaps; i++){
  //   var gw=random(maxW/20, maxW);
  //   var gr=1;//random(0.05,0.2);
  //   var g=new Gap(centre,origin,0,0,gw, gw*gr);
  //   g.update(random(width)-width/2, random(height)-height/2);
  //   g.findOuter();
  //   g.findOuter2();
  //   gaps.push(g);
  // }
  // var g=new Gap(centre,0,0,50,30);
  // g.update(100,100);
  // g.findOuter();
  // gaps.push(g);
}

function draw() {
  centre.x+=(constrain(mouseX,width*0.2,width*0.8)-centre.x)/ease
  centre.y+=(constrain(mouseY,height*0.2,height*0.8)-centre.y)/ease
  origin.x=centre.x-width/2
  origin.y=centre.y-height/2
  if(gaps.length<numGaps && random(10)<5){
    var gw=random(maxW/20, maxW);
    var gr=1;//random(0.05,0.2);
    var g=new Gap(centre,origin,0,0,gw, gw*gr);
    g.update(random(-0.02,0.02)*width, random(-0.02,0.02)*height);
    g.findOuter();
    g.findOuter2();
    gaps.push(g);
  }
  blendMode(BLEND);
  background(0,0,0);
  blendMode(ADD);
  // console.log(gaps.length);
  gaps.forEach(function(g){
    if(g.isOn){
      if(baseOn) g.show();
      if(beamOn) g.showBeam2();
    }
    g.run();
  });
  // fill(0,0,100)
  // text(gaps.length,100,100)
}

function mouseDragged(){
  gaps[0].update(mouseX-centre.x, mouseY-centre.y);
  // gaps[0].findOuter();
  gaps[0].findOuter2();
}

function nomouseDragged(){
  centre.x=mouseX;
  centre.y=mouseY;
  
}

function keyPressed(){
  if(key=='a') baseOn=!baseOn
  if(key=='b') beamOn=!beamOn
}

function Gap(c,og,x,y,ow,oh) {
  var pivot=null;
  var verts=[];
  var outVerts=[];
  var startV=null;
  var startA=TWO_PI;
  var endV=null;
  var endA=0;
  var nearV=null;
  var nearD=width*2;
  var farV=null;
  var farD=0;
  var farStartV=null;
  var farEndV=null;
  var farFarV=null;
  var w=0;//ow;
  var h=0;//oh;
  var lightArea=constrain(w*h/(maxW*maxW),0,1);
  var isInside=false;
  var isHalfInside=false;
  // console.log(lightArea);
  var throbA=random(TWO_PI);
  var throbInc=PI/100;
  var grow=random(100,200);
  
  var nearVerts=[];
  var farVerts=[];
  var driftNom=createVector(random(-1,1), random(-1,1)).mult(1);
  var drift=driftNom;
  var centralise=random(0.001,0.01);
  this.isOn=true;
  var cHue=random(10)<5?random(0,15):random(220,240);
  var cSat=random(0,40);
  
  this.run=function(){
    h+=(oh-h)/grow;
    w+=(ow-w)/grow;
    if(mouseIsPressed){
      drift=p5.Vector.sub(og,pivot).mult(centralise);
    } else {
      // drift.add(p5.Vector.sub(driftNom,drift).mult(0.1));
    }
      drift.add(p5.Vector.sub(driftNom,drift).mult(0.1));

    pivot.add(drift);
    edges();
    // w=cos(throbA)*ow+ow;
    // h=sin(throbA)*oh+oh;
    // lightArea=constrain(w*h/(maxW*maxW),0,1);
    // throbA+=throbInc;
    
    // x=pivot.x;
    // y=pivot.y;
    this.update(pivot.x, pivot.y);
    // gaps[0].findOuter();
    this.findOuter2();
    if(this.isOn){
      if(random(500)<1){
        this.isOn=false;
      }
    } else {
      if(random(100)<1){
        this.isOn=true;
      }
    }
  }

  function edges(){
    if(pivot.x>width/2) pivot.x=-width/2;
    if(pivot.x<-width/2) pivot.x=width/2;
    if(pivot.y>height/2) pivot.y=-height/2;
    if(pivot.y<-height/2) pivot.y=height/2;
  }
  
  this.update=function(nx,ny){
    // c=createVector(mouseX, mouseY);
    
    pivot=createVector(nx, ny);
    x=nx;
    y=ny;
    verts=[];
    outVerts=[];
    var v, ov;
    var inCount=0;
    var vMult=width/pivot.mag();
    v=createVector(x-w/2, y-h/2);
    verts.push(v);
    ov=v.copy().mult(vMult);
    inCount+=(v.x>ov.x && v.y>ov.y)?1:0;
    outVerts.push(ov);
    v=createVector(x+w/2, y-h/2);
    verts.push(v);
    ov=v.copy().mult(vMult)
    inCount+=(v.x<ov.x && v.y>ov.y)?1:0;
    outVerts.push(ov);v=createVector(x+w/2, y+h/2);
    verts.push(v);
    ov=v.copy().mult(vMult)
    inCount+=(v.x<ov.x && v.y<ov.y)?1:0;
    outVerts.push(ov);v=createVector(x-w/2, y+h/2);
    verts.push(v);
    ov=v.copy().mult(vMult)
    inCount+=(v.x>ov.x && v.y<ov.y)?1:0;
    outVerts.push(ov);// console.log(verts);
    isInside=inCount>=4;
    isHalfInside=(inCount>=2 && !isInside);
    // console.log(isHalfInside);
  }
  
  this.show=function(){
    var intensity=1-pivot.mag()/(width*0.71);
    rectMode(CENTER);
    push();
    translate(c.x, c.y);
    // noFill();
    // fill(intensity*200+50,200);
    fill(cHue,cSat,intensity*80+20,0.7);
    // stroke(255,0,0);
    noStroke();
    beginShape();
    verts.forEach(function(v){
      vertex(v.x, v.y);
    });
    endShape(CLOSE);
    
    stroke(255,150,0);
    noFill();
    beginShape();
    outVerts.forEach(function(v){
      vertex(v.x, v.y);
    });
    endShape(CLOSE);
    
    // if(showInfo){
    //   if(startV){
    //     noFill();
    //     stroke(0,200,0);
    //     ellipse(startV.x, startV.y,6);
    //   }
    //   if(endV){
    //     fill(235,135,0);
    //     noStroke();
    //     ellipse(endV.x, endV.y,5);
    //   }
    //   if(nearV){
    //     noFill();
    //     stroke(0,100,200);
    //     ellipse(nearV.x, nearV.y, 7);
    //   }
    //   if(farV){
    //     noFill();
    //     stroke(0,200,100);
    //     ellipse(farV.x, farV.y, 7);
    //   }
    //   if(farStartV){
    //     noFill();
    //     stroke(200);
    //     ellipse(farStartV.x, farStartV.y, 4);
    //   }
    //   if(farEndV){
    //     noFill();
    //     stroke(200);
    //     ellipse(farEndV.x, farEndV.y, 4);
    //   }
    //   if(farFarV){
    //     noFill();
    //     stroke(200);
    //     ellipse(farFarV.x, farFarV.y, 4);
    //   }
    // }
    // fill(150);
    // noStroke();
    // rect(x,y,w,h);
    pop();
  }
  
  this.findOuter2=function(){
      nearVerts=[];
      var far=0;
      var farthest=-1;
      verts.forEach(function(v,i){
        nearVerts[i]={
          v: v.copy(),
          d: v.mag(),
          h: v.heading()+TWO_PI
        }
        // nearDists[i]=v.mag();
        if(v.mag()>far){
          far=v.mag();
          farthest=i;
        }
      });
      if(isHalfInside){
        //get two points of near side by brute force
        if(pivot.x-w/2<0 && pivot.x+w/2>0){
          if(pivot.y<0){
            nearVerts.splice(0,2);
          } else {
            nearVerts=nearVerts.splice(0,2);
          }
        }
        if(pivot.y-h/2<0 && pivot.y+h/2>0){
          if(pivot.x<0){
            nearVerts=nearVerts.splice(1,2);
          } else {
            nearVerts.splice(1,2);
          }
        }
        // console.log(nearVerts.length);
        // //sort by distance near->far
        // nearVerts.sort(function(a,b){
        //   return a.d-b.d;
        // });
        // //remove farthest two
        // nearVerts.splice(-2);
        //sort remaining two by heading
        nearVerts.sort(function(a,b){
          return a.h-b.h;
        });
      } else {
        nearVerts.splice(farthest,1);
        nearVerts.sort(function(a,b){
          return a.h-b.h;
        });
      }

      farVerts=[];
      var near=width*2;
      var nearest=-1;
      outVerts.forEach(function(v,i){
        farVerts[i]={
          v: v.copy(),
          d: v.mag(),
          h: v.heading()
        }
        if(v.mag()<near){
          near=v.mag();
          nearest=i;
        }
      });
      if(isHalfInside){
        //order by heading, reverse
        farVerts.sort(function(a,b){
          return b.h-a.h;
        });
      } else {
        farVerts.splice(nearest,1);
        farVerts.sort(function(a,b){
          return b.h-a.h;
        });
      }
  };
  
  this.showBeam=function(){
    var intensity=1-nearV.mag()/(width*0.71);
    push();
    translate(c.x, c.y);
    if(startV && endV && nearV && farStartV && farEndV && farFarV){
      // console.log("is");
      fill(50+100*lightArea+intensity*100,50);
      // stroke(0,100,0);
      noStroke();
      beginShape();
      vertex(startV.x, startV.y);
      vertex(nearV.x, nearV.y);
      vertex(endV.x, endV.y);
      vertex(farEndV.x, farEndV.y);
      vertex(farFarV.x, farFarV.y);
      vertex(farStartV.x, farStartV.y);
      endShape(CLOSE);
    } else {
      // console.log("not");
    }
    pop();
  }
  
  this.showBeam2=function(){
    var intensity=1-pivot.mag()/(width*0.71);
    push();
    translate(c.x, c.y);
    // stroke(0,255,0);
    // fill(0,200,0,100);
    beginShape();
    if(isInside){
      outVerts.forEach(function(ov){
        vertex(ov.x, ov.y);
      });
    } else {
      nearVerts.forEach(function(nv){
        vertex(nv.v.x, nv.v.y);
      });
      farVerts.forEach(function(fv,i){
        vertex(fv.v.x, fv.v.y);
        // fill(255);
        // noStroke();
        // text(i,fv.v.x, fv.v.y)
      });
    }
    // stroke(0,255,0);
    // fill(0,200,0,100);
    noStroke();
    // fill(100*lightArea+100*intensity+50, intensity*250);
    fill(cHue,cSat,lightArea*40+intensity*40+20,intensity*0.3);
    // fill(0,0,100)
    endShape(CLOSE);
    pop();
  }
  
  this.findOuter=function(){
    startA=TWO_PI;
    endA=0;
    startV=null;
    endV=null;
    nearD=width*2;
    nearV=null;
    farD=0;
    farV=null;
    farStartV=null;
    farEndV=null;
    farFarV=null;
    verts.forEach(function(v){
      if(v.heading()<startA){
        startA=v.heading();
        startV=v;
        farStartV=v.copy().setMag(width*0.71);
      }
      if(v.heading()>endA){
        endA=v.heading();
        endV=v;
        farEndV=v.copy().setMag(width*0.71);
      }
      if(v.mag()<nearD){
        nearD=v.mag();
        nearV=v;
      }
      if(v.mag()>farD){
        farD=v.mag();
        farV=v;
        farFarV=v.copy().setMag(width*0.71);
      }
    });
  }
}