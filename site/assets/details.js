/* avtoelektrik-pro.kz — плавное открытие вопросов (<details>) там, где браузер не умеет это сам (CSS interpolate-size) */
(function(){
  var C=window.CSS;
  if(C&&C.supports&&C.supports('interpolate-size','allow-keywords')&&C.supports('selector(::details-content)'))return;
  if(!Element.prototype.animate||!Element.prototype.closest)return;
  var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
  function h(e){return e.getBoundingClientRect().height;}
  function px(st,p){return parseFloat(st[p])||0;}
  function anim(d,from,to){
    d.style.height='';
    if(Math.abs(to-from)<2){ d._a=null; d.style.overflow=''; if(d._c){d._c=false;d.open=false;} return; }
    d.style.overflow='hidden';
    var a=d._a=d.animate({height:[from+'px',to+'px']},{duration:Math.round(Math.min(420,Math.max(220,Math.abs(to-from)*0.6))),easing:'ease'});
    a.onfinish=function(){ if(d._a!==a)return; d._a=null; d.style.overflow=''; if(d._c){d._c=false;d.open=false;} };
    a.oncancel=function(){ if(d._a!==a)return; d._a=null; d.style.overflow=''; };
  }
  document.addEventListener('click',function(ev){
    if(ev.defaultPrevented||ev.button||(mq&&mq.matches))return;
    var s=ev.target.closest&&ev.target.closest('summary'); if(!s)return;
    var d=s.parentNode; if(!d||d.nodeName!=='DETAILS')return;
    for(var f=d.firstElementChild;f&&f.nodeName!=='SUMMARY';f=f.nextElementSibling){}
    if(f!==s)return;
    var t=ev.target.closest('a,button,input,select,textarea,label'); if(t&&s.contains(t))return;
    ev.preventDefault();
    var from=h(d);
    if(d._a)d._a.cancel();
    if(d._w){ d.removeEventListener('toggle',d._w); clearTimeout(d._wt); d._w=null; }
    var opening=!d.open||d._c;
    d._c=false;
    if(!opening){
      /* закрытая высота: запомнили перед открытием (шапка закрытого блока бывает выше — напр. подсказка «подробнее»);
         нет (открыт с загрузки) или ширина другая — считаем по шапке */
      var cs=getComputedStyle(d), ss=getComputedStyle(s), to=d._h0w===d.clientWidth?d._h0:0;
      if(!to)to=h(s)+px(ss,'marginTop')+px(ss,'marginBottom')+px(cs,'paddingTop')+px(cs,'paddingBottom')+px(cs,'borderTopWidth')+px(cs,'borderBottomWidth');
      d._c=true;
      anim(d,from,to);
      return;
    }
    if(d.open){ d.style.height=''; anim(d,from,h(d)); return; }   /* передумали закрывать — текст уже на месте */
    /* открываем: держим высоту, пока свои обработчики toggle (напр. список баллад) не дорисуют содержимое, потом меряем */
    d._h0=from; d._h0w=d.clientWidth;
    d.style.height=from+'px'; d.style.overflow='hidden';
    var w=d._w=function(){ if(d._w!==w)return; d._w=null; clearTimeout(d._wt); d.removeEventListener('toggle',w);
      d.style.height=''; anim(d,from,h(d)); };
    d.addEventListener('toggle',w); d._wt=setTimeout(w,150);
    d.open=true;
  });
})();
