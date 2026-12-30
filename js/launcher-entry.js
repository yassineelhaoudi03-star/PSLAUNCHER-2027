(function(){
  // iPhones before iOS 15.4 lack these.
  if(!Object.hasOwn) Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
  if(!window.structuredClone) window.structuredClone=function(v){return v===undefined?v:JSON.parse(JSON.stringify(v))};
  [Array,String].forEach(function(C){if(!C.prototype.at) Object.defineProperty(C.prototype,'at',{configurable:true,writable:true,value:function(i){i=Math.trunc(i)||0;return this[i<0?this.length+i:i]}})});
  if(document.documentElement.classList.contains("browser-only")) return;
  ["/js/dist/chunk-DUYF5GVP.js","/js/dist/chunk-73QWQQC7.js","/js/dist/chunk-6H3MMM2L.js","/js/dist/chunk-GFGPM4PE.js","/js/dist/chunk-6MDULJQZ.js","/js/dist/app-UICA6XJ4.js","/js/dist/chunk-7V3JHAT6.js","/js/dist/chunk-K3TVEB4T.js","/js/dist/chunk-WJW7IMBI.js","/js/dist/chunk-TF5F5XIM.js","/js/dist/chunk-NAAHGWBA.js","/js/dist/ps5icons-XEDOWJJY.js"].forEach(function(u){var l=document.createElement("link");l.rel="modulepreload";l.href=u;document.head.appendChild(l)});
  document.querySelectorAll("script[data-launch]").forEach(function(tag){
    var script=document.createElement("script");
    script.async=false;
    if(tag.dataset.module) script.type="module";
    ["integrity","crossorigin","data-cf-beacon","data-media-version"].forEach(function(key){
      if(tag.hasAttribute(key)) script.setAttribute(key,tag.getAttribute(key));
    });
    // A script lost on a weak connection: load the page once more, not a screen that never goes on.
    if(tag.dataset.module) script.onerror=function(){try{if(sessionStorage.getItem("vion.again"))return;sessionStorage.setItem("vion.again","1");location.reload()}catch(e){}};
    script.src=tag.dataset.launch;
    document.head.appendChild(script);
  });
})();
