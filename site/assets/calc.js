/* avtoelektrik-pro.kz — калькуляторы «посчитайте сами» (Олег 01.12.2026). Подключается только там, где есть калькулятор. */
(function(){
'use strict';
var WA=(window.__SITE_WA||'77011211110');
function wa(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);}
function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function num(v){v=parseFloat(String(v==null?'':v).replace(/\s/g,'').replace(',','.'));return isFinite(v)?v:NaN;}
function f(n,d){if(!isFinite(n))return '—';var p=Math.pow(10,d||0);n=Math.round(n*p)/p;return n.toLocaleString('ru-RU',{maximumFractionDigits:d||0});}
function tg(n){var r=Math.abs(n)<1000?10:100;return f(Math.round(n/r)*r)+' ₸';}
var HERE=location.pathname.replace(/\/+$/,'');
function links(arr){return arr.filter(function(a){return a[0].replace(/\/+$/,'')!==HERE;}).map(function(a){return '<a class="btn ghost" href="'+a[0]+'">'+a[1]+'</a>';}).join('');}
function hint(t){return '<p class="ec-hint">'+t+'</p>';}
function V(lvl,title,text,acts,waText){
  var ic={ok:'🟢',warn:'🟡',bad:'🔴'}[lvl]||'';
  var a=(acts||'')+(waText?'<a class="btn wa" href="'+wa(waText)+'" target="_blank" rel="noopener">Написать Олегу</a>':'');
  return '<div class="ec-v ec-'+lvl+'"><b>'+ic+' '+title+'</b>'+text+'</div>'+(a?'<div class="ec-act">'+a+'</div>':'');
}
function P(t){return '<p>'+t+'</p>';}
function pl(n,a,b,c){n=Math.abs(Math.round(n))%100;var m=n%10;return (n>10&&n<20)?c:(m===1?a:(m>1&&m<5?b:c));}
function state(root){var s={};$all('[data-k]',root).forEach(function(el){var k=el.getAttribute('data-k');
  if(el.classList.contains('ec-seg')){var b=el.querySelector('[aria-pressed="true"]');s[k]=b?b.getAttribute('data-v'):'';}
  else s[k]=num(el.value);});return s;}

var GEN=['/remont-generatora-almaty','Ремонт генератора'], STA=['/remont-startera','Ремонт стартера'],
    PRK=['/prikurit-avto','Прикурить / завести'], PRV=['/remont-provodki-avto','Поиск утечки и проводка'];
function soc(x){var t=[[11.89,0],[12.06,25],[12.24,50],[12.45,75],[12.65,100]];
  if(x<=t[0][0])return 0; if(x>=t[4][0])return 100;
  for(var i=1;i<t.length;i++){if(x<=t[i][0]){var a=t[i-1],b=t[i];return Math.round(a[1]+(x-a[0])/(b[0]-a[0])*(b[1]-a[1]));}} return 100;}

var CALC={};
CALC.zaryad=function(s){
  if(s.tab==='l'){
    var ma=s.ma, ah=s.ah;
    if(!(ma>=0)||!(ah>0)) return hint('Впишите ток утечки в миллиамперах и ёмкость аккумулятора.');
    var a=ma/1000, ds=a>0?(ah*0.5)/a/24:Infinity, dw=a>0?(ah*0.3)/a/24:Infinity;
    var days='сядет примерно за <b>'+f(ds)+' дн.</b> стоянки (в мороз — за '+f(dw)+' дн.)';
    if(a===0) days='от утечки не сядет';
    var wt='Здравствуйте, Олег! Утечка тока '+f(ma)+' мА, АКБ '+f(ah)+' А·ч. Машина: ';
    if(ma<=60) return V('ok','Утечка в норме — '+f(ma)+' мА',P('Норма в режиме сна — до 60 мА (правило Олега — 0,06 А); у большинства легковых 20–50 мА. Даже с ней АКБ '+f(ah)+' А·ч '+days+'.')+P('Если садится быстрее — аккумулятор теряет ёмкость или мерили раньше, чем блоки перешли в режим сна.'));
    if(ma<=100) return V('warn','Утечка повышенная — '+f(ma)+' мА',P('АКБ '+days+'.')+P('Найти причину можно и самому: не снимая мультиметр, по очереди вынимайте предохранители — после какого ток упал, та цепь и «ест» аккумулятор.'),links([PRV]),wt);
    return V('bad','Большая утечка — '+f(ma)+' мА',P('АКБ '+days+'.')+P('Частые причины: сигнализация и доп. оборудование, магнитола, блок, который не переходит в режим сна, залипшее реле, подсветка багажника или бардачка.')+P('Найти причину можно и самому: не снимая мультиметр, по очереди вынимайте предохранители — после какого ток упал, та цепь и «ест» аккумулятор.'),links([PRV]),wt);
  }
  var k=s.sys==='24'?2:1, u=s.u, U=function(v){return f(v*k,1)+' В';};
  if(!(u>0)) return hint('Впишите напряжение — например, '+(k===2?'25,2':'12,6')+'.');
  if(k===1&&u>20) return hint('Похоже, у вас 24 вольта — переключите «24 В — грузовой».');
  if(k===2&&u<15) return hint('Для 24 В такое напряжение странное — проверьте цифру или переключите «12 В».');
  var x=u/k, mn={rest:'заглушена 2+ часа',run:'двигатель работает',crank:'во время пуска'}[s.mode]||'';
  var wt='Здравствуйте, Олег! Мерил напряжение АКБ: '+f(u,2)+' В ('+mn+', сеть '+(k*12)+' В). Машина: ';
  if(s.mode==='run'){
    if(x<13.2) return V('bad','Генератор не заряжает — '+f(u,2)+' В',P('Норма на работающем двигателе — '+U(13.5)+'–'+U(14.8)+'.')+P('Сами проверьте: ремень генератора (натяжение, свист, проскальзывание), клеммы АКБ и толстый плюсовой провод на генераторе, горит ли значок аккумулятора на панели.'),links([GEN]),wt);
    if(x<13.5) return V('warn','Зарядка на грани — '+f(u,2)+' В',P('Включите фары, печку и обогрев стекла и перемерьте. Упало ниже '+U(13.2)+' — генератор не тянет: щётки, регулятор, диодный мост.')+P('На ряде современных машин с «умной» зарядкой напряжение плавает от '+U(12.5)+' до '+U(15)+' — для них это норма, такие смотрю сканером.'),links([GEN]),wt);
    if(x<=14.8) return V('ok','Генератор заряжает нормально — '+f(u,2)+' В',P('Если аккумулятор всё равно садится за ночь — проверьте утечку тока (вкладка «Утечка тока»).'));
    return V('bad','Перезаряд — '+f(u,2)+' В',P('Выше '+U(14.8)+' аккумулятор «кипит» и быстро умирает, могут перегорать лампы и страдать блоки. Чаще всего виноват регулятор напряжения генератора.'),links([GEN]),wt);
  }
  if(s.mode==='crank'){
    if(x>=10) return V('ok','Пуск держит — '+f(u,2)+' В',P('Провал при пуске до '+U(10)+' и выше — норма. Если стартер всё равно крутит вяло — проверьте клеммы и массу двигателя.'));
    if(x>=9.6) return V('warn','На грани — '+f(u,2)+' В',P('Летом заведёт, в мороз может не хватить. Зарядите аккумулятор и перемерьте: если снова ниже '+U(10)+' — АКБ слабеет.'),links([PRK]),wt);
    return V('bad','Аккумулятор не держит пуск — '+f(u,2)+' В',P('Зарядите АКБ полностью и перемерьте. Если на заряженном ниже '+U(9.6)+' — проверьте АКБ нагрузочной вилкой. Аккумулятор исправен, а стартер крутит туго — дело в стартере (втулки, щётки, обмотки).'),links([STA,PRK]),wt);
  }
  var pc=soc(x);
  if(x>13.0) return V('warn','Похоже, мерили сразу после поездки или зарядки',P('Свежий «поверхностный» заряд завышает цифру. Дайте машине постоять 2 часа с выключенным всем и перемерьте.'));
  if(x>=12.55) return V('ok','Аккумулятор заряжен — около '+pc+'%',P('Норма в покое — '+U(12.6)+'–'+U(12.9)+'. Если при этом стартер крутит вяло — перемерьте в режиме «Во время пуска».'));
  if(x>=12.2) return V('warn','Заряд неполный — около '+pc+'%',P('Зарядите зарядным устройством. Если за 1–2 дня снова садится — проверьте генератор (режим «Двигатель работает») и утечку тока.'),links([GEN]),wt);
  if(x>=11.9) return V('bad','Сильно разряжен — около '+pc+'%',P('В мороз может не завести. Зарядите полностью и перемерьте через 2 часа после зарядки — глубокий разряд сокращает жизнь аккумулятора.'),links([PRK]),wt);
  return V('bad','Разряжен в ноль — '+f(u,2)+' В',P('Если после полной зарядки снова ниже '+U(12.4)+' — аккумулятор, скорее всего, отжил (бывает, замыкает банка). Если АКБ новый — ищите утечку тока (вкладка «Утечка тока»).'),links([PRK]),wt);
};
CALC.toplivo=function(s){
  var tr=s.veh==='truck', dp=tr?20000:10000, n=s.norm, c=s.fact, km=s.km, pr=s.price;
  if(!(n>0)||!(c>0)||!(km>0)) return hint('Впишите расход «было» и «сейчас» и пробег в месяц.');
  var DG=tr?['/kompyuternaya-diagnostika-gruzovykh-avto-v-almaty','Диагностика грузовых']:['/kompyuternaya-diagnostika-avto-v-almaty','Компьютерная диагностика'];
  var BR=['/bolshoy-rashod-topliva','Причины большого расхода'];
  if(c<=n) return V('ok','Расход в норме',P('Сейчас не больше, чем было. Если кажется, что машина «ест» больше, — перемерьте по полному баку на одном маршруте.'));
  var pct=(c-n)/n*100, L=(c-n)/100*km;
  var money=pr>0?P('Переплата: <span class="ec-num">'+tg(L*pr)+'</span> в месяц, <b>'+tg(L*pr*12)+'</b> в год.'):P('Впишите цену литра — посчитаю переплату в тенге.');
  var lit=P('Лишние <b>'+f(L)+' л</b> в месяц.');
  var wt='Здравствуйте, Олег! Расход вырос: было '+f(n,1)+', сейчас '+f(c,1)+' л/100 км. Машина: ';
  if(pct<=15) return V('warn','Чуть выше нормы — +'+f(pct)+'%',lit+P('Зимой, на прогреве и в пробках расход и так выше на 10–20% — это не поломка. Проверьте давление в шинах и перемерьте по полному баку.'),links([BR]));
  var pay='';
  if(pr>0){var dd=dp/(L*pr/30); var dn=Math.ceil(dd); pay=P('Диагностика — от '+tg(dp)+' — окупится '+(dd<1?'меньше чем за день':'примерно за <b>'+f(dn)+' '+pl(dn,'день','дня','дней')+'</b>')+'.');}
  return V('bad','Переплачиваете — +'+f(pct)+'% к норме',lit+money+pay+P('Сами проверьте: давление в шинах, воздушный фильтр, не греются ли диски после поездки (подклинивают тормоза), горит ли Check Engine.'),links([BR,DG]),wt);
};
CALC.avtonomka=function(s){
  var h=s.h, d=s.days, i=s.idle, a=s.heat, pr=s.price, tr=s.veh==='truck';
  if(!(h>0)||!(d>0)||!(i>0)||!(a>=0)) return hint('Впишите часы прогрева, дни и расход.');
  if(a>=i) return V('warn','Автономка тут не экономит топливо',P('По вашим цифрам она жжёт не меньше мотора. Проверьте расход — у исправной автономки он в разы меньше, чем у двигателя на холостых.'));
  var Ld=(i-a)*h, Ls=Ld*d, mh=h*d;
  var out=P('Экономия: <b>'+f(Ld,1)+' л</b> в сутки, <span class="ec-num">'+f(Ls)+' л</span> за зиму.');
  if(pr>0){var S=Ls*pr; out+=P('Это <b>'+tg(Ld*pr)+'</b> в сутки и <b>'+tg(S)+'</b> за зиму.');
    var p1=150000/S, p2=300000/S;
    if(p1>5) out+=P('По топливу отопитель окупается долго (китайская от 150 000 ₸ — за ≈ '+f(p1)+' зим). В легковой автономку ставят ради тёплого мотора при пуске и тёплого салона, а не ради экономии.');
    else out+=P('Отопитель окупится: нормальная китайская (от 150 000 ₸) — за '+(p1<1?'одну зиму':'≈ '+f(p1,1)+' зимы')+', оригинал (от 300 000 ₸) — за '+(p2<1?'одну зиму':'≈ '+f(p2,1)+' зимы')+'.');
  } else out+=P('Впишите цену литра — посчитаю в тенге и окупаемость.');
  out+=P('А ещё мотор не молотит на холостых <b>'+f(mh)+' ч</b> за зиму — меньше нагара и износа'+(tr?'':', а заводится уже тёплым')+'.');
  return V('ok',tr?'Автономка выгоднее ночёвки на холостых':'Автономка выгоднее прогрева на холостых',out,links([['/remont-avtonomok-almaty','Ремонт автономок'],['/kitayskaya-ili-originalnaya-avtonomka','Китайская или оригинал']]),'Здравствуйте, Олег! Интересует автономка. Машина: ');
};
CALC.prostoy=function(s,root){
  var inc=s.inc, d=s.days, pen=s.pen>0?s.pen:0, price=num(root.getAttribute('data-price')), place=root.getAttribute('data-place')||'';
  if(!(inc>0)||!(d>0)) return hint('Впишите, сколько фура приносит в сутки, и сколько суток она простоит, если ждать.');
  var loss=inc*d+pen, wt='Здравствуйте, Олег! Фура стоит, нужен выезд'+(place?' '+place:'')+'. Марка и что случилось: ';
  var out=P('Простой обойдётся в <span class="ec-num">'+tg(loss)+'</span>'+(pen?' — вместе с неустойкой':'')+'.');
  if(price>0){
    if(loss>price) return V('bad','Ждать дороже выезда',out+P('Выезд'+(place?' '+place:'')+' — от '+tg(price)+'. Разница — около <b>'+tg(loss-price)+'</b> в пользу выезда.')+P('Позвоните до выезда: бывает, по телефону подскажу, что проверить, — и фура едет сама.'),'',wt);
    return V('warn','Простой пока дешевле выезда',out+P('Выезд'+(place?' '+place:'')+' — от '+tg(price)+'. Но позвонить стоит в любом случае: по телефону подскажу, что проверить самому, — бывает, этого хватает.'),'',wt);
  }
  return V('warn','Посчитали простой',out,'',wt);
};

function render(root){var k=root.getAttribute('data-calc'), fn=CALC[k], out=root.querySelector('.ec-out'); if(!fn||!out) return;
  try{out.innerHTML=fn(state(root),root);}catch(e){out.innerHTML='';}}
var DEF={car:{h:'0,5',idle:'0,9',heat:'0,5'},truck:{h:'8',idle:'2,5',heat:'0,3'}};
$all('.ecalc[data-calc]').forEach(function(root){
  root.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.ec-seg button'); if(!b||!root.contains(b)) return;
    var seg=b.parentNode; $all('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    var key=seg.getAttribute('data-k'), v=b.getAttribute('data-v');
    if(key==='tab') $all('[data-pane]',root).forEach(function(p){p.hidden=p.getAttribute('data-pane')!==v;});
    if(key==='veh'&&root.getAttribute('data-calc')==='avtonomka'){var D=DEF[v]; Object.keys(D).forEach(function(n){var i=root.querySelector('[data-k="'+n+'"]'); if(i) i.value=D[n];});}
    render(root);
  });
  root.addEventListener('input',function(){render(root);});
  render(root);
});
})();
