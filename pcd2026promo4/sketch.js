let f01;
let keyIsDownS=false
// let genuaryDay=01
// let genuaryPrompt="Perfect Loop"
let message1=" Who programmed this? Dark mode on!"
let message2="    audio + visuals handmade with tech"
let message3="       Roseberry Road Studios BA2 3DX"
let message4="         Sat 17 October 7-11pm "
let message5="            tinyurl.com/pcdbath26 "
let movers=[]
let num=250
let labels=[]
let scl400=0.6

// function preload(){
//   f01=loadFont("fixed_01.ttf")
// }

async function setup() {
  createCanvas(600, 600);
  f01=await loadFont("fixed_01.ttf")
  pcdLogo=await loadImage(`assets/pcdLogo400.png`)
  bsuLogo=await loadImage(`assets/bsuLogo.png`)
  cctLogo=await loadImage(`assets/cctLogo400.png`)
  polyLogo=await loadImage(`assets/polymathicLogo.png`) 
  rrsLogo=await loadImage(`assets/rrsLogo.png`) 
  textFont(f01)
  labels.push(new Label(message1,0.3, -PI/20, 60))
  labels.push(new Label(message2,0.4, -PI/20, 60))
  labels.push(new Label(message3,0.5, -PI/20, 60))
  labels.push(new Label(message4,0.6, -PI/20, 60))
  labels.push(new Label(message5,0.7, -PI/20, 60))
}


function draw() {
  background(20);
  //genuary code
  movers.forEach(function(mover){
    mover.run()
    mover.show()
  })
  for(let i=movers.length-1; i>=0; i--){
    if(movers[i].run()){
      movers[i].show()
    } else {
      movers.splice(i,1)
    }
  }
  if(movers.length==0){
    for(var i=0; i<num; i++){
      let a=i*TWO_PI/num
      movers.push(new Mover(width/2+cos(a)*width*0.4,width/2+sin(a)*width*0.4,
                      width/2+cos(a)*width*0.15,width/2+sin(a)*width*0.15,
                      5,i/num))
    }
  }
  labels.forEach(l=>{
    l.show();
    l.run(3);
  })
  imageMode(CENTER)
  push()
  translate(width*0.15,width*0.92)
  scale(scl400*0.3)
  image(pcdLogo,0,0)
  pop()
  push()
  translate(width*0.35,width*0.92)
  scale(scl400*0.3)
  image(cctLogo,0,0)
  pop()
  push()
  translate(width*0.5,width*0.92)
  scale(scl400*0.7)
  image(bsuLogo,0,0)
  pop()
  push()
  translate(width*0.65,width*0.92)
  scale(scl400*0.3)
  image(polyLogo,0,0)
  pop()
  push()
  translate(width*0.85,width*0.92)
  scale(scl400*0.3)
  image(rrsLogo,0,0)
  pop()
}
    

function Mover(sx,sy,ex,ey,s,delayRel){
  let moveCount=0
  let sv=createVector(sx,sy)
  let ev=createVector(ex,ey)
  let pos=sv.copy()
  let ttbMax=200
  let ttb=ttbMax
  let ttrMax=300
  let ttr=ttrMax
  let ttdMax=200
  let ttd=ttdMax
  let ttpmMax=200
  let ttpm=ttpmMax
  let isBorn=false
  let isRun=false
  let isDie=false
  let isPM=false
  let drift=createVector(0,0)
  let home=createVector(0,0)
  let diff=createVector(0,0)
  let vel=createVector(0,0)
  let acc=createVector(0,0)
  let strengthNom=0.125
  let homeNom=strengthNom*0.025
  let strength=0
  let strengthRel=0
  let trail=[]
  let trailMax=70
  let delayMax=floor(ttbMax*delayRel)
  let delay=delayMax
  let noiseStep=width/800000
  
  this.run=function(){
    moveCount++
    drift=p5.Vector.fromAngle(noise(pos.x*noiseStep,pos.y*noiseStep+moveCount/260)*TWO_PI*6)
    // drift.y=(noise(pos.x*noiseStep,pos.y*noiseStep+moveCount/5))
    checkState()
    acc.mult(0)
    if(isBorn){
      strengthRel=1-ttb/ttbMax
      strength=strengthRel*strengthNom
      acc.add(drift.mult(strength))
    }
    
    if(isRun){
      strengthRel=1
      strength=strengthRel*strengthNom
      acc.add(drift.mult(strength))
      
      strengthRel=(1-ttr/ttrMax)
      strength=strengthRel*homeNom
      diff=p5.Vector.sub(ev,pos)
      acc.add(diff.mult(strength))
    }
    if(isDie){
      strengthRel=ttd/ttdMax
      strength=strengthRel*strengthNom
      acc.add(drift.mult(strength))
      
      strengthRel=(1)
      strength=strengthRel*homeNom
      diff=p5.Vector.sub(ev,pos)
      acc.add(diff.mult(strength))
    }
    if(isPM){
      pos.add(p5.Vector.sub(sv,pos).mult(0.05))
    }
    vel.add(acc)
    vel.mult(0.65*ttd/ttdMax+0.3)
    pos.add(vel)
    trail.unshift({x:pos.x, y:pos.y})
    if(trail.length>trailMax){
       trail.pop()
     }
    return ttpm>0
  }
  
  function checkState(){
    if(delay>0){
      delay--
    } else {
      if(ttb>0){
        ttb--
        isBorn=true
        isRun=false
        isDie=false
        isPM=false
      } else {
        if(ttr>0){
          ttr--
          isBorn=false
          isRun=true
          isDie=false
          isPM=false
        } else {
          if(ttd>0){
            ttd--
            isBorn=false
            isRun=false
            isDie=true
            isPM=false
          } else {
            if(ttpm>0){
              ttpm--
              isBorn=false
              isRun=false
              isDie=false
              isPM=true
            }
          }
        }
      }
    }
  }
  
  this.show=function(){
    if(delay==0){
      noFill()
      stroke(255,150)
      strokeWeight(width*0.0025)
      strokeJoin(ROUND)
      beginShape()
      trail.forEach(function(t){
        vertex(t.x, t.y)
      })
      endShape()
      noStroke()
      noFill()
      ellipse(pos.x,pos.y,s)
    }
  }
}

function Label(prompt,y,a,delay){
  const chars=" ._ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-:<>/?!+abcdefghijklmnopqrstuvwxyz"
  const charsArray=Array.from(chars)
  const label=`${prompt}                                `
  let labelNowCharVals=Array.from(label,x=>0)
  let labelLen=labelNowCharVals.length
  let labelTargetCharVals=Array.from(label,x=>charsArray.indexOf(x))
  console.log(labelNowCharVals)
  console.log(labelTargetCharVals)
  textSize(20)
  let tw=textWidth(label)
  let ts=width/32//20*width/tw
  let formedLabel=""
  let isDone=false
  let isBack=false
  let count=1;
  let wait=105
  let fadeMax=30;
  let fade=fadeMax
  let fadeIn=0
  
  this.run=function(interval){
    let doneCheck=true
    if(!isDone && count%interval==0){
      formedLabel=""
      for(let i=0; i<labelNowCharVals.length; i++){
        if(count>(i)*interval && labelNowCharVals[i]<labelTargetCharVals[i]){
          doneCheck=false
          labelNowCharVals[i]++
        }
        formedLabel+=charsArray[labelNowCharVals[i]]
        // console.log(formedLabel)
      }
      if(doneCheck){
        wait--;
        isDone=wait<=0
      }
      // isDone=doneCheck
      if(isDone){
        count=1
      }
    }
    if(isDone && !isBack && count%interval==0){
      formedLabel=""
      for(let i=0; i<labelNowCharVals.length; i++){
        if(count>(i)*interval && labelNowCharVals[i]>0){
          doneCheck=false
          labelNowCharVals[i]--
        }
        formedLabel+=charsArray[labelNowCharVals[i]]
        // console.log(formedLabel)
      }
      if(doneCheck){
        fade--;
        isBack=fade<=0
      }
      // isBack=doneCheck
    }
    
    if(delay>0){
      delay--
    } else if(!isBack && fadeIn<fadeMax){
      fadeIn++
    } else {  
      count++
    }
    
    // console.log(count, isDone, isBack)
  }
  
  this.show=function(){
    // if(!isBack){
    //   push();
    //   translate(width/2,y*height);
    //   rotate(a);
    //   translate(-width*0.5,0);
    //   fill(255,180*(min(fade,fadeIn))/fadeMax);
    //   noStroke();
    //   rect(0,-ts*1.3,width,ts*2)
    //   fill(0,180*(min(fade,fadeIn))/fadeMax)
    //   textSize(ts)
    //   text(formedLabel,0,0)
    //   pop();
    // }
    if(!isBack){
      push();
      translate(width/2,y*height);
      rotate(a);
      translate(-width*0.5,0);
      fill(0,180*(min(fade,fadeIn))/fadeMax)
      noStroke();
      rect(0,-ts*1.3,width,ts*2)
      fill(255,180*(min(fade,fadeIn))/fadeMax);
      textSize(ts)
      text(formedLabel,0,0)
      pop();
    }
  };
}