"use strict";
// Perbaikan suara: jeda setelah cancel (Chrome Android), pilih suara EN/ID, buka kunci audio saat disentuh.
let AC2,UT=[],stm,sndInfo={err:'',noId:false};
const hasTTS=()=>'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
const voiceFor=l=>{try{return speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().replace('_','-').startsWith(l))}catch{}};
function unlock(){try{AC2??=new(window.AudioContext||window.webkitAudioContext)();if(AC2.state!=='running')AC2.resume();const b=AC2.createBuffer(1,1,22050),s=AC2.createBufferSource();s.buffer=b;s.connect(AC2.destination);s.start(0)}catch{}try{speechSynthesis.resume()}catch{}}
['pointerdown','touchstart','click'].forEach(e=>addEventListener(e,unlock,{passive:true}));
try{if(hasTTS()){speechSynthesis.getVoices();speechSynthesis.addEventListener?.('voiceschanged',()=>speechSynthesis.getVoices())}}catch{}
say=function(s){
 if(S.muted||!hasTTS()||!s)return;const cl=x=>x&&x.replace(/[\p{Extended_Pictographic}\u200D\uFE0F\u20E3_→]/gu,' ').replace(/\s+/g,' ').trim(),[e,i]=s.split('|').map(cl),q=[];
 if(S.lang!=='id'&&e)q.push([e,'en']);if(S.lang!=='en'&&(i||e))q.push([i||e,'id']);
 try{speechSynthesis.cancel()}catch{}clearTimeout(stm);
 stm=setTimeout(()=>{UT=q.map(([txt,l])=>{const u=new SpeechSynthesisUtterance(txt),v=voiceFor(l);u.lang=l==='en'?'en-GB':'id-ID';if(v){u.voice=v;u.lang=v.lang}else if(l==='id')sndInfo.noId=true;u.rate=(typeof PF!=='undefined'&&PF.rate)||.85;u.volume=1;u.onerror=ev=>{sndInfo.err=ev.error||'error'};try{speechSynthesis.resume();speechSynthesis.speak(u)}catch(x){sndInfo.err=String(x)}return u})},80)};
beep=function(ok){
 if(S.muted)return;unlock();if(!AC2)return;
 (ok?[523,659,784]:[220,165]).forEach((f,i)=>{try{const o=AC2.createOscillator(),g=AC2.createGain(),t0=AC2.currentTime+i*.14;o.type=ok?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.35,t0);g.gain.exponentialRampToValueAtTime(.001,t0+.28);o.connect(g);g.connect(AC2.destination);o.start(t0);o.stop(t0+.3)}catch{}})};
function soundTest(){
 unlock();let box=document.getElementById('sndr');if(!box){box=document.createElement('div');box.id='sndr';box.style.cssText='position:fixed;left:8px;right:8px;bottom:calc(100px + env(safe-area-inset-bottom));z-index:40;background:#fff;border:2px solid #6b4fa0;border-radius:16px;padding:12px;font-size:.9rem;box-shadow:0 8px 24px rgba(0,0,0,.2)';box.onclick=()=>box.remove();document.body.appendChild(box)}box.textContent='🎧 …';beep(true);say('Hello! This is a test.|Halo! Ini tes suara.');
 setTimeout(()=>{const vs=hasTTS()?speechSynthesis.getVoices():[],en=vs.some(v=>v.lang.toLowerCase().startsWith('en')),id=vs.some(v=>v.lang.toLowerCase().replace('_','-').startsWith('id'));
  const L=[S.muted?'⚠️ Suara dimatikan: ketuk 🔇 di atas untuk menyalakan.':'✅ Suara aplikasi: menyala.',
   AC2&&AC2.state==='running'?'✅ Bunyi benar/salah: siap.':'⚠️ Bunyi benar/salah belum aktif: ketuk tombol lagi.',
   !hasTTS()?'❌ Browser ini tidak punya suara pembaca. Pakai Chrome terbaru.':vs.length?(en?'✅ Suara English: ada.':'⚠️ Suara English: tidak ada.')+' '+(id?'✅ Suara Indonesia: ada.':'⚠️ Suara Indonesia: belum terpasang.'):'⚠️ Daftar suara kosong: tutup lalu buka lagi aplikasi.',
   sndInfo.err?'Kode kesalahan: '+sndInfo.err:'',
   'Jika tetap diam: naikkan volume MEDIA, matikan mode senyap, dan pada Android pastikan Teks-ke-ucapan aktif (Setelan → Bahasa & input → Output teks-ke-ucapan). Untuk suara Indonesia, pasang data suara Indonesia di sana.'];
  if(box){box.innerHTML=L.filter(Boolean).map(x=>esc(x)).join('<br>');setTimeout(()=>box.remove(),12000)}},1500)}
