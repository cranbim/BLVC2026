function InfoRing(cx,cy,rad,thick,ratio){
  var items=[];
  items.push(new Message("testing",10,0));
  items.push(new Message("bashful banana",10,0));
  items.push(new Bar(PI/16,0));
  items.push(new Bar(PI/8,0));
  items.push(new Bar(PI/20,0));
  
  this.updateGeom=function(nx,ny,nr,nt,nrat){
    cx=nx;
    cy=ny;
    rad=nr;
    thick=nt;
    ratio=nrat;
    console.log(ratio);
  };
  
  this.show=function(){
    push();
    translate(cx,cy);
    scale(ratio, 1/ratio);
    noFill();
    stroke(0,0,0,0.5);
    strokeWeight(thick);
    ellipse(0,0,(rad*2), (rad*2));
    items.forEach(function(item){
      item.show();
      item.run();
    });
    pop();
  }
  
  function Message(message,ts,a){
    var nOff=random(10);
    
    this.show=function(){
      push();
      rotate(a);
      textSize(ts);
      fill(255);
      noStroke();
      textAlign(LEFT,CENTER);
      text(message,rad-thick*0.48,0);
      pop();
      // push();
      // translate(cos(a)*(rad-thick*0.48)*ratio, sin(a)*(rad-thick*0.48)/ratio);
      // textSize(ts);
      // fill(255);
      // noStroke();
      // textAlign(LEFT,CENTER);
      // rotate(a);
      // text(message,0,0);
      // pop();
    };
    
    this.run=function(){
      a+=noise((nOff+a)/10+frameCount/150)*PI/20-PI/40;
    };
  }
  
  function Bar(thickSpan,a){
    var nOff=random(10);
    
    this.show=function(){
      push();
      rotate(a);
      stroke(0,0,100,0.7);
      strokeWeight(thick*0.96);
      strokeCap(SQUARE);
      noFill();
      arc(0,0,rad*2,rad*2,-thickSpan/2, thickSpan/2);
      pop();
      // push();
      // // scale(ratio,1/ratio);
      // rotate(a);
      // stroke(255,100);
      // strokeWeight(thick*0.96);
      // strokeCap(SQUARE);
      // noFill();
      // arc(0,0,(rad)*2,(rad)*2,-thickSpan/2, thickSpan/2);
      // pop();
    };
    
    this.run=function(){
      a=noise((nOff+a)/10+frameCount/150)*TWO_PI-PI;
    };
  }
}