
let numAssets400=7
let numAssets800=2
let numSlides=12
let asset400res=400
let asset800res=800
let assetBGres=1080
let scl400=0.75
let scl800=1.0
let sclBG=1.0
let bgImg
let pcdLogo
let bsuLogo, cctLogo, polyLogo
let wpt,ttp,url
let assets400=[]
let assets800=[]
let slides=[]
let slideMasker
let currentSlide=0
let slideInterval=60
let floaters=[]
let floaterScale=[1,2,1.5,1,0.8,1.5,1.5]



async function setup() {
  createCanvas(600, 600);
  sclBG=0.82//width/assetBGres
  bgImg=await loadImage(`assets/pcd1080b001.png`)
  pcdLogo=await loadImage(`assets/pcdLogo400.png`)
  wpt=await loadImage(`assets/pcd800a001.png`)
  ttp=await loadImage(`assets/pcd800a002.png`)
  url=await loadImage(`assets/pcd800a003.png`)
  bsuLogo=await loadImage(`assets/bsuLogo.png`)
  cctLogo=await loadImage(`assets/cctLogo400.png`)
  polyLogo=await loadImage(`assets/polymathicLogo.png`) 
  deets=await loadImage(`assets/deets800.png`) 
  let promises = []

  for (let i = 0; i < numAssets400; i++) {
    console.log(`pcd400a${nf(i+1,3,0)}`)
    let filename = `assets/pcd400a${nf(i + 1, 3, 0)}.png`

    promises.push(loadImage(filename))
  }

  assets400 = await Promise.all(promises)
  promises = []

  for (let i = 0; i < numSlides; i++) {
    console.log(`slide${nf(i+1,3,0)}`)
    let filename = `assets/slide${nf(i + 1, 3, 0)}.png`

    promises.push(loadImage(filename))
  }

  slides = await Promise.all(promises)

  // let slideMask=createGraphics(width,height)
  // slideMask.push()
  // slideMask.noStroke()
  // slideMask.fill(255)
  // slideMask.translate(width/2, height*0.7)
  // slideMask.rotate(-0.25)
  // slideMask.rectMode(CENTER)
  // slideMask.rect(0,0,width*2,height*0.7)
  // slideMask.pop()
  // slidemasker=slideMask.get()


  assets400.forEach((asset,i)=>{
    floaters.push(new Floater(random(0.15,0.85)*width, random(0.3,0.7)*height,random(0.05,0.1)*width,random(TWO_PI),asset, floaterScale[i]))
  })
  console.log(floaters)
    titles=new GenuaryTitles(
    [
      " Processing Community Day ",
      " Who Programmed This? ",
      " Free to attend",
    ],[
      " 17 October 2026 10am-4pm", 
      " tech > tinker > play ",
      " Beginners & enthusiasts ",
      
      // " Free to attend ",
    ],[
      " Bath Spa University ",
      " Making with tech; open to all",
      " details and booking: ",
      // " tinyurl.com/pcdbath26 ",
      // " Processing Community Day ",
      // " Bath Spa University ",
      // " Who Programmed This? ",
      // " details and booking: "
    ],[
      "       tinyurl.com/pcdbath26 ",
      "      tinyurl.com/pcdbath26 ",
      "     tinyurl.com/pcdbath26 ",
      // " Locksbrook Road, BA1 3AL, UK ",
      
      // " ", 
      // " Locksbrook Road, BA1 3AL, UK ",
      // " tech > tinker > play ",
      // " tinyurl.com/pcd26bath "
    ],8*60)
}

function draw() {
  imageMode(CENTER)
  push()
  scale(sclBG)
  image(bgImg,width/2,height/2)
  pop()
  push()
  // translate(width*0.535, height*0.715)
  // rotate(-0.25)
  // image(slides[currentSlide],0,0,width*1.3,width*1.3)
  translate(width*0.5, height-width*0.5)
  // rotate(-0.25)
  // image(slides[currentSlide],0,0,width*1,width*1)
  // if(frameCount%slideInterval==0){
  //   currentSlide=(currentSlide+1)%numSlides
  // }
  pop()
  // background(20,150)
  noStroke()
  // fill(20,80)
  // rect(0,0,width,200)
  // rect(0,height,width,-120)
  // push()
  // translate(width*0.25,width*0.125)
  // scale(scl400*0.3)
  // image(pcdLogo,0,0)
  // pop()
  // push()
  // translate(width*0.9,height-width*0.1)
  // scale(scl400*0.2)
  // // image(bsuLogo,0,0)
  // pop()
  
  // push()
  // translate(width*0.2,width*0.875)
  // scale(scl400*0.25)
  // image(cctLogo,0,0)
  // pop()
  // push()
  // translate(width*0.45,width*0.875)
  // scale(scl400*0.6)
  // image(bsuLogo,0,0)
  // pop()
  // push()
  // translate(width*0.8,width*0.875)
  // scale(scl400*0.3)
  // image(polyLogo,0,0)
  // pop()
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
  // fill(235,135,0)
  // noStroke()
  // circle(width/2, height/2, width*0.8)
  floaters.forEach(f=>{
    f.run()
    f.show()
  })
  push()
  translate(width*0.8,height*0.73)
  rotate(0.1)
  scale(scl800*0.4)
  image(deets,0,0)
  pop()
  push()
  // filter(POSTERIZE,8)
  translate(width*0.45,height*0.2)
  rotate(-0.2)
  scale(scl800*0.6)
  image(wpt,0,0)
  pop()
  push()
  translate(width*0.65,height*0.3)
  rotate(-0.1)
  scale(scl800*0.5)
  image(ttp,0,0)
  pop()
  
  push()
  translate(width*0.35,height*0.785)
  rotate(0.15)
  scale(scl800*0.5)
  image(url,0,0)
  pop()
  // push()
  // noStroke()
  // fill(60)
  // translate(width/2, height*0.7)
  // rotate(-0.25)
  // rectMode(CENTER)
  // rect(0,0,width*2,height*0.7)
  // pop()
  
  
  // titles.run()
}

class Floater{
  constructor(x,y,r,a,img,scl){
    this.cx=x
    this.cy=y
    this.r=r
    this.a=a
    this.a2=a
    this.x=x
    this.y=y
    this.rot=random(0.005,0.01)*(random(10)<5?-1:1)
    this.rot2=random(0.005,0.01)*(random(10)<5?-1:1)
    this.img=img
    this.scl=scl
  }

  run(){
    this.x=this.cx+cos(this.a)*this.r*3
    this.y=this.cy+sin(this.a)*this.r
    this.a+=this.rot
    this.a2+=this.rot2
  }

  show(){
    imageMode(CENTER)
    push()
    translate(this.x, this.y)
    scale(scl400*0.6*this.scl)
    rotate(this.a2)
    image(this.img,0,0)
    pop()
  }
}