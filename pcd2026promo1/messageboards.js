class GenuaryTitles{
  constructor(messages1,messages2,messages3, messages4,time){
    this.finished=false
    this.time=time
    this.ttl=time
    // this.tt2=tt2
    this.sfbs=[]
    // this.sfbs[0]=new SplitFlapBoard(0, width*0.0,height*0.44,-0.25,width*1,32)
    // this.sfbs[1]=new SplitFlapBoard(0, width*0.015,height*0.48,-0.25, width*1,32)
    this.sfbs[0]=new SplitFlapBoard(0, -width*1/64,height*0.83,-0,width*1.025,32)
    this.sfbs[0].setMessages(messages1)
    this.sfbs[1]=new SplitFlapBoard(0, -width*1/64,height*0.87,-0, width*1.025,32)
    this.sfbs[1].setMessages(messages2)
    this.sfbs[2]=new SplitFlapBoard(0, -width*1/64,height*0.91,-0, width*1.025,32)
    this.sfbs[2].setMessages(messages3)
    this.sfbs[3]=new SplitFlapBoard(0, -width*1/64,height*0.95,-0, width*1.025,32)
    this.sfbs[3].setMessages(messages4)
  }
  
  run(){
    if(this.ttl>0){
      if(this.ttl==1){
        this.sfbs.forEach(sfb=>sfb.nextMessage())
      }
      this.ttl--
    } else {
      this.ttl=this.time
    }
    if(!this.finished){
      this.sfbs.forEach(sfb=>sfb.run())
    }
  }
}

class SplitFlapBoard{
  constructor(x,xOff,y,a,w,n){
    this.x=x
    this.xOff=xOff
    this.y=y
    this.a=a
    this.w=w
    this.flapCharStarter=":->()#*&@.,?!/0123456789abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    this.flapChars=this.flapCharStarter.split('')
    this.messageStarter=""
    this.messages=[]
    this.currentMessage=0
    this.messageChars=this.messageStarter.split('')
    this.flapImages=[]//{}
    // let flapSize={w:20,h:30}
    this.flaps=[]
    this.numFlaps=n-1
    // this.flapSize={w:20,h:30}
    this.flapSize={w:w/n, h:1.5*w/n}
    this.flapChars.forEach((fc,i)=>{
      let nextImage=new FlapImage(this.flapSize.w*0.95, this.flapSize.h,fc)
      this.flapImages[fc]=nextImage
      this.flapImages[fc].render()
    })
    this.flapImages['blank']=new FlapImage(this.flapSize.w*0.95, this.flapSize.h," ")
    this.flapImages['blank'].render()
    for(let i=0; i<n-1; i++){
      // this.flaps.push(new Flap(0+(i+1)*this.flapSize.w*1,0,this.flapSize.w*0.95, this.flapImages,i*5))
      this.flaps.push(new Flap(0+(i+1)*this.flapSize.w*1,0,this.flapSize.w*0.99, this.flapImages,i*5))
      this.flaps[i].setChar(this.messageChars[i]||" ")
    }
  }
  
  setMessages(messages){
    this.messages=messages
    this.currentMessage=-1
    this.nextMessage()
  }
  
  run(){
    push()
    translate(this.x+this.xOff, this.y)
    rotate(this.a)
    translate(-this.x, 0)
    this.flaps.forEach(function(flap){
      flap.show()
      flap.run()
    })
    pop()
  }
  
  nextMessage(){
    this.currentMessage=(this.currentMessage+1)%this.messages.length
    this.messageStarter=this.messages[this.currentMessage]
    this.messageChars=this.messageStarter.split('')
    for(let i=0; i<this.numFlaps; i++){
      this.flaps[i].setChar(this.messageChars[i]||" ")
      // console.log()
    }
  }
}

class FlapImage{
  constructor(w,h,ch){
    this.w=w
    this.h=h
    this.ch=ch
    this.bufTop=createGraphics(w,h/2)
    this.bufBottom=createGraphics(w,h/2)
    this.top=createImage(10,10)
    this.bot=createImage(10,10)
    this.textRel=1.4
  }
  
  render(){
    this.bufTop.noStroke()
    this.bufTop.fill(255)
    this.bufTop.rectMode(CENTER)
    // this.bufTop.rect(this.w/2,this.h/2,this.w*0.9, this.h)
    this.bufTop.fill(255,220,0)//(0)
    // this.bufTop.fill(0)//(0)
    this.bufTop.textSize(this.w*this.textRel)
    this.bufTop.textAlign(CENTER, CENTER)
    this.bufTop.textFont('monospace')
    this.bufTop.text(this.ch,this.w/2,this.h/2)
    
    this.bufBottom.noStroke()
    this.bufBottom.fill(255)
    this.bufBottom.rectMode(CENTER)
    // this.bufBottom.rect(this.w/2,this.h/2,this.w*0.9, this.h)
    this.bufBottom.fill(255,220,0)//(0)fill(0)
    // this.bufBottom.fill(0)//(0)fill(0)
    this.bufBottom.noStroke()
    this.bufBottom.textSize(this.w*this.textRel)
    this.bufBottom.textAlign(CENTER, CENTER)
    this.bufBottom.textFont('monospace')
    this.bufBottom.text(this.ch,this.w/2,0)
    // this.buf.fill(255,0,0)
    // this.buf.ellipse(this.w/2,this.h/4,this.h/4)
    this.top=this.bufTop.get()
    this.bot=this.bufBottom.get()
  }
  
  showTop(x,y){
    imageMode(CORNER)
    image(this.top,x-this.w/2,y-this.h/2)
  }
  
  showBottom(x,y){
    imageMode(CORNER)
    image(this.bot,x-this.w/2,y)
  }
  
}

class Flap{
  constructor(x,y,s,flapImages,tts){
    this.ttsMax=tts
    this.tts=this.ttsMax
    this.x=x
    this.y=y
    this.s=s
    this.target=3
    this.targetChar="blank"
    this.flapImages=flapImages
    this.imageIndex=Object.keys(flapImages)
    this.current=-1
    this.currentChar="blank"
    this.prevChar="blank"
    this.currentImage=this.flapImages[this.currentChar]
    this.prevImage=this.flapImages[this.prevChar]
    this.displaying=-1
    this.fallSpeedNom=3
    this.fallSpeed=this.fallSpeedNom
    this.fallSlow=random(0.985,0.99)
    // this.fallSlow=random(0.989,0.993)
    // this.fallSlow=random(0.9975,0.9985)
  }
  
  setChar(ch){
    this.targetChar=ch
    this.fallSpeed=this.fallSpeedNom
    this.tts=this.ttsMax
    
    // this.
  }
  
  getNext(){
    if(this.targetChar!=this.currentChar){
      this.prevChar=this.currentChar
      this.prevImage=this.flapImages[this.prevChar]
      this.current=(this.current+1)%this.imageIndex.length
      this.currentChar=this.imageIndex[this.current]
      this.currentImage=this.flapImages[this.currentChar]
    }
  }
  
  run(){
    if(this.tts>0){
      this.tts--
    } else {
      if(this.displaying<1){
        if(this.displaying+this.fallSpeed<1){
          this.displaying+=this.fallSpeed
        } else {
          this.displaying=1
        }
        if(this.fallSpeed>0.15){
          this.fallSpeed*=this.fallSlow
        }
      } else {
        // this.displaying=1
        if(this.targetChar!=this.currentChar){
          this.displaying=-1
          this.getNext()
        }

      }
    }
  }
  
  show(){
    let offset=0.01
    colorMode(RGB)
    fill(40)
    // fill(200,180,0)
    // noFill()
    noStroke()
    push()
    translate(this.x,this.y)
    rectMode(CORNER)
    rect(-this.s/2,-this.s*(1+offset),this.s,this.s,this.s*0.1,this.s*0.1,0,0)
    rect(-this.s/2,this.s*offset,this.s,this.s,0,0,this.s*0.1,this.s*0.1)
    this.currentImage.showTop(0,-this.s*0.025)
    this.prevImage.showBottom(0,this.s*0.025)
    push()
    fill(40+(1-abs(this.displaying))*120)
    // fill(200+(1-abs(this.displaying))*50,180+(1-abs(this.displaying))*50,0)
    if(this.displaying<0){
      scale(1,0-this.displaying)
      rect(-this.s/2,-this.s*(1+offset),this.s,this.s,this.s*0.1,this.s*0.1,0,0)
      this.prevImage.showTop(0,-this.s*0.025)
    } else {
      scale(1,this.displaying)
      rect(-this.s/2,this.s*offset,this.s,this.s,0,0,this.s*0.1,this.s*0.1)
      this.currentImage.showBottom(0,this.s*0.025)
    }
    pop()
    pop()
  }
  
}