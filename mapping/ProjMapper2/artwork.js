function Artwork(fw,fh){
  var bars=[];
  var numBars=150;
  var swNom=0.01;
  var buff=createGraphics(fw,fh);
  var img;
  
  buff.pixelDensity(1);
  buff.colorMode(HSB);
  for(var i=0; i<numBars; i++){
    bars.push(new Bar(random(width), random(0.2,2)*swNom, random(40), random(40,80), random(60,80), random(10)<5));
  }
  
  
  this.show=function(x,y,w,h){
    image(buff,x,y,w,h);
  };
  
  this.render=function() {
    buff.background(0,0,0);
    bars.forEach(function(bar){
      bar.show();
    });
    this.img=buff.get();
  };
  
  function Bar(x,msw,h,s,b,rot90){
    var nx=x;
    var nsw, nsw2;//=sw;
    var nOff=random(10);
    
    
    this.show=function(){
      nx=noise(x/100+frameCount/500,nOff)*width*2-width/2;
      nsw=noise(x/50+frameCount/100)*width*msw-width*swNom*0.2;
      nsw2=nsw*5;//noise(x/50+frameCount/100,nOff/2)*width*msw-width*swNom;
      buff.push();
      buff.translate(width/2, height/2);
      if(rot90){
        buff.rotate(PI/2);
      }
      // buff.scale(0.5);
      buff.translate(-width/2, -height/2);
      buff.stroke(rot90?h+200:h,s,b,0.8);
      buff.strokeWeight(rot90?nsw:nsw*2);
      buff.line(nx,-height/2,nx,width);
      buff.pop();
    };

  }
}