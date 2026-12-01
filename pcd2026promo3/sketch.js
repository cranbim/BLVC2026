
let numAssets400=7
let numAssets800=2
let numSlides=12
let asset400res=400
let asset800res=800
let assetBGres=1080
let scl400=0.75
let scl800=1
let sclBG=1
let bgImg
let pcdLogo
let bsuLogo
let polyLogo
let cctLogo
let wpt,ttp,url
let assets400=[]
let assets800=[]
let slides=[]
let slideMasker
let currentSlide=0
let currentTint=0
let numTints=4
let tints=[]
let slideInterval=60
let floaters=[]
let floaterScale=[1,2,1.5,1,0.8,1.5,1.5]



async function setup() {
  createCanvas(600, 600);
  sclBG=400/1080//width/assetBGres
  bgImg=await loadImage(`assets/pcd1080b002.png`)
  pcdLogo=await loadImage(`assets/pcdLogo400.png`)
  wpt=await loadImage(`assets/pcd800a001.png`)
  ttp=await loadImage(`assets/pcd800a002.png`)
  url=await loadImage(`assets/pcd800a003.png`)
  bsuLogo=await loadImage(`assets/bsuLogo.png`)
  cctLogo=await loadImage(`assets/cctLogo400.png`)
  polyLogo=await loadImage(`assets/polymathicLogo.png`)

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
    floaters.push(new Floater(random(0.15,0.85)*width, random(0.5,0.75)*height,random(0.02,0.05)*width,random(TWO_PI),asset, floaterScale[i]))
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
      " Making with tech: open to all",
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
    tints=[
      color(50,200,200,100),
      color(200,100,50,100),
      color(150,50,200,100),
      color(50,80,200,100)
    ]
}

function draw() {
  imageMode(CENTER)
  push()
  translate(width*0.5, height*0.5)
  rotate(-0.2)
  scale(sclBG*1.2)
  image(bgImg,0,0)
  pop()
  push()
  translate(width*0.5, height*0.5)
  // rotate(-0.25)
  // rotate(-0.25)
  // tint(tints[currentTint])
  image(slides[currentSlide],0,0,width*1,width*1)
  filter(GRAY)
  background(tints[currentTint])
  if(frameCount%slideInterval==0){
    currentSlide=(currentSlide+1)%numSlides
    currentTint=floor(random(numTints))//(currentTint+1)%numTints
  }
  pop()
  // background(20,150)
  noStroke()
  fill(20,80)
  // rect(0,0,width,200)
  // rect(0,height,width,-120)
  push()
  // translate(width*0.25,width*0.125)
  translate(width*0.5,width*0.5)
  // scale(scl400*0.3)
  fill(20,80,60,180)
  rectMode(CENTER)
  // rect(0,0,130,85)
  // rect(0,0,width,height)
  pop()
  // push()
  // translate(width*0.25,width*0.125)
  // scale(scl400*0.3)
  // image(pcdLogo,0,0)
  // pop()
  // push()
  // translate(width*0.25,width*0.125)
  // scale(scl400*0.3)
  // image(pcdLogo,0,0)
  // pop()
  // push()
  // translate(width*0.15,width*0.875)
  // scale(scl400*0.25)
  // image(cctLogo,0,0)
  // pop()
  // push()
  // translate(width*0.4,width*0.875)
  // scale(scl400*0.6)
  // image(bsuLogo,0,0)
  // pop()
  // push()
  // translate(width*0.7,width*0.875)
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
  // push()
  // translate(width*0.9,height-width*0.1)
  // scale(scl400*0.2)
  // // image(bsuLogo,0,0)
  // pop()
  // push()
  // // filter(POSTERIZE,8)
  // translate(width*0.5,height*0.25)
  // rotate(-0.2)
  // scale(scl800*0.5)
  // image(wpt,0,0)
  // pop()
  // push()
  // translate(width*0.6,height*0.40)
  // rotate(0.0)
  // scale(scl800*0.35)
  // image(ttp,0,0)
  // pop()
  // push()
  // translate(width*0.5,height*0.88)
  // rotate(0.15)
  // scale(scl800*0.5)
  // image(url,0,0)
  // pop()
  // fill(235,135,0)
  // noStroke()
  // circle(width/2, height/2, width*0.8)
  // floaters.forEach(f=>{
  //   f.run()
  //   f.show()
  // })
  // push()
  // noStroke()
  // fill(60)
  // translate(width/2, height*0.7)
  // rotate(-0.25)
  // rectMode(CENTER)
  // rect(0,0,width*2,height*0.7)
  // pop()
  
  
  titles.run()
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
    scale(scl400*0.25*this.scl)
    rotate(this.a2)
    image(this.img,0,0)
    pop()
  }
}