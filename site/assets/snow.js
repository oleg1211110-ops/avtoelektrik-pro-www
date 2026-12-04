/* avtoelektrik-pro.kz — сезонный снежок: дек–фев, не при reduced-motion, на паузе в скрытой вкладке */
(function(){
  var m=new Date().getMonth();
  if(m!==11&&m>1)return;
  var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
  if(mq&&mq.matches)return;
  var c=document.createElement('canvas'),x=c.getContext&&c.getContext('2d');
  if(!x)return;
  c.setAttribute('aria-hidden','true');
  c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1';
  document.body.appendChild(c);
  var W,H,F=[],N,raf=0,last=0,t=0;
  function size(){W=c.width=innerWidth;H=c.height=innerHeight;N=W<700?22:40;
    while(F.length<N)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*1.6,v:.25+Math.random()*.4,p:Math.random()*6.28});
    F.length=N;}
  function step(ts){
    raf=requestAnimationFrame(step);
    if(ts-last<33)return;
    last=ts;t+=.02;x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.5)';x.beginPath();
    for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.x+=Math.sin(t+f.p)*.25;
      if(f.y>H+3){f.y=-3;f.x=Math.random()*W;}
      x.moveTo(f.x+f.r,f.y);x.arc(f.x,f.y,f.r,0,6.283);}
    x.fill();
  }
  function run(){if(!raf&&!document.hidden)raf=requestAnimationFrame(step);}
  function stop(){cancelAnimationFrame(raf);raf=0;}
  size();addEventListener('resize',size);
  document.addEventListener('visibilitychange',function(){document.hidden?stop():run();});
  if(mq&&mq.addEventListener)mq.addEventListener('change',function(e){if(e.matches){stop();c.remove();}});
  run();
})();
