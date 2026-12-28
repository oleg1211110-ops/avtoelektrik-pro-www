/* Машина-разбор в новостях (Олег 25.12.2026): человек сам нажимает и видит, как должно работать и где можно ошибиться.
   Данные каждой новости лежат в site-extra/razbor/<id>.json, разметку строит tools/razbor.py. */
(function(){
function goal(n,p){try{ym(108500613,'reachGoal',n,p)}catch(e){}}
function init(el){
  if(el._mr)return;el._mr=1;
  var D=JSON.parse(el.querySelector('script').textContent),id=el.dataset.mr,Q=function(s){return el.querySelector(s)},A=function(s){return [].slice.call(el.querySelectorAll(s))};
  A('img[data-src]').forEach(function(i){i.src=i.dataset.src;i.removeAttribute('data-src')});
  var S={},osh='ok',mode='rab',fault=null,sent={},seen={},n=0;
  D.upr.forEach(function(u){S[u[0]]=!!u[2]});
  function once(k){if(!sent[k]){sent[k]=1;goal(k,{razbor:id})}}
  function hit(c){return c.split(' ').every(function(t){var no=t[0]==='!';if(no)t=t.slice(1);var v=t in S?S[t]:t===osh;return no?!v:v})}
  function rule(){for(var i=0;i<D.pravila.length;i++)if(hit(D.pravila[i][0]))return D.pravila[i][1];return {}}
  function paint(r){
    A('[data-l]').forEach(function(x){var v=(r.svet||{})[x.dataset.l]||0;x.style.opacity=v;x.classList.toggle('mig',(r.mig||[]).indexOf(x.dataset.l)>=0)});
    A('[data-w]').forEach(function(x){var w=x.dataset.w;x.classList.toggle('on',(r.tok||[]).indexOf(w)>=0);x.classList.toggle('hot',(r.zhar||[]).indexOf(w)>=0);x.classList.toggle('cut',(r.net||[]).indexOf(w)>=0)});
    A('[data-lw]').forEach(function(x){var w=x.dataset.lw;x.classList.toggle('on',(r.tok||[]).indexOf(w)>=0);x.classList.toggle('bad',(r.zhar||[]).concat(r.net||[]).indexOf(w)>=0)});
    A('[data-u]').forEach(function(x){var v=(r.uz||{})[x.dataset.u]||'';x.classList.toggle('on',v==='on');x.classList.toggle('bad',v==='bad')});
    var d=Q('.mr-dym'),p=r.dym&&D.t[r.dym];if(p){d.style.left=p[0]*100+'%';d.style.top=p[1]*100+'%'}d.classList.toggle('on',!!p);
    var s=Q('.mr-s');s.className='mr-s '+(r.ton||'');Q('.mr-t').textContent=r.txt||'';
    Q('.mr-r').innerHTML=(r.pok||[]).map(function(k){return '<span><i>'+k[0]+'</i><b>'+k[1]+'</b></span>'}).join('');
  }
  function draw(){
    A('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',S[b.dataset.c])});
    A('[data-o]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.o===osh)});
    A('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
    el.classList.toggle('test',mode==='test');
    if(mode==='rab')paint(rule());
  }
  function start(){
    var V=D.test.varianty,i;do{i=Math.floor(Math.random()*V.length)}while(V.length>1&&V[i]===fault);
    if(el.mrVybor)i=el.mrVybor(V,i);                          /* 27.12: страница симулятора сама выбирает, какую поломку спрятать */
    fault=V[i];seen={};n=0;A('[data-p]').forEach(function(b){b.classList.remove('sel','byl')});
    A('[data-v]').forEach(function(b){b.className='mr-v';b.disabled=false});
    Q('.mr-snova').hidden=true;
    paint({svet:D.test.svet,ton:'nado',txt:D.test.zadacha,pok:[]});
  }
  el.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||!el.contains(b))return;var d=b.dataset;
    if(d.ask){once('razbor_pomoshnik');return}
    once('razbor_nazhal');
    if(d.c){S[d.c]=!S[d.c];draw()}
    else if(d.o){osh=d.o;D.upr.forEach(function(u){if(osh!=='ok'&&u[3]!==0)S[u[0]]=true});draw()}
    else if(d.m){mode=d.m;draw();if(mode==='test')start()}
    else if(d.p&&fault){A('[data-p]').forEach(function(x){x.classList.toggle('sel',x===b)});b.classList.add('byl');if(!seen[d.p]){seen[d.p]=1;n++}
      var t=D.test.tochki.filter(function(x){return x[0]===d.p})[0],v=fault[2][d.p];
      paint({svet:D.test.svet,ton:'',txt:t[2],pok:[['Прибор на точке «'+t[1]+'»',v],['Должно быть',t[3]]]})}
    else if(d.v&&fault){
      if(!n){Q('.mr-t').textContent='Сначала замерьте: нажмите на точку на машине.';return}
      if(d.v===fault[0]){b.classList.add('da');A('[data-v]').forEach(function(x){x.disabled=true});once('razbor_nashel');
        paint(Object.assign({},D.test.gotovo,{ton:'ok',txt:'Верно. '+fault[3]+' Замеров понадобилось: '+n+'.'}));Q('.mr-snova').hidden=false}
      else{b.classList.add('net');b.disabled=true;Q('.mr-t').textContent='Нет, показания другие. Проверьте ещё точку и сравните с нормой.'}
    }
    else if(b.classList.contains('mr-snova'))start();
  });
  draw();
}
var L=[].slice.call(document.querySelectorAll('[data-mr]'));
if('IntersectionObserver' in window){
  var near=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){near.unobserve(e.target);init(e.target)}})},{rootMargin:'500px'});
  var vis=new IntersectionObserver(function(x){x.forEach(function(e){e.target.classList.toggle('zriv',e.isIntersecting)})});
  L.forEach(function(e){near.observe(e);vis.observe(e)})
}else L.forEach(function(e){init(e);e.classList.add('zriv')});
})();
