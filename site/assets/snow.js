/* avtoelektrik-pro.kz — сезонный снежок: дек–фев, не при reduced-motion, на паузе в скрытой вкладке.
   28.12: рисует отдельный поток (этот же файл как Worker), страница на нажатия отвечает сразу; не умеет браузер — по-старому. */
(function(){
  var D=typeof document!=='undefined'?document:0;
  function sneg(x,raf,caf){
    var W,H,F=[],N,id=0,last=0,t=0;
    function step(ts){
      id=raf(step);
      if(ts-last<33)return;
      last=ts;t+=.02;x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.5)';x.beginPath();
      for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.x+=Math.sin(t+f.p)*.25;
        if(f.y>H+3){f.y=-3;f.x=Math.random()*W;}
        x.moveTo(f.x+f.r,f.y);x.arc(f.x,f.y,f.r,0,6.283);}
      x.fill();
    }
    return {size:function(w,h){W=x.canvas.width=w;H=x.canvas.height=h;N=W<700?22:40;
        while(F.length<N)F.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*1.6,v:.25+Math.random()*.4,p:Math.random()*6.28});
        F.length=N;},
      run:function(){if(!id)id=raf(step);},
      stop:function(){caf(id);id=0;}};
  }
  if(!D){                                              /* отдельный поток */
    var s,q=self.requestAnimationFrame;
    onmessage=function(e){var m=e.data;
      if(m.c){var x=m.c.getContext('2d');if(!x)throw 0;
        s=q?sneg(x,function(f){return requestAnimationFrame(f);},function(i){cancelAnimationFrame(i);}):sneg(x,function(f){return setTimeout(function(){f(performance.now());},33);},clearTimeout);}
      if(m.w)s.size(m.w,m.h);
      if('vid' in m)m.vid?s.run():s.stop();};
    return;
  }
  var m=new Date().getMonth();
  if(m!==11&&m>1)return;
  var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
  if(mq&&mq.matches)return;
  var src=(D.currentScript||{}).src,c,w,s,siz,vid;
  function holst(){c=D.createElement('canvas');c.setAttribute('aria-hidden','true');
    c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1';return c;}
  function ubrat(){removeEventListener('resize',siz);D.removeEventListener('visibilitychange',vid);if(w)w.terminate();else if(s)s.stop();w=s=null;c.remove();}
  function slushat(){D.body.appendChild(c);addEventListener('resize',siz);D.addEventListener('visibilitychange',vid);}
  function tut(){                                      /* как раньше, в самой странице */
    var x=holst().getContext&&c.getContext('2d');if(!x)return;
    s=sneg(x,function(f){return requestAnimationFrame(f);},function(i){cancelAnimationFrame(i);});
    siz=function(){s.size(innerWidth,innerHeight);};vid=function(){D.hidden?s.stop():s.run();};
    slushat();siz();vid();
  }
  function potok(){
    var o;holst();
    try{w=new Worker(src);o=c.transferControlToOffscreen();w.postMessage({c:o,w:innerWidth,h:innerHeight,vid:!D.hidden},[o]);}catch(e){if(w)w.terminate();w=null;tut();return;}
    siz=function(){w.postMessage({w:innerWidth,h:innerHeight});};vid=function(){w.postMessage({vid:!D.hidden});};
    w.onerror=function(){ubrat();tut();};slushat();
  }
  if(src&&window.Worker&&window.OffscreenCanvas&&HTMLCanvasElement.prototype.transferControlToOffscreen)potok();else tut();
  if(mq&&mq.addEventListener)mq.addEventListener('change',function(e){if(e.matches)ubrat();});
})();
