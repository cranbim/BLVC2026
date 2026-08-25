function MaskZone(fw,fh){
  var buff=createGraphics(fw,fh);
  buff.pixelDensity(1);
  this.img=createImage(fw,fh);

  this.clear=function(){
    buff.clear();
    this.img=buff.get();
  };
  
  this.renderZones=function(zones){
    buff.clear();
    renderRect(0,0,fw,fh,zones[0]); //fullArea
    renderRect(0,0,fw*geom.xMid,fh*geom.yMid,zones[1]); //topLeft
    renderRect(fw*geom.xMid,0,fw*(1-geom.xMid),fh*geom.yMid,zones[2]); //topRight
    renderRect(fw*geom.xMid,fh*geom.yMid,fw*(1-geom.xMid),fh*(1-geom.yMid),zones[3]); //lowRight
    renderRect(0,fh*geom.yMid,fw*geom.xMid,fh*(1-geom.yMid),zones[4]); //lowLeft
    renderRing(fw*geom.ringMidX,fh*geom.ringMidY,fw*geom.ringOuter,geom.ringRatio,zones[5]); //outerRing
    renderRing(fw*geom.ringMidX,fh*geom.ringMidY,fw*geom.ringInner,geom.ringRatio,zones[6]); //innerRing
    removeBlack();
    this.img=buff.get();
  }
  
  function renderRect(x,y,w,h,show){
    buff.fill(show*255);
    buff.noStroke();
    buff.rectMode(CORNER);
    buff.rect(x,y,w,h);
  }
  
  function renderRing(x,y,r,ratio,show){
    buff.fill(show==1?255:0);
    buff.noStroke();
    buff.ellipse(x,y,r*ratio,r/ratio);
  }
  
  function removeBlack(){
    buff.loadPixels();
    for(var i=0; i<buff.pixels.length; i+=4){
      if(buff.pixels[i]===0 &&
        buff.pixels[i+1]===0 &&
        buff.pixels[i+2]===0){
        buff.pixels[i+3]=0;     
     }
    }
    buff.updatePixels();
  }

}