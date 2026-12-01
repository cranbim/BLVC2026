var fronds=[];
var numFronds=100;
var frondRad=195;
let baseFrondSeglen=35
let showFrond=true
let showTrace=false
let showBalls=true
let frondTraceLen=300
let numSegs=15
let followRate=0.25
let numBalls=7

function setup() {
  createCanvas(windowWidth,windowHeight);
  baseFrondSeglen=height*0.1
  frondRad=height*0.25
  var aStep=TWO_PI/numFronds;
  for(var i=0; i<numFronds; i++){
    fronds.push(new Frond(width/2+cos(i*aStep)*frondRad, height/2+sin(i*aStep)*frondRad,baseFrondSeglen,numSegs,frondTraceLen));
  }
  // rp=new RadialPoints(width/2, height/2,height*0.25,9);
  rp=new LinearPoints(width/2, height/2,numBalls);
}

function draw() {
  background(30);
  rp.show(showBalls);
  if(showBalls){
  }
  fronds.forEach(function(f){
    f.run(rp.points,showFrond, showTrace);
    if(showTrace){
      f.showTrace()
    }
  });
}

function keyPressed(){
  if(key=="f"){
    showFrond=!showFrond
  }
  if(key=="t"){
    showTrace=!showTrace
  }
  if(key=="b"){
    showBalls=!showBalls
  }
}

function LinearPoints(x,y,n){
  let baseRate=height/400

  this.points=[]
  for(var i=0; i<n; i++){
    this.points.push(new LPoint(x,y,random(-baseRate,baseRate),random(-baseRate,baseRate),10));
  }

  this.show=function(showBalls){
    for(var i=0; i<this.points.length; i++){
      if(showBalls){
        this.points[i].show();
      }
      this.points[i].run();
    }
  };

  function LPoint(ox,oy,mx,my,pr){
    var rCol=random(150,250);
    var gCol=random(100,150);
    var bCol=0;
    
    this.pos={x:ox, y:oy};
    
    this.run=function(){
      ox=(ox+mx+width)%width
      oy=(oy+my+height)%height
      this.pos={x:ox, y:oy};
    };
    
    this.show=function(){
      fill(rCol,gCol,bCol,200);
      noStroke();
      ellipse(this.pos.x, this.pos.y, pr*2);
    };
  }
  
}

function RadialPoints(x,y,r,n){
  var aStep=PI/n;
  var rot=0;
  var rotInc=PI/400;
  var baseRV=PI/200;
  
  this.points=[];
  
  for(var i=0; i<n; i++){
    this.points.push(new Point(x,y,-PI,random([0.15,0.5])*height,baseRV*(i+1)/n,10));
  }

  this.show=function(){
    for(var i=0; i<this.points.length; i++){
      this.points[i].show();
      this.points[i].run();
    }
  };
  
  function Point(cx,cy,a,r,rv,pr){
    var rCol=random(150,250);
    var gCol=random(100,150);
    var bCol=0;
    
    this.pos={x:cx+cos(a)*r, y:cy+sin(a)*r};
    
    this.run=function(){
      a+=rv;
      this.pos={x:cx+cos(a)*r, y:cy+sin(a)*r};
    };
    
    this.show=function(){
      fill(rCol,gCol,bCol,200);
      noStroke();
      ellipse(this.pos.x, this.pos.y, pr*2);
    };
  }
  
}

function Frond(x,y,baseLen,n,frondTraceLen){
  this.x=x; this.y=y;
  var segs=[];
  var numSegs=n;
  var trueBase;
  var w=5;
  var wStep=w/n;
  var l=baseLen;
  var lStep=0.7;
  let trace=[]
  let traceMaxLen=frondTraceLen
  
  trueBase=createVector(x,y);
  var base=trueBase;
  for(var i=0; i<numSegs; i++){
    segs[i]=new Segment(base.x, base.y,l,i===0, w);
    w-=wStep;
    l*=lStep;
    base=segs[i].end.copy();
  }

  this.showTrace=function(){
    stroke(255,100)
    strokeWeight(1)
    noFill()
    beginShape()
    trace.forEach(tp=>vertex(tp.x, tp.y))
    endShape()
  }
  
  this.run=function(allPoints, showFrond, showTrace){
    var npx,npy;
    var nearestIndex;
    var nearest=1000;
    for(var i=0; i<allPoints.length; i++){
      var px=allPoints[i].pos.x;
      var py=allPoints[i].pos.y;
      var d=dist(x, y, px, py);
      if(d<nearest){
        nearest=d;
        nearestIndex=i;
      }
    }
    var response=map(nearest*nearest,0,width*width,0.15,0);
    npx=allPoints[nearestIndex].pos.x;
    npy=allPoints[nearestIndex].pos.y;
    var target=createVector(npx, npy);
    for(var i=segs.length-1; i>=0; i--){
      segs[i].follow(target, i===segs.length-1, response);
      target=segs[i].base.copy();
      
    }
    var base=trueBase;
    for(var i=0; i<segs.length; i++){
      segs[i].base=base;
      segs[i].calcEnd();
      base=segs[i].end;
      if(showFrond){
        segs[i].show();
      }
      if(showTrace){
        if(i===segs.length-1){
          trace.push({x:segs[i].end.x, y:segs[i].end.y})
          // console.log(trace)
          if(trace.length>traceMaxLen){
            trace.shift()
          }
        }
      } else {
        trace=[]
      }
    }
  }
}

function Segment(x,y,l,fixed, w){
  this.base=createVector(x,y);
  this.fixed=fixed;
  this.len=l;
  this.myA=0;
  this.body=createVector(l,0);

  this.calcEnd=function(){
    this.end=p5.Vector.add(this.base, this.body);
  };
  
  this.calcEnd();
  
  this.calcBase=function(){
    if(!this.fixed){
      this.base=p5.Vector.sub(this.end,this.body);
    }
  };
  

  this.follow=function(target, soft, response){
    if(soft){
      var diff=target.copy();
      diff.sub(this.end);
      diff.mult(followRate*response);
      this.end.add(diff);
      
    }else{
      this.end=target.copy();
    }
    var newBody=p5.Vector.sub(target, this.base);
    newBody.setMag(this.body.mag());
    this.body=newBody;
    this.calcBase();
  }; 
  
  this.show=function(){
    push();
    translate(this.base.x, this.base.y);
    stroke(0,150,180,100);
    strokeWeight(w);
    line(0,0,this.body.x, this.body.y);
    pop();
    stroke(0,255,0);
  };
}
