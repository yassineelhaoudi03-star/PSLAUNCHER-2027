(function () {
  // === Offer API Configuration (CloudFront / AdBlueMedia) ===
  const OFFER_CONFIG = {
    userId: '836425',
    apiKey: '359316e0eabb0630b27868f5068be27d',
    publicKey: 'a763f88743418e53689c',
    feedBase: 'https://dtvpp42hfuyb2.cloudfront.net/public/offers/feed.php',
    checkBase: 'https://d3r33tlb373kwk.cloudfront.net/public/external/check2.php',
    maxOffers: 3,       // Show 2 to 3 offers at a time
    requiredOffers: 2,  // Offers required to unlock the setup guide
    s1: '',
    s2: '',
    unlockUrl: 'https://remoteplay.dl.playstation.net/remoteplay/lang/en/'
  };

  let poll, session = 0, artwork, stage = 0, checking = false, loading = false, finished = false;
  let target = null;
  let required = OFFER_CONFIG.requiredOffers;
  const original = '/assets/locker-icon.png';

  function jsonp(baseUrl, params = {}, timeoutMs = 12000) {
    return new Promise((resolve, reject) => {
      const cbName = '__psOffersCb_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
      const url = new URL(baseUrl);
      for (const [k, v] of Object.entries(params)) {
        if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
      }
      url.searchParams.set('callback', cbName);

      let settled = false;
      const script = document.createElement('script');
      const cleanup = () => {
        clearTimeout(timer);
        try { delete window[cbName]; } catch { window[cbName] = undefined; }
        if (script.parentNode) script.parentNode.removeChild(script);
      };
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Offer request timed out'));
      }, timeoutMs);

      window[cbName] = data => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(data);
      };

      script.async = true;
      script.src = url.toString();
      script.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Offer script failed to load'));
      };
      document.head.appendChild(script);
    });
  }

  function message() {
    return stage + '/' + required + (required === 1 ? ' offer' : ' offers') + ' confirmed';
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'offer-locker ps-dialog';
  dialog.setAttribute('aria-labelledby', 'ps-lock-title');
  dialog.innerHTML = `
    <div class="locker-head">
      <div class="locker-icon-card"><img alt="" width="72" height="72"></div>
      <div><div class="ps-game"></div><h2 id="ps-lock-title"></h2></div>
    </div>
    <div class="step-meter" aria-hidden="true"><i></i><i></i></div><div class="locker-status" role="status"></div>
    <div class="tour-body">
      <div class="locker-tour" hidden></div>
      <ul class="locker-offers"></ul>
    </div>
    <div class="ps-actions">
      <button class="locker-retry" type="button" hidden>Try again</button>
      <button class="locker-back" type="button"><i aria-hidden="true"></i>Back</button>
    </div>`;
  document.body.append(dialog);

  const status = dialog.querySelector('.locker-status');
  const list = dialog.querySelector('.locker-offers');
  const retry = dialog.querySelector('.locker-retry');
  const notice = document.createElement('div');
  notice.className = 'locker-confirm-notice';
  notice.hidden = true;
  notice.setAttribute('role', 'status');
  dialog.append(notice);

  const device = /android|iphone|ipad|ipod/i.test(navigator.userAgent) ? 'phone' : 'pc';
  const tour = dialog.querySelector('.locker-tour');
  const LANGS = 'en hi ar ur pt tr es fa de uz fr bn id ru it nl pl ro ka kk ne sw uk az th ms he fil am bg cs hu el my vi ko sv zh zhtw ja sr hr bs sl mk sq sk lt lv et nb da fi si km mn so'.split(' ');
  const FILM_V = '1';
  const PLACES = {hi:'IN Kolkata Calcutta',ur:'PK Karachi',bn:'BD Dhaka',pt:'BR PT AO MZ CV Sao_Paulo Fortaleza Recife Bahia Manaus Lisbon Luanda Maputo',tr:'TR Istanbul',fa:'IR AF Tehran Kabul',de:'DE AT CH LI Berlin Vienna Zurich Vaduz',ar:'DZ MA IQ EG SA TN JO AE OM LY KW QA BH YE PS SY LB SD MR Algiers Casablanca Baghdad Cairo Riyadh Tunis Amman Dubai Muscat Tripoli Kuwait Qatar Bahrain Aden Gaza Hebron Damascus Beirut Khartoum Nouakchott',uz:'UZ Tashkent Samarkand',id:'ID Jakarta Makassar Jayapura Pontianak',fr:'FR BE LU MC SN CI ML BF NE TG BJ GN CD CG CM GA MG TD CF BI RE GP MQ GF YT NC PF MF BL HT Paris Brussels Dakar Abidjan Kinshasa Douala Antananarivo Reunion Martinique Guadeloupe Cayenne',ru:'RU BY KG TJ TM Moscow Minsk Bishkek Dushanbe Ashgabat Yekaterinburg Novosibirsk Omsk Samara Krasnoyarsk',it:'IT SM Rome',nl:'NL SR AW CW SX BQ Amsterdam Paramaribo Curacao Aruba',es:'ES MX AR CO CL PE EC BO PY UY VE GT HN SV NI CR PA DO CU PR GQ Madrid Mexico_City Monterrey Tijuana Buenos_Aires Bogota Santiago Lima Guayaquil La_Paz Asuncion Montevideo Caracas Guatemala Tegucigalpa El_Salvador Managua Costa_Rica Panama Santo_Domingo Havana Puerto_Rico Malabo',pl:'PL Warsaw',ro:'RO MD Bucharest Chisinau',ka:'GE Tbilisi',kk:'KZ Almaty Qyzylorda',ne:'NP Kathmandu Katmandu',sw:'KE TZ Nairobi Dar_es_Salaam',uk:'UA Kyiv Kiev',az:'AZ Baku',th:'TH Bangkok',ms:'MY BN Kuala_Lumpur Kuching Brunei',he:'IL Jerusalem',fil:'PH Manila',am:'ET Addis_Ababa',bg:'BG Sofia',cs:'CZ Prague',hu:'HU Budapest',el:'GR CY Athens Nicosia',my:'MM Yangon Rangoon',vi:'VN Ho_Chi_Minh Saigon',ko:'KR Seoul',sv:'SE Stockholm',zh:'CN SG Shanghai Singapore',zhtw:'TW HK MO Taipei Hong_Kong Macau',ja:'JP Tokyo',sr:'RS ME Belgrade Podgorica',hr:'HR Zagreb',bs:'BA Sarajevo',sl:'SI Ljubljana',mk:'MK Skopje',sq:'AL XK Tirane',sk:'SK Bratislava',lt:'LT Vilnius',lv:'LV Riga',et:'EE Tallinn',nb:'NO Oslo',da:'DK Copenhagen',fi:'FI Helsinki',si:'LK Colombo',km:'KH Phnom_Penh',mn:'MN Ulaanbaatar',so:'SO Mogadishu'};
  const SAME = {no:'nb',nn:'nb',tl:'fil',iw:'he',in:'id',mo:'ro',sh:'sr'};
  const MAIN = {US:'en es',CA:'en fr',PR:'es en',BE:'nl fr de',CH:'de fr it',LU:'fr de',CY:'el tr',SG:'en zh',KZ:'kk ru',MD:'ro ru',LV:'lv ru',EE:'et ru',MK:'mk sq',IL:'he ar',MA:'ar fr',DZ:'ar fr',TN:'ar fr',CM:'fr en',LB:'ar fr',DJ:'fr ar',TD:'fr ar',MU:'fr en',KM:'fr ar',AD:'es fr',GL:'da',FO:'da',GW:'pt',ST:'pt',AM:'ru'};
  const phoneSpeaks = (navigator.languages?.length ? [...navigator.languages] : [navigator.language || 'en']).map(l => {
    const c = l.toLowerCase().split(/[-_]/)[0];
    return c === 'zh' && /tw|hk|mo|hant/i.test(l.slice(2)) ? 'zhtw' : SAME[c] || c;
  });
  const languagesOf = cc => MAIN[cc] ? MAIN[cc].split(' ') : (Object.entries(PLACES).find(([, p]) => p.split(' ').includes(cc)) || ['en']).slice(0, 1);

  let spoken = (() => {
    let city = '';
    try { city = Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop(); } catch {}
    return [...new Set([...phoneSpeaks, ...languagesOf(city), 'en'])].filter(l => LANGS.includes(l)).slice(0, 1);
  })(), lang = spoken[0];

  const nameOf = l => {
    const c = {zhtw:'zh-Hant',zh:'zh-Hans'}[l] || l;
    try {
      const n = new Intl.DisplayNames([c], {type:'language'}).of(c);
      return n.charAt(0).toUpperCase() + n.slice(1);
    } catch {
      return l;
    }
  };

  const system = device === 'pc' ? 'pc' : /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'ios' : 'android';
  const player = document.createElement('dialog');
  player.className = 'help-player';
  player.setAttribute('aria-label', 'How to finish an offer');
  player.innerHTML = '<button class="help-screen" type="button" aria-label="Pause or play"><video playsinline preload="none"></video><i aria-hidden="true"></i><em>Tap for sound</em></button><div class="help-line" aria-hidden="true"><b></b></div><button class="help-close" type="button" aria-label="Close the video"></button><div class="help-voice" role="group" aria-label="Voice language"></div><div class="help-bar"><span></span><button class="help-go" type="button"></button></div>';
  dialog.append(player);
  const video = player.querySelector('video'), go = player.querySelector('.help-go'), voices = player.querySelector('.help-voice');

  const FILM_WORDS = {
    sms: /click2sms|pre-?(filled|compil|preench|rempli)|text (us )?(now )?to download|one (text message|sms)|sms ile|\b(send|text|sending)\b[^.]{0,20}\bsms\b|envoye[zr][^.]{0,20}\bsms\b|env[ií][ae][^.]{0,20}\bsms\b|ingresa sms|invia[^.]{0,20}\bsms\b|sende[^.]{0,20}\bsms\b|trimite[^.]{0,20}\bsms\b|sms[^.]{0,20}gönder|отправьте[^.]{0,30}(sms|смс)|στείλτε[^.]{0,20}sms|(أرسل|ارسل)[^.]{0,20}(sms|رسالة)|发送短信|發送簡訊|gửi tin nhắn|text message|mensagem de texto|tekstivies/,
    data: /subscribe and confirm with your [^.]{0,24}(data|wifi)|données mobiles|mobile data (to|or)|мобильных данных|datos móviles|dados móveis/,
    call: /(finish|complete|end) the call|terminez l.appel/,
    code: /\bpin\b|pin-|\bcode\b|código|codice|رمز|код|التعريف الشخصي/,
    number: /enter (your |the )?((mobile|phone) )?(number|phone)|numéro de téléphone|número de (teléfono|telefone)|telefon ?numara|telefonnummer|رقم/,
    card: /audible|onthatass|free trial|trial with|essai gratuit|prueba gratis|prova gratuita|teste gratuito|probezeit|kostenlos testen|proefperiode|provperiod|prøveperiod|credit card|valid card|carte valide|payment details|storytel|nextory|deezer/,
    games: /\b(\d+|two|three|other|more|another|a|your first) (more )?games? (within|from|in(side)?) (the|this) app|\b(play|download|install) (at least )?(\d+|two|three|your first|more) (more |other |different )?(games?|apps?)\b|download an app|\d+ (jeux|juegos|jogos|giochi|(weitere )?spiele)\b|jeu dans l.appli|gioco all.interno|whaletask|서로 다른 게임|異なるゲーム|つのゲーム|playtest|bestplay|playful rewards/,
    level: /\blevels?\b|\bnivel\b|\bnível\b|\bfase \d|\bniveau\b|livello|\bстадию|уров|レベル|레벨|第\s*\d+\s*[关關级級]|关卡|關卡|màn \d|cấp (độ )?\d|เลเวล|seviye|poziom|المستوى|tutorial|tutoriel|教學|教程|チュートリアル|튜토리얼|обучение|finish \d+ songs|результат/,
    reg: /\bregist(er|ration|rate|re|ra|e|reer|rier\w*|rati|rarse)\b|sign[- ]?up|creat(e|ing) (a|an|your)( new)? account|crea una (cuenta|tarjeta)|regístr\w+|registrez|regista\b|inscri\w+|créez un compte|erstelle ein konto|konto mit|registra uma conta|регистр|註冊|注册|登録|회원가입|سج[لّ]+ |hesap (kurun|aç|oluş)|enter your email address|cleanfox/,
    open: /\brun\b|\d+ ?(sec|seconds?|segundos|secondes|sekunden|secondi|секунд|秒|초|giây|ثانية|saniye)|install \+ open|\bopen it to|then open it|ouvrez-la|apri l.app|öffne sie|abre la app/,
    play: /score (more than )?\d+ goals|más de \d+ goles|plus de \d+ buts|mehr als \d+ tore|più di \d+ gol|mais de \d+ gols|забейте|\d+ gol|أهداف|spin the wheel|gira la r|tourne[rz] la roue|çark|أدر العجلة|крутите/,
    gift: /[$€£] ?\d[\d.,]* ?(towards|cash|gift|amazon|paypal)|\d+ ?[$€£] (towards|gift)|rewardflux|treasure chest|cofre del tesoro|schatztruhe|hazine sandığı|featured offers|gift card giveaway/,
    sign: /\bregister\b|\bsign up\b|create an account|identity verification|profile registration|ipsos|opiday|toluna|new user registration|registrieren|regístrate|inscrivez-vous|зарегистрируйтесь/,
  };

  function filmKind(offer, dev) {
    const low = (...parts) => parts.filter(Boolean).join(' ').toLowerCase(), name = low(offer.title), pc = dev === 'pc';
    const said = low(offer.title, offer.action), all = low(offer.title, offer.action, offer.adcopy, offer.description), has = (key, text) => FILM_WORDS[key].test(text || all);
    let kind;
    const cp = (name.match(/\b(cpe|cpi|cpr)\b/) || [])[1], app = offer.kind === 'app' || cp === 'cpe' || cp === 'cpi' || cp === 'cpr' && /\b(ios|android)\b/.test(name) || /\b(run the app|install the app|download the app)\b/.test(said);
    const phone = offer.kind === 'pin' || !app && has('number', said) && !/survey|email|e-mail/.test(said);
    if (/\bupi\b/.test(said)) kind = 'upi';
    else if (/\bdesktop\b/.test(name) && (app || /download|install/.test(said)) || /avast/.test(name)) kind = 'pcapp';
    else if (has('gift', said) && offer.kind !== 'pin') kind = 'gift';
    else if (has('sms', said) || phone && has('sms')) kind = 'sms';
    else if (phone) kind = has('data', said) ? 'data' : /\b(sms|смс)\b|смс/.test(said) && !has('code', said) ? 'sms' : has('call', said) ? 'call' : has('code', said) || !has('number', said) ? 'pin' : 'num';
    else if (app) kind = ['games', 'level', 'reg', 'open'].find(k => has(k, low(offer.action))) || (cp === 'cpr' ? 'reg' : ['games', 'level', 'open'].find(k => has(k, low(offer.title, offer.adcopy)))) || (cp === 'cpi' ? 'open' : 'app');
    else if (has('card', said)) kind = 'card';
    else if (has('play', low(offer.action))) kind = 'play';
    else if (has('sign', said)) kind = 'sign';
    else kind = 'survey';
    if (pc && /^(app|open|level|reg|games)$/.test(kind)) return null;
    if (!pc && kind === 'pcapp') return 'open';
    return kind;
  }

  const FILM_LANGS = {sms:'en fr de it ro ru sr sl sk cs bg lt et el ar sw zhtw nl es pt th zh sv fi pl fil ko vi bs hr',sign:'en fr de it sr sk cs et el ar zhtw nl es pt nb ms th ja zh sv fi hi ko',card:'en fr de it nl es pt nb da sv fi tr',data:'en fr ar uk my',upi:'en hi',pcapp:'en fr de it ro ru sl sk cs nl es pt nb da sv fi pl',open:'en fr de it ru sk cs ar sw zhtw nl es pt th ja zh hi am ka uk pl fil ko uz tr my id ur vi',level:'en fr de it ru ar sw zhtw nl es pt nb ms th ja zh da sv hi pl fil ko tr id ur vi si ne bn hu',reg:'en fr de it cs ar zhtw nl es pt ms ja zh hi ka pl ko tr bn',games:'en fr de it es nb ja sv ko tr',play:'en fr de ro ru sr sk lt et el ar sw zhtw nl es pt ms th ja zh hi am uk pl fil ko uz tr my id ur vi si ne bn hu lv fa mn so mk bs hr az sq he km kk',gift:'en de es tr',call:'en fr',num:'en fr de es ar ru hu sl sw zh zhtw el lt bg'};
  const GENERAL = {open: 'app', level: 'app', reg: 'app', games: 'app', play: 'survey', gift: 'survey', sign: 'survey'};
  const SCOPED = new Set(['num', 'sms', 'sign', 'card', 'data', 'upi', 'pcapp', 'open', 'level', 'reg', 'games', 'play', 'gift', 'call']);
  const filmFor = offer => {
    const kind = filmKind(offer, device);
    if (!kind || !SCOPED.has(kind)) return kind;
    const L = (FILM_LANGS[kind] || '').split(' ');
    if (GENERAL[kind] && !L.includes(lang)) return GENERAL[kind];
    return FILM_LANGS[kind] ? kind : GENERAL[kind] || null;
  };
  const voicesFor = kind => {
    const L = spoken.filter(l => !FILM_LANGS[kind] || FILM_LANGS[kind].split(' ').includes(l));
    return L.length ? L : ['en'];
  };
  const voiceOf = kind => voicesFor(kind).includes(lang) ? lang : voicesFor(kind)[0];
  const file = (kind, end, forcedLang) => '/assets/help/' + (end === '.mp4' ? (forcedLang || voiceOf(kind)) : 'en') + '/' + system + '-' + kind + '-' + (required === 1 ? 1 : 2) + end + '?v=' + FILM_V;

  const tile = document.createElement('div');
  tile.className = 'help-tile';
  tile.innerHTML = '<button class="help-film" type="button" aria-label="Pause or play the video"><video playsinline preload="auto"></video><i aria-hidden="true"></i><em>Tap for sound</em></button><div class="help-side"><b>Watch how to finish it</b><small></small><div class="help-voices" role="group" aria-label="Voice language"></div><button class="help-full" type="button">Full screen</button></div>';
  const film = tile.querySelector('video'), filmVoices = tile.querySelector('.help-voices');
  film.dataset.next = '1';

  const allowSound = () => { if (film.getAttribute('src')) return; film.muted = false; film.play().catch(() => {}); film.pause(); };
  for (const type of ['click', 'touchend', 'keydown']) document.addEventListener(type, allowSound, {capture: true, passive: true});

  function sound(v) {
    v.muted = false;
    const src = v.src;
    v.play().catch(error => {
      if (error.name !== 'NotAllowedError' || v.src !== src) return;
      v.muted = true; v.play().catch(() => {});
    });
  }

  function controls(v, box, button) {
    button.onclick = () => {
      if (v.muted && !v.paused) { v.currentTime = 0; v.muted = false; }
      else if (v.paused) { if (v.ended) v.currentTime = 0; sound(v); }
      else v.pause();
    };
    const mark = () => { box.classList.toggle('help-still', v.paused); box.classList.toggle('help-muted', v.muted); };
    for (const type of ['play', 'pause', 'ended', 'emptied', 'volumechange']) v.addEventListener(type, mark);
    mark();
  }

  function voiceButtons(box, kind, change) {
    const own = voicesFor(kind), now = voiceOf(kind);
    box.hidden = own.length < 2;
    box.replaceChildren(...(own.length < 2 ? [] : own.map(l => {
      const b = document.createElement('button');
      b.type = 'button';
      b.lang = l === 'zhtw' ? 'zh-Hant' : l;
      b.textContent = nameOf(l);
      b.setAttribute('aria-pressed', String(l === now));
      b.onclick = () => {
        if (l === voiceOf(kind)) return;
        lang = l;
        try { localStorage.setItem('help-voice', l); } catch {}
        for (const x of box.children) x.setAttribute('aria-pressed', String(x === b));
        change();
      };
      return b;
    })));
  }

  let fresh = false;
  function stopTour() {
    tour.hidden = true;
    film.pause();
    film.removeAttribute('src');
    film.load();
    if (player.open) player.close();
  }

  function watch(kind, link, offer) {
    const from = film.ended ? 0 : film.currentTime;
    film.pause();
    video.src = file(kind, '.mp4');
    video.currentTime = from;
    voiceButtons(voices, kind, () => { line.style.width = '0'; video.src = file(kind, '.mp4'); sound(video); });
    video.poster = file(kind, '.jpg');
    player.querySelector('span').textContent = '';
    go.textContent = 'Open this offer';
    go.onclick = () => { player.close(); if (link?.isConnected) { link.focus({preventScroll:true}); link.click(); } };
    player.showModal();
    line.style.width = '0';
    sound(video);
    go.focus({preventScroll:true});
  }

  const line = player.querySelector('.help-line b');
  controls(video, player, player.querySelector('.help-screen'));
  controls(film, tile, tile.querySelector('.help-film'));
  video.addEventListener('timeupdate', () => { line.style.width = (video.duration ? video.currentTime / video.duration * 100 : 0) + '%'; });
  player.querySelector('.help-close').onclick = () => player.close();
  player.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); });

  function showFilms(rows) {
    const best = rows.find(row => filmFor(row.offer)) || rows[0];
    if (!best) { stopTour(); return; }
    const kind = filmFor(best.offer) || 'survey';
    let triedEn = false;
    const start = () => {
      triedEn = false;
      film.src = file(kind, '.mp4');
      film.poster = file(kind, '.jpg');
    };
    tile.querySelector('small').textContent = best.offer.title;
    film.onerror = () => {
      if (!film.getAttribute('src')) return;
      if (!triedEn) {
        triedEn = true;
        film.src = file('survey', '.mp4', 'en');
        film.poster = file('survey', '.jpg', 'en');
        return;
      }
      tour.hidden = true;
    };
    start();
    voiceButtons(filmVoices, kind, () => { start(); sound(film); });
    tile.querySelector('.help-full').onclick = () => watch(kind, best.link, best.offer);
    if (!tile.isConnected) tour.replaceChildren(tile);
    tour.hidden = false;
    if (fresh) { fresh = false; sound(film); }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { video.pause(); film.pause(); } });

  function progress(n) {
    stage = Math.min(n, required);
    dialog.dataset.progress = String(stage >= required ? 2 : stage === 0 ? 0 : 1);
    const meters = dialog.querySelectorAll('.step-meter i');
    if (meters[1]) meters[1].style.display = required === 1 ? 'none' : '';
    dialog.querySelector('h2').textContent = !target ? 'Unlock the setup guide' : '';
    status.textContent = message();
  }

  let loadedAt = 0;
  const stale = () => loadedAt && Date.now() - loadedAt > 15 * 60000;
  const renew = () => { if (dialog.open && !document.hidden && !finished && stale()) load(); };
  setInterval(renew, 60000);
  document.addEventListener('visibilitychange', renew);

  async function load() {
    if (loading || finished || !dialog.open) return;
    loading = true;
    const current = session;
    dialog.classList.add('waiting');
    status.textContent = stage ? message() + ' · Loading…' : 'Loading offers…';
    retry.hidden = true;
    list.replaceChildren();
    try {
      const params = new URLSearchParams(location.search);
      const rawOffers = await jsonp(OFFER_CONFIG.feedBase, {
        user_id: OFFER_CONFIG.userId,
        api_key: OFFER_CONFIG.apiKey,
        s1: params.get('s1') || OFFER_CONFIG.s1,
        s2: params.get('s2') || OFFER_CONFIG.s2
      });
      if (current !== session) return;
      if (!Array.isArray(rawOffers)) throw new Error('Invalid offer feed');

      loadedAt = Date.now();
      progress(stage);
      if (stage >= required) { setTimeout(check, 0); return; }
      retry.hidden = true;

      const selected = rawOffers.slice(0, Math.min(Math.max(OFFER_CONFIG.maxOffers, 1), 3));
      if (!selected.length) {
        retry.textContent = 'Check again';
        status.textContent = message() + ' · No offers available right now. Try again later.';
        retry.hidden = false;
        return;
      }
      status.textContent = message();
      const rows = [];
      selected.forEach((raw, index) => {
        if (!raw || typeof raw.url !== 'string' || !/^https?:\/\//i.test(raw.url)) return;
        const offerTitle = raw.anchor || raw.name || 'Sponsor Offer';
        const offerAction = raw.conversion || raw.adcopy || raw.description || 'Complete the sponsor requirements.';
        const offer = {
          id: String(raw.id || index),
          title: offerTitle,
          action: offerAction,
          description: raw.name && raw.name !== offerTitle ? raw.name : '',
          adcopy: raw.conversion || '',
          featured: index === 0
        };

        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = raw.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const icon = document.createElement('span');
        icon.className = 'locker-offer-icon';
        icon.setAttribute('aria-hidden', 'true');
        const logo = document.createElement('img');
        logo.src = raw.network_icon || artwork;
        logo.alt = '';
        logo.onerror = () => { if (logo.src !== artwork) logo.src = artwork; };
        icon.append(logo);

        const copy = document.createElement('span');
        copy.className = 'locker-offer-copy';
        const titleEl = document.createElement('strong');
        titleEl.textContent = offer.title;
        const actionEl = document.createElement('span');
        actionEl.textContent = offer.action;
        const arrow = document.createElement('span');
        arrow.className = 'locker-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '›';

        if (offer.featured) {
          li.classList.add('featured-offer');
          const badge = document.createElement('span');
          badge.className = 'featured-badge';
          badge.textContent = 'Top pick';
          copy.append(badge);
        }
        copy.append(titleEl, actionEl);
        link.append(icon, copy, arrow);

        link.addEventListener('pointerenter', event => {
          if (event.pointerType === 'mouse' && !list.querySelector('summary:focus-visible')) {
            link.focus({preventScroll:true});
          }
        });
        link.addEventListener('click', event => {
          if (stale()) { event.preventDefault(); load(); return; }
          status.textContent = message() + ' · Waiting for confirmation…';
          retry.hidden = true;
          startChecking();
        });

        if (typeof raw.impression_url === 'string' && /^https?:\/\//i.test(raw.impression_url)) {
          try {
            const px = new Image();
            px.referrerPolicy = 'no-referrer';
            px.src = raw.impression_url;
          } catch {}
        }

        li.append(link);
        list.append(li);
        rows.push({offer, link});
      });

      if (rows.length) showFilms(rows);
      if (!list.children.length) throw new Error('No usable offers');
    } catch {
      if (current !== session) return;
      retry.textContent = 'Check again';
      status.textContent = (stage ? message() + ' · ' : '') + 'Offers are temporarily unavailable.';
      retry.hidden = false;
    } finally {
      if (current === session) loading = false;
      if (current === session && dialog.open) {
        dialog.classList.remove('waiting');
        (list.querySelector('a') || retry).focus({preventScroll:true});
      }
    }
  }

  function showUnlockedGuide() {
    finished = true;
    clearInterval(poll);
    retry.hidden = true;
    stopTour();
    dialog.classList.remove('waiting');
    back.focus({preventScroll:true});

    if (target) {
      status.textContent = 'All offers confirmed ✓ · Opening ' + target.name + '…';
      list.replaceChildren();
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = target.url;
      link.textContent = 'Open ' + target.name;
      li.append(link);
      list.append(li);
      location.assign(target.url);
      return;
    }

    dialog.querySelector('h2').textContent = 'Setup guide unlocked';
    list.replaceChildren();
    const li = document.createElement('li');
    li.className = 'ps-guide';
    const title = document.createElement('strong');
    title.textContent = 'PS5 Remote Play Setup Guide';
    const steps = [
      ['1. Enable Remote Play on PS5', 'On your PS5 console, go to Settings → System → Remote Play and turn on Enable Remote Play.'],
      ['2. Install the official client', 'Download and install PS Remote Play on your PC, Mac, iOS, or Android device.'],
      ['3. Sign in & pair', 'Sign in with the same PlayStation Network account as your PS5 and connect your DualSense controller.']
    ];
    li.append(title);
    for (const [heading, body] of steps) {
      const p = document.createElement('p');
      p.textContent = heading + ' — ' + body;
      li.append(p);
    }
    const dlLi = document.createElement('li');
    const dlLink = document.createElement('a');
    dlLink.href = OFFER_CONFIG.unlockUrl;
    dlLink.target = '_blank';
    dlLink.rel = 'noopener noreferrer';
    dlLink.innerHTML = '<span class="locker-offer-copy"><strong>Download PS Remote Play</strong><span>Official PlayStation Remote Play download page</span></span><span class="locker-arrow" aria-hidden="true">›</span>';
    dlLi.append(dlLink);

    list.append(li, dlLi);
    status.textContent = 'All offers confirmed ✓ · Your guide is ready.';
  }

  async function check() {
    if (checking || loading || finished || !dialog.open || document.hidden) return;
    checking = true;
    const current = session;
    try {
      const res = await jsonp(OFFER_CONFIG.checkBase, {
        testing: 0,
        user_id: OFFER_CONFIG.userId,
        api_key: OFFER_CONFIG.publicKey
      });
      if (current !== session || !dialog.open) return;
      const leads = Array.isArray(res) ? res : (Array.isArray(res?.leads) ? res.leads : []);
      const completed = leads.length;
      if (completed >= required) {
        progress(required);
        showUnlockedGuide();
        return;
      }
      if (completed > stage) {
        progress(completed);
        stopTour();
        notice.textContent = required === 2
          ? 'Offer confirmed ✓ · One more to go'
          : 'Offer confirmed ✓';
        notice.hidden = false;
        setTimeout(() => { notice.hidden = true; }, 3500);
        retry.hidden = true;
        await load();
      }
    } catch {
      // Keep polling silently until visitor returns or retries
    } finally {
      if (current === session) checking = false;
    }
  }

  function startChecking() { clearInterval(poll); poll = setInterval(check, 10000); }
  retry.addEventListener('click', () => { stage >= required ? check() : load(); });
  document.addEventListener('visibilitychange', check);
  window.addEventListener('pageshow', check);
  window.addEventListener('focus', check);

  const back = dialog.querySelector('.locker-back');
  back.onclick = () => dialog.close();
  function navigate(action) {
    if (!dialog.open) return false;
    if (player.open) {
      if (action === 'back' || action === 'guide') player.close();
      else if (action === 'confirm') document.activeElement?.click?.();
      return true;
    }
    const items = [...dialog.querySelectorAll('.locker-offers a,.help-film,summary,.ps-actions button:not([hidden])')];
    const index = items.indexOf(document.activeElement);
    if (action === 'back' || action === 'guide') dialog.close();
    else if (action === 'confirm') items[index]?.click();
    else if (['left', 'right', 'up', 'down'].includes(action)) {
      const step = ['up', 'left'].includes(action) ? -1 : 1;
      items[(index + step + items.length) % items.length]?.focus();
    }
    return true;
  }
  dialog.addEventListener('keydown', event => {
    if (player.open || !event.key.startsWith('Arrow')) return;
    event.preventDefault();
    navigate(event.key.slice(5).toLowerCase());
  });
  if (window.metroGate) {
    const handle = window.metroGate.handle;
    window.metroGate.handle = action => navigate(action) || handle(action);
  }
  dialog.addEventListener('close', () => { if (!dialog.open) { stopTour(); ++session; clearInterval(poll); } });

  window.openOfferLocker = function (game) {
    if (dialog.open) return;
    ++session;
    clearInterval(poll);
    const custom = !!game?.guideOnly;
    target = /^https:\/\/(store\.steampowered\.com|apps\.microsoft\.com)\//.test(game?.destination?.url || '') ? game.destination : null;
    const note = dialog.querySelector('.locker-note');
    if (note) { note.textContent = target ? game.destination.note : ''; note.hidden = !target; }
    dialog.classList.toggle('guide-only', custom);
    artwork = custom ? game.fastArt[game.art.grid] : original;
    const image = dialog.querySelector('.locker-icon-card img');
    image.src = artwork;
    image.alt = custom ? game.name : 'Grand Theft Auto VI';
    loadedAt = 0; loading = checking = finished = false;
    required = OFFER_CONFIG.requiredOffers;
    progress(0);
    dialog.querySelector('.ps-game').textContent = image.alt;
    image.alt = '';
    list.replaceChildren();
    retry.hidden = true;
    dialog.showModal();
    stopTour(); fresh = true;
    dialog.scrollTop = 0;
    dialog.querySelector('.tour-body').scrollTop = 0;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    load().then(check);
  };
})();

window.showVerification = function (game) {
  return window.openOfferLocker(game);
};
