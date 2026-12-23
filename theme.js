"use strict";
// Tampilan baru: permen 3D, latar gradasi, menu bawah, maskot, konfeti. Hanya mengubah tampilan.
document.head.insertAdjacentHTML('beforeend',`<style>
body{background:linear-gradient(160deg,#fde8ef,#ede7f6 45%,#e3f2fd) fixed;padding-bottom:calc(110px + env(safe-area-inset-bottom))}
body::before,body::after{content:"";position:fixed;z-index:-1;border-radius:50%;opacity:.6}
body::before{width:280px;height:280px;left:-90px;top:18%;background:radial-gradient(#ffe29a,transparent 70%)}
body::after{width:320px;height:320px;right:-110px;bottom:8%;background:radial-gradient(#b9e8d0,transparent 70%)}
button,.btn{border:0;border-bottom:6px solid rgba(70,40,120,.2);border-radius:22px;background:linear-gradient(#fff,#f3ecfb);box-shadow:0 8px 16px rgba(90,60,160,.14);font-weight:800}
button:active{transform:translateY(4px);border-bottom-width:2px;box-shadow:none}
button.on{background:linear-gradient(#a98cf0,#7c5cd6);color:#fff}
button.ok{background:linear-gradient(#c8f3d8,#86d9a8)}
button.no{background:linear-gradient(#ffd0dc,#ff97b0);animation:shake .4s}
.grid>button:not(.on):not(.ok):not(.no):nth-child(4n+1){background:linear-gradient(#eaf5fe,#c6e3fa)}
.grid>button:not(.on):not(.ok):not(.no):nth-child(4n+2){background:linear-gradient(#eaf8ef,#c5ebd3)}
.grid>button:not(.on):not(.ok):not(.no):nth-child(4n+3){background:linear-gradient(#fffaea,#ffeab0)}
.grid>button:not(.on):not(.ok):not(.no):nth-child(4n+4){background:linear-gradient(#fff0f4,#fdcddb)}
.card{border-radius:28px;border:3px solid #fff;box-shadow:0 10px 22px rgba(90,60,160,.13)}
.card h2{font-size:1.5rem;margin:.2em 0}
.tile{border-radius:28px;min-height:140px}.tile .big{font-size:3.3rem;filter:drop-shadow(0 4px 3px rgba(0,0,0,.15))}
h1{font-size:1.9rem;background:linear-gradient(90deg,#e8445a,#8e5cc6,#4da3e0);-webkit-background-clip:text;background-clip:text;color:transparent}
main>*{animation:pop .3s ease-out}
header{position:fixed;left:0;right:0;bottom:0;z-index:15;max-width:none;margin:0;padding:8px 8px calc(8px + env(safe-area-inset-bottom));background:rgba(255,255,255,.93);border-top:3px solid #fff;box-shadow:0 -8px 22px rgba(90,60,160,.16);justify-content:center}
header nav{flex-wrap:nowrap;overflow-x:auto;gap:8px;max-width:100%}header nav button{flex:none}
header small{display:block;width:100%;text-align:center;font-size:.7rem}
#upd{bottom:calc(110px + env(safe-area-inset-bottom))!important}
.mascot{display:flex;align-items:center;gap:10px;margin:6px 0}.mascot span{font-size:3.6rem;animation:bob 2.4s ease-in-out infinite}
.mascot p{margin:0;background:#fff;border-radius:22px;padding:10px 16px;font-weight:800;box-shadow:0 6px 14px rgba(90,60,160,.12)}
@keyframes jump{40%{transform:translateY(-28px) scale(1.18)}}.mascot span.jump{animation:jump .5s}.mini{min-width:44px!important;min-height:44px!important;padding:4px 10px!important;font-size:.9rem}
html.bgw body{background:#fff}html.bgc body{background:linear-gradient(160deg,#ffd6e3,#e1d4fa 40%,#cde9ff 70%,#d4f5e2) fixed}.idn{display:block;font-size:.72em;font-weight:600;opacity:.85;line-height:1.25}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes pop{from{transform:scale(.94);opacity:0}to{transform:none;opacity:1}}
@keyframes bob{50%{transform:translateY(-8px)}}@keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}
.calm *,.calm body::before{animation:none!important}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`);
function confetti(n){if(document.documentElement.classList.contains('calm')||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;const E=['⭐','🎈','🎉','✨','🌸'];for(let i=0;i<n;i++){const s=document.createElement('span');s.textContent=E[i%5];s.style.cssText=`position:fixed;top:-30px;left:${Math.random()*100}vw;font-size:${20+Math.random()*18}px;z-index:50;pointer-events:none;animation:fall ${1.6+Math.random()}s linear forwards`;document.body.appendChild(s);setTimeout(()=>s.remove(),2800)}}
const BX=beep;beep=function(ok){BX(ok);if(ok)confetti(10);if(!PF.nohap&&navigator.vibrate)try{navigator.vibrate(ok?[20,40,20]:80)}catch{}};
const HTH=P.home;P.home=P.arena=()=>{return HTH();const n=typeof curProf==='function'?curProf().name:'',h=new Date().getHours(),g=h<11?'Good morning|Selamat pagi':h<15?'Hello|Halo':h<18?'Good afternoon|Selamat sore':'Good evening|Selamat malam';return`<div class="mascot"><span>${typeof curProf==='function'&&curProf().mc||'🦉'}</span><p>${esc(t(g))}, ${esc(n)}! ${esc(t('Let’s learn and play!|Ayo belajar sambil bermain!'))}</p></div>`+HTH()};
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,.btn');if(!b||b.disabled)return;if(!PF.nohap&&navigator.vibrate)try{navigator.vibrate(12)}catch{}if(S.muted||PF.noclick)return;try{unlock();if(!AC2)return;const o=AC2.createOscillator(),g=AC2.createGain(),t0=AC2.currentTime;o.type='sine';o.frequency.setValueAtTime(900,t0);o.frequency.exponentialRampToValueAtTime(500,t0+.06);g.gain.setValueAtTime(.18,t0);g.gain.exponentialRampToValueAtTime(.001,t0+.08);o.connect(g);g.connect(AC2.destination);o.start(t0);o.stop(t0+.09)}catch{}},true);
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('.mascot span');if(!m)return;m.classList.remove('jump');void m.offsetWidth;m.classList.add('jump');const P1=['Hi!|Hai!','You can do it!|Kamu pasti bisa!','Let’s play!|Ayo bermain!'];say(P1[Math.floor(Math.random()*3)]);confetti(6)});
function bi(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];let n;while(n=w.nextNode())if(n.nodeValue.includes(SEP))L.push(n);
 L.forEach(n=>{const p=n.nodeValue.split(SEP);if(p.length!==2||!n.parentNode||n.parentNode.closest('textarea,script,style')){n.nodeValue=p.join(' / ');return}const f=document.createDocumentFragment(),a=document.createElement('span'),b=document.createElement('span');a.textContent=p[0];b.className='idn';b.textContent=p[1];f.append(a,b);n.parentNode.replaceChild(f,n)})}
let biT=0;new MutationObserver(()=>{if(!biT)biT=requestAnimationFrame(()=>{biT=0;bi()})}).observe(document.body,{childList:true,subtree:true});bi();
