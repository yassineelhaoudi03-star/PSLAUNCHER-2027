(() => {
 const icons={ps3:'<svg viewBox="0 0 256 256"><image href="/assets/ps3-icon.png" width="256" height="256"/></svg>',ps4:'<svg viewBox="0 0 256 256"><image href="/assets/ps4-logo.png" width="256" height="256"/></svg>'};
 icons.ps2 = `<svg viewBox="0 0 48 48" aria-hidden="true">
   <circle cx="24" cy="24" r="23" fill="#080b18" stroke="#829de3" stroke-width="1.5"/>
   <path d="M5 19h11v5H6v6 M18 30h6V19h6 M32 19h10v5H32v6h10" stroke="#8abaff" fill="none" stroke-width="1.9" stroke-linejoin="round"/>
 </svg>`;
 icons.switch = `<svg viewBox="0 0 48 48" aria-hidden="true">
   <circle cx="24" cy="24" r="23.5" fill="#e60012"/>
   <path d="M22 9h-3a9 9 0 0 0-9 9v12a9 9 0 0 0 9 9h3Z" fill="none" stroke="#fff" stroke-width="2.6"/>
   <circle cx="16.6" cy="18" r="3.1" fill="#fff"/>
   <path fill="#fff" fill-rule="evenodd" d="M26 7.7h3A10.3 10.3 0 0 1 39.3 18v12A10.3 10.3 0 0 1 29 40.3h-3ZM32.5 23a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 1 0 0-7.2Z"/>
 </svg>`;
 window.consoleIcons=icons;
})();

;
(() => {
 const svg='<svg viewBox="0 0 32 32" width="1em" height="1em" aria-hidden="true" fill="currentColor"><path d="M6.6 4.5a15 15 0 0 1 18.8 0C23 3.9 19 5.7 16 7.6 13 5.7 9 3.9 6.6 4.5ZM5 6C1 10-1.7 19 5 26c-1.2-3.3 3-10.3 7.9-15C9 7.6 6.5 5.7 5 6Zm22 0c4 4 6.7 13 0 20 1.2-3.3-3-10.3-7.9-15C23 7.6 25.5 5.7 27 6ZM6.6 27.7C5.5 25.6 11 18.5 16 14.5c5 4 10.5 11.1 9.4 13.2a15 15 0 0 1-18.8 0Z"/></svg>';
 const dialog=document.createElement('dialog');
 dialog.id='metro-passcode';
 dialog.setAttribute('aria-labelledby','pass-title');
 dialog.innerHTML='<div class="pass-card"><div class="pass-logo">'+svg+'</div><h1 id="pass-title">Enter Passcode</h1><div class="pass-dots" aria-label="Four digits"><i></i><i></i><i></i><i></i></div><div role="status"></div><div class="pass-keys"></div><button class="pass-back">◯　Back</button></div>';
 document.body.append(dialog);
 const keys=dialog.querySelector('.pass-keys'), status=dialog.querySelector('[role=status]');
 let digits='', busy=false, index=0, trigger, consoleKind='xbox', done=null;
 function paint(){
   dialog.querySelectorAll('i').forEach((dot,i)=>dot.classList.toggle('filled',i<digits.length));
 }
 function focus(i){
   index=i;
   keys.children[i].focus({preventScroll:true});
 }
 async function enter(k){
   if(busy)return;
   status.textContent='';
   if(k==='Clear')digits='';
   else if(k==='⌫')digits=digits.slice(0,-1);
   else digits+=k;
   paint();
   if(digits.length!==4)return;
   status.textContent='Incorrect passcode. Try again.';
   digits='';
   paint();
 }
 for(const value of ['1','2','3','4','5','6','7','8','9','Clear','0','⌫']){
   const b=document.createElement('button');
   b.textContent=value;
   if(value==='⌫')b.setAttribute('aria-label','Delete digit');
   b.onclick=()=>enter(value);
   b.onfocus=()=>index=Array.from(keys.children).indexOf(b);
   keys.append(b);
 }
 dialog.querySelector('.pass-back').onclick=()=>dialog.close();
 dialog.onclose=()=>{digits='';paint();trigger?.focus({preventScroll:true});};
 window.metroGate={svg,open(button, kind="xbox", logo=svg, then=null){
   if(busy||dialog.open)return;
   done=then; consoleKind=kind; dialog.querySelector('.pass-logo').innerHTML=logo; trigger=button; status.textContent=''; digits=''; paint(); dialog.showModal(); focus(0);
 },handle(action){
   if(!dialog.open)return false;
   if(action==='confirm')keys.children[index].click();
   else if(action==='back'||action==='guide')dialog.close();
   else if(action==='x')enter('⌫');
   else if(['left','right','up','down'].includes(action))focus((index+12+({left:-1,right:1,up:-3,down:3})[action])%12);
   return true;
 }};
 window.addEventListener('keydown',e=>{
   if(!dialog.open)return;
   e.stopImmediatePropagation();
   if(['Tab','Enter',' '].includes(e.key))return;
   e.preventDefault();
   if(e.repeat&&!e.key.startsWith('Arrow'))return;
   if(/^\d$/.test(e.key))enter(e.key);
   else if(e.key==='Backspace')enter('⌫');
   else window.metroGate.handle(e.key==='Escape'?'back':e.key.replace('Arrow','').toLowerCase());
 },true);
})();
