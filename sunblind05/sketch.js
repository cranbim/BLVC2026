let sat=0
let bri=0
let floaters=[]
let freeShapes=[]
let numShapes=10
let pss

let globalOffset=0;
let colEase=20;
let globalShift=0;
let blackout=1;


function setup() {
  createCanvas(windowWidth, windowHeight);
  noCursor();

  colorMode(HSB)
  pss=new PassShapes()
  // for(let i=0; i<10; i++){
  //   floaters.push(new Floater(random (width), random(height), random(0.025,0.25)*height*0.25))
  // }
  // for(let i=0; i<15; i++){
  //   freeShapes.push(new FreeShape(random (width), random(height),random(0.025,0.15)*height,1.5,30))
  // }
}

function mousePressed(){
  let val=floor(random(100))
  globalOffset=180+val
  colEase=random(80-val/2)
  globalShift=1
}

function draw() {
  if(frameCount>40){
    if(blackout>0){
      blackout-=0.006
    }
  }

  if(frameCount>150 && freeShapes.length<numShapes && random(100)<1.8){
    freeShapes.push(new FreeShape(random (width), random(height),random(0.015,0.05)*height,10,50))
  }
  
  if(random(50)<1){
    mousePressed()
  }
  globalOffset+=(0-globalOffset)/colEase
  globalShift+=(0-globalShift)/(colEase*0.5)
  blendMode(BLEND)
  sat=10+noise(frameCount*0.01,frameCount*0.013)*100
  let bn=noise(frameCount*0.0625,frameCount*0.045)
  bri=bn<0.3?(bri+(10-bri)/5):bri+(bn*60+40-bri)/15
  // background((frameCount*0.1)%360,sat,bri) 
  let hue0=noise(7,frameCount*0.024, frameCount*0.054)*80+0
  let hue1=noise(5,frameCount*0.14, frameCount*0.12)*20-0
  radial(width/2, height/2, 125, width*0.07, width*0.707, calcCol(hue0), calcCol(hue1),calcShift(sat),calcShift(bri*(1-blackout)))
  // floaters.forEach(function (fl){
  //   fl.show()
  //   fl.move()
  // })
  // blendMode(BURN)
  for(let i=freeShapes.length-1; i>=0; i--){
    if(freeShapes[i].run()){
      freeShapes[i].morph()
      freeShapes[i].radialFill(bri)
      freeShapes[i].move()
    } else {
      freeShapes.splice(i,1)
    }
  }
  // if(freeShapes.length<numShapes && random(100)<1.8){
  //   freeShapes.push(new FreeShape(random (width), random(height),random(0.015,0.05)*height,10,50))
  // }
  pss.run()
  // freeShapes.forEach(function (fs){
  //   fs.morph()
  //   fs.radialFill()
  //   fs.move()
  // })
  // hue0=noise(0,frameCount*0.054, frameCount*0.024)*120+60
  // hue1=noise(3,frameCount*0.74, frameCount*0.021)*50+200
  //   radialRect(200,200,50,200,400,100,200,hue0, hue1,sat,bri)
  // let x=0
  // let y=random(height)//frameCount*5%height
  // let w=width
  // let h=0.1*height
  // noStroke()
  // fill(0,0,100)
  // rectMode(CORNER)
  // rect(x,y,w,h)
}

function calcCol(baseCol,offset=globalOffset){
  return ((baseCol+offset+360)%360)
}

function calcShift(val){
  return val+(100-val)*globalShift
}

function radial(x,y,n,ir,or,ih,oh,sat,bri){
  let er
  let rStep=(or-ir)/n
  let hStep=(oh-ih)/n
  noStroke()
  for(let i=0; i<n; i++){
    er=or-i*rStep
    fill(oh-i*hStep,sat,bri)
    ellipse(x,y,er*2)
  }
}

function radialRect(x,y,n,iw,ow,ihe,ohe,ih,oh,sat,bri){
  let ew,eh
  let xStep=(ow-iw)/n
  let yStep=(ohe-ihe)/n
  let hStep=(oh-ih)/n
  noStroke()
  for(let i=0; i<n; i++){
    ew=ow-i*xStep
    eh=ohe-i*yStep
    fill(oh-i*hStep,sat,bri*(0.5+(i/n)*0.3),0.1*i/n)
    rectMode(CENTER)
    rect(x,y,ew,eh,0.5*ew)
  }
}

// class Floater{
//   constructor(x,y,s){
//     this.sNow=s
//     this.sNom=s
//     this.pos=createVector(x,y)
//     this.vel=p5.Vector.random2D().mult(random(0.2,0.5))
//     this.flashes=[]
//     this.maxFlashes=40
//   }
  
//   move(){
//     this.pos.add(this.vel)
//     this.pos.x=(this.pos.x+width)%width
//     this.pos.y=(this.pos.y+height)%height
    
//   }
  
//   show(){
//     // fill(0,0,10,0.2)
//     // noStroke()
//     // ellipse(this.pos.x, this.pos.y, this.sNow)
    
//     let hue0=noise(this.pos.x/10,frameCount*0.54, frameCount*0.24)*120
//   let hue1=noise(this.pos.y/10,frameCount*0.74, frameCount*0.021)*150+250
//     radialRect(this.pos.x, this.pos.y, 50,this.sNow,this.sNow*2+width*0.1,this.sNow,this.sNow*2+width*0.1,hue0, hue1,50,50)
//   }
// }

class FreeShape{
  
  constructor(x,y,s,sRel,n){
    this.pos=createVector(x,y)
    this.n=n
    this.s=s
    this.sRel=sRel
    this.sRelNow=0
    this.verts=[]
    this.vertsOut=[]
    this.aStep=TWO_PI/n
    this.outOffset=random(10)
    this.vel=p5.Vector.random2D().mult(random(0.2,0.5))
    this.sat=random(40,70)
    this.bri=random(50,70)
    this.hueInner=random(120,280)
    this.hueOuter=random(0,60)
    this.ttlMax=random(100,1000)
    this.ttl=this.ttlMax
    this.flashes=[]
    this.maxFlashes=100
  }
  
  run(){
    this.sRelNow+=(this.sRel-this.sRelNow)/150
    // this.sRel*=this.ttl/this.ttlMax
  
    this.ttl--
    return this.ttl>0
  }
  
  move(){
    this.pos.add(this.vel)
    this.pos.x=(this.pos.x+width)%(width)
    this.pos.y=(this.pos.y+height)%(height)
  }
  
  morph(){
    let x, y
    let rel=this.ttl/this.ttlMax
    let rn
    for(let i=0; i<this.n; i++){
      x=this.pos.x+cos(i*this.aStep)*this.s/2
      y=this.pos.y+sin(i*this.aStep)*this.s/2
      rn=(noise(
        x/100+frameCount*0.0071, 
        y/120+frameCount*0.007
      )*2-0.5)
      this.verts[i]={
        x: cos(i*this.aStep)*this.s*rn*0.5*this.sRelNow*rel,
        y: sin(i*this.aStep)*this.s*rn*0.5*this.sRelNow*rel,
      }
    }
    for(let i=0; i<this.n; i++){
      x=this.pos.x+cos(i*this.aStep)*this.s/2
      y=this.pos.y+sin(i*this.aStep)*this.s/2
      rn=noise(
        x/100+frameCount*0.0091, 
        y/100+frameCount*0.009,
        this.outOffset
      )
      this.vertsOut[i]={
        x: cos(i*this.aStep)*(this.s*rn*this.sRelNow*rel+width*0.05),
        y: sin(i*this.aStep)*(this.s*rn*this.sRelNow*rel+width*0.05),
      }
    }
    if(this.flashes.length<this.maxFlashes && random(100)<70){
      // this.flashes.push(new Flash(this.pos.x, this.pos.y,random(TWO_PI),this.s*rn*random(1,3.5),this.s*random(0.25,1), random(this.hueInner, this.hueOuter)))
      this.flashes.push(new Flash(this.pos.x, this.pos.y,random(TWO_PI),this.s*rn*random(0.3,1),this.s*random(0.25,1), random(this.hueInner, this.hueOuter)))
    }
  }
  
  
  show(){
    push()
    translate(this.pos.x, this.pos.y)
    noFill()
    stroke(0)
    beginShape()
    this.verts.forEach(function(v){
      vertex(v.x, v.y)
    })
    endShape(CLOSE)
    beginShape()
    this.vertsOut.forEach(function(v){
      vertex(v.x, v.y)
    })
    endShape(CLOSE)
    pop()
  }
  
  radialFill(givenBri){
    let numHueSteps=60
    let hueInner=this.hueInner
    let hueOuter=this.hueOuter
    let hStep=(hueOuter-hueInner)/numHueSteps
    push()
    translate(this.pos.x, this.pos.y)
    noStroke()
    let sat=this.sat
    let bri=givenBri//this.bri
    for(let i=this.flashes.length-1; i>=0; i--){
      if(this.flashes[i].update()){
        this.flashes[i].show(sat, bri)
      } else {
        this.flashes.splice(i,1)
      }
    }
    for(let i=0; i<numHueSteps; i++){
      fill(calcCol(hueInner-i*hStep), 
           calcShift(sat),calcShift(bri*(1-(i/numHueSteps)*0.85)), 
           0.05*i/numHueSteps)
      beginShape()
      let v
      for(let j=0; j<this.n; j++){
        v={
          x:lerp(this.vertsOut[j].x,this.verts[j].x,i/numHueSteps),
          y:lerp(this.vertsOut[j].y,this.verts[j].y,i/numHueSteps)
        }
        vertex(v.x,v.y)
      }
      // this.verts.forEach(function(v){
      //   vertex(v.x, v.y)
      // })
      endShape(CLOSE)
    }
    pop()

  }
}

class Flash{
  constructor(cx,cy,a,r,s,hCol){
    this.cx=cx
    this.cy=cy
    this.a=a
    this.rot=random(-PI/500,PI/80)
    this.rotInc=1.003
    this.r=r
    this.s=s*0.45
    this.rInc=random(1.05,1.1)
    this.hCol=hCol
    this.ttlMax=floor(random(10,50))
    this.ttl=this.ttlMax
  }
  
  update(){
    this.r*=this.rInc
    this.a+=this.rot
    this.rot*=this.rotInc
    this.ttl--
    return this.ttl>0
  }
  
  show(s,b){
    push()
    // translate(this.cx,this.cy)
    rotate(this.a)
    let rel0=0.5*this.ttl/this.ttlMax
    // fill(this.hCol,s-40,b-40,(1-rel0))
    noStroke()
    noFill()
    for(let i=0; i<10; i++){
      // stroke(this.hCol,s,b,0.03)
      // strokeWeight(this.s*0.5*rel0)
      let rel1=1-i/10
      fill(calcCol(this.hCol),calcShift(s*(1-rel0)),calcShift(b*(1-rel0)),(1-rel1)*rel0)
      ellipse(this.r,0,this.s*(rel1))
    }
    // ellipse(this.r,0,this.s)
    pop()
  }
}


function PassShapes(){
  let pss=[]
  
  this.run=function(){
    if(random(100)<noise(frameCount*0.1)*4){
      pss.push(new PassShape(width*random(0.01,0.2),height*2,random(-PI/15,PI/15)))
    }
    for(let i=pss.length-1; i>=0; i--){
      if(pss[i].run()){
        pss[i].show()
      } else {
        pss.splice(i,1)
      }
    }
  }
}

function PassShape(w,h,a){
  let dir=random(10)<5?-1:1
  let move=createVector(-1*dir*random(0.05,0.15)*width,0)
  let pos=createVector(dir==1?width+w*10:-w*10,height/2)
  
  this.show=function(){
    push()
    translate(pos.x, pos.y)
    rotate(a)
    render(w,h,100,width*2)
    pop()
  }
  
  this.run=function(){
    pos.add(move)
    return (pos.x>(0-width*10))
  }
  
  function render(w,h,n,range){
    noStroke()
    // noFill()
    for(let i=0; i<n; i++){
      fill(0,0,0,0.025*(1-i/n))
      rectMode(CENTER)
      rect(0,0,w+range*(1-i/n),h)
    }
  }
}
