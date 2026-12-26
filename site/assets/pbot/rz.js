(function(){
'use strict';
const RZ = (() => {
  const low = s => String(s || '').toLowerCase().replace(/ё/g, 'е');
  const kaz = s => s.replace(/[әғқңөұүһі]/g, c => 'агкноуухи'['әғқңөұүһі'.indexOf(c)]);
  const KF = '(стекло|айнек|терезе)? ?жу(атын|гыш)[а-я]*( су[а-я]*)?=омыватель;кызып бар[а-я]*( жат[а-я]*)?=перегревается;жур[а-я]* тур[а-я]*=работает;(терезе|айнек|шыны) ?кот[а-я]*=стеклоподъемник;су[а-я]* (иш|жей|жеп|жут)[а-я]*=уходит антифриз;дтп бол[а-я]*=после~дтп;тып тыныш=тишина;(шык|калт|тырс|сырт|тык) ет[а-я]*=щелкает;пайда[а-я]* жок=не помогло;газ[а-я]* берс[а-я]*=при нажатии на газ;бара жат[а-я]*=;келе жат[а-я]*=в дороге;(бензин|солярка|отын|газ)[а-я]* куй[а-я]* (кей[ие]?н|сон)=после~заправки;([0-9]+) минут[а-я]* кей[ие]?н=через $3 минут;ештене?м?е? болмай[а-я]*=ничего не происходит;жанбыр жауып=идет дождь;оз(и|д)нен оз(и|ди?)н?(ен|инен)?=сам по себе;сода?н? ?кей[ие]?н=потом;осыдан кей[ие]?н=потом;жуу?ган(нан|да|нын)?=мойки;жугызган(нан)?=мойки;оз(и|д)нен.оз(и|ди)=сам по себе;от алмай[а-я]*=не заводится;от ала?[дт][а-я]*=заводится;ток[а-я]* жок=нет питания;жауап бермей[а-я]*=не реагирует;кызып кет[а-я]*=перегревается;катты кыз[а-я]*=перегревается;температу?ра[а-я]* кот[а-я]*=температура поднялась;темпратура[а-я]* кот[а-я]*=температура поднялась;сатып ал[а-я]*=купил;не ист[а-я]*=что делать;сол жа[кг][а-я]*=левая сторона;он жа[кг][а-я]*=правая сторона;газ[а-я]* ии?с[а-я]*=запах газа;куйи?к ии?с[а-я]*=запах гари;стоп шам[а-я]*=стоп сигналы;арткы шам[а-я]*=задние фонари;газ[а-я]* басканда=при нажатии на газ;тормоз[а-я]* басканда=при нажатии на тормоз;педал[а-я]* басканда=при нажатии на педаль;рул[а-я]* бурганда=при повороте руля;рол[а-я]* бурганда=при повороте руля;от(к|г)ыз[а-я]*=завести;жолда кал[а-я]*=заглохла на дороге;тасма[а-я]*=ремень;ал бирак=но;бара бар[а-я]*=постепенно;зарядк[а-я]* алмай[а-я]*=не заряжается;зарядк[а-я]* кой[а-я]*=зарядил аккумулятор;дтп бол[а-я]*=попал в дтп;отыр[а-я]* кал[а-я]*=садится';
  const KW = 'скорост=скорости;ал(?![а-я])=а;таны~узнает|не узнает;кайта=снова;рет(?![а-я])=раз;ойна=плавает;секир=скачут;теб(е|и)=пинается;теп(к|т)=пинается;соккы=толчок;катып=застыл;бу(?![а-я])=пар;ак(?![а-я])=белый;жел(?![а-я])=воздух;ундемей=молчит;аяз=мороз;белги=значок;сурет=значок;айгай=орет;тонып=холодно;жандыр=завести;озим=сам;газбен=на газу;бензинмен=на бензине;пробкада=в пробке;жолда=в дороге;кара(?![а-я])=черный;кок(?![а-я])=синий;сары(?![а-я])=желтый;ауа(?![а-я])=воздух;жина~набирает|не набирает;болмай(?!т)=не получается;отал~заводится|не заводится;отпай=не заводится;иста?е?~работает|не работает;истемей=не работает;жаса~работает|не работает;жумыс=работа;айналым=обороты;айналдыр~крутит|не крутит;айнал~крутит|не крутит;айна(?![л])=зеркало;айнек=стекло;косыл~включается|не включается;кос(а|к|у|ы|т)=включаю;кызыл=красный;кыздыр~греет|не греет;кыз(а|д|г|ы|б)~греется|не греется;жылыт~греет|не греет;жылын~греется|не греется;жыли=теплый;жылы=теплый;суыткыш=радиатор;суыт~холодит|не холодит;суыкта=в мороз;суыганда=на холодную;суы[кг]=холодный;салкын=холодный;ысты=горячий;ысты[кг]=горячий;кайна~кипит|не кипит;урле~дует|не дует;тартыл~втягивается|не втягивается;тарт~тянет|не тянет;токта~останавливается|не останавливается;дирилд=трясет вибрация;силк=трясет дергает;калтыр=трясет;дур(с|и)=гремит;соги|согы=стучит;тыкыл=стучит;тарсыл=стучит;тырс=щелчок;тырсыл=щелкает;сырт=щелчок;шерт=щелкает;шуыл=шум;шу(?![а-я])=шум;дыбыс=звук;дауыс=звук;ыскыр=свистит;ысыл=шипит;шыкыл=скрипит;сыкыр=скрипит;гуил=гудит;бакыр=орет;сасы=воняет;ии?с(?![а-я])|ии?с[иы]=запах;куйик|куйи[кг]=гарь;куйип|куйди|куйед|куйген=сгорел;куй(ы|д|с|а|г)=залил;тутинде=дымит;тутин=дым;орт(?![а-я])=пожар;шо[кг](?![а-я])=искра;шыкпай=не идет;шы[кг](?!ар)=идет;шыгар(?![а-я])=;шыгар=издает;ак(пай|пад)=не течет;агы|агад|акты|аккан=течет;тамшы|тамад=капает;жогал~пропадает|не пропадает;жок(?![а-я])=нет;ештене|ештеме|ештене=ничего;ешкайда=никуда;бос(?![а-я])=пустой;толы=полный;азай~уменьшается|не уменьшается;аз(?![а-я])=мало;тауси=кончается;жей(ди|т)=ест;жеп=ест;жогары=высокий;томен|темен=низкий;котерил~поднимается|не поднимается;котер~поднимает|не поднимает;тус(и|ед|кен|пей)~опускается|не опускается;ашыл~открывается|не открывается;аш(а|т|ы|у|к)=открываю;жабыл~закрывается|не закрывается;жап(т|к|с|а)=закрыл;кулыптал~запирается|не запирается;кулып=замок;бурыл~поворачивается|не поворачивается;бур(а|ы|с|г)=поворачиваю;баскыш=педаль;бас(а|к|ы|т|с)=нажимаю;уста~держит|не держит;корсет~показывает|не показывает;коринбей=не видно;кормей=не видит;корин=видно;жазад|жазып=пишет;жур(ген|иске)=на ходу;жур~едет|не едет;кирмей=не включается;кир(ед|ип)=включается;сондир|ошир=выключить;токта=останавливается;шагым=жалуются;козгалткыш=двигатель;кол[иы][кг](?![а-я]*рет)=машина;пеш=печка;желдетки=вентилятор;терезе=стекло окно;есик|есиг=дверь;рол(?![а-я]*ик)=руль;тежегиш=тормоз;жанармай|отын|жагармай=топливо;май(?![а-я]*к)=масло;су(?![а-я])|суы(?![кгт])|суын(?![а-я]{3})|суйык=вода жидкость;дангалак|донгалак=колесо;сактандыр=предохранитель;белдеу|белдик|кайыс=ремень;шынжыр=цепь;сым(?![а-я]{4})=провод;жылдамды=скорость;батырма|туйме=кнопка;кил(т|д)=ключ;жуксал=багажник;орындык=сиденье;сорг(ы|а)=насос;кубыр=трубка;кернеу|куат=напряжение;жарыктандыр=подсветка;жары[кг]=свет;шамдар=фары;шам(?![а-я]*пунь)=лампа;жыпылы|жымын=моргает;жанга?н|жанып|жанад|жанды|жанат|жанса=горит;жанба=не горит;жана(?![а-я])=новый;тез(?![а-я])=быстро;баяу|акырын|жай(?![а-я])=медленно;бас(е|и)нде=слабеет;нашар=плохо;катты(?![а-я])=сильно;аурла|ауырла|ауыр=тяжелый;жумса=мягкий;узак=долго;таненртен|танертен|танер|танг?ы=утром;тунде|туни=ночью;кеше=вчера;бугин=сегодня;каз[иы]р=сейчас;енди=теперь;сосын|сосн|содан=потом;бирак=но;тагы(?![а-я])=еще;бирден=сразу;кей[ие]?н(?![а-я])|кейн|сон(?![а-я])=после;бери(?![а-я])=с тех пор;бурын|алдымен|алгашын=раньше;былтыр=прошлым летом;биыл=теперь;кыста=зимой;жазда=летом;жанбыр=дождь;кар(?![а-я])=снег;ауыс(ты|па)=поменял;ауысад|ауысып=переключается;жонде=ремонтировал;койд|койг|койы=поставил;шеш(т|и|к|е)=снимал;тазала=чистил;тексер=проверил;тор(т|тин)=четвертой;биринши=первой;екинши=второй;ушинши=третьей;сонгы=последней;бир(еу|и)=одна;бир(?![а-я])=один;еки=два;уш(?![а-я])=три;тек(?![а-я])|гана=только;бар[иы](?![а-я])|барлы[кг]=все;барибир=все равно;мулдем?|мулде=вообще;неге=почему;калай=как;канша=сколько;керек=нужно;арт[кт]?ы?(н|н?да|кы)|артк=задний;алдын|алдыны=передний;устин=сверху;астын|асты=снизу;ишин=внутри;бар(?![а-я])=есть;жаксы|дурыс=хорошо;жаман=плохо;ушин=для;мен(ин)?(?![а-я])=;деп|деген|дейди=;етип|етед|етеди|етуге|болама|болад[ыи]?|болып|болды|турган|турад|тур(?![а-я])|жатыр|калды|калад[ыи]?|калып|калган|кетти|кетед[иы]?|кеткен|келед[иы]?|беред[иы]?|берип|берди|отыр(?![а-я])|гой|кой(?![а-я])|(м|б|п)(а|е)(?![а-я])|(д|т)(а|е)(?![а-я])=';
  const NEG = /(м|б|п)(а|е)(й|д|с|г|л|и)/;
  let kf = null, kw = null;
  function kInit(){
    kf = KF.split(';').map(x => { const i = x.indexOf('='); return [new RegExp('(^| )(?:' + x.slice(0, i) + ')(?= |$)', 'g'), '$1' + x.slice(i + 1).replace('$3', '$2')]; });
    kw = KW.split(';').map(x => { const i = x.search(/[=~]/), v = x.slice(i + 1).split('|'); return [new RegExp('^(?:' + x.slice(0, i) + ')'), v[0], x[i] === '~' ? v[1] : null]; });
  }
  const isKk = t => /[әғқңөұүһі]/.test(t) || (t.match(/(^|[^а-я])([а-я]{2,}[мбп][ае](й|йд[ыи])|[а-я]{2,}(ганнан|геннен|ганда|генде|канда|кенде)|отырып|отырган|отырад[ыи]|жанып|жанад[ыи]|жанды|куйип|шыгып|шыгады|шыкты|казир|содан|бирак|озинен|тунде|танертен[а-я]*|ауыстыр[а-я]+|калады|калды|калган|кетти|кетед[иы]|жатыр|етед[иы]|болады?|келед[иы]|тексер[а-я]+|косыл[а-я]+|оталады|суы[кг][а-я]*|кызыл|колик[а-я]*|кайда|истейм[ин]?)(?![а-я])/g) || []).length > 0 || (t.match(/(^|[^а-я])(бар|тур|жок|емес|ии?си|астында|устинде|ишинде|калай|неге|енди|жаксы|урле[а-я]+|истеме[а-я]*)(?![а-я])/g) || []).length > 1;
  function gl(t){
    if (!kf) kInit();
    let s = kaz(low(t)).replace(/[,;:!?.…]+/g, ' | ').replace(/[^а-яa-z0-9| -]/g, ' ').replace(/\s+/g, ' ').trim();
    kf.forEach(r => { s = s.replace(r[0], r[1]); });
    const lam = /(^| )(шам|ламп|фар[аы]|чек|экран|панел|жары|щит|приборк|подсвет)/.test(s), akb = /аккум|акб|батаре|заряд/.test(s);
    const w = s.split(' '), o = [];
    w.forEach((x, i) => {
      if (/^(сон|ош)(е|и|к|ти|ди|пе|бе|уи)/.test(x)){ o.push((NEG.test(x) ? 'не ' : '') + (lam ? 'гаснет' : 'глохнет')); return; }
      if (/^отыр/.test(x)){ if (akb && !/п$/.test(w[i - 1] || '')) o.push('садится'); return; }
      const e = kw.find(k => k[0].test(x));
      if (!e){ o.push(x); return; }
      if (e[1] || e[2]) o.push(e[2] && NEG.test(x.slice(2)) ? e[2] : e[1]);
    });
    return o.join(' ').replace(/(^| )([^ |]+) после(?= |$)/g, '$1после $2').replace(/~/g, ' ').replace(/\s*\|\s*/g, ', ').replace(/\s+/g, ' ').replace(/^[ ,]+|[ ,]+$/g, '');
  }
  const B = '(?:^|[^а-яa-z0-9])', E = '(?![а-яa-z0-9])';
  const SPL = ['а (?:вот )?(?:сейчас|теперь|сегодня|вчера|тут|потом|утром|на той|при этом)', 'и (?:теперь|сейчас|вот|потом|тут|с тех пор|сегодня|уже)', 'но(?: (?:теперь|сейчас|вот|потом))?', 'теперь', 'сейчас', 'щас', 'потом', 'затем', 'сегодня', 'вчера', 'вдруг', 'зато', 'однако', 'проблема (?:одна|такая|в том)', 'плюс', 'еще и', 'и еще', 'а еще', 'также', 'кроме того', 'после этого', 'после чего', 'с тех пор', 'только не', 'раньше', 'сначала', 'один черт', 'все равно', 'бе?з толку', 'при этом', 'как будто',
    'and now', 'and (?:it |she |the (?:car|engine) )?still', 'and it', 'but(?: now)?', 'now', 'then', 'also', 'plus', 'and then', 'after that', 'since then', 'today', 'this morning', 'yesterday', 'however', 'on top of that'];
  const SPR = new RegExp('(^| )(?=(?:' + SPL.join('|') + ')(?= |$))', 'g');
  const TR = new RegExp('(^| )(?:не(?! (?:знаю|понимаю|понял|могу понять|только|трогал|говорит|пользов|первый|помню|сразу|менял|лазил|делал|нажат)) [а-я]+|нет|ни (?:звука|искры|разу|ламп|одн)[а-я]*|без (?:искры|света|звука)|перестал[аио]?|пропал[аои]?|пропада[а-я]*|умер(?:ла|ло|ли)?|сдох(?:ла|ло|ли)?|сгорел[аои]?|сломал[а-я]*|глох[а-я]*|заглох[а-я]*|троит[а-я]*|троить|дерга[а-я]*|дрож[а-я]*|тряс[а-я]*|загорел[а-я]*|горит|горят|мига[а-я]*|морга[а-я]*|скрип[а-я]*|свист[а-я]*|гуд[иея][а-я]*|гул(?: |$)|вой(?: |$)|воет|стуч[а-я]*|стук[а-я]*|гремит|дребезж[а-я]*|хруст[а-я]*|теч[а-я]*|капает|подтека[а-я]*|вон[яь][а-я]*|запах[а-я]*|пахнет|садит[а-я]*|сад[ия]т[а-я]*|разряжа[а-я]*|(?:пере)?гре(?:лся|лась|ется|вается)|перегре[а-я]*|кипит|закип[а-я]*|пина[а-я]*|пинк[а-я]*|букс[а-я]*|бьет|бьют|тянет|уводит|орет|пищит|ошибк[а-я]*|пишет|заклин[а-я]*|упал[аои]?|тяжел[а-я]*|слаб[а-я]*|еле|дым[а-я]*|гуля[а-я]*|плава[а-я]*|гасн[а-я]*|тухн[а-я]*|притуха[а-я]*|провалив[а-я]*|луж[а-я]*|мокр[а-я]*|хлюп[а-я]*|холод(?:ом|ный|ная|но|ны[йе])|плохо|вяло|медленно|вернулась|опять|снова|щелка[а-я]*|щелч[а-я]*|тишина|молчит|мертв[а-я]*|залип[а-я]*|застр[а-я]*|скреж[а-я]*|потеют|запот[а-я]*|скач[а-я]*|рывк[а-я]*|троение|толч[а-я]*|вибр[а-я]*|падает|греет только|отскакив[а-я]*|уходит|шип[а-я]*|шум[а-я]*|хлоп[а-я]*|выбива[а-я]*|выключа[а-я]*|вырубил[а-я]*|вырубает[а-я]*|тупит|завис[а-я]*|черный|жрет|ест|расход|сам(?:а|о|и)? по себе|на (?:одних )?малых' +
    '|won ?t|doesn ?t|don ?t|isn ?t|not|no|quit|quits|dead|dies|died|dying|stall[a-z]*|stopped|click[a-z]*|flicker[a-z]*|flash[a-z]*|dim|light(?:s)? (?:is |are |came |comes )?on|warning|leak[a-z]*|drip[a-z]*|smell[a-z]*|smok[a-z]*|shak[a-z]*|vibrat[a-z]*|misfir[a-z]*|sputter[a-z]*|slam[a-z]*|jerk[a-z]*|slip[a-z]*|grind[a-z]*|squeal[a-z]*|squeak[a-z]*|noise|overheat[a-z]*|heavy|warm air|cold air|blows|only|cuts? out|lost power|shuts? off)(?= |$)');
  const OK = new RegExp('(^| )(?:норм[а-я]*|хорошо|отлично|супер|прошло|погасла|в норме|в порядке|ок|окей|работа[а-я]*|завелась|завелся|ровно|целый|целая|целые|исправ[а-я]*|больше не [а-я]+|ошибок нет|летает|показывает|есть|жарила?|холодило|fine|great|good|okay|works|normal)(?= |$)');
  const FX = new RegExp('(^| )(?:по|за|у|пере|от|с|вы)?(?:мен[яиеь][а-я]*|мыл[аио]?|мыть|мойки|чинил[а-я]*|чистил[а-я]*|ремонт[а-я]*|дела[лн][а-я]*|став[ил][а-я]*|постав[а-я]*|устан[оа]в[а-я]*|устанав[а-я]*|снима[лн][а-я]*|снял[аи]?|прош[ие][а-я]*|заправ[а-я]*|залил[аи]?|долил[аи]?|доливал[а-я]*|перебра[а-я]*|перебирал[а-я]*|собра[а-я]*|вырезал[а-я]*|скину[а-я]*|скидыва[а-я]*|прикури[а-я]*|заряди[а-я]*|купил[аи]?|брал[аи]?|взял[аи]?|воткнул[а-я]*|подключ[а-я]*|отда[а-я]*|забрал[аи]?|красил[а-я]*|покраск[а-я]*|дтп|replac[a-z]*|swap[a-z]*|chang[a-z]*|install[a-z]*|put (?:new|in)|had|fixed|jumped|washed|filled up|reprogram[a-z]*|flushed|put in|swapped)(?= |$)');
  const NOW = new RegExp('(^| )(?:теперь|сейчас|щас|сегодня|а тут|вдруг|уже|now|today|this morning)(?= |$)'), PAST = new RegExp('(^| )(?:раньше|сначала|летом|зимой|вчера|весной|осенью|до этого|прошл[а-я]*|давно|когда то|месяц назад|год назад|пока|yesterday|last|used to|before|was)(?= |$)');
  const cl = s => s.replace(/[’']/g, '').replace(/[^а-яa-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const trb = s => { const x = s.replace(/(^| )(больше не|уже не|перестал[аои]?) (гре|теч|кип|дым|стуч|гор|мига|морга|троит|глох|дерг|вон|свист|скрип|шум)[а-я]*/g, ' ').replace(/(^| )(?:ошибок|кодов|проблем) нет(?= |$)/g, ' ').replace(/(^| )(?:не|без) (?:проблем|вопрос|ошиб)[а-я]*/g, ' '); return TR.test(x); };
  function chasti(t){
    const P = [];
    low(t).replace(/((?:last|this) (?:night|week|month|year|summer|winter|spring|fall)|yesterday|a (?:week|month|year) ago)(?= (?!and|but)[a-z]+ [a-z]+)/g, '$1.').split(/[.,;!?…\n()]+|\s[—–-]+\s/).forEach(s => { s = cl(s); if (s) s.replace(SPR, '$1|').split('|').forEach(x => { x = x.trim(); if (x) P.push(x); }); });
    const Q = [];
    P.forEach(p => {
      const w = p.split(' '); let a = 0;
      for (let i = 2; i < w.length - 1; i++) if (/^(и|а|да|and)$/.test(w[i])){ const l = w.slice(a, i).join(' '), r = w.slice(i + 1).join(' '); if (i - a >= 2 && w.length - i - 1 >= 2 && (trb(l) || w[i] === 'а' && OK.test(l)) && trb(r)){ Q.push(l); a = i + 1; } }
      let u = w.slice(a);
      for (let i = 2; i < u.length - 1; i++) if (new RegExp('^' + DEV.source).test(u[i]) && !/^(на|в|из|под|от|с|у|для|при|после|и|без|не|про|к|the|my|in|on|of|and|a|to)$/.test(u[i - 1])){ const l = u.slice(0, i).join(' '), r = u.slice(i).join(' '); if (dev(l).length && trb(l) && trb(r) && !TR.test(u[i])){ Q.push(l); u = u.slice(i); i = 1; } }
      Q.push(u.join(' '));
    });
    const R = [];
    Q.forEach(s => { const n = s.split(' ').filter(x => x.length > 2 && !/^(теперь|сейчас|потом|затем|сегодня|вчера|вдруг|раньше|now|then|but|also|the|and)$/.test(x)).length; if (R.length && (R[R.length - 1].k || !n)){ R[R.length - 1].t += ' ' + s; if (n) R[R.length - 1].k = 0; } else R.push({t: s, k: n < 1}); });
    return R.map(x => { const z = trb(x.t), f = FX.test(x.t), k = OK.test(x.t); return {t: x.t, tm: /^(?:а |и |но )?(?:потом|затем|после этого|после чего|но(?= )|then|but)/.test(x.t), vid: z ? 'z' : f ? 'f' : k ? 'k' : 'x', now: NOW.test(x.t), was: PAST.test(x.t), f: f}; });
  }
  const cut = s => {
    const c = s.replace(/(^| )(?!(?:не|ни|и|а|но|вообще|все|то|уже|еще) )(?:[а-я]+(?:ый|ий|ая|яя|ое|ее|ые|ие) )?[а-яa-z0-9]+(?: (?:тоже|вроде|при этом|сам|сама|все|всегда|пока|еще|уже))? (?:работа(?:ет|ют)|есть|на месте|в норме|в порядке|исправ[а-я]*|цел(?:ый|ая|ые|ое)|показывает|новый|новая|новые|новое|хорош[а-я]*|норм(?:а|ально)?|отличн[а-я]*|(?:едет|дует|холодит|греет|крутит) (?:норм[а-я]*|отлично|хорошо)|(?:хорошо|отлично|нормально) (?:едет|дует|холодит|греет|крутит))(?= |$)/g, ' ')
      .replace(/(^| )[a-z]+ (?:is |are |feels |runs? |works? )?(?:fine|good|ok|okay|normal|great)(?: in [a-z]+)?(?= |$)/g, ' ').replace(/\s+/g, ' ').trim();
    return c !== s && c.split(' ').length > 1 && trb(c) ? c : s;
  };
  const DEV = /(автоном|вебаст|печк|кондиц|коробк|акпп|вариатор|сигнал[иь]|магнитол|камер|гбо(?![а-я])|дизел|фур[аеуы](?![а-я])|камаз|прицеп|стекл|дворник|фар[аыу](?![а-я])|габарит|стартер|генератор|аккум|акб|батаре|ключ|брел|замо?к|двер|багажник|тормоз|педал|рул[ьяе]|руль|колес|вентилятор|насос|форсун|свеч|катушк|турбин|глушител|катализ|радиатор|термостат|антифриз|масл|спидометр|тахометр|приборк|щиток|панел|люк|сидень|подушк|парктроник|мотор|двигател|обороты|чек(?![а-я])|abs|абс|(?:bunk|diesel|parking) heater|heater|ac(?![a-z])|transmission|trans(?![a-z])|alarm|key|window|door|brake|engine|battery|starter|fan|light|wheel|steering|radio|camera|gas)/;
  const dev = s => (s.match(new RegExp('(?:^| )(' + DEV.source.slice(1, -1) + ')[а-яa-z]*', 'g')) || []).map(x => x.trim());
  const RED = /^R_(gas_smell|burn|overheat|srs$|z_u_(brakes|fire|sparks|co|heater_co|oil|truck_park|air_lost|gas_hiss|fuel|srs_crash|wheel_hot))/;
  const AF = /^R_drain_add$|^R_z_(af_|after_|jump_again|alarm_install|stall_after|universal_lambda|led_err|bcm_swap|hu_lost|key_after|u_newbulb|fuel_(after|batt|filter)|bad_fuel|wash_engine|wet_idle|rem_)/;
  const SV = [[/автоном|вебаст|вэбаст|планар|бинар|эбер|webasto|espar|(?:bunk|diesel|parking) heater/, /^R_(white|blue|black)_smoke$/, 'R_heat_smoke'], [/автоном|вебаст|вэбаст|планар|бинар|эбер|webasto|espar|(?:bunk|diesel|parking) heater/, /^R_(start_stall|z_u_stall_\w+|z_auto_off)$/, 'R_heat_flame'],
    [/(?:no|not? a|not even a|without|dont|doesnt|ни|без|не) (?:even )?(?:a )?(?:click|щелч|щелк)/, /^(ns1c|R_click|R_click_fast)$/, 'R_silence'], [/lights? (?:just )?(?:came|comes|is|stays|stayed|went|popped|pops) (?:back )?on(?= |$)/, /^light1$/, ''],
    [/^(?!.*(?:черн|бел|сиз|син|сер|выхлоп|труб|глушител|black|white|blue|gr[ae]y|exhaust|tail ?pipe|без дыма|дыма? (?:нет|не)(?= |$)|no smoke)).*(?:(?:^| )(?:за|по|на)?дым|smok)/, /^(R_check|check1|R_z_check_\w+)$/, 'R_burn'],
    [/^(?!.*(?:масл|воздух|пневм|шин|колес)).*(?:давлен[а-я]*.*(?:топлив|бензин|солярк)|(?:топлив|бензин|солярк).*давлен)/, /^R_z_(u_oil|fuel_gauge)$/, 'R_z_fuel_press'], [/(^| )стоп(?:ы|ари|-| ?сигнал)[а-я-]*.*(?:постоян|все время|не (?:гасн|тухн|выключ))/, /^R_(horn|stop)$/, 'R_z_stop_always'],
    [/^(?=.*(?:дизел|солярк|тнвд|камаз|фур[аеуы])).*(?:(?:замен|помен|менял).*фильтр|фильтр.*(?:замен|помен|менял|нов))/, /^(R_diesel_nostart|R_z_fuel_filter_when|R_z_after_filter)$/, 'R_diesel_air'], [/не (?:завод|запуск|завел)/, /^R_z_fuel_filter_when$/, 'ns1'],
    [/омыват/, /^R_pw_\w+$|^pw\w*$/, 'R_washer'], [/(^| )тнвд.*не (?:кач|да)/, /^(R_pump|pump1)$/, 'R_diesel_nostart'], [/(?:почист|зачист|очист|чистить).*клемм|клемм.*(?:почист|зачист|очист|чистить)/, /^ns1$/, 'R_z_u_clamp_white'],
    [/^(?!.*гор(?:ит|ел)).*(^| )(?:как|можно).* (?:снять|снимать|отключ[а-я]*|скинуть) (?:аккум|акб|клемм)/, /^(R_check|ns1)$/, 'R_z_clamp_off'], [/(?:аккум|акб|батаре)[а-я]* (?:[а-я]+ ){0,2}сад[а-я]*ся (?:[а-я]+ ){0,2}(?:за|кажд[а-я]+) (?:ночь|сутки|утро)/, /^(R_silence|R_click\w*|ns1c?)$/, 'R_drain_add'], [/(?:маяк|трекер|регистратор|gps).*(?:сад|разряж)/, /^(ns_drain|R_drain)$/, 'R_drain_add'],
    [/^(?!.*(?:завод|запуск|завел|стартер)).*(?:после|поставил|установ)[а-я]* .*сигнализац.*(?:перестал|не работа|пропал|отказал)/, /^R_alarm_block$/, 'R_z_af_elec_alarm'], [/(?:с|на) одной стороны.*(?:с|на) (?:друг|втор)/, /^R_heat_cold$/, 'R_ac_dual'],
    [/(?:гре|плав|расплав|оплав)[а-я]* .*(?:колодк[а-я]* реле|блок[а-я]* предохр|разъем|фишк)|(?:колодк[а-я]* реле|блок[а-я]* предохр|разъем|фишк)[а-я]* .*(?:гре|плав)/, /^(R_fusebox|R_z_pads_lamp|R_relay_\w+)?$/, 'R_z_wire_hot'],
    [/^(?!.*(?:не выключ|постоян|все время|без остан)).*(?:не (?:работа|включа|крут)|молчит)/, /^R_fan_always$/, 'fan1']];
  const RL = [[/(^| )(?:тормозов|тормоза) (?:совсем |вообще )?(?:нет|не стало|пропали|отказали)(?= |$)|(^| )(?:нет|без|пропали|отказали) тормоз(?:ов|а)(?= |$)|(^| )no brakes|brakes? (?:is |are )?(?:gone|failed)/, 'R_z_u_brakes'], [/(^| )(?:за|вс)?кип(?:ел|ела|ит|ает|ятит)(?= |$)|(^| )вскипе|boil(?:s|ed|ing) over/, 'R_overheat']];
  const ZM = /^(alarm_q|kuzov_q|fuel_q\w*|sc_q|ac_aft|at_p)$/;
  const SL = /(^| )(?:не )?(?:завод|завел|завест|запуска|глох|заглох|глуш|крутит|пуска|оживает|start|crank|stall|died|dead)/;
  const RW = /(^| )дым|гар[ьи]|горел|паленый|искр|пожар|огонь|горит|газ|пахнет|запах|кип|перегрев|греется|температур|тормоз|подушк|масл|давлен|воздух|бензин|солярк|топлив|течет/;
  const LP = '(?:чек|check|ламп[а-я]*|знач[а-я]*|индикатор[а-я]*|подушк[а-я]*|airbag|srs|абс|abs|esp|езп|панел[а-я]*|экран[а-я]*|приборк[а-я]*|надпис[а-я]*|ошибк[а-я]*)';
  const LZ = new RegExp('(^| )' + LP + ' (?:[а-яa-z]+ ){0,2}(?:за)?гор[еи][а-я]*|(^| )(?:за)?гор[еи][а-я]* (?:[а-яa-z]+ ){0,2}' + LP + '(?= |$)', 'g');
  const OG = /(^| )(?:за|по|на)?дым|пахн|запах|вон[яь]|(^| )гар[ьи]|пал[её]н|горел|горит|искр|пожар|огон|огн|плам|плав|тле[ею]|smok|burn|fire|flame|spark|melt/;
  const nepozhar = (id, s) => { if (!/^R_burn$|^R_z_u_(fire|sparks)$|^t:запах гари/.test(id) || /(^| )(?:двигатель|автомобиль) загорелся|(^| )машина загорелась/.test(cl(low(s)))) return false; const x = cl(low(s)), y = x.replace(LZ, ' '); return x !== y && !OG.test(y); };
  const UG = /голов|тошн|угар|плохо стало|в салон|в кабин|сплю|спал|спать|headache|dizz|nause|sick|cab(?![a-z])|inside|monoxide|sleep/;
  const MO = /(^| )(?:по|про|от|за|вы)?мы[лвт][а-я]* (?:[а-я]+ )?(?:форсун|дроссел|заслонк|инжектор|радиатор|печк|фильтр|клапан|егр|egr|датчик|дмрв|сажев|турбин|бак)|(?:форсун|дроссел|заслонк|инжектор|радиатор|печк|фильтр|клапан|егр|egr|датчик|дмрв|сажев|турбин|бак)[а-я]* (?:[а-я]+ )?(?:по|про|от|за|вы)?мы[лвт]/;
  const leaf = (d, e) => !!d && !!d.id && !(d.ids && d.ids.length) && !e.menu(d.id);
  const lg = s => /[а-я]/.test(s) ? 'ru' : 'en';
  const val = (e, g, t, id) => { let m = 0; [[g, lg(g)], t && [t, 'kk']].forEach(x => { if (x) e.top(x[0], x[1]).forEach(y => { if (y[0] === id && y[1] > m) m = y[1]; }); }); return m; };
  const TYA = /^R_(no_rev|z_speed_limit|z_limp_revs)$/, TGR = /камаз|грузовик|(^| )фур[аеуы](?= |$)|тягач|трактор|комбайн|экскаватор|погрузчик|самосвал|автобус|скани[яи]|актрос|шакман|(^| )(?:semi|freightliner|kenworth|peterbilt)(?= |$)/;
  const tya = (id, s, e) => {
    const x = cl(low(s));
    if (id === 'R_derate') return e.tg && e.tg() || TGR.test(x) || /дизел|солярк|diesel|мочевин|адблю|adblue|сажев|прожиг|регенер|nox|scr|dpf|derat|truck|жук|(^| )def(?= |$)/.test(kaz(x)) ? id : 'R_no_rev';
    if (!TYA.test(id)) return id;
    if (/мочевин|адблю|adblue|(^| )def(?= |$)/.test(x)) return 'R_adb_limit';
    if (TGR.test(x)) return 'R_derate';
    return id !== 'R_no_rev' ? id : /дизел|солярк|diesel/.test(x) ? 'R_z_tyaga_diz' : /бензинов|gasoline/.test(x) ? 'R_z_tyaga_benz' : id;
  };
  function razbor(t, e){
    const r = razbor0(t, e), g = isKk(low(t)) ? gl(t) : t, d = r ? r.d : e.D(t), o = r ? r.id : d.id || '', id = o ? tya(o, g + ' ' + low(t), e) : o;
    if (id === o || !e.name(id) || d.safe || (d.ids || []).length) return r;
    return Object.assign({esh: [], g: g}, r, {id: id, d: {id: id, src: 'k'}, esh: (r ? r.esh : []).filter(x => x[0] !== id)});
  }
  function razbor0(t, e){
    const D0 = e.D; e = Object.assign({}, e, {D: x => { let d = D0(x); if (nepozhar(d.id, isKk(low(x)) ? gl(x) : x)) d = {id: '', src: ''}; const v = (d.id || (d.ids || []).length) && (d.id === 'R_z_u_heater_co' && !UG.test(low(x)) && /гасн|глох|туха|выключа|shuts? (?:off|down)|cuts? out|quits?|dies/.test(low(x)) ? [0, 0, 'R_heat_flame'] : SV.find(y => y[1].test(d.id) && y[0].test(low(x)))); return v ? Object.assign({}, d, {id: v[2], ids: null, src: v[2] ? 'a' : ''}) : d; }});
    const s0 = low(t), kk = isKk(s0) || !!(e.kk && e.kk(t)), g0 = kk ? gl(s0) : s0.replace(/at (?:a |the )?(?:red|traffic|stop) ?lights?/g, 'at idle'), F0 = e.D(kk ? t : g0 === s0 ? t : g0), F1 = D0(t);
    if (F0.safe) return null;
    const kak = d => d.id === F1.id && !(d.ids || []).length === !(F1.ids || []).length && !MO.test(g0);
    let F = F0, alt = '';
    if (kk){
      const G = e.D(g0);
      if (F.id && RED.test(F.id) && !RW.test(g0) && G.id && !G.safe) F = G;
      if (G.safe) return {id: G.id, d: G, esh: [], g: g0};
      const vf = F.id ? val(e, g0, t, F.id) : 0, vg = G.id ? val(e, g0, t, G.id) : 0;
      if (RED.test(G.id) && !RED.test(F.id) && G.src !== 'p') F = G;
      else if (leaf(G, e) && !(F.id && (e.urg(F.id) && vf >= .1 || RED.test(F.id) && F.src === 'y')) && (!F.id ? vg >= (G.src === 'p' ? .24 : .2) && trb(g0) : !leaf(F, e) ? G.src !== 'p' && e.kid(F.id, G.id) || vg >= (G.src === 'p' ? .5 : .2) && !ZM.test(F.id) : vf < .1 && vg >= .1 || vg >= .5 && vg >= vf + .2)) F = G;
      else if (!F.id && !(F.ids || []).length && trb(g0)) F = G;
    }
    const P = chasti(g0), n = cl(g0).split(' ').length; let gr = [], cur = null;
    P.forEach((p, i) => {
      if (p.vid !== 'z'){ if (p.now || p.was) cur = null; return; }
      if (!cur || p.now || p.tm) gr.push(cur = []);
      cur.push(i);
    });
    const krs = !(F.id && (e.urg(F.id) || RED.test(F.id))), kr = krs && P.map(p => p.was && !p.now ? 0 : RL.find(x => x[0].test(p.t) && !/(^| )не (?:за|вс)?кип/.test(p.t) && !(x[1] === 'R_overheat' && /(вод|электролит|аккум|чай)/.test(p.t)))).find(Boolean);
    const Z = [].concat.apply([], gr);
    if (n < 6 || !Z.length || P.length < 2 && cut(P[0].t) === P[0].t) return kr ? {id: kr[1], d: {id: kr[1], src: 'k'}, esh: [], g: g0, why: 'срочное'} : kak(F) ? null : {id: F.id, d: F, esh: [], g: g0};
    const dec = i => {
      const c = cut(P[i].t); let d = e.D(c), o = c;
      if (!d.safe && (!dev(c).length || !leaf(d, e))){
        const pr = [].concat.apply([], P.slice(0, i).map(p => dev(p.t))).filter(x => c.indexOf(x) < 0).pop(), en = !/[а-я]/.test(c) && !dev(c).length;
        for (const y of [pr, en && 'engine']) if (y && o === c){ const c2 = y + ' ' + c.replace(/^(?:and )?(?:it|she) /, ''), d2 = e.D(c2); if (leaf(d2, e) && (!leaf(d, e) || !dev(c).length)){ d = d2; o = c2; } }
      }
      return {i: i, d: d, t: o};
    };
    const A = {}; Z.forEach(i => { A[i] = dec(i); });
    const ok = x => leaf(x.d, e) && (x.d.src !== 'p' || val(e, x.t, '', x.d.id) >= .25), L = (gr.length > 1 && !gr[gr.length - 1].some(i => A[i].d.id || (A[i].d.ids || []).length || dev(P[i].t).length) ? gr[gr.length - 2] : gr[gr.length - 1]).map(i => A[i]);   // «прошло, а через день опять» — это о прежней беде
    let M = L.find(x => x.d.safe) || L.find(x => ok(x) && RED.test(x.d.id)) || L.find(ok) || L.find(x => x.d.id && !(x.d.ids || []).length) || null;
    const oth = Z.map(i => A[i]).filter(x => x !== M), LI = gr[gr.length - 1], is = d => !!F.id && (d.id === F.id || e.kid(d.id, F.id));
    const now = LI.some(i => is(A[i].d)), same = d => !!F.id && d.id === F.id, was = !now && (oth.some(x => same(x.d)) || !AF.test(F.id) && P.some(p => p.vid !== 'z' && same(e.D(p.t))));
    const davno = !now && P.some(p => p.was && !p.now && same(e.D(p.t)));
    let R = F, why = 'F';
    const mm = (d, w) => { R = d; why = w; }, okm = M && !ok(M) && M.d.id && !M.d.safe && !(M.d.ids || []).length && M.d.src !== 'p' && val(e, M.t, '', M.d.id) >= .4;
    if (M && M.d.safe) mm(M.d, 'опасно');
    else if (kr && !(M && RED.test(M.d.id))) mm({id: kr[1], src: 'k'}, 'срочное');
    else if (F.id && leaf(F, e) && (RED.test(F.id) ? !davno : e.urg(F.id) && !was && (now || !M || !ok(M) || P.some(p => same(e.D(p.t)))))) R = F;
    else if (!M || !M.d.id || M.d.id === F.id) R = F;
    else if (ok(M) && RED.test(M.d.id)) mm(M.d, 'срочное');
    else if (!ok(M) && !(okm && leaf(F, e))) R = F.id ? F : (F.ids || []).length ? F : M.d;
    else if (!leaf(F, e)) { if (ZM.test(F.id) || (F.ids || []).length && M.d.src === 'a' && oth.length && val(e, M.t, '', M.d.id) < .25) R = F; else if (F.id ? M.d.src !== 'p' || val(e, M.t, '', M.d.id) >= .45 : !(M.d.src === 'p' && val(e, M.t, '', M.d.id) < .35)) mm(M.d, 'точнее'); }
    else if (now || AF.test(F.id) && !was){ if (AF.test(M.d.id) && !AF.test(F.id)) mm(M.d, 'после чего'); }
    else if (was){ if (!(val(e, g0, '', F.id) >= .8 && val(e, g0, '', F.id) >= val(e, M.t, '', M.d.id) + .2)) mm(M.d, 'сейчас'); }
    else if (oth.length || P.some((p, i) => p.vid === 'f' || p.vid === 'k' || cut(p.t) !== p.t)){
      const T = e.top(LI.map(i => cut(P[i].t)).join(' '), lg(P[LI[0]].t)), x = T.find(y => y[0] === F.id), vF = val(e, g0, '', F.id);
      if (!(x && x[1] >= .2 && x[1] >= .5 * T[0][1]) && !(vF >= .35 && vF >= val(e, M.t, '', M.d.id)) && !(M.d.src === 'p' && F.src !== 'p' && vF >= .2 && val(e, M.t, '', M.d.id) < .45 && val(e, M.t, '', F.id) >= Math.max.apply(0, oth.map(x => val(e, x.t, '', F.id)).concat(P.filter(p => p.vid !== 'z').map(p => val(e, p.t, '', F.id)), .1)))) mm(M.d, 'сложилось');
    }
    if (R === F && F.id && !now && !(M && ok(M)) && !e.urg(F.id) && !AF.test(F.id)){
      const a = e.top(LI.map(i => cut(P[i].t)).join(' '), lg(P[LI[0]].t))[0], b = e.top(g0, lg(g0))[0];
      if (a && b && a[0] === b[0] && a[0] !== F.id && a[1] >= .35 && b[1] >= .3 && !e.menu(a[0])) mm({id: a[0], src: 'p'}, 'сошлось');
    }
    if (R.id && !R.safe && e.par) for (const o of e.par(R.id)){ const x = o.find(y => y[1] === R.id), w = M && R === M.d ? M.t : g0; if (x && sver(w, x[0]).at){ const k = kto(w, o, o.indexOf(x)); if (k && sver(w, k[0]).da > 1){ R = {id: k[1], src: 'k'}; break; } } }
    if (R.id && !(R.ids || []).length && e.menu(R.id) && e.opts){ const w = R === F || !M ? P.filter(p => p.vid === 'z' && !(p.was && !p.now)).map(p => cut(p.t)).join(' ') : M.t, k = kto(w, e.opts(R.id), -1); if (k && sver(w, k[0]).da > 2) mm({id: k[1], src: 'k'}, 'кнопка'); }
    const seen = [R.id], esh = [];
    (M && R !== M.d ? [M] : []).concat(oth).forEach(x => {
      const id = x.d.id; if (!ok(x) && !(id && !(x.d.ids || []).length) || x.d.safe || seen.indexOf(id) >= 0 || esh.length > 1) return;
      if (e.kid(id, R.id) || e.kid(R.id, id) || x.d.src === 'p' && L.indexOf(x) < 0 && val(e, x.t, '', id) < .35) return;
      const dx = dev(P[x.i].t).filter(y => !OB.test(y)); if (!dx.length && SL.test(P[x.i].t)) return;
      seen.push(id); esh.push([id, x.t]);
    });
    if (kak(R) && !esh.length && !(RED.test(R.id) && R.src === 'p')) return null;
    return {id: R.id, d: R, esh: esh, g: g0, why: why, t: M && R === M.d ? M.t : '', M: M && M.d.id, F: F.id};
  }
  const AT = [
    [/(?:только|лишь|одн[аио][йх]?|остал[а-я]*|остае?ю?тся) [а-я -]{0,16}(?:последн|максим|четв[её]р[тк]|4|больш|высок)|(?:на|в) (?:последн|максим|четв[её]р[тк]|самой больш)[а-я]* (?:скорост[а-я]* )?(?:только )?(?:дует|работает|крутит|есть)|only [a-z ]{0,16}(?:high|max|fast|top|last)/, /(?:на|все|всех|любой) (?:все|всех|любой)? ?скорост[а-я]*(?: дует)?$|на (?:всех|любой) скорост|(?:all|every|any) speeds?/,
     /(?:только|лишь|одн[аио][йх]?|остал[а-я]*|остае?ю?тся) [а-я -]{0,16}(?:мал|перв|низк|тих|слаб|1)|only [a-z ]{0,16}(?:low|first|slow)/],
    [/(?:^| )(?:холодн|ледян|прохладн|cold|chilly)/, /(?:^| )(?:горяч|тепл|жарит|hot|warm)/],
    [/(?:^| )(?:бодро|резво|быстро крутит|норм[а-я]* крутит|крутит (?:норм[а-я]*|хорошо|отлично|как надо)|cranks? (?:fine|strong|fast|good|normal))/, /(?:^| )(?:вяло|еле|медленно|лениво|тяжело|slow|weak)/, /щелч|щелк|трещ|клац|click/, /тишин|молч|ни звука|ни щелч|ноль реакц|мертв|silen|nothing|dead/],
    [/один (?:щелч|раз|клац)|щелч[а-я]* один|одиночн|single|one click|clicks? once/, /(?:щелк|щелч|клац|цокает)[а-я]* [а-я ]{0,12}(?:част|быстр|много|очеред|подряд|несколько)|(?:часто|быстро|много раз|подряд|очередью) (?:щелк|щелч|клац|цока)|трещ|тр тр|пулемет|clicks? (?:[a-z]+ )?(?:fast|rapid|many|several|quick)|rapid click|machine gun/],
    [/(?:^| )одн(?:а|о|у|ой) (?!и )|(?:^| )один (?!раз|щел)|(?:^| )только (?:лев|прав|задн|перед|водит|пассаж|одн)|only (?:the )?(?:left|right|one|driver|passenger|rear)/, /(?:^| )(?:все|обе|оба|обеих|обоих|ни одн[а-я]*|вообще все|both|none|all (?:the )?(?:lights|headlights|doors|windows|of them|speeds))(?= |$)/],
    [/радиатор|под капот|двигател|мотора|radiator|under the hood/, /печк|салон|обдув|отопител|cabin|heater|blower/],
    [/(?:^| )(?:постоянн|всегда|все время|непрерывн|не переставая|always|constant)/, /(?:^| )(?:иногда|периодич|временами|то есть то нет|через раз|раньше|была нормальн|sometimes|intermittent|used to|now and then)/],
    [/один раз|разово|забыл|once/, /кажд|постоянно|регулярно|по утрам|every|each|always/],
    [/за ночь|ночь[юь]?|стоян|пост[оа]ит|overnight|sits/, /на ходу|в дороге|пока еду|while driving/],
    [/долго (?:гре|прогр)|плохо (?:гре|прогр)|медленно (?:гре|прогр)|slow to warm|takes forever/, /(?:гре|прогр)[а-я]* (?:быстро|норм)|быстро (?:гре|прогр)|(?:warms?|heats?) up (?:fast|quick|fine|normal)/],
    [/(?:^| )(?:пина|дерга|рывк|толч|удар|kick|jerk|slam|hard shift)/, /букс|проскальз|slip/],
    [/(?:^| )(?:лев|водител|driver|left)/, /(?:^| )(?:прав|пассажир|passenger|right)/],
    [/(?:^| )(?:передн|спереди|front)/, /(?:^| )(?:задн|сзади|rear|back)/],
    [/(?:^| )(?:холодн(?:ую|ом|ый мотор)|мороз|when cold|cold start)/, /(?:^| )(?:горяч(?:ую|ем|ий мотор)|прогрет|прогре[вл]|when hot|warm engine)/]
  ];
  const OB = /^(мотор|двигател|обороты|engine)/;
  const NOS = /^(?:не|нет|на|но|да|что|это|или|при|под|для|как|так|еще|уже|тоже|только|совсем|вообще|просто|есть|все|всё|раз|машин[а-я]*|авто|после|через|когда|потом|сейчас|теперь|сам[а-я]?)$/;
  function kor(s){
    const m = {}; let no = 0;
    cl(low(s)).split(' ').forEach(w => {
      if (/^(не|нет|ни|not|no|dont|doesnt|wont|isnt|cant|перестал[аио]?|stopped)$/.test(w)){ no = 1; return; }
      if (no > 0 && /^(очень|совсем|всегда|особо|сразу|толком|вообще|даже|really|even|always)$/.test(w)) return;
      if (w.length > 3 && !NOS.test(w)){ const k = w.replace(/^щелч/, 'щелк').replace(/^гор[ияе].*/, 'горит').replace(/^(?:по|за|вы|от|раз|про|на|с|в)(?=(?:крут|гре|дува|дует|работ|включ|горе|пуск))/, '').slice(0, 4), v = no > 0 ? -1 : 1; m[k] = m[k] && m[k] !== v ? 0 : v; }
      no--;
    });
    return m;
  }
  const zn = s => { const x = cl(low(s)).replace(/ и все$/, '').replace(/(^| )(?:no|not a|not even a|without|doesnt|dont|ни|без|не) (?:click[a-z]*|щелч[а-я]*|щелк[а-я]*)/g, '$1silent').replace(/(?:на ходу|в дороге|ночью|за ночь|на стоянке|while driving) (?:все |всё |is |its )?(?:норм[а-я]*|хорош[а-я]*|отличн[а-я]*|в порядке|fine|ok|good)/g, ' '); return AT.map(a => { const r = a.map((p, i) => p.test(x) ? i : -1).filter(i => i >= 0); return r.length === 1 ? r[0] : -1; }); };
  function sver(sl, lab){
    const w = cl(low(sl)), a = zn(w), b = zn(lab), k = kor(w), l = kor(lab); const za = [], pr = []; let da = 0, net = 0;
    a.forEach((x, i) => { if (x >= 0 && b[i] >= 0){ if (x === b[i]){ if (i !== 5){ da += 2; za.push(i); } } else { net += 2; pr.push(i); } } });
    Object.keys(l).forEach(i => { if (k[i] && l[i]){ if (k[i] === l[i]) da++; else net += 2; } });
    return {da: da, net: net, za: za, pr: pr, at: pr.length};
  }
  function kto(sl, o, krome){
    const pr = krome >= 0 ? sver(sl, o[krome][0]).pr : [], r = o.map((x, i) => { const v = sver(sl, x[0]); return {i: i, v: v.net ? -9 : v.da + (v.za.some(y => pr.indexOf(y) >= 0) ? .5 : 0)}; }).filter(x => x.i !== krome && x.v > 0).sort((a, b) => b.v - a.v);
    return r.length && (r.length < 2 || r[0].v > r[1].v) ? o[r[0].i] : null;
  }
  const ruS = (t, e) => { const x = low(t); return isKk(x) || e.kk && e.kk(t) ? gl(x) : x; };
  function slova(t, c, e){
    const w = cl(ruS(t, e)), t0 = cl(ruS(c.t, e)), all = t0 + ' ' + c.o.map(x => x[0]).join(' ') + ' ' + (c.q || ''), n = w.split(' ').length;
    const Dw = e.D(w); if (Dw.safe || n > 40) return null;
    const dv = dev(w).filter(y => !OB.test(y)), al = low(all), svoi = !dv.length || dv.some(x => al.indexOf(x.slice(0, 4)) >= 0), v = sver(w, c.x[0]);
    if (c.soft && !(v.net && kto(w, c.o, c.o.indexOf(c.x)) && n < 14)) return null;
    if (!svoi && !(v.net && kto(w, c.o, c.o.indexOf(c.x)))) return null;
    let k = v.net ? kto(w, c.o, c.o.indexOf(c.x)) : null;
    if (!v.net && n > 2){ const z = kto(w, c.o, -1); if (z && z !== c.x && sver(w, z[0]).da >= 2 && sver(w, z[0]).da > v.da + 1) k = z; }
    const Df = e.D(t0 + ' ' + w), g = leaf(Dw, e) && (Dw.src !== 'p' || val(e, w, '', Dw.id) >= .35) ? Dw.id : '';
    if (k && g && g !== c.x[1] && sver(w, k[0]).da < 4 && (dv.length || k[1] === c.x[1] || c.o.some(x => x[1] === g))) return {id: g};
    if (k){
      for (let i = 0; i < 3 && e.menu(k[1]) && e.opts(k[1]); i++){ const z = kto(w, e.opts(k[1]), -1); if (!z || sver(w, z[0]).da < 3) break; k = z; }
      return {id: e.menu(k[1]) && leaf(Df, e) && Df.src !== 'p' && e.kid(k[1], Df.id) ? Df.id : k[1]};
    }
    const f = leaf(Df, e) && (Df.src !== 'p' || val(e, t0 + ' ' + w, '', Df.id) >= .25) ? Df.id : '';
    if (v.net){ const id = g && g !== c.x[1] ? g : f && f !== c.x[1] ? f : ''; return id ? {id: id} : {vopros: c.o}; }
    if (!g && f && f !== c.last) return {id: f};
    return null;
  }
  function knopka(c, e){
    const w = cl(ruS(c.t, e)); if (w.split(' ').length < 4) return null;
    const last = chasti(w).filter(p => p.vid === 'z').pop(), s = last ? last.t : w, v = sver(s, c.x[0]); if (!v.net || v.da >= v.net || !sver(w, c.x[0]).net) return null;
    const k = kto(s, c.o, c.o.indexOf(c.x)), d = e.D(w);
    const a = k || (leaf(d, e) && d.id !== c.x[1] ? [e.name(d.id), d.id] : null);
    return a && a[0] ? {vopros: [a, c.x]} : null;
  }
  const dlin = t => { const x = cl(isKk(low(t)) ? gl(t) : low(t)); return x.split(' ').length > 7 && trb(x); };
  const livn = P => { ((P || {}).ev || []).forEach(x => x.forEach((s, i) => { if (typeof s === 'string') x[i] = s.replace('|ливн|', '|(^| )ливн|'); })); };
  return {livn: livn, dlin: dlin, po: (id, t) => AF.test(id) || RED.test(id) || MO.test(cl(low(t))), slova: slova, knopka: knopka, sver: sver, kto: kto, gl: gl, isKk: isKk, chasti: chasti, razbor: razbor, cut: cut, low: low, cl: cl, trb: trb, kaz: kaz};
})();
window.PBOT_RZ = A => {
  const URG = {}; ' R_black_smoke R_burn R_diesel_runaway R_gas_smell R_knock_engine R_overheat R_starter_on R_z_after_grm R_z_u_air_lost R_z_u_air_release R_z_u_at_hot R_z_u_batt_bad R_z_u_batt_frozen R_z_u_brakes R_z_u_co R_z_u_fire R_z_u_flood R_z_u_fuel R_z_u_gas_hiss R_z_u_heat_up R_z_u_heater_co R_z_u_hv R_z_u_jack R_z_u_lamp_coolant R_z_u_lock_child R_z_u_nolight R_z_u_oil R_z_u_oil_fuel R_z_u_oil_mix R_z_u_radiator R_z_u_roll R_z_u_self_rev R_z_u_sparks R_z_u_srs_self R_z_u_stall_move R_z_u_steer R_z_u_truck_park R_z_u_wheel_hot R_z_wheel_lock '.split(' ').forEach(i => { if (i) URG[i] = 1; });
  let e = null, K = null, ES = null, sam = 0, was = '';
  const N = i => { const a = A.ak(); return a && a.n[i]; };
  function D(t){
    const u = PBOT_POH.ruText(t), n = A.norm(u), s = A.safe(u); if (s) return {id: 't:' + s.t, safe: 1, src: 's'};
    const z = A.zn(u), y = A.y(u), m = A.e(u); let r = null;
    if (y && !(z && (!/[а-я]/.test(u) || /\d{4}/.test(u)))) r = {id: y.id, tr: 1, src: 'y'};
    else if (m && m.tr && (!z || m.k < z.k)) r = {id: m.id, tr: m.tr, src: 'e'};
    else if (z) r = {id: z.g || 'R_z_' + z.id, tr: z.tr || 0, src: 'z'};
    else { const x = A.rx(u); if (x) return {id: 't:' + x.t, src: 'x'}; if (m) r = {id: m.id, tr: 0, src: 'a'}; }
    const p = PBOT_POH.find(u, r ? r.id : '', r ? r.tr : 0);
    if (p && p.go) return {id: p.go, src: 'p'};
    return p ? {id: r ? r.id : '', src: r ? r.src : '', ids: p.ids} : r || {id: '', src: ''};
  }
  function env(){
    RZ.livn(A.pst());
    const M = {}, TP = {}, par = {};
    Object.keys(A.ak().n).forEach(m => N(m).o.forEach(o => { (par[o[1]] = par[o[1]] || []).push(N(m).o); }));
    e = {D: t => M[t] || (M[t] = D(t)), top: (t, l) => TP[l + t] || (TP[l + t] = PBOT_POH.top(t, l)), menu: i => !!N(i), opts: i => N(i) && N(i).o, urg: i => !!URG[i],
      kid: (m, i) => !!N(m) && N(m).o.some(o => o[1] === i), kk: t => PBOT_POH.lang(t) === 'kk', name: i => PBOT_POH.name(i), par: i => par[i] || []};
  }
  function chip(w, x, t, a){
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pbot-chip'; b.textContent = x[0]; b.setAttribute(a, x[1]);
    b.addEventListener('click', () => { A.user(x[0]); K = null; setTimeout(() => { const r = /^t:/.test(x[1]) && A.rx(t); if (r) A.rxr(r, t); else A.go(x[1], t); }, 220); }); w.appendChild(b);
  }
  function vopros(o, t){
    A.bot('Вы написали одно, а кнопка про другое. Как на самом деле?'); sam = 1;
    const w = A.el('pbot-chips'); o.forEach(x => chip(w, x, t, 'data-spor')); A.log.appendChild(w); A.down(); return 1;
  }
  const slo = s => { const x = s.replace(/^(?:и|а|но|еще|потом|теперь|сейчас) /, ''); return x.length < 46 ? x.charAt(0).toUpperCase() + x.slice(1) : ''; };
  const go = (id, t) => { sam = 0; A.lang(t); if (!/^R_/.test(id) || RZ.po(id, t) || !A.ps(t, id)) A.go(id, t); return 1; };
  return {
    say(t){
      let c = K; K = null; ES = null; if (!window.PBOT_POH || !A.ak()) return 0;
      const n = A.norm(t); if (A.ctx(n) || A.price.test(n)) return 0;
      if (!e) env();
      const L = A.last(), o = !c && L && was && e.par(L)[0]; if (o) c = {t: was, o: o, x: o.find(x => x[1] === L), soft: 1};
      was = t;
      if (c && (c.last = L)){
        const r = RZ.slova(t, c, e);
        if (r && r.vopros && !sam) return vopros(r.vopros, c.t + ' ' + t);
        if (r && r.id) return go(r.id, c.t + ' → ' + t);
      }
      const r = RZ.razbor(t, e); if (!r){ const f = e.D(t); return (f.ids || []).length && f.id && A.ps(t, f.id) ? 1 : 0; }   /* «поменял реле — не заводится»: случай назван, тема общая — ответ «после чего началось», а не три догадки */
      ES = r.esh.map(x => [/^t:/.test(x[0]) ? slo(x[1]) : PBOT_POH.name(x[0]), x[0], x[1]]).filter(x => x[0]); ES.t = t;
      if (r.id && !/^t:/.test(r.id)) return go(r.id, t);
      if (r.d.src === 's' || r.d.src === 'x'){ const x = r.d.src === 's' ? A.safe(r.t || r.g) : A.rx(r.t || r.g); if (x && r.d.id === 't:' + x.t && (r.why !== 'F' || r.g !== RZ.low(t))){ A.rxr(x, t); this.est(); return 1; } }
      return 0;
    },
    btn(x, o, t){
      const s = String(t).split(' → ')[0]; K = {t: s, o: o, x: x}; if (sam || !window.PBOT_POH || !A.ak()) return 0;
      if (!e) env();
      const r = RZ.knopka(K, e); return r ? vopros(r.vopros, s) : 0;
    },
    est(){
      const o = ES, t = o && o.t; ES = null; if (!o || !o.length) return;
      const r = A.el('pbot-ps'), w = A.el('pbot-chips'), d = A.log.lastChild; r.appendChild(A.el('pbot-ps-q', 'Ещё вы писали про это:')); r.appendChild(w);
      o.forEach(x => chip(w, x, x[2], 'data-esh'));
      if (d && d.className === 'pbot-wa') A.log.insertBefore(r, d); else A.log.appendChild(r); A.down();
    }
  };
};
})();
