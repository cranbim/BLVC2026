function Collage(imgs,cw,ch){
  var images=[];
  var mats=[];
  var buff;
  buff=createGraphics(cw,ch);
  buff.pixelDensity(1);
  this.img=null;

  for(var i=0; i<imgs.length*4; i++){
    mats.push(new Mat(imgs[i%imgs.length],random(width), random(height),200,200));
  }
  
  this.render=function(){
    buff.background(0);
    mats.forEach(function(mat){
      buff.push();
      // buff.translate(x-cw/2,y-ch/2);
      buff.fill(0,50);
      buff.noStroke();
      mat.run();
      mat.show(buff);
      buff.pop();
    });
    this.img=buff.get();
  };
  
  this.show=function(x,y,w,h){
    image(buff,x,y,w,h);
  };
  
  function Mat(img,x,y,w,h){
    var driftX=random(-2,2);
    var driftY=random(-2,2);
    
    this.run=function(){
      x=(x+driftX+cw+w)%(cw+w);
      y=(y+driftY+ch+h)%(ch+h);
    };
    
    this.show=function(buff){
      buff.imageMode(CENTER);
      buff.image(img,x-w/2,y-h/2,w,h);
    };
  }
}