function InfoRing(cx,cy,rad,thick,ratio){
  var items=[];
  var rings=[];
  var m1Off=random(10);
  var ts=thick/100; //max 15 chars per line
  items.push(new Message("Bath",thick,ts*2,0,m1Off));
  items.push(new Message("Live",thick,ts*2,0+5*PI/30,m1Off+0.1));
  items.push(new Message("Visuals",thick,ts*1.5,0+10*PI/30,m1Off+0.5));
  items.push(new Message("Community",thick,ts,0+15*PI/30,m1Off+1));
  items.push(new Bar(PI/16,0));
  items.push(new Bar(PI/8,0));
  items.push(new Bar(PI/20,0));
  rings.push(new Ring(cx,cy,rad,thick,ratio));
  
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
    // ellipse(0,0,(rad*2), (rad*2));
    rings.forEach(function(ring){
      ring.show();
    });
    items.forEach(function(item){
      item.show();
      item.run();
    });
    
    pop();
  }
  
  function Message(message,s,ts,a,nOff){
    // var nOff=random(10);
    let tse=10*s/textWidth(message)
    
    this.show=function(){
      push();
      rotate(a);
      textSize(tse);
      fill(0);
      stroke(255)
      strokeWeight(tse/20)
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
  
  function Ring(){//cx,cy,rad,thick,ratio
    var rings=[];
    var numRings=7;
    
    for(var i=0; i<numRings; i++){
      rings.push({a:random(TWO_PI),av:random(0.005,0.025),nOff:random(2)});
    }
    
    this.show=function(){
      var chromAbOff=3;
      rings.forEach(function(ring){
        ring.a+=ring.av;
        var rt=constrain(noise(ring.nOff+frameCount/200)*2-0.5,0,1)*thick*0.25;
        var alph=0.2+cos(ring.a)*0.4+0.4;
        noFill();
        stroke(0,0,100,alph);
        strokeWeight(rt);
        blendMode(ADD);
        stroke(0,100,100,alph);
        ellipse(0,-chromAbOff,rad*2+sin(ring.a)*thick);
        stroke(120,100,100,alph);
        ellipse(-0.7*chromAbOff,0,rad*2+sin(ring.a)*thick);
        stroke(240,100,100,alph);
        ellipse(0.7*chromAbOff,0,rad*2+sin(ring.a)*thick);
        blendMode(BLEND);
      });
    };
  }
}

