//skins related variables and data
let skinsData=[
  {
    name:'Spiral of Shapes',
    className:'SpiralOfNestedShapes',
    params:{}
  },
  {
    name:'skin 1',
    className:'SpiralOfCaptures',
    params:{}
  },
  {
    name:'skin 2',
    className:'RingOfCaptures',
    params:{}
  },
  {
    name:'skin 3',
    className:'AudioVisAngel',
    params:{}
  }
  // ,{
  //   name:'skin 1',
  //   params:{}
  // },{
  //   name:'skin 2',
  //   params:{}
  // },
]
let skins=[]
let currentSkin=0
let prevSkin=0
let numSkins=skinsData.length

//midi related variables
let myInput
let controlData={
  pots:[
    0,0,0,0,0,0,0,0
  ],
  pads:{
    lastPad: -1,
    lastVel:0
  }
}
const potsCode=176
const padsCode=185
const noteCode=153

//central pool of pot values
let rels=[0,0,0,0,0,0,0,0]


//webMidi setup and state capture
WebMidi
  .enable()
  .then(onEnabled)
  .catch(err => alert(err));

function onEnabled() {
  WebMidi.inputs.forEach(input => console.log(input.name));
   
  // myInput = WebMidi.getInputByName("LPD8 mk2");
  // myInput.addListener("noteon", e => {
  WebMidi.inputs[0].addListener("noteon", e => {
    // console.log(e.data);
    // controlData.lastPad=
    if(e.data[0]==noteCode){
      controlData.pads.lastPad=e.data[1]-36
      controlData.pads.lastVel=e.data[2]
    }
    padHit(controlData.pads.lastPad)
    // console.log(controlData.pads)
  })
  
  WebMidi.inputs[0].addListener("controlchange", e => {
    // console.log(e.data[0], e.data[1],e.data[2]);
    if(e.data[0]==potsCode){
      controlData.pots[e.data[1]-70]=e.data[2]
      potTurned(e.data[1]-70,e.data[2])
    } else if(e.data[0]==padsCode){
      controlData.pads.lastPad=e.data[1]-12
      controlData.pads.lastVel=e.data[2]
      padHit(controlData.pads.lastPad)
    }
    // controlData.pots[e.data[1]-70]=e.data[2]
    // console.log(controlData.pads)
  });
} 

function padHit(n){
  console.log('pad hit:'+n+" = "+(n+4)%8)
  if(n>=4){
    changeSkin((n+4)%8)
  } else {
    skins[currentSkin].controlPads(n)
  }
}

function potTurned(n,val){
  console.log('pot '+n+' turned to '+val)
  skins[currentSkin].controlPots(n,val)
  rels[n]=val
}

//variables for captures
let capture
let cw,ch
let videoReady=false
let vidWidthNom=320
let vidHeightCalc=1
let vw,vh
let masterMask
let userStarted=false

function buildMasterMask(w,h,r,n){
  let buf=createGraphics(w,h)
  buf.noStroke()
  for(let i=0; i<n; i++){
    buf.fill(255,(5+i)*50/n)
    buf.ellipse(w/2, h/2, lerp(h,r*2,i/n)) //lerp(w,r*2,i/n), lerp(h,r*2,i/n)
  }
  return buf.get()
}

function preload(){
  // skinsData.forEach(function(sd){
  //   // let newSkin=new Skin(sd.name, sd.params)
  //   let newSkin=new skinClasses[sd.className](sd.name, sd.params)
  //   newSkin.preload()
  //   skins.push(newSkin)
  // })
  let newSkin=new skinClasses[skinsData[0].className](skinsData[0].name, skinsData[0].params)
    newSkin.preload()
    skins.push(newSkin)
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  //initialise capture and skins that need it
  capture=createCapture(VIDEO,{ flipped:true }, function(){
    cw=capture.width
    ch=capture.height
    console.log(cw,ch)
    vidHeightCalc=vidWidthNom*ch/cw
    vw=vidWidthNom
    vh=vidHeightCalc
    console.log(vw,vh)
    capture.size(vw,vh);
    masterMask=buildMasterMask(vw/2,vh/2,vh*0.1/2,50)
    videoReady=true
    let newSkin2=new skinClasses.SpiralOfCaptures("SpiralOfCaptures",{capture: capture, masterMask: masterMask}) 
    newSkin2.preload()
    skins.push(newSkin2)
    let newSkin=new skinClasses.RingOfCaptures("RingOfCaptures",{capture: capture, masterMask: masterMask}) 
    newSkin.preload()
    skins.push(newSkin)
    let newSkin3=new skinClasses.AudioVisAngel("AudioVisAngel",{}) 
    newSkin3.preload()
    skins.push(newSkin3)
    // runner.start()
  });
  
  // skins.forEach(function(skin){
  //   skin.init()
  // })
  // skins[currentSkin].start()
}

function draw() {
  blendMode(BLEND)
  background(0);
  if(userStarted){
    skins[currentSkin].run(rels)
  } else {
    push()
    translate(width/2, height/2)
    rotate(frameCount/100)
    textSize(height*0.05)
    textFont('arial')
    fill(255)
    stroke(255,0,0)
    strokeWeight(4)
    textAlign(CENTER, CENTER)
    text("click to allow audio",0,0)
    pop()
  }
}

function mousePressed(){
  if(!userStarted){
    userStartAudio()
    userStarted=true
    initialiseAll()
  }
}

function initialiseAll(){
  skins.forEach(function(skin){
    skin.init()
  })
  skins[currentSkin].start()
}

function changeSkin(skinNum){
  if(skinNum<numSkins){
    if(skinNum!==currentSkin){
      console.log('switching from: '+currentSkin+' to '+skinNum)
      skins[currentSkin].stop()
      currentSkin=skinNum
      skins[currentSkin].start()
      skins[currentSkin].init()
    } else {
      console.log('no change')
    }
  } else {
    console.log('no such skin: '+skinNum)
  }
}

function Skin(name, params){
  this.name=name
  this.params=params

  this.preload=function (){
    console.log('preloading '+this.name)
  }

  this.controlPads=function(n){
    console.log('>>>> ! '+n)
  }

  this.controlPots=function(n,val){
    console.log('>>>> '+n+":"+val)
  }

  this.init=function(){
    console.log('initialising '+this.name)
  }

  this.start=function(){
    console.log('starting '+this.name)
  }

  this.run=function(){
    console.log('running '+this.name)
  }

  this.stop=function(){
    console.log('stopping '+this.name)
  }
}

 //runner functions
 let skinClasses={
  SpiralOfNestedShapes: function(name, params){
    this.name=name
    this.params=params

    let shapes=[]
    let angles=8
    let nextA=0
    let aStep
    let rels=[64,64,64,64]

    this.preload=function(){
      console.log('preloading '+this.name)
    }

    this.init=function(){
      console.log('initialising '+this.name)
    }

    this.start=function(){
      console.log('starting '+this.name)
      shapes=[]
    }

    this.run=function(rels){
      if(frameCount%2==1){
        shapes.push(new shapeNest(width/2, height/2, nextA, height*0.05))
        aStep=map(rels[1],0,127,-PI/angles,PI/angles)

        nextA+=aStep
      }
      for(let i=shapes.length-1; i>=0; i--){
        if(shapes[i].run(rels)){
          shapes[i].show()
        } else {
          shapes.splice(i,1)
        }
      }
    }

    this.stop=function(){
      console.log('stopping '+this.name)
    }

    this.controlPads=function(n){
      console.log('>>>> ! '+n)
      if(n==0){
        shapes=[]
      }
    }

    this.controlPots=function(n,val){
      console.log('>>>> '+n+":"+val)
      if(n<4){
        rels[n]=val
      }
    }

    class shapeNest{

      constructor(cx,cy,a,r){
        this.cx=cx
        this.cy=cy
        this.a=a
        this.aDrift=PI/100
        this.adGrow=0.99
        this.r=r
        this.ttlMax=400
        this.ttl=this.ttlMax
        this.rDrift=height*0.0015
        this.rdGrow=1.0015
        this.h=height*0.1//this.img.height/2
        this.rotA=0
        this.rotRot=PI/200
        this.cornersA=0
        this.cornersRot=PI/100
        this.cornersNow=1
        this.sw=1
        this.alph=255
        this.numShapes=3
      }

      show(){
        push()
        translate(this.cx,this.cy)
        rotate(this.a)
        translate(0,this.r)
        scale(this.ttl/this.ttlMax)
        // image(this.img,0,this.r)
        push()
        translate(0,this.r)
        rotate(this.rotA)
        rectMode(CENTER)
        noFill()
        stroke(255,0,0,this.alph)
        strokeWeight(this.sw)
        let n=this.numShapes
        for(let i=0; i<n; i++){
          rect(0,0,this.h*(i+1)/n,this.h*(i+1)/n,this.h*0.5*(i+1)/n*this.cornersNow)
        }
        // rect(0,0,this.h,this.h,this.h*0.5*this.cornersNow)
        // rect(0,0,this.h*0.67,this.h*0.67,this.h*0.33*this.cornersNow)
        // rect(0,0,this.h*0.33,this.h*0.33,this.h*0.167*this.cornersNow)
        pop()
        pop()
      }

      run(rels){
        this.sw=map(rels[2],0,127,1,15)
        this.alph=map(rels[2],0,127,255,90)
        this.numShapes=map(rels[3],0,127,1,9)
        this.rotA+=this.rotRot
        this.cornersNow=sin(this.cornersA-PI/2)*0.49+0.5
        this.cornersA+=this.cornersRot
        this.r+=this.rDrift
        this.rDrift*=this.rdGrow
        this.a+=this.aDrift
        this.aDrift=map(rels[0],0,127,-PI/200,PI/200)
        // this.aDrift*=this.adGrow
        this.ttl--
        return this.ttl>0
      }
    }
  },
  SpiralOfCaptures: function(name, params){
    this.name=name
    this.params=params

    let maskImages=[]
    let angles=8
    let nextA=0
    let aStep
    let oneImage=false
    let captureRelSize=0.03

    let colShift=0
    
    let rels=[64,64,64,64]
    

    this.preload=function(){
      console.log('preloading '+this.name)
    }

    this.init=function(){
      console.log('initialising '+this.name)
      aStep=TWO_PI/angles
    }

    this.start=function(){
      console.log('starting '+this.name)
      maskImages=[]
    }

    this.run=function(rels){
      blendMode(DIFFERENCE)
      processed=maskImage(this.params.capture, this.params.masterMask)
      // let processed
      imageMode(CENTER)
      if(frameCount%3==1 && !oneImage){
        this.addOne()
        // maskImages.push(new MaskImage(processed,width/2, height/2, nextA, height*0.03))
        // aStep=map(mouseY,0,height,-PI/angles,PI/angles)
        // aStep=map(rels[1],0,127,-PI/angles,PI/angles)
        // nextA+=aStep
      }
      colShift=(colShift+rels[3]/10)%255
      // captureRelSize=map(rels[4],0,127,0.01,0.2)
      for(let i=maskImages.length-1; i>=0; i--){
        if(maskImages[i].run(rels)){
          maskImages[i].show()
        } else {
          maskImages.splice(i,1)
        }
      }
    }

    this.addOne=function(){
      let processed=maskImage(this.params.capture, this.params.masterMask)
      maskImages.push(new MaskImage(processed,width/2, height/2, nextA, height*captureRelSize))
      aStep=map(rels[1],0,127,-PI/angles,PI/angles)
      nextA+=aStep
    }

    this.stop=function(){
      console.log('stopping '+this.name)
    }

    this.controlPads=function(n){
      console.log('>>>> ! '+n)
      if(n==0){
        maskImages=[]
        oneImage=false
      } else if(n==1){
        rels[3]=0
        colShift=0
      } else if(n==2){
        oneImage=true
        this.addOne()
      }
    }

    this.controlPots=function(n,val){
      console.log('>>>> '+n+":"+val)
      if(n<4){
        rels[n]=val
      }
    }
    
    function maskImage(source,masker){
      let mImage=createImage(source.width, source.height)
      mImage.loadPixels()
      source.loadPixels()
      masker.loadPixels()
      // console.log(mImage.pixels.length, source.pixels.length, masker.pixels.length)
      let offset
      let r,g,b,a,shade
      let maskA
      for(let j=0; j<source.height; j++){
        for(let i=0; i<source.width; i++){
          offset=(j*source.width+i)*4
          r=source.pixels[offset+0]
          g=source.pixels[offset+1]
          b=source.pixels[offset+2]
          shade=pow((r+g+b)/(3*255),1) //get light value 0-1
          // a=mImage.pixels[offset+3]
          maskA=masker.pixels[offset+3]
          mImage.pixels[offset+0]=(r+colShift)%255
          mImage.pixels[offset+1]=(g+colShift)%255
          mImage.pixels[offset+2]=(b+colShift)%255
          mImage.pixels[offset+3]=maskA*shade
        }
      }
      mImage.updatePixels()
      return mImage
    }

    class MaskImage{
  
      constructor(img,cx,cy,a,r){
        this.img=img
        this.cx=cx
        this.cy=cy
        this.a=a
        this.aDrift=PI/100
        this.adGrow=0.99
        this.r=r
        this.ttlMax=200
        this.ttl=this.ttlMax
        this.rDrift=height*0.0015
        this.rdGrow=1.0015
        this.dispScale=1
        // this.colShift=0
      }

      show(){
        push()
        translate(this.cx,this.cy)
        rotate(this.a)
        translate(0,this.r)
        scale(this.dispScale*this.ttl/this.ttlMax)
        image(this.img,0,this.r)
        pop()
      }

      run(rels){
        this.r+=this.rDrift*map(rels[2],0,127,0.05,1.3)
        this.rDrift*=this.rdGrow
        this.a+=this.aDrift
        this.dispScale=map(rels[4],0,127,0.1,5)
        // this.aDrift=map(mouseX,0,width,-PI/200,PI/200)
        this.aDrift=map(rels[0],0,127,-PI/200,PI/200)
        // this.aDrift*=this.adGrow
        this.ttl--
        return this.ttl>0
      }
    }
    
  },
  RingOfCaptures: function(name, params){
    this.name=name
    this.params=params

    let maskImages=[]
    let angles=8
    let nextA=0
    let aStep

    let buffer=[]
    let bufferMaxNom=16
    let bufferMaxLen=bufferMaxNom
    let scl=1
    let rDisp=1
    let interval=1
    
    let colShift=0
    
    let rels=[64,64,64,64]
    rels[3]=0 //set col shift to nothing
    

    this.preload=function(){
      console.log('preloading '+this.name)
    }

    this.init=function(){
      console.log('initialising '+this.name)
      aStep=TWO_PI/angles
    }

    this.start=function(){
      console.log('starting '+this.name)
      maskImages=[]
    }

    this.run=function(rels){
      blendMode(DIFFERENCE)
      rDisp=map(rels[2],0,127,0.4,1.6)
      scl=map(rels[1],0,127,0.25,2)
      bufferMaxLen=floor(map(rels[0],0,127,0.25,3)*bufferMaxNom)
      let processed
      imageMode(CENTER)
      interval=floor(map(rels[4],0,127,6,1))+1
      if(frameCount%interval==1){
        processed=maskImage(this.params.capture, this.params.masterMask)
        buffer.unshift(processed)
        if(buffer.length>bufferMaxLen){
          buffer.pop()
        }
      }
      push()
      translate(width/2, height/2)
      scale(height/600)
      let effLen=min(buffer.length,bufferMaxLen)
      for(let i=0; i<effLen; i++){
        push()
        rotate(i*TWO_PI/bufferMaxLen)
        translate(0,rDisp*height*0.25)
        scale(scl)
        image(buffer[i],0,0)
        
        pop()
      }
      pop()
      // if(frameCount%5==1){
      //   processed=maskImage(this.params.capture, this.params.masterMask)
      //   maskImages.push(new MaskImage(processed,width/2, height/2, nextA, height*0.03))
      //   // aStep=map(mouseY,0,height,-PI/angles,PI/angles)
      //   aStep=map(rels[1],0,127,-PI/angles,PI/angles)
      //   nextA+=aStep
      // }
      colShift=(colShift+rels[3]/50)%255
      // for(let i=maskImages.length-1; i>=0; i--){
      //   if(maskImages[i].run(rels)){
      //     maskImages[i].show()
      //   } else {
      //     maskImages.splice(i,1)
      //   }
      // }
    }

    this.stop=function(){
      console.log('stopping '+this.name)
    }

    this.controlPads=function(n){
      console.log('>>>> ! '+n)
      if(n==0){
        buffer=[]
      } else if(n==1){
        rels[3]=0
        colShift=0
      }
    }

    this.controlPots=function(n,val){
      console.log('>>>> '+n+":"+val)
      if(n<5){
        rels[n]=val
      }
    }
    
    function maskImage(source,masker){
      let mImage=createImage(source.width, source.height)
      mImage.loadPixels()
      source.loadPixels()
      masker.loadPixels()
      // console.log(mImage.pixels.length, source.pixels.length, masker.pixels.length)
      let offset
      let r,g,b,a,shade
      let maskA
      for(let j=0; j<source.height; j++){
        for(let i=0; i<source.width; i++){
          offset=(j*source.width+i)*4
          r=source.pixels[offset+0]
          g=source.pixels[offset+1]
          b=source.pixels[offset+2]
          shade=pow((r+g+b)/(3*255),1) //get light value 0-1
          // a=mImage.pixels[offset+3]
          maskA=masker.pixels[offset+3]
          mImage.pixels[offset+0]=(r+colShift)%255
          mImage.pixels[offset+1]=(g+colShift*1.5)%255
          mImage.pixels[offset+2]=(b+colShift*2.1)%255
          mImage.pixels[offset+3]=maskA*shade
        }
      }
      mImage.updatePixels()
      return mImage
    }

    class MaskImage{
  
      constructor(img,cx,cy,a,r){
        this.img=img
        this.cx=cx
        this.cy=cy
        this.a=a
        this.aDrift=PI/100
        this.adGrow=0.99
        this.r=r
        this.rNom=r
        this.ttlMax=400
        this.ttl=this.ttlMax
        this.rDrift=height*0.0015
        this.rdGrow=1.0015
        this.scl=1
        // this.colShift=0
      }

      show(){
        push()
        translate(this.cx,this.cy)
        rotate(this.a)
        translate(0,this.r)
        scale(this.scl*this.ttl/this.ttlMax)
        image(this.img,0,this.r)
        pop()
      }

      run(rels){
        this.r=this.rNom*map(rels[2],0,127,0.4,1.6)
        this.scl=map(rels[1],0,127,0.25,2)
        // this.rDrift*=this.rdGrow
        // this.a+=this.aDrift
        // this.aDrift=map(mouseX,0,width,-PI/200,PI/200)
        // this.aDrift=map(rels[0],0,127,-PI/200,PI/200)
        // this.aDrift*=this.adGrow
        this.ttl--
        return this.ttl>0
      }
    }
    
  },
  AudioVisAngel: function(name, params){
    this.name=name
    this.params=params

    let mic;

    let bins=128
    let binSize=1
    let hist=[]
    let diminish=0.97//0.97//0.94//0.75// 2
    let relHeight=0.5
    let effHeight
    let pls
    let invert=false
    let started=false
    let mainA=0
    let mainRot=0
    let mainEffA=0
    // let relHeight=0.5
    let effH=height*0.5
    let period=1
    let colMode=0
    let colModes=4
    let sw=1
    let relDepth=1
    let boostHeight=1
    let boostMax=10
    let boostDecay=50

    let rels=[64,64,64,64,64,64,64,64]
    // rels[3]=0 //set col shift to nothing
    
    this.preload=function(){
      console.log('preloading '+this.name)
    }

    this.init=function(){
      console.log('initialising '+this.name)
      effHeight=height*relHeight
      pls=new Peaklines()
      textFont('arial')
      mainRot=PI/100
    }

    this.start=function(){
      console.log('starting '+this.name)
      mic = new p5.AudioIn();
      mic.start();
      fft = new p5.FFT();
      fft.setInput(mic)
    }

    this.run=function(rels){
      boostHeight+=(1-boostHeight)/boostDecay
      let relDepthNom=map(rels[4],0,127,0.5,5)
      relDepth=relDepthNom*boostHeight
      sw=map(rels[3],0,127,0.3,5)
      bins=floor(map(rels[1],0,127,16,200))
      diminish=map(rels[2],0,127,0.75,0.98)//0.97
      if(mainA>0){
        mainA-=mainRot
      } else {
        mainA=0
      }
      effH=height*(0.8*rels[0]/127+0.1)
      // mainEffA=sin(cos(mainA%TWO_PI*2)*PI)
      push()
      translate(width/2, effH)
      rotate(mainA)
      translate(-width/2, -height/2)
      // mainEffA=mainA%TWO_PI<HALF_PI?cos(mainA%TWO_PI*2)*PI:0
      // mainA+=mainRot
      if(frameCount%period==0){
        hist.unshift(addFromFFT())
      }
      if(hist.length>bins){
        hist.pop()
      }
      let verts=displayHist()
      if(frameCount%1==0){
        pls.addPl(new Peakline(verts))
      }
      // pls.run(invert)
    }

    this.stop=function(){
      console.log('stopping '+this.name)
    }

    this.controlPads=function(n){
      console.log('>>>> ! '+n)
      if(n==0){
        mainA=TWO_PI
      } else if(n==1){
        colMode=(colMode+1)%colModes
      }  else if(n==2){
        boostHeight=boostMax
      }
    }

    this.controlPots=function(n,val){
      console.log('>>>> '+n+":"+val)
      if(n<8){
        rels[n]=val
      }
    }

    function addFromFFT(){
      console.log(relHeight*height)
      let spectrum = fft.analyze(mic);
      binSize=floor(spectrum.length/bins)
      let histVals=[]
      for (let i = 0; i< bins; i++){
        let x = 0//map(i, 0, bins, 0, width);
        for(let j=0; j<binSize; j++){
    
        }
        let val=spectrum[i*binSize]/255
        let effVal=pow(val,2)*2
        let h = -effHeight + map(effVal, 0, 1, height/2, 0);
        histVals.push(h)
      }
      let valsCopy=[...histVals]
      return valsCopy
    }

    function displayHist(){
      noStroke()
      let step=width/bins
      let eStep=step*2
      let x=0;
      push()
      translate(width/2,0)
      // scale(1,relDepth)
      let rel=0.5
      let verts=[]
      strokeJoin(ROUND)
      for(let i=0; i<hist.length; i++){
        // let x=map(i, 0, bins, 0, width);
        rel=0.7+(hist[i][0]/height)//0.75-0.25*
        verts.push({x:x, y:1.05*hist[i][0]/2})
        let decay=1-i/hist.length
        for(let j=0; j<binSize-1; j++){
          let h = hist[i][j]
          let shade1,shade0 
          let invDir=invert?-1:1
          if(invert){
            shade0=0//100-100*(j/binSize)
            shade1=200
          } else {
            shade0=200//100+100*(j/binSize)
            shade1=0
          }
          // fill(j%2==1?shade1:shade0)
          noFill()
          stroke(j%2==1?shade1:shade0)
          strokeWeight(sw*(1-i/hist.length)*(1-j/binSize))
          noStroke()
          let tone=180
          if(colMode==0){
            if(j%3==2){
              fill(255,255,0)
              // stroke(200,0,0)
            } else if(j%3==1){
              fill(0,255,255)
              // stroke(160)
            } else {
              fill(255,0,255)
              // stroke(255)
            }
          } else if(colMode==1){
            if(j%3==2){
              stroke(200,0,0)
            } else if(j%3==1){
              stroke(160)
            } else {
              stroke(255)
            }
          } else if(colMode==2){
            if(j%2==1){
              fill(255)
            } else {
              fill(0)
            }
          }else if(colMode==3){
            colorMode(HSB)
            stroke((1000*j/binSize)%360,80,80)
          }
          makeShape(x+eStep/2-eStep*rel/2, height/2,eStep*rel,relDepth*decay*h/2)
          makeShape(x+eStep/2-eStep*rel/2, height/2,eStep*rel,-relDepth*decay*h/2)
          push()
          scale(-1,1)
          makeShape(x+eStep/2-eStep*rel/2, height/2,eStep*rel,relDepth*decay*h/2)
          makeShape(x+eStep/2-eStep*rel/2, height/2,eStep*rel,-relDepth*decay*h/2)
          colorMode(RGB)
          pop()
          
        }
        x+=eStep
        eStep*=diminish
      }
      pop()
      return verts
    }

    function makeShape(x,y,w,h){
      let rel1=0.01
      let rel2=0.99
      rectMode(CORNER)
      // rect(x,y,w,h*rel1)
      // triangle(x,y+h*rel1,x+w,y+h*rel1,x+w/2,y+h)
      beginShape()
      vertex(x,y+h*rel1)
      vertex(x+w/2,y+h)
      vertex(x+w,y+h*rel1)
      endShape()
    }
    
    function Peaklines(){
      let pls=[]
      
      this.addPl=function(pl){
        pls.push(pl)
      }
      
      this.run=function(invert){
        for(let i=pls.length-1; i>=0; i--){
          if(pls[i].run()){
            pls[i].show(invert)
          } else {
            pls.splice(i,1)
          }
        }
      }
    }
    
    class Peakline{
      constructor(verts){
        this.verts=verts
        let base=random(6)
        // for(let i=0; i<128; i++){
        //   this.verts[i]={x:i, y:base*50}
        // }
        this.ttlMax=30
        this.ttl=this.ttlMax
        this.drift=-0.5
        this.driftMult=1.01
        this.driftMult2=1.05
      }
      
      addVert(x,y){
        this.verts.push({x:x, y:y})
      }
      
      run(){
        this.ttl--
        this.verts.forEach(v=>{
          v.y*=this.driftMult
          v.y+=this.drift
          // v.y*=0.5
        })
        this.drift*=this.driftMult2
        return this.ttl>0
      }
      
      show(invert){
        push()
        stroke(invert?0:255,200*this.ttl/this.ttlMax)
        strokeWeight(0.5)
        noFill()
        translate(width/2,height/2)
        beginShape()
        this.verts.forEach(v=>{
          vertex(v.x, v.y)
        })
        endShape()
        push()
        rotate(PI)
        beginShape()
        this.verts.forEach(v=>{
          vertex(v.x, v.y)
        })
        endShape()
        pop()
        push()
        scale(-1,1)
        beginShape()
        this.verts.forEach(v=>{
          vertex(v.x, v.y)
        })
        endShape()
        push()
        rotate(PI)
        beginShape()
        this.verts.forEach(v=>{
          vertex(v.x, v.y)
        })
        endShape()
        pop()
        pop()
        
        pop()
      }
    }
    
  }
}

