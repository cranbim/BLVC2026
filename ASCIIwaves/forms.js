class Ribbon{
    constructor(n,p,r,w){
      // this.w=w
      this.n=n;
      this.p=p
      this.rangeNom=r
      this.range=0.05
      this.a=0.05//Math.random(Math.PI)
      this.rotGrowDelay=200+Math.floor(Math.random(2000))
      this.rotNom=Math.PI/p
      this.rot=0
      this.buffer=Array(n).fill(".");
      this.pos=10
      this.base=Math.floor(Math.random()*n*0.05)+n*0.5
      this.out=""
    }
    
    run(lineCount){
      this.buffer[this.pos]="."
      this.pos=Math.floor(Math.sin(this.a)*Math.floor(this.n*this.range)+this.base)
      this.a+=this.rot
      this.buffer[this.pos]="|"
      if(lineCount>this.rotGrowDelay){
        this.rot+=(this.rotNom-this.rot)/1000
        this.range+=(this.rangeNom-this.range)/2000
      }
    }
    
    render(){
      this.out=(this.buffer.join(''))
    }
  }

  let lineCount=0
  let dispLength=200-8-2
  let rs=[]
  let modes=['error','error']//['warn','error']
  let charsPool=['|','-','<','/','.','>','#','*','+','o','O','@','!',':','~',' ',' ']
  let charsPoolSize=charsPool.length
  let chars=[' ','.','.','.','.','.','.','.','.','.',' ']
  // let chars=[' ',' ',' ',' ',' ',' ',' ',' ',' ',' ',' ']
  //Ribbon (length of string, rot frequency, range)
  rs[0]=new Ribbon(dispLength,140,0.05)
  rs[1]=new Ribbon(dispLength,140,0.5)
  rs[2]=new Ribbon(dispLength,260,0.35)
  rs[3]=new Ribbon(dispLength,260,0.2)
  rs[4]=new Ribbon(dispLength,330,0.3)
  rs[5]=new Ribbon(dispLength,330,0.1)
  rs[6]=new Ribbon(dispLength,420,0.25)
  rs[7]=new Ribbon(dispLength,425,0.5)
  rs[8]=new Ribbon(dispLength,130,0.18)
  rs[9]=new Ribbon(dispLength,175,0.27)
  let loop=setInterval(myLoop,8)
  
  function myLoop(){
    let disp=Array(dispLength).fill(" ");

    let charIx=0
    rs.forEach(r=>{
        r.run(lineCount)
        r.render()
    })
    for(let i=0; i<dispLength; i++){
        rs.forEach(r=>{
            if(r.buffer[i]!='.'){
                charIx++
            } else {
            }
        })
        disp[i]=chars[charIx]
    }

    // console[modes[lineCount%2]](`Error 0x${(Math.floor(Math.random()*100000)).toString(16).padStart(6, '0')} ${disp.join('')}`)
    console[modes[lineCount%2]](`0x${(lineCount).toString(16).padStart(8, '0')} ${disp.join('')}`)
    if(true){
      for(let i=1; i<chars.length-1; i++){
        if(Math.random()*500<1){
          let newCharIndex=Math.floor(Math.random()*charsPoolSize)
          let newChar=charsPool[newCharIndex]
          chars[i]=newChar
          // console.log(i,newCharIndex)
        }
      }
    }
    lineCount++
}