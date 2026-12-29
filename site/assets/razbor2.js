/* Машина-разбор, новый вид: всё на одном экране, место поломки видно сразу. Данные — ключ "nov" в site-extra/razbor/<id>.json, разметка — vstavka2 в tools/razbor.py. */
(function(){
'use strict';
function goal(n,p){try{ym(108500613,'reachGoal',n,p)}catch(e){}}
var TIHO=matchMedia('(prefers-reduced-motion:reduce)').matches,SHIR=matchMedia('(min-width:600px)');
function init(el){
  if(el._mr)return;el._mr=1;
  var D=JSON.parse(el.querySelector('script').textContent),id=el.dataset.mr2,Q=function(s){return el.querySelector(s)},A=function(s){return [].slice.call(el.querySelectorAll(s))};
  var OCH=[].map.call(D.och||[],function(n){return el.querySelector('[data-l="'+n+'"]')});
  A('img[data-src]').forEach(function(i){if(TIHO&&i.hasAttribute('data-an'))i.onload=function(){i.onload=null;try{var c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);i.src=c.toDataURL('image/webp',.9)}catch(e){}};i.src=i.dataset.src;i.removeAttribute('data-src')});
  var S={},osh='ok',test=false,resh=false,fault=null,seen={},n=0,tz=null,sent={},bylo={},tek={},PR={},t1=0,t2=0;
  function nachalo(){D.upr.forEach(function(u){S[u[0]]=!!u[1]})}
  function once(k){if(!sent[k]){sent[k]=1;goal(k,{razbor:id})}}
  function hit(c,o,s){return c.split(' ').every(function(t){var no=t[0]==='!';if(no)t=t.slice(1);var v=t in s?s[t]:t===o;return no?!v:v})}
  function rule(o,s){for(var i=0;i<D.pr.length;i++)if(hit(D.pr[i][0],o,s))return D.pr[i][1];return {}}
  function norma(){var s={},k;for(k in S)s[k]=S[k];for(k in D.norma)s[k]=!!D.norma[k];return rule('ok',s)}
  function est(a,x){return (a||[]).indexOf(x)>=0}

  /* ---------- картинка ---------- */
  function pribory(p){PR=p||{};A('[data-pb]').forEach(function(g){strel(g,PR[g.dataset.pb],0)})}
  function strel(g,v,k){
    if(v&&v.length)v=v[k%2];var b=D.pb[g.dataset.pb],n=v==null;g.classList.toggle('net',n);
    g.querySelector('.v').textContent=n?'?':String(v).replace('.',',').replace('-','−')+b.ed;
    g.classList.toggle('nor',!n&&v>=b.n[0]&&v<=b.n[1]);g.classList.toggle('plo',!n&&tek.ton!=='ok'&&(v<b.n[0]||v>b.n[1]));
    if(!n)g.querySelector('.s').style.transform='rotate('+(-90+180*Math.max(0,Math.min(1,(v-b.m[0])/(b.m[1]-b.m[0])))).toFixed(1)+'deg)'}
  function kartinka(r){
    tek=r;
    A('[data-l]').forEach(function(x){x.style.opacity=(r.svet||{})[x.dataset.l]||0;x.classList.toggle('mig',est(r.mig,x.dataset.l)&&OCH.indexOf(x)<0);if(OCH.indexOf(x)>0&&est(r.mig,x.dataset.l))x.style.opacity=0});
    A('[data-lp]').forEach(function(x){x.classList.toggle('on',x.dataset.lp===r.lp);x.classList.toggle('o',r.ton==='ok')});
    A('[data-w]').forEach(function(x){var w=x.dataset.w;x.classList.toggle('on',est(r.tok,w));x.classList.toggle('hot',est(r.zhar,w));x.classList.toggle('tep',est(r.tepl,w));x.classList.toggle('cut',est(r.net,w))});
    A('[data-e]').forEach(function(x){var e=x.dataset.e;x.classList.toggle('on',est(r.ef,e)||(!test&&Object.keys(D.vkl).some(function(k){return hit(k,osh,S)&&est(D.vkl[k],e)})))});
    pribory(r.pb)}
  function birki(b,im){A('[data-b]').forEach(function(x){var t=(b||{})[x.dataset.b];if(t){x.textContent=t[0];x.className='m2-l on '+(t[1]||'')}else x.classList.remove('on')});
    A('[data-u]').forEach(function(x){x.classList.toggle('on',!!im)});kraj()}
  function okna(m,w){/* затемнение с окнами: место, приборы и то, на что смотреть */
    var h='';(m?m.e:[]).forEach(function(e){h+='<ellipse cx="'+e[0]+'" cy="'+e[1]+'" rx="'+e[2]*1.6+'" ry="'+e[3]*1.6+'"/>'});
    (w||[]).concat(Object.keys(D.pb).map(function(k){return 'pb_'+k})).forEach(function(k){var e=D.ok[k];if(e)h+='<ellipse cx="'+e[0]+'" cy="'+e[1]+'" rx="'+e[2]+'" ry="'+e[3]+'"/>'});Q('.m2-ok').innerHTML=h}
  function mesto(f,zel){
    var m=f&&D.me[f],k=Q('.kol'),l=Q('[data-n]');k.setAttribute('class','kol');void k.getBoundingClientRect();
    if(!m){l.classList.remove('on');return}
    k.innerHTML=m.e.map(function(e){return '<ellipse cx="'+e[0]+'" cy="'+e[1]+'" rx="'+e[2]+'" ry="'+e[3]+'"/>'}).join('');k.setAttribute('class','kol on'+(zel?' zl':''));
    l.textContent=zel?'Исправно':m.n;l.className='m2-l on '+(zel?'o':'b');l.style.left=m.l[0]/12.8+'%';l.style.top=m.l[1]/8+'%';kraj()}
  function kraj(){/* подпись не выходит за край кадра */var s=Q('.m2-st').getBoundingClientRect();A('.m2-l.on').forEach(function(l){l.style.marginLeft='0px';var r=l.getBoundingClientRect(),d=r.left<s.left+4?s.left+4-r.left:r.right>s.right-4?s.right-4-r.right:0;if(d)l.style.marginLeft=d.toFixed(1)+'px'})}
  function gasi(){clearTimeout(t1);clearTimeout(t2);el.classList.remove('fok')}
  function fokus(m,w){gasi();okna(m,w);el.classList.add('fok');t1=setTimeout(function(){el.classList.remove('fok')},3700)}

  /* ---------- строка итога: было → стало ---------- */
  var chisto='';
  function teZhe(){/* переключили, а слова и цифры прежние: говорим об этом, если влезает */var p=Q('.m2-i p'),i=Q('.m2-i'),h=p.innerHTML;p.innerHTML=h+(h?'. ':'')+'Показания те же';var a=i.firstElementChild.getBoundingClientRect(),b=i.getBoundingClientRect();if(a.top<b.top+2||a.bottom>b.bottom)p.innerHTML=h}
  function itog(z,p,c){chisto=p;Q('.m2-z').textContent=z;Q('.m2-i p').innerHTML=p;Q('.m2-i').className='m2-i '+(c||'')}
  function chisla(r,do_){
    var o={};(r.pok||[]).forEach(function(x){o[x[0].toLowerCase()]=x[x.length-1].replace('✓','')});
    var h=(r.pok||[]).map(function(x,i){var im=i?x[0].charAt(0).toLowerCase()+x[0].slice(1):x[0],a=x.length>2?x[1]:do_[x[0].toLowerCase()],b=x[x.length-1],h=b.charAt(0)==='✓'?'h':0;b=b.replace('✓','');if(h&&x.length<3)a=null;if(!h&&x.length<3&&a===b)h='r';return im+' '+(a!=null&&a!==b?'<s>'+a+'</s> → ':'')+'<b'+(h?' class="'+h+'"':'')+'>'+b+'</b>'}).join(', ');
    return [h+(r.d?(h?'. ':'')+r.d:''),o]}
  function poc(r){return (r.o||[['',r.txt||'']]).map(function(x){return '<p>'+(x[0]?'<b>'+x[0]+':</b> ':'')+x[1]+'</p>'}).join('')}
  var OB='';
  function obj(b,dop){var e=Q('.m2-o');b=b||SHIR.matches;Q('.m2-p').setAttribute('aria-expanded',!!b);
    e.innerHTML=OB+'<div>'+(dop?'<button type="button" class="gl" data-a="esche">Другая поломка</button>':'')+'<button type="button" data-a="zakr">'+(test&&!resh&&!n&&el.m2Nach?'К замерам':'Закрыть')+'</button></div>';e.hidden=!b;e.scrollTop=0}

  /* ---------- перерисовать ---------- */
  function risuy(kak){
    var r=rule(osh,S),no=norma(),do_=osh==='ok'&&no===r?bylo:chisla(no,{})[1],c=chisla(r,kak==='start'?{}:do_);
    kartinka(r);birki(kak==='start'?null:r.b,kak==='start');itog(r.z||'',kak==='start'?c[0]+(D.vhod?'. '+D.vhod:''):c[0],r.ton);bylo=c[1];OB=poc(r);
    A('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',S[b.dataset.c])});A('[data-o]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.o===osh&&(osh!=='ok'||r.ton==='ok'||!r.ton))});
    el.classList.toggle('test',test);el.classList.toggle('resh',resh);Q('.m2-p').innerHTML=(test&&!resh?'Как искать':'Почему так')+'\u00a0▾'}

  /* ---------- найди поломку ---------- */
  function zagadka(){
    var V=D.test.varianty,i;do{i=Math.floor(Math.random()*V.length)}while(V.length>1&&V[i]===fault);
    if(el.mrVybor)i=el.mrVybor(V,i);if(window.__m2zag!=null)i=V.findIndex(function(v){return v[0]===window.__m2zag});
    fault=V[i];seen={};n=0;tz=null;test=true;resh=false;osh='ok';el.classList.add('test');el.classList.remove('resh');
    A('[data-p]').forEach(function(b){b.classList.remove('sel','byl')});A('[data-v]').forEach(function(b){b.className='var tes';b.disabled=false});
    gasi();mesto(null);var t=D.test;kartinka({svet:t.svet,mig:t.mig,ef:t.ef,tok:t.tok,lp:t.lp,pb:{}});birki(null);
    itog('Что неисправно?',t.zad,'nado');
    OB='<p>'+t.zadacha+'</p><p><b>Норма.</b> '+t.tochki.map(function(x){return x[1].charAt(0).toUpperCase()+x[1].slice(1)+': '+x[3]}).join('; ')+'.</p>';
    Q('.m2-p').innerHTML='Как искать\u00a0▾';
    if(el.m2Nach)OB=el.m2Nach(fault)+(SHIR.matches?OB:'');obj(!!el.m2Nach)}      /* симулятор: сначала жалоба клиента */
  function zamer(b){
    var p=b.dataset.p,t=D.test.tochki.filter(function(x){return x[0]===p})[0],v=fault[2][p],k=(D.test.kadry[p]||{}),q=k[fault[0]]||k['*']||{},pre=D.test.odin?D.test:tek;
    A('[data-p]').forEach(function(x){x.classList.toggle('sel',x===b)});b.classList.add('byl');if(!seen[p]){seen[p]=1;n++}
    var r={},x;['svet','pb'].forEach(function(z){r[z]={};for(x in pre[z]||{})r[z][x]=pre[z][x];for(x in q[z]||{})r[z][x]=q[z][x]});
    ['tok','zhar','tepl','net','mig','ef'].forEach(function(z){r[z]=(pre[z]||[]).concat(q[z]||[])});r.lp=q.lp||tek.lp;kartinka(r);
    var l=Q('[data-tl="'+p+'"]');if(l){l.textContent=q.b||v;l.classList.add('on');kraj()}
    itog(t[1].charAt(0).toUpperCase()+t[1].slice(1),'<b>'+v+'</b>. Норма: '+t[3],'nado');
    OB='<p><b>'+t[1].charAt(0).toUpperCase()+t[1].slice(1)+':</b> '+t[2]+'</p>'+(el.m2Nach?'':'<p>Проверьте другие точки и выберите, что неисправно.</p>');obj(0)}
  function otvet(b){
    if(!n){itog('Сначала замерьте','Нажмите на точку на картинке','nado');return}
    var v=b.dataset.v;
    if(v!==fault[0]){b.classList.add('net');b.disabled=true;itog('Нет, показания другие','Проверьте ещё точку и сравните с нормой','nado');return}
    b.classList.add('da');A('[data-v]').forEach(function(x){x.disabled=true});once('razbor_nashel');resh=true;el.classList.add('resh');
    var r=D.test.var[v],k=r;if(r.k){var z=rule.apply(null,(function(){var o='ok',s={};D.upr.forEach(function(u){s[u[0]]=false});r.k.split(' ').forEach(function(t){if(t in s)s[t]=true;else o=t});return [o,s]})());k={};for(var x in z)k[x]=z[x];for(x in r)if('kmzt'.indexOf(x)<0)k[x]=r[x]}
    kartinka(k);birki(k.b);A('[data-tl]').forEach(function(l){l.classList.remove('on')});mesto(r.m||v);fokus(D.me[r.m||v],k.w);
    itog('Верно: '+r.z,chisla(k,chisla(rule('ok',nach()),{})[1])[0],'plo');OB=el.m2Otvet?el.m2Otvet(fault,n):'<p><b>Верно.</b> '+(r.t||fault[3])+'</p><p>Замеров понадобилось: '+n+'.</p>';Q('.m2-p').innerHTML='Почему так\u00a0▾';obj(1,1)}
  function nach(){var s={};D.upr.forEach(function(u){s[u[0]]=!!u[1]});return s}
  function vyhod(){test=resh=false;fault=null;osh='ok';nachalo();A('[data-tl]').forEach(function(l){l.classList.remove('on')})}

  /* ---------- нажатия ---------- */
  el.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b||!el.contains(b))return;var d=b.dataset;
    if(d.ask){once('razbor_pomoshnik');return}
    once('razbor_nazhal');
    if(b.classList.contains('m2-p')){obj(Q('.m2-o').hidden,resh);return}
    if(d.a==='zakr'){obj(0,resh);return}
    if(d.a==='esche'||d.a==='isk'){zagadka();return}
    if(d.a==='vyhod'){var g=resh&&(D.test.var[fault[0]].m||fault[0]);vyhod();risuy();gasi();zeleno(g);obj(0);return}
    if(d.c){var t0=Q('.m2-z').textContent+chisto+OB;S[d.c]=!S[d.c];risuy();gasi();if(t0===Q('.m2-z').textContent+chisto+OB)teZhe();if(osh!=='ok')mesto(tek.bm?null:osh);else mesto(tek.m);obj(0);return}
    if(d.o){var st=osh;osh=d.o;
      if(osh==='ok'){nachalo();risuy();gasi();zeleno(st!=='ok'&&st)}
      else{var q=(D.me[osh]||{}).s;D.upr.forEach(function(u){S[u[0]]=q?!!q[u[0]]:true});risuy();mesto(osh);fokus(D.me[osh],tek.w)}
      obj(0);return}
    if(d.p&&fault&&!resh){zamer(b);return}
    if(d.v&&fault&&!resh)otvet(b)});
  /* телефон: кнопки ушли под нижнюю панель или картинка за край — ставим машину к верху экрана */
  el.addEventListener('click',function(e){if(SHIR.matches||!e.target.closest('.m2-ek'))return;var p=document.querySelector('.mbar'),v=Q('.m2-v').getBoundingClientRect(),n=p&&p.offsetHeight?p.getBoundingClientRect().top:innerHeight,s=parseFloat(el.style.getPropertyValue('--sh'))||0;if(v.top<s-2||Q('.m2-u').getBoundingClientRect().bottom>n+1&&v.top>s+2)scrollBy({top:v.top-s,behavior:TIHO?'auto':'smooth'})});
  function zeleno(f){if(!f){mesto(null);return}mesto(f,1);t2=setTimeout(function(){mesto(null)},2600)}
  var k=0;setInterval(function(){if(!el.classList.contains('viden')||TIHO)return;var sk=A('[data-pb]').filter(function(g){return (PR[g.dataset.pb]||0).length});if(sk.length){k++;sk.forEach(function(g){strel(g,PR[g.dataset.pb],k)})}},1300);
  if(OCH.length)setInterval(function(){if(TIHO||!el.classList.contains('viden')||!est(tek.mig,D.och[0]))return;k++;var m=2*(OCH.length-1),i=k%m;if(i>=OCH.length)i=m-i;OCH.forEach(function(x,j){x.style.opacity=j===i?1:0})},175);
  nachalo();risuy('start');obj(0);SHIR.addEventListener('change',function(){obj(0,resh)});
  el._m2={rule:rule,S:S,D:D,tek:function(){return tek}};
}
/* машина на экране: крутим движение, прячем стрелку «наверх», учитываем липкую шапку и нижнюю панель */
function mery(el){
  var h=document.querySelector('header'),s=h&&/sticky|fixed/.test(getComputedStyle(h).position)?h.getBoundingClientRect():null,p=document.querySelector('.mbar'),q=p?p.getBoundingClientRect():null;
  if(scrollY>150)el.style.setProperty('--sh',(s&&s.top>-2&&s.top<2?Math.round(s.height):0)+'px');el.style.setProperty('--nb',(q?Math.round(q.height):0)+'px')}
var L=[].slice.call(document.querySelectorAll('[data-mr2]')),vid=0;
if('IntersectionObserver' in window){
  var near=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){near.unobserve(e.target);init(e.target);mery(e.target)}})},{rootMargin:'500px'});
  var vis=new IntersectionObserver(function(x){x.forEach(function(e){var r=e.target.closest('.mr2'),b=r.classList.contains('viden');if(b!==e.isIntersecting){r.classList.toggle('viden',e.isIntersecting);vid+=e.isIntersecting?1:-1;document.documentElement.classList.toggle('m2-vid',vid>0)}if(e.isIntersecting)mery(r)})},{rootMargin:'-60px 0px -60px 0px'});
  L.forEach(function(e){near.observe(e);vis.observe(e.querySelector('.m2-ek'))})
}else L.forEach(function(e){init(e);e.classList.add('viden')});
})();
