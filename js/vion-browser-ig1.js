(function(){
  "use strict";
  var W=window, D=document, N=navigator, UA=N.userAgent || "";
  var page=new URL(location.href);
  // The first screen is drawn before the launcher's code arrives: phone sizes must be on already.
  if(W.matchMedia && matchMedia("(pointer: coarse)").matches) D.documentElement.classList.add("touch-ui");
  // Clean the address before any launcher scripts or analytics initialize.
  function strip(params) {
    Array.from(params.keys()).forEach(function(key){
      if (/^(utm_.*|fbclid|igsh(?:id)?|ig_mid|ig_rid|ttclid|tt_from|tt_campaignid|twclid|li_fat_id|epik|sccid|sc_cid|mc_cid|mc_eid|_branch_match_id|_branch_referrer|mibextid|sfnsn|share_app_id|share_link_id|share_id|social_share_type|_ib|openExternalBrowser)$/i.test(key)) params.delete(key);
    });
  }
  strip(page.searchParams);
  if(page.hash && /[?=]/.test(page.hash)){
    var hash=page.hash.slice(1), pos=hash.indexOf("?")+1;
    var hp=new URLSearchParams(hash.slice(pos)), before=hp.toString();
    strip(hp);
    if(before!==hp.toString()) page.hash=hash.slice(0,pos)+(hp.toString()||"");
  }
  if(page.href!==location.href) try{history.replaceState(history.state,"",page.href)}catch(e){}
    var IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/i.test(UA) && (N.maxTouchPoints || 0) > 1), AND = !IOS && /Android/i.test(UA);
    var APPS = [
      ["telegram","Telegram",/Telegram/i],
      ["tiktok", "TikTok", /musical_ly|Bytedance|trill|TikTokLite|\bTikTok/i],
      ["messenger", "Messenger", /\bFB[\w_]+\/(Messenger|Orca)|Orca-Android|MessengerForiOS|MessengerLiteForiOS/i],
      ["threads", "Threads", /\bBarcelona\b/i],
      ["instagram", "Instagram", /\bInstagram\b/i],
      ["facebook", "Facebook", /\bFB[\w_]+\/|\bFBA[NV]\b|FB_IAB|\bFacebook\b/i],
      ["line", "LINE", /\bLine\/\d/i],
      ["kakao", "KakaoTalk", /KAKAOTALK/i],
      ["wechat", "WeChat", /MicroMessenger\//i],
      ["snapchat", "Snapchat", /Snapchat/i],
      ["x", "X", /\bTwitter/i],
      ["linkedin", "LinkedIn", /LinkedInApp/i],
      ["pinterest", "Pinterest", /Pinterest/i],
      ["whatsapp", "WhatsApp", /\bWhatsApp|WAiOS\/|\bWA4A\/|WhatsApp/i]
    ];
    function detect() {
      if ((!IOS && !AND) || N.standalone || W.matchMedia("(display-mode: standalone)").matches) return null;
      if (/bot\b|bot\/|crawl|spider|slurp|facebookexternalhit|embedly|lighthouse|google-inspectiontool|pingdom|uptimerobot/i.test(UA)) return null;
      if (/CriOS|FxiOS|EdgiOS|EdgA\/|SamsungBrowser|DuckDuckGo|OPiOS|Firefox|Brave|Vivaldi|YaBrowser/i.test(UA)) return null;
      var os = IOS ? "ios" : "android";
      for (var i = 0; i < APPS.length; i++) if (APPS[i][2].test(UA)) return { id: APPS[i][0], os: os };
      try { if ("TelegramWebview" in W || "TelegramWebviewProxy" in W || "TelegramWebviewProxyProto" in W) return { id: "telegram", os: os }; } catch (e) {}
      /* real browsers built on a WebView are left alone */
      if (/DuckDuckGo|MiuiBrowser|HeyTapBrowser|VivoBrowser|HuaweiBrowser|UCBrowser|YaBrowser|SamsungBrowser|OPR\/|Opera|EdgA\/|EdgiOS|CriOS|FxiOS|Firefox|Brave|Ecosia/i.test(UA)) return null;
      if (IOS && /AppleWebKit.*Mobile\//i.test(UA) && !/Safari\//.test(UA) && !N.standalone) return { id: "webview", os: "ios" };
      if (AND && /;\s?wv\)/.test(UA)) return { id: "webview", os: "android" };
      return null;
    }

  var app=detect();
  if(!app) return;
  D.documentElement.classList.add("browser-only");
  page.searchParams.delete("ibtest");
  var clean=page.href, ios=app.os==="ios";
  var browser=ios?"Safari":"Chrome";
  function build(){
    var card=D.createElement("main");
    card.id="vion-browser";
    card.innerHTML='<aside aria-hidden="true">Tap the three dots above<svg viewBox="0 0 84 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 56 Q63 57 65 8 M48 23 L65 7 L79 26"/></svg></aside>'+
      '<section><h1>Open in your browser</h1>'+
      '<ol><li>Tap the <b>three dots</b> at the top right.</li><li>Tap <b>Open in browser</b>.</li></ol>'+
      '<figure><figcaption>Example menu</figcaption><img alt="Example with Open in browser highlighted in blue" width="960" height="480"></figure>'+
      '<button type="button">Open in browser ↗</button><button type="button">Copy link</button><div class="vb-help"><i aria-hidden="true"></i><p role="status"></p></div></section>';
    D.body.replaceChildren(card);
    card.dataset.browser=browser;
    if(app.id==="instagram"){
      card.dataset.ig=ios?"ios":"android";
      var items=ios?["Open in external browser","Browser settings","Privacy policy","Report website"]:
        ["Report website","Refresh","Open in Chrome","Copy link","Share via…","Share via Direct","Browser settings","Privacy Policy"];
      var target=ios?0:2;
      card.querySelector("aside").firstChild.nodeValue=ios?"Tap ••• above":"Tap ⋮ above";
      card.querySelector("li").innerHTML='Tap <b>'+(ios?'•••':'⋮')+'</b> at the top right.';
      card.querySelector("li:last-child").innerHTML='Tap <b>'+items[target]+'</b>.';
      var icons=['<path d="M13 3h8v8M21 3L10 14M10 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5"/>',
        '<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
        '<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-11v1"/>',
        '<path d="M8 20H6a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-5l-3 3zM12 7v5m0 3v1"/>'];
      var example=D.createElement("div");
      example.className="ig-example";
      example.setAttribute("aria-hidden","true");
      items.forEach(function(text,i){
        var row=D.createElement("div");
        row.className=i===target?"ig-active":text==="Report website"?"ig-report":"";
        if(ios) row.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">'+icons[i]+'</svg>';
        row.appendChild(D.createTextNode(text));
        example.appendChild(row);
      });
      card.querySelector("figure").appendChild(example);
    }
    var btn=card.querySelector("button"), copy=card.querySelector("button:last-of-type"), note=card.querySelector("p");
    var steps=card.querySelector("ol"), initialSteps=steps.innerHTML, pic=card.querySelector("figure img"), originalAlt=pic.alt, heading=card.querySelector("h1");
    // No automatic redirects: the visitor opens the browser from the app menu, or copies the link.
    function guide(){
      card.removeAttribute("data-copy");card.removeAttribute("data-manual");
      heading.textContent="Open in your browser";
      steps.innerHTML=initialSteps;
      if(!card.dataset.ig){pic.src="/assets/browser-menu.webp";pic.alt=originalAlt;}
      card.querySelector("figcaption").textContent="Example menu";
      btn.hidden=true; btn.style.display="none";
      note.textContent="No menu? Tap Copy link. Open "+browser+" and paste it into the address bar.";
    }
    function showPaste(ok){
      card.dataset.copy="true";
      heading.textContent=ok?"Link copied!":"Copy the link";
      steps.innerHTML='<li>Open <b>'+browser+'</b> on your phone.</li><li>Hold the <b>address bar</b>. Tap <b>Paste</b>, then <b>Go</b>.</li>';
      pic.src="/assets/browser-paste.webp";
      pic.alt="Copy link, then press and hold the browser address bar and choose Paste.";
      card.querySelector("figcaption").textContent="Copy link → Paste → Go";
      btn.hidden=false; btn.style.display=""; btn.textContent="Back to menu steps";
      note.textContent=ok?"Link copied. Switch to "+browser+" now.":"";
    }
    function manual(){
      showPaste(false);card.dataset.manual="true";
      note.textContent="Hold the link below and tap Copy.";
      var field=D.createElement("input");field.readOnly=true;field.value=clean;field.setAttribute("aria-label","Page link");
      note.appendChild(field);field.focus();field.select();
    }
    copy.onclick=function(){
      guide();
      try{N.clipboard.writeText(clean).then(function(){showPaste(true)},manual)}catch(e){manual()}
    };
    btn.onclick=guide;
    guide();
  }
  D.addEventListener("DOMContentLoaded",build,{once:true});
})();
