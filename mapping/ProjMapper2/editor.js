

function Editor(geomNom,geomNorm){
  var geom={};
  var draggables=[];
  
  var dragXMid,
      dragyMid,
      dragRingMid,
      dragRingRatio,
      dragRingOuter,
      dragRingInner;
  
  this.reset=function(fromFile){
    var loadFrom=fromFile ? geomNom : geomNorm;
    geom={
      xMid:loadFrom.xMid,
      yMid:loadFrom.yMid,
      rot:loadFrom.rot,
      ringMidX:loadFrom.ringMidX,
      ringMidY:loadFrom.ringMidY,
      ringRatio:loadFrom.ringRatio,
      ringOuter:loadFrom.ringOuter,
      ringInner:loadFrom.ringInner
    };
    draggables=[];
    dragXMid=new Draggable(geom.xMid*width,100,40);
    draggables.push(dragXMid);
    dragYMid=new Draggable(100,geom.yMid*height,40);
    draggables.push(dragYMid);
    dragRingMid=new Draggable(geom.ringMidX*width,geom.ringMidY*height,40);
    draggables.push(dragRingMid);
    dragRingOuter=new Draggable(geom.ringMidX*width + cos(-PI/4)*geom.ringOuter*width*0.5*geom.ringRatio,
                                geom.ringMidY*height + sin(-PI/4)*geom.ringOuter*width*0.5/geom.ringRatio,40);
    draggables.push(dragRingOuter);
    dragRingInner=new Draggable(geom.ringMidX*width + cos(-PI/4)*geom.ringInner*width*0.5*geom.ringRatio,
                                geom.ringMidY*height + sin(-PI/4)*geom.ringInner*width*0.5/geom.ringRatio,40);
    draggables.push(dragRingInner);
    dragRingRatio=new Draggable(geom.ringMidX*width + cos(PI/4)*geom.ringOuter*width*0.5*geom.ringRatio,
                                geom.ringMidY*height + sin(PI/4)*geom.ringOuter*width*0.5/geom.ringRatio,40);
    draggables.push(dragRingRatio);
    return geom;
  }
  
  
  this.show=function(){
    push();
    stroke(40,100,100);
    strokeWeight(3);
    noFill();
    line(0,geom.yMid*height, width, geom.yMid*height);
    line(geom.xMid*width,0, geom.xMid*width,height);
    ellipse(geom.ringMidX*width, geom.ringMidY*height, geom.ringOuter*width*geom.ringRatio, geom.ringOuter*width/geom.ringRatio);
    ellipse(geom.ringMidX*width, geom.ringMidY*height, geom.ringInner*width*geom.ringRatio, geom.ringInner*width/geom.ringRatio);
    pop();
    draggables.forEach(function(d){
      d.show();
      d.run();
    });
  }; 
  
  this.update=function(){
    var xy;
    xy=dragXMid.get();
    geom.xMid=xy.x/width;
    xy=dragYMid.get();
    geom.yMid=xy.y/height;
    xy=dragRingMid.get();
    var prevX=geom.ringMidX;
    var prevY=geom.ringMidY;
    var movedX=xy.x-prevX*width;
    var movedY=xy.y-prevY*height;
    dragRingOuter.update(movedX, movedY);
    dragRingInner.update(movedX, movedY);
    dragRingRatio.update(movedX, movedY);
    
    geom.ringMidX=xy.x/width;
    geom.ringMidY=xy.y/height;
    xy=dragRingOuter.get();
    geom.ringOuter=2*dist(xy.x, xy.y, geom.ringMidX*width, geom.ringMidY*height)/width;
    xy=dragRingInner.get();
    geom.ringInner=2*dist(xy.x, xy.y, geom.ringMidX*width, geom.ringMidY*height)/width;
    xy=dragRingRatio.get();
    geom.ringRatio=(xy.x-geom.ringMidX*width) / (xy.y-geom.ringMidY*height);
    return geom;
  }
  
  
  function Draggable(x,y,r){
    var hover=false;
    var dragging=false;
    // console.log(x,y);
    
    this.show=function(){
      push();
      fill(80,20,80,0.7);
      noStroke();
      if(hover){
        fill(80,80,100,0.7);
      }
      if(dragging){
        fill(20,80,100,0.8);
      }
      ellipse(x,y,r);
      pop();
      
    };
    
    this.update=function(byX,byY){
      x+=byX;
      y+=byY;
    }
    
    this.run=function(){
      hover=dist(mouseX, mouseY,x,y)<r;
      if(hover && mouseIsPressed){
        dragging=true;
      }
      if(!mouseIsPressed){
        dragging=false;
      }
      if(dragging){
        x=mouseX;
        y=mouseY;
      }
    };
    
    this.get=function(){
      return {
        x:x,
        y:y
      };
    };
    
  }
}