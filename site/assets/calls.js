/* avtoelektrik-pro.kz — «Звонок от 40 сек»: метка рекламы Google → наш сервер при нажатии «Позвонить» (номер клиента не знаем и не шлём) */
(function(){
  var K='aeAdClick', TTL=90*864e5, API='https://mastera.avtoelektrikpro-apps.workers.dev/api/call-click', OWN='7011211110';
  function get(){ try{ var v=JSON.parse(localStorage.getItem(K)||'null'); return v&&v.g&&(Date.now()-v.t)<TTL?v:null; }catch(e){ return null; } }
  try{
    var q=new URLSearchParams(location.search), n=['gclid','gbraid','wbraid'];
    for(var i=0;i<n.length;i++){ var g=q.get(n[i]); if(g&&/^[A-Za-z0-9_-]{10,300}$/.test(g)){ localStorage.setItem(K,JSON.stringify({g:g,k:n[i],t:Date.now()})); break; } }
  }catch(e){}
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href^="tel:"]'):null; if(!a)return;
    var d=(a.getAttribute('href')||'').replace(/\D/g,''); if(d.slice(-OWN.length)!==OWN)return;   /* партнёрские номера — мимо */
    var v=get(); if(!v)return;
    var b=JSON.stringify({g:v.g,k:v.k});
    try{ if(!(navigator.sendBeacon&&navigator.sendBeacon(API,b))){ fetch(API,{method:'POST',body:b,keepalive:true,mode:'no-cors'}); } }catch(e){}
  },true);
})();
