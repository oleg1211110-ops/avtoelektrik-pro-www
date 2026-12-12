/* avtoelektrik-pro.kz — лёгкие интерактивы: счётчики, квиз, обратный звонок, мини-диагностика, формы. */
(function(){
'use strict';
var WA=(window.__SITE_WA||'77011211110'), TEL=(window.__SITE_TEL||'+77011211110');
var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s);}
function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function wa(text){return 'https://wa.me/'+WA+(text?'?text='+encodeURIComponent(text):'');}

/* Google Ads — конверсия «Заявка с сайта» (метка из кабинета Олега).
   Шлём ТОЛЬКО на сильные действия, которые автоматика Google сама НЕ считает: отправку формы,
   завершение квиза и обратный звонок. Простые клики по тел:/WhatsApp здесь НЕ трогаем — их уже
   считает Google («клик по телефону», «клик WhatsApp»); если дублировать своим fireLead, выходит
   двойной счёт, и реклама крутит бюджет на раздутые цифры (разбор слива 01.12).
   Беакон переживает переход (gtag через sendBeacon). В предпросмотре gtag нет — тихо ничего. */
var LEAD_SEND_TO='AW-972695651/DxMVCJfywr4dEOPQ6M8D';
function fireLead(){ if(typeof gtag==='function'){ try{ gtag('event','conversion',{send_to:LEAD_SEND_TO,value:1.0,currency:'USD'}); }catch(e){} } }
document.addEventListener('submit',function(e){ var f=e.target; if(f&&f.matches&&f.matches('form.form')){ fireLead(); } },true);

/* «Поделиться» — системный шэринг (все приложения телефона); запасной вариант — копирование ссылки или WhatsApp */
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('.ao-share'):null; if(!b)return;
  e.preventDefault();
  var t=b.getAttribute('data-sh-t')||document.title, u=b.getAttribute('data-sh-u')||location.href, full=t+' '+u;
  if(navigator.share){ navigator.share({title:t,text:t,url:u}).catch(function(){}); return; }
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(full).then(function(){ var o=b.textContent; b.textContent='Ссылка скопирована ✓'; setTimeout(function(){b.textContent=o;},2500); },function(){ window.open('https://wa.me/?text='+encodeURIComponent(full),'_blank','noopener'); }); }
  else { window.open('https://wa.me/?text='+encodeURIComponent(full),'_blank','noopener'); }
});

/* кнопка «Наверх» — появляется при прокрутке, плавно поднимает страницу */
(function(){var b=document.querySelector('.to-top'); if(!b) return;
  var on=function(){ b.classList.toggle('show',(window.scrollY||document.documentElement.scrollTop)>500); };
  window.addEventListener('scroll',on,{passive:true}); on();
  b.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
})();

/* Счётчики — набегают при входе в экран; без JS уже показано финальное число. */
function animateCount(el){
  var to = parseFloat(el.getAttribute('data-count')); if(isNaN(to))return;
  var dec = (el.getAttribute('data-count').split('.')[1]||'').length;
  var suf = el.getAttribute('data-suf')||''; var dur=900, t0=null;
  if(rm){el.textContent=to.toFixed(dec).replace('.',',')+suf;return;}
  function step(ts){ if(!t0)t0=ts; var p=Math.min((ts-t0)/dur,1); var v=(to*(0.2+0.8*p));
    el.textContent=(p>=1?to:v).toFixed(dec).replace('.',',')+suf; if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
var counters=$all('[data-count]');
if(counters.length){
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){animateCount(e.target);io.unobserve(e.target);}});},{threshold:.4});
    counters.forEach(function(c){io.observe(c);});
  } else counters.forEach(animateCount);
}

/* Мобильное меню: закрываем при клике по пункту. Иначе якорь («Вопросы» → #faq, «Отзывы» → #otzyvy)
   открывается ПОД полноэкранным оверлеем меню — выглядит, будто ссылка «тупит». Якорь на этой же
   странице доводим скроллом сами (с учётом scroll-margin под шапкой). */
(function(){
  var cb=document.getElementById('nav-t'); var menu=$('nav.menu');
  if(!cb||!menu) return;
  menu.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null; if(!a) return;
    cb.checked=false;
    var h=a.getAttribute('href')||'', i=h.indexOf('#');
    if(i>-1){
      var id=h.slice(i+1), t=id&&document.getElementById(id);
      if(t){ e.preventDefault(); if(history.replaceState){try{history.replaceState(null,'','#'+id);}catch(_){}} t.scrollIntoView(); }
    }
  });
})();

/* Появление по скроллу: .shown при входе во вьюпорт. При любом сбое анимации/JS текст остаётся видимым
   (базовый .reveal{opacity:1}; прячем только html.js .reveal при разрешённом движении). Элементы уже в/над
   вьюпортом и внутри горизонтального скролла (.hscroll) показываем сразу, чтобы текст не пропадал. */
(function(){
  var els=$all('.reveal'); if(!els.length) return;
  function show(el){el.classList.add('shown');}
  if(rm || !('IntersectionObserver' in window)){ els.forEach(show); return; }
  // threshold 0: показываем, как только появился край. Высокие блоки (выше вьюпорта) порог по доле
  // не набирают никогда — их показываем сразу, иначе текст остался бы невидимым.
  var vo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);vo.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px -8% 0px'});
  var vh=window.innerHeight||document.documentElement.clientHeight||0;
  // внутри горизонтальной карусели (overflow-x: auto/scroll — .hscroll, .rev-carousel, .news-carousel)
  // элемент, сдвинутый вбок, по вертикальному наблюдателю не появится никогда — показываем сразу.
  function inHScroll(el){
    var n=el.parentElement;
    while(n && n!==document.body){
      var ox=getComputedStyle(n).overflowX;
      if(ox==='auto'||ox==='scroll') return true;
      n=n.parentElement;
    }
    return false;
  }
  els.forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top < vh || r.height > vh*0.7 || inHScroll(el)){ show(el); }
    else { vo.observe(el); }
  });
  // Страховка от невидимого текста: показываем по скроллу напрямую (не только через IO), и через 2.5с — всё оставшееся.
  function sweep(){ var h=window.innerHeight||0; for(var i=0;i<els.length;i++){ var e=els[i]; if(!e.classList.contains('shown') && e.getBoundingClientRect().top < h*0.95) show(e); } }
  var _t=false; function _onSc(){ if(_t)return; _t=true; requestAnimationFrame(function(){_t=false;sweep();}); }
  window.addEventListener('scroll',_onSc,{passive:true}); window.addEventListener('resize',_onSc,{passive:true}); window.addEventListener('load',sweep);
  setTimeout(function(){ for(var i=0;i<els.length;i++) show(els[i]); }, 2500);
})();

/* График работы — статус «открыто/закрыто» и подсветка «сегодня» по времени Алматы (UTC+5). */
(function(){
  var box=$('.sched'); if(!box) return;
  var wd, mins;
  try{
    var pr=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Almaty',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    var o={}; pr.forEach(function(p){o[p.type]=p.value;});
    var wm={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    wd=wm[o.weekday]; mins=(parseInt(o.hour,10)%24)*60+parseInt(o.minute,10);
    if(isNaN(wd)||isNaN(mins)) return;
  }catch(e){ return; }
  var key='sun', open=false;
  if(wd>=1&&wd<=5){ key='wd'; open=mins>=540&&mins<1080; }
  else if(wd===6){ key='sat'; open=mins>=540&&mins<900; }
  var row=box.querySelector('.sched-rows li[data-day="'+key+'"]'); if(row)row.classList.add('today');
  var st=box.querySelector('[data-sched]');
  if(st){ st.textContent=open?'Сейчас открыто':'Сейчас закрыто'; st.classList.add(open?'open':'closed'); }
})();

/* Квиз «Что с машиной?» — 3 шага → WhatsApp с заполненным текстом. */
$all('.quiz').forEach(function(q){
  var steps=$all('.q-step',q), fill=$('.bar>i',q), ans=[], idx=0;
  function show(i){ idx=i; steps.forEach(function(s,k){s.classList.toggle('on',k===i);}); if(fill)fill.style.transform='scaleX('+((i+1)/steps.length)+')'; }
  $all('.opt',q).forEach(function(b){
    b.addEventListener('click',function(){
      var s=b.closest('.q-step'); var si=steps.indexOf(s); ans[si]=b.getAttribute('data-v')||b.textContent.trim();
      if(si<steps.length-1){show(si+1);}
      else{
        var txt='Здравствуйте, Олег! Нужна помощь автоэлектрика.\n'+ans.filter(Boolean).map(function(a,i){return (i+1)+') '+a;}).join('\n')+'\nПодскажите, пожалуйста, что делать?';
        fireLead(); window.location.href=wa(txt);
      }
    });
  });
  $all('.back',q).forEach(function(b){b.addEventListener('click',function(){if(idx>0)show(idx-1);});});
  show(0);
});

/* Обратный звонок «Перезвоню за 1 минуту» */
$all('[data-callback]').forEach(function(btn){
  btn.addEventListener('click',function(e){
    e.preventDefault();
    var txt='Здравствуйте, Олег! Перезвоните, пожалуйста — нужна консультация автоэлектрика.';
    fireLead();
    // десктоп → WhatsApp, мобильный → предложим звонок
    if(/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)){ window.location.href='tel:'+TEL; }
    else { window.open(wa(txt),'_blank'); }
  });
});

/* Мини-диагностика: симптом → совет «сначала сам» → звонок */
$all('.diag').forEach(function(d){
  var sel=$('.diag-sym',d), out=$('.diag-out',d);
  if(!sel||!out)return;
  var data={};
  try{data=JSON.parse(d.getAttribute('data-diag')||'{}');}catch(e){}
  sel.addEventListener('change',function(){
    var k=sel.value, t=data[k];
    if(!t){out.innerHTML='';out.style.display='none';return;}
    out.innerHTML='<div class="card" style="margin-top:12px"><b>Что можно проверить самому:</b><div class="prose" style="margin-top:8px">'+t+'</div>'+
      '<div class="cta" style="margin-top:14px"><a class="btn wa" href="'+wa('Здравствуйте, Олег! '+ (sel.options[sel.selectedIndex].text) +' — не помогло, нужна помощь.')+'">Не помогло — написать Олегу</a>'+
      '<a class="btn ghost" href="tel:'+TEL+'">Позвонить</a></div></div>';
    out.style.display='block';
  });
});

/* Умные формы: валидация + отправка в WhatsApp (бэкенд форм — у Сергея, пока prefill) */
$all('form.form').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault(); var ok=true;
    $all('[required]',f).forEach(function(i){
      var bad=!i.value.trim() || (i.type==='tel' && i.value.replace(/\D/g,'').length<10);
      i.classList.toggle('bad',bad); var er=i.parentNode.querySelector('.err'); if(er)er.style.display=bad?'block':'none'; if(bad)ok=false;
    });
    if(!ok)return;
    var name=(f.querySelector('[name=name]')||{}).value||'', phone=(f.querySelector('[name=phone]')||{}).value||'', msg=(f.querySelector('[name=msg]')||{}).value||'';
    var txt='Заявка с сайта:\nИмя: '+name+'\nТелефон: '+phone+(msg?('\nВопрос: '+msg):'');
    window.open(wa(txt),'_blank');
    toast('Открываю WhatsApp — отправьте сообщение Олегу');
    f.reset();
  });
});
function toast(m){var t=$('#toast'); if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);} t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on');},3200);}

/* внешние ссылки (другой домен) — открывать в новой вкладке, чтобы не терять сайт (совет Сергея, 24.11); rel дополняем, а не затираем: nofollow из разметки (подвал «OneService», карта, карточка приложения) остаётся (11.12) */
document.querySelectorAll('a[href]').forEach(function(a){try{var u=new URL(a.href,location.href);if((u.protocol==='http:'||u.protocol==='https:')&&u.host!==location.host){a.target='_blank';var r=(a.getAttribute('rel')||'').split(/\s+/).filter(Boolean);['noopener','noreferrer'].forEach(function(x){if(r.indexOf(x)<0)r.push(x);});a.rel=r.join(' ');}}catch(e){}});

/* PWA */
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){});});}
})();


/* ── помощник Олега (вынесен из страниц в общий файл) ── */
(function(){
  var openers=document.querySelectorAll('.pbot-open'), panel=document.getElementById('pbotPanel'),
      log=document.getElementById('pbotLog'), inp=document.getElementById('pbotInput'),
      sendBtn=document.getElementById('pbotSend'), mic=document.getElementById('pbotMic'),
      closeBtn=document.getElementById('pbotClose');
  if(!openers.length||!panel) return;
  var WA=(window.__SITE_WA||'77011211110'), started=false;

  var KB=[
   {k:['не заводит','стартер крут','схватыва','не запуск','крутит но','заводится но'],t:'не заводится, стартер крутит',
    a:'Если стартер крутит, но не схватывает — чаще всего нет искры или топлива.\n\nЧто проверить самому:\n• Включите зажигание и послушайте у бака — бензонасос должен коротко зажужжать. Нет звука — по баку можно легонько стукнуть, иногда насос «оживает».\n• Проверьте предохранители (насос, зажигание).\n• Недавно отключали АКБ или лезли в сигналку? Возможен иммобилайзер — не видит ключ.\n\nНе ожило — отправьте мне, подскажу по вашей машине.'},
   {k:['не крут','щелч','щёлк','клац','молчит','тишина','не реагир','поворачиваю ключ'],t:'стартер не крутит / щелчки',
    a:'Стартер не крутит или щёлкает — обычно питание или сам стартер.\n\nСами:\n• Включите фары — горят ярко или тускло? Тускло → слабый аккумулятор или клеммы.\n• Пошевелите клеммы АКБ, зачистите, если окисел.\n• При повороте ключа можно легонько стукнуть по стартеру — если схватил, стартер под замену.\n\nОсталось молчать — пишите, посмотрим вместе.'},
   {k:['check','чек','горит ошиб','значок','лампа','джеки','ошибка на пан','p0','p1','горит двиг'],t:'горит Check / ошибка',
    a:'Горит Check — машина пишет код, по нему видно направление.\n\nСами:\n• Знаете код (вид Pxxxx)? Гляньте его в разделе кодов на сайте.\n• Сканером: считайте код, сбросьте, прокатитесь, посмотрите — вернулся или нет.\n\nНазовите мне код и марку — скажу, что это и опасно ли ехать.'},
   {k:['дёрга','дерга','рывк','плохо ед','не тянет','пропала тяга','тяги нет','не набира','нажима','даю газ','на газ','пропуск'],t:'дёргается при газе / плохо едет',
    a:'Дёргается при нажатии на газ — чаще всего это пропуски зажигания, реже бензонасос не даёт нужной производительности.\n\nСначала сами:\n• Вспомните, давно ли меняли свечи зажигания и топливный фильтр.\n• После чего началось — что недавно делали с машиной?\n• Горит Check? Считайте код сканером (ELM327) и пришлите мне.\n\nИногда машина не набирает обороты из-за дроссельной заслонки: фишка, разъём или сам дроссель.\n\nДальше подключаю сканер, смотрю ошибки и говорю точно. Напишите марку и что уже меняли.'},
   {k:['оборот','плавают','глохн','троит','дёрга','дерга','холост','подсос','дроссел'],t:'плавают обороты / глохнет',
    a:'Плавают обороты или глохнет — чаще дроссель, подсос воздуха или ДМРВ.\n\nСами:\n• Осмотрите патрубки после воздушного фильтра на трещины и хомуты (подсос).\n• Недавно мыли двигатель или снимали впуск? Проверьте разъёмы датчиков.\n\nНапишите, когда глохнет (на холодную/горячую, на холостых/в движении) — подскажу точнее.'},
   {k:['расход','перерасход','много ест','жрет','много бензина','больше топлива','аппетит','много топлива','ест бензин','большой расход'],t:'большой расход топлива',
    a:'Большой расход топлива — сначала смотрим базу, чаще всего дело в расходниках и датчиках.\n\nСначала сами — вспомните, давно ли меняли:\n• Воздушный фильтр (забитый — мотор «душится» и ест больше).\n• Свечи зажигания (старые — пропуски, лишний расход).\n• Топливный фильтр.\nЕщё влияет: давление в шинах, долгие прогревы и холостой ход, стиль езды, кондиционер.\n\n🔌 Есть сканер (OBD-II)? Подключите и сравните с нормой:\n• Топливные коррекции STFT+LTFT — норма ±10%. Сильный минус = мотор сбрасывает лишнее топливо (что-то льёт богато).\n• Кислородный датчик (верхний, лямбда) — на холостых быстро прыгает 0,1↔0,9 В, несколько раз в секунду. Завис высоко или ленивый — врёт, отсюда перерасход.\n• Датчик температуры ОЖ — на прогретом ~90°C. Показывает низкую (мотор «думает», что холодный) — льёт богатую смесь.\n• ДМРВ на холостых ~2–4 г/с (зависит от объёма мотора); завышает — лишнее топливо.\nИ посмотрите коды ошибок.\n\nРазобрались сами — супер, для этого и делаю. Нет сканера или нужна помощь — напишите, что меняли и что показывает, или жмите кнопку и отправьте мне.'},
   {k:['evap','адсорбер','пары бензин','запах бензин','пахнет бензин','клапан продувк','p0440','p0441','p0442','p0443','p0444','p0446','p0455','p0456','p0457','не держит бак','крышка бака','негерметич','давление в баке'],t:'система EVAP (улавливание паров)',
    a:'Система EVAP ловит пары бензина из бака. Чаще всего виноват клапан продувки адсорбера, негерметичность (крышка бака, шланги, адсорбер) или датчик давления в баке.\n\nСначала сами:\n• Проверьте крышку бензобака — щёлкает ли при закрытии, цела ли резинка. Неплотная крышка — самая частая причина Check по EVAP.\n• Осмотрите шланги и трубки EVAP у адсорбера и бака на трещины.\n• Знаете код (вид P0440–P0457)? Гляньте его в разделе кодов на сайте.\n\nНапишите марку и код или симптом — подскажу, клапан это, утечка или датчик, и что реально проверить дымом.'},
   {k:['стеклопод','печк','фар','прикурив','не включ','магнитол','плафон','предохран','реле','пропал свет','не работает свет','нет света'],t:'не работает электрика',
    a:'Не работает узел электрики — начинайте с питания этой цепи.\n\nСами:\n• Найдите и проверьте предохранитель именно этой цепи (схема на крышке блока).\n• Перегорел — поставьте такой же. Снова сгорел → где-то замыкание, дальше не угадывайте.\n\nНапишите, что именно не работает — подскажу, где искать массу и реле.'},
   {k:['после ремонт','поменял','снимал','снял','ставил','делал ход','развал','поменяли колес','снимали рул','после замен','загорелась после'],t:'проблема после ремонта',
    a:'Если беда вылезла сразу после ремонта — почти всегда задели разъём или датчик того узла.\n\nВспомните, что делали:\n• Ходовка/колесо → смотрите датчик ABS того колеса (фишка, разъём).\n• Снимали руль/рейку → датчик угла поворота.\n• Магнитный датчик (ABS, коленвал) часто просто в грязи или стружке — снять и почистить.\n\nНапишите, что именно делали — скажу, какой датчик смотреть.'},
   {k:['иммобил','не видит ключ','чип','метк','ключ не','сигнализац','обходчик'],t:'иммобилайзер / ключ',
    a:'Похоже на иммобилайзер — машина не узнаёт ключ.\n\nСами:\n• Попробуйте второй ключ.\n• Поднесите ключ вплотную к метке или замку (сел элемент в ключе — частая причина).\n• Недавно ставили сигналку? Могли задеть обходчик или проводку.\n\nНе помогло — пишите, с ключами и метками разбираюсь.'},
   {k:['садится акк','садится акб','садит акб','разряж','за ночь','утечк','не держит','разрядил','акб сад','аккумулятор сад'],t:'садится АКБ / утечка тока',
    a:'АКБ садится за ночь — либо сам аккумулятор устал, либо утечка тока.\n\nСами:\n• Проверьте возраст и заряд АКБ (часто ему уже 5+ лет).\n• Вспомните, что добавляли: сигналка, магнитола, регистратор на постоянном плюсе — частые виновники.\n\nАКБ свежий, а всё равно садится — нужна проверка утечки, пишите.'},
   {k:['дизел','мочевин','adblue','адблю','scr','сажев','разнос','солярк','не глохнет','сам газ'],t:'дизель / мочевина (AdBlue/SCR)',
    a:'Дизель и мочевина (AdBlue/SCR) — это моя тема.\n\nКоротко:\n• Горит ошибка AdBlue — не глушите надолго, часто уходит в ограничение мощности.\n• Дизель пошёл в разнос (сам газует) — глушите передачей или перекрытием впуска, это опасно.\n\nНапишите марку и что горит или как ведёт — разберём по потоку данных.'},
   {k:['камаз','грузов','фур','газель','тягач','тахограф','спидометр','отвязк','эбу','ebu','маз','даф','ман','скани','вольво'],t:'грузовик / ЭБУ',
    a:'С грузовыми работаю (КамАЗ, европейцы, мочевина, ремонт ЭБУ).\n\nСами:\n• Назовите марку и что беспокоит (не заводится, ошибка, мочевина, спидометр).\n• Если после ремонта — вспомните, что крутили.\n\nНапишите — скажу, едет ли оно само или нужен выезд.'},
   {k:['диагностик','сколько сто','цена','выезд','приедеш','записат','сканер','проверить машину','компьютерн'],t:'диагностика / выезд / цена',
    a:'Компьютерная диагностика на сервисе от 10 000 ₸, выезд с диагностикой от 15 000 ₸.\n\nЧтобы я сразу приехал с нужным — опишите машину и симптом и жмите кнопку ниже. Если просто спросить — звоните, часто подскажу по телефону бесплатно.'}
  ];

  function norm(s){return (s||'').toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();}
  function match(t){var n=norm(t),best=null,bs=0;for(var i=0;i<KB.length;i++){var sc=0,ks=KB[i].k;for(var j=0;j<ks.length;j++){if(n.indexOf(ks[j])>=0)sc++;}if(sc>bs){bs=sc;best=KB[i];}}return bs>0?best:null;}

  /* Точные темы из приложения (src/app.html: R_hu_install, R_tk_kpp, R_at_limp и их правила поиска; перенос 08.12.2026).
     Проверяются РАНЬШЕ подсчёта слов KB: иначе «магнитола» уходит в «не работает электрика», а «грузовик» — в общий грузовой ответ.
     Совет с тахографом — утверждённая фраза Олега (07.12), дословно как в приложении, смысл не менять. Условие «если датчики
     одинаковые» обязательно: так не на всех грузовиках. Без слова «грузовик» коробку в аварии ведём как легковую (как приложение),
     с кнопкой «У меня грузовик». */
  var TK_W='(грузовик|грузовой|грузовая|грузовом|фур[аеуы](?![а-я])|тягач|самосвал|камаз|kamaz|(^|[^а-я])маз(?![а-я])|даф(?![а-я])|скани|scania|актрос|actros|аксор|axor|атего|atego|шакман|shacman|хово(?![а-я])|howo|ситрак|sitrak)',
      TK_BOX='(коробк|коробочк|кпп|ай[\\s-]*шифт|i[\\s-]*shift)',
      TK_AV='(в\\s*авари(и|ю|йк)|авари[а-я]*\\s*режим|не\\s*перекл|на\\s*одн(ой|ом|у)\\s*передач)',
      TK_SPD='(датчик|датчиг|сенсор)[а-я]*\\s*скорост',
      TK_SHIFT='(не\\s*переключа[а-я]*\\s*(передач|скорост)|не\\s*переключа[а-я]*\\s*[.!?]*\\s*$|на\\s*одн(ой|ом|у)\\s*передач)',
      TK_NOT='^(?!.*(после\\s*(авари|дтп)|попал[а-я]*\\s*в|печк|отопит|вентилят|дворник|климат|раздат|входн|первичн|промежуточн))',
      TK_SAY=TK_BOX+'[^.]{0,60}('+TK_AV+'|'+TK_SPD+')|('+TK_AV+'|'+TK_SPD+')[^.]{0,60}'+TK_BOX+'|'+TK_SHIFT,
      TK_ERR='(?!.*(тахограф|колес|abs|абс|спидометр))(?=.*'+TK_SPD+')(?=.*(ошибк|код|авари))';
  var RX=[
   {re:[/^(?!.*(рус+ифик|русск|сажа|сади[тл]|разряж|сел[аио]?\s*акк))(?=.*(магнитол|мультимеди|головн[а-я]*\s*устройств|[кk][еe][уyй]\s*[12]))(?=.*(подключ|установ|постав|провод|фишк|распинов|[кk][еe][уyй]\s*[12]|кнопк[а-я]*\s*(на\s*)?рул|декодер|canbus|кан\s*бас))/],
    t:'подключение Android-магнитолы',
    a:['Android-магнитолы обычно берут под свою модель машины: в комплекте рамка и штатная фишка. Старую магнитолу снимают, новую подключают по фишкам — без резки проводов. KEY1 и KEY2 — это кнопки на руле.',
       'Что можно сделать самому:\n• Магнитола под вашу модель — снимите старую и подключите новую в штатные фишки машины, переходник идёт в комплекте. Ничего резать не нужно.\n• Провода KEY1 и KEY2 — для кнопок на руле. Их соединяют с проводами кнопок руля (в штатной фишке или в переходнике из комплекта). Потом в настройках магнитолы, в разделе «Кнопки руля», обучают каждую кнопку: нажали — выбрали действие.\n• Если кнопки руля в машине работают по шине CAN, KEY1 и KEY2 не нужны: ставят CAN-декодер (canbus-блок). Он обычно идёт в комплекте с магнитолой под модель.\n• Универсальную магнитолу без переходника подключают по цветам: жёлтый — +12 В постоянно, красный — зажигание (ACC), чёрный — масса. Жёлтый попадёт на зажигание — магнитола будет терять настройки. Красный попадёт на постоянный плюс — не будет выключаться и посадит аккумулятор.\n• Перед подключением внимательно прочитайте инструкцию к магнитоле: обычно там указаны нюансы именно вашего комплекта — какой провод куда, нужен ли CAN-декодер, как настроить кнопки руля и камеру.',
       '💡 Из практики: Android-магнитолы обычно берут под определённую модель машины: снимаю старую магнитолу и по фишкам подключаю новую — в этом их и фишка, без всяких сложностей.',
       'После установки не работают камера, кнопки руля или звук, появились ошибки — это уже ко мне: подключу магнитолу и кнопки руля, разберусь с камерой и ошибками после установки. Можно на выезде. Напишите марку машины и что именно не работает.']},
   {re:[new RegExp(TK_NOT+'(?=.*'+TK_W+')(?:.*('+TK_SAY+')|'+TK_ERR+')')],
    t:'грузовик: коробка в аварийном режиме',
    a:['Если блок управления коробкой не получает сигнал скорости, он может включить аварийный режим и перестать нормально переключать передачи. Сначала посмотрите ошибки: по ним видно, в датчике скорости ли дело.',
       '⚠️ Прежде чем лезть под машину: заглушите двигатель, выключите зажигание, затяните стояночный тормоз и поставьте упоры под колёса.',
       'Что сделать самому:\n• Вспомните, что недавно делали с машиной: снимали коробку или кардан, меняли датчик, трогали проводку. С этого и начинайте проверку.\n• Прочитайте ошибки во всех блоках, а не только в коробке: на панели приборов или сканером.\n• Осмотрите разъём и провод датчика скорости на коробке: нет ли окислов и перетёртых мест.\n• Проверьте напряжение бортовой сети (24 В) и массу: аккумуляторы, клеммы, провод массы.',
       '💡 Чтобы доехать до сервиса, если ошибка по датчику скорости\nЕсли на коробке рядом стоят два одинаковых датчика — датчик скорости коробки и датчик тахографа (одинаковые корпус и фишка), можно поменять их разъёмы местами: коробка получит сигнал с исправного датчика и снова будет переключаться.\nЭто только чтобы доехать до сервиса: тахограф останется на неисправном датчике и запишет ошибку. Пломбы не срывать. После ремонта разъёмы вернуть на место.',
       'Дальше — ко мне: проверю датчик и проводку, восстановлю. Есть код ошибки или SPN — напишите его сюда, дам разбор.'],
    l:['🔧 Диагностика грузовых','/kompyuternaya-diagnostika-gruzovykh-avto-v-almaty']},
   {re:[new RegExp('^(?!.*(тахограф|колес|abs|абс|акпп|вариатор|автомат(?!изир)|входн|первичн|промежуточн))(?:.*'+TK_SPD+'[а-я]*[^.]{0,30}'+TK_BOX+'|.*'+TK_BOX+'[а-я]*[^.]{0,30}'+TK_SPD+')')],
    t:'датчик скорости коробки', w:0,
    a:['Уточните, пожалуйста: это грузовик или легковая? От этого зависит, что проверить самому.'],
    c:['Грузовик: коробка в аварии','Легковая: коробка в аварии']},
   {re:[new RegExp(TK_NOT+'(?:.*(коробк[а-я]*|кпп)(\\s+[а-я]+){0,2}\\s+в\\s+авари(и|ю|йк)|.*(авари[а-я]*\\s*режим[а-я]*[^.]*кпп|кпп[^.]*авари[а-я]*\\s*режим))'),
        /(на\s*)?одн(ой|ом|у)\s*передач|(авари[а-я]*|аварийн[а-я]*)\s*режим[а-я]*[^.]*(коробк|акпп|автомат|вариатор)|(коробк|акпп|вариатор)[^.]*авари[а-я]*\s*режим/],
    t:'коробка в аварийном режиме',
    a:['Когда блок управления коробкой видит неисправность, он включает аварийный режим: машина едет на одной передаче (часто на 2-й или 3-й), не переключается, а D включается с толчком. Так коробка защищает себя.',
       'Что можно сделать самому:\n• Вспомните, после чего началось: меняли масло, снимали коробку, трогали проводку, садился аккумулятор?\n• Остановитесь, заглушите двигатель на 1–2 минуты и заведите снова — иногда режим сбрасывается до следующей ошибки.\n• Проверьте аккумулятор и клеммы: при низком напряжении блок коробки может уходить в аварийный режим.\n• Осмотрите фишки и разъёмы, которые идут к коробке и её датчикам: нет ли влаги и окисления. Заодно проверьте предохранители.\n• Проверьте, горят ли стоп-сигналы: многие коробки используют сигнал педали тормоза. Не горят — предохранитель стопов или концевик над педалью («лягушка»).\n• Посмотрите код ошибки — у коробки это обычно P07xx — и напишите его сюда, дам разбор.\n• Проверьте уровень масла в коробке, если у неё есть щуп, — по руководству.',
       'До сервиса езжайте спокойно, без резких разгонов и без буксировки прицепа. Не прошло — считаю ошибки коробки сканером и найду причину аварийного режима.'],
    c:['У меня грузовик: ошибка датчика скорости']},
   /* Стеклоподъёмники (Олег 12.12.2026, как в приложении R_pw_fuse/R_pw_all): «бывает кнопочка блокировки стеклоподъёмников… это
      касается всех моделей» — первым шагом. Разбор 12.12 (Hyundai): человек написал «проверил всё питание предохранителей, все целы»,
      а получил опять «проверьте предохранитель» (тема «не работает электрика») — теперь «уже проверил» ведёт на следующий шаг.
      Порядок важен: сначала «уже проверил», потом общий ответ. */
   {re:[/^(?!.*(обогрев|подогрев|запотев|потеют|дворник|омыват|тонир|одн[оаи]\s*(стекл|окн|двер|стеклопод)|один\s*стеклопод|только\s*(одн|один)|(стеклопод|стекл|окн)[а-я]*\s*(водител|пассажир)|(водительск|пассажирск|задн|передн|прав|лев)[а-я]*\s*(стекл|окн|стеклопод)))(?=.*(стеклопод|(все|всех|ни\s*одн[оа])\s*(стекл|окн)))(?=.*((предохран|реле|питани|блокир)[а-я]*[^.]*(цел|исправ|провер|прозвон|помен|замен|в\s*порядк|норм|не\s*нажат|выключен|не\s*помог)|(провер|прозвон|помен|замен|смотрел)[а-я]*[^.]*(предохран|реле|питани|блокир)))/],
    t:'стеклоподъёмники: предохранитель цел',
    a:['Блокировка не нажата и предохранитель цел — значит, ищите то, через что проходят все окна: жгут в двери водителя, блок кнопок, реле, питание и массу. Моторчики все разом не ломаются.',
       'Что проверить дальше:\n• Вспомните, что было перед отказом: ставили сигнализацию или магнитолу, снимали обшивку двери, мыли салон, попадала вода — с этого и начните.\n• Центральный замок отказал вместе с окнами — причина скорее всего общая: питание, масса, блок кузова или жгут двери водителя.\n• Откройте дверь водителя и осмотрите резиновую гофру между дверью и кузовом: провода в ней перетираются и ломаются — так бывает на любой машине. Держите кнопку стекла и подвигайте гофру: стекло дёрнулось — перелом провода.\n• Снимите блок кнопок на двери водителя и осмотрите разъём: вода, зелень, подгоревшие контакты. На многих машинах все окна идут через этот блок.\n• Реле стеклоподъёмников ещё не меняли — поменяйте на соседнее с такой же маркировкой.\n• Есть тестер или контролька — проверьте на разъёме блока кнопок плюс 12 В и массу при включённом зажигании. Плюса нет — обрыв от предохранителя или реле до двери, чаще в гофре. Массы нет — найдите болт массы и зачистите.',
       'Плюс и масса есть, а окна молчат — дальше блок кнопок, блок двери или блок кузова. Это уже ко мне: прозвоню жгут и проверю блоки сканером. Можно на выезде.']},
   {re:[/^(?!.*(обогрев|подогрев|запотев|потеют|дворник|омыват|тонир|лобов))(?=.*(стеклопод|(все|всех|ни\s*одн[оа])\s*(стекл|окн)[а-я]*\s*не\s*(работ|опуска|поднима|открыва|закрыва)|(стекл[оа]|окн[оа])\s*не\s*(опуска|поднима|открыва|закрыва)))/],
    t:'не работают стеклоподъёмники',
    a:['Не работают все окна — ищите общую причину: все моторчики сразу ломаются редко.',
       'Что проверить самому:\n• Кнопка блокировки стеклоподъёмников на двери водителя — значок окна или замка, часто перечёркнутый. Её легко нажать случайно, и тогда пассажирские окна не работают со своих кнопок. Нажмите её ещё раз и проверьте окна. Такая кнопка бывает на машинах любых марок.\n• Предохранитель стеклоподъёмников — по схеме на крышке блока (POWER, P/W, WINDOW, обычно 20–30 А).\n• Реле стеклоподъёмников — поменяйте на соседнее с такой же маркировкой.',
       'Не работает одно стекло — предохранитель тут обычно ни при чём: смотрите кнопку этой двери, моторчик и провода в гофре между дверью и кузовом. Моторчик жужжит, а стекло стоит — трос или механизм.',
       'После снятия аккумулятора перестал работать автоподъём — обучите окна: на каждой двери закройте стекло до упора и подержите кнопку на закрывание ещё несколько секунд.'],
    c:['Блокировка не нажата, предохранитель цел — стеклоподъёмники всё равно не работают']}
  ];
  function rxMatch(t){var n=norm(t);for(var i=0;i<RX.length;i++){for(var j=0;j<RX[i].re.length;j++){if(RX[i].re[j].test(n))return RX[i];}}return null;}
  function rxReply(r,t){for(var i=0;i<r.a.length;i++)addBot(r.a[i]);if(r.l)linkBtn(r.l[0],r.l[1]);if(r.c)chips(r.c);if(r.w!==0)waBtn(t,r.t);}

  function el(cls,txt){var d=document.createElement('div');d.className=cls;if(txt!=null)d.textContent=txt;return d;}
  function toBottom(){log.scrollTop=log.scrollHeight;}
  function addUser(t){log.appendChild(el('pbot-msg pbot-u',t));toBottom();}
  function addBot(t){log.appendChild(el('pbot-msg pbot-b',t));toBottom();}

  function waBtn(userText,title){
    var msg='Здравствуйте, Олег! Пишу с сайта.\nВопрос: '+userText+(title?'\n(похоже на: '+title+')':'')+'\nПодскажите, пожалуйста.';
    var a=document.createElement('a');
    a.className='pbot-wa';a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
    a.target='_blank';a.rel='noopener';a.textContent='📲 Отправить Олегу в WhatsApp';
    /* клик по этой wa.me-ссылке считает сама автоматика Google («клик WhatsApp») — свой fireLead не шлём, чтобы не задваивать */
    log.appendChild(a);toBottom();
  }
  function linkBtn(txt,href){
    var a=document.createElement('a');a.className='pbot-lnk';a.href=href;a.textContent=txt;
    try{if(new URL(href,location.href).host!==location.host){a.target='_blank';a.rel='noopener';}}catch(e){}
    log.appendChild(a);toBottom();
  }
  /* Коды ошибок (Олег 01.12.2026, ключ роста «разбор полёта по коду»): человек пишет код — помощник сразу даёт
     готовый разбор из /assets/kody-bot/<код>.json (собирает site_new.write_kody_bot из tools/kody_deep.json):
     что значит, что проверить самому, можно ли ехать, когда остановиться + страница кода + услуга «по смыслу»
     (та же, что на страницах кодов). Русские буквы-двойники (Р0420, С1200, В1342) и «О» вместо нуля понимаем.
     Готового разбора у кода нет — даём ссылку на страницу кода и WhatsApp. */
  var KODY='https://help.avtoelektrik-pro.kz/kody/';
  function findCode(t){
    var s=(t||'').toUpperCase();
    /* «U116700», «P0420-00»: последние 2 знака — байт типа отказа UDS (так пишут сканеры) — берём сам код (как в приложении, 04.12) */
    var m=s.match(/(?:^|[^0-9A-Z])([PBCUРСВ])([0-9OО])([0-9A-FАВСЕOО]{3})(?:-?[0-9A-FАВСЕ]{2})?(?![0-9A-Z])/);
    if(!m)return null;
    var mp={'Р':'P','С':'C','В':'B','А':'A','Е':'E','О':'0','O':'0'};
    return (m[1]+m[2]+m[3]).replace(/[РСВАЕОO]/g,function(x){return mp[x];});
  }
  function findSpn(t){var m=(t||'').toUpperCase().match(/(?:SPN|СПН)\s*(\d{2,6})/);return m?m[1]:null;}
  /* индекс страниц кодов, которые реально есть на help: ссылку даём только на них, иначе — «пришлите Олегу» (без 404) */
  var KIDX=null;
  function kodyIndex(){if(KIDX)return Promise.resolve(KIDX);return fetch('/assets/kody-bot/_index.json').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(a){KIDX={};a.forEach(function(s){KIDX[s]=1;});return KIDX;}).catch(function(){return null;});}
  /* «SPN 116700» — часто не SPN, а UDS-код U1167 + байт 00. Как в приложении (04.12): 6 цифр, первая 0–3, страницы
     такого SPN нет, а код «буква + первые 4 цифры» есть (U, P, C, B по очереди) — отвечаем по нему; иначе — как SPN. */
  function udsCode(d){
    if(d.length!==6||'0123'.indexOf(d.charAt(0))<0)return Promise.resolve(null);
    return kodyIndex().then(function(ix){
      if(!ix||ix['spn-'+d])return null;
      var c4=d.slice(0,4),L='UPCB';
      for(var i=0;i<L.length;i++)if(ix[(L.charAt(i)+c4).toLowerCase()])return L.charAt(i)+c4;
      return null;
    });
  }
  function noDeep(code,slug,t,yes,no){kodyIndex().then(function(ix){if(ix&&ix[slug]){addBot(yes);linkBtn('📖 Разбор кода '+code,KODY+slug+'/');}else{addBot(no);}waBtn(t,'код '+code);});}
  function codeReply(code,t,slug){
    slug=slug||code.toLowerCase();
    fetch('/assets/kody-bot/'+slug+'.json').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
      addBot('🔎 '+(d.t||('Код '+code)));
      if(d.svt)addBot(({go:'🟢',care:'🟡',stop:'🔴'}[d.sv]||'⚠️')+' '+d.svt);
      if(d.h)addBot('💡 '+d.h);
      if(d.ca&&d.ca.length)addBot('Частые причины:\n• '+d.ca.join('\n• '));
      if(d.todo&&d.todo.length)addBot('Что проверить самому:\n• '+d.todo.join('\n• '));
      if(d.drive)addBot('🚗 Можно ли ехать? '+d.drive);
      if(d.stop&&d.stop.length){var sh=d.sh||'Когда к мастеру:';addBot((/остановит/i.test(sh)?'🛑 ':'🔧 ')+sh+'\n• '+d.stop.join('\n• '));}
      if(d.url)linkBtn('📖 Полный разбор кода '+code,d.url);
      if(d.svc&&d.svc[0])linkBtn('🔧 К Олегу: '+d.svc[1],d.svc[0]);
      waBtn(t,'код '+code);
    }).catch(function(){
      noDeep(code,slug,t,'Код '+code+' — что он значит, частые причины и что проверить самому — на странице кода. Не уверены — пришлите код Олегу, подскажет по телефону бесплатно.',
        'По коду '+code+' готового разбора у меня пока нет. Пришлите его Олегу с маркой и годом машины — разберёт лично и подскажет, что проверить.');
    });
  }
  function chips(items){
    var wrap=el('pbot-chips');
    items.forEach(function(it){var b=document.createElement('button');b.type='button';b.className='pbot-chip';b.textContent=it;
      b.addEventListener('click',function(){userSay(it);});wrap.appendChild(b);});
    log.appendChild(wrap);toBottom();
  }

  function respond(t){
    var code=findCode(t);
    if(code){codeReply(code,t);return;}
    var spn=findSpn(t);
    if(spn){udsCode(spn).then(function(c){if(c)codeReply(c,t);else codeReply('SPN '+spn,t,'spn-'+spn);});return;}
    var r=rxMatch(t);
    if(r){rxReply(r,t);return;}
    var m=match(t);
    if(m){addBot(m.a);waBtn(t,m.t);}
    else{
      addBot('Понял вас. Чтобы помочь точнее, напишите марку машины и что именно беспокоит (например: «Тойота не заводится, стартер крутит»). А можно сразу отправить вопрос Олегу — ответит лично.');
      waBtn(t,null);
    }
  }
  function userSay(t){t=(t||'').trim();if(!t)return;addUser(t);inp.value='';setTimeout(function(){respond(t);},260);}

  function greet(){
    addBot('Привет! Я помощник Олега. Опишите, что с машиной — подскажу, что проверить самому, а если нужно, отправлю вопрос Олегу уже готовым.\n\nЕсть код ошибки? Просто напишите его (например, P0420) — сразу дам разбор.\n\nС чего начнём?');
    chips(['Не заводится','Горит Check','Плавают обороты','Не работает электрика','После ремонта','Нужна диагностика']);
  }
  function openP(opener){panel.classList.add('open');if(!started){started=true;var ds=(opener&&opener.dataset)||{};if(ds.intro){addBot(ds.intro);if(ds.chips)chips(ds.chips.split('|'));}else{greet();}}setTimeout(function(){try{inp.focus();}catch(e){}},80);}
  function closeP(){panel.classList.remove('open');}

  for(var oi=0;oi<openers.length;oi++)openers[oi].addEventListener('click',function(ev){openP(ev.currentTarget);});
  closeBtn.addEventListener('click',closeP);
  sendBtn.addEventListener('click',function(){userSay(inp.value);});
  inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();userSay(inp.value);}});

  // Голосовой ввод — Web Speech API (бесплатно, в браузере). Нет поддержки — кнопка скрыта.
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR){
    mic.hidden=false;var rec=new SR();rec.lang='ru-RU';rec.interimResults=false;rec.maxAlternatives=1;var on=false;
    mic.addEventListener('click',function(){if(on){rec.stop();return;}try{rec.start();}catch(e){}});
    rec.onstart=function(){on=true;mic.classList.add('rec');inp.placeholder='Говорите…';};
    rec.onend=function(){on=false;mic.classList.remove('rec');inp.placeholder='Что с машиной или код ошибки…';};
    rec.onerror=function(){on=false;mic.classList.remove('rec');};
    rec.onresult=function(e){var txt=e.results[0][0].transcript;userSay(txt);};
  }
})();
