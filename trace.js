"use strict";
// Latihan menulis dengan jari: jiplak huruf, angka, atau bentuk. Penilaian sederhana berdasarkan seberapa banyak bagian huruf yang tertutup coretan.
const TS={english:[['ABC','ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')],['abc','abcdefghijklmnopqrstuvwxyz'.split('')]],math:[['0–9','0123456789'.split('')],['10–20',Array.from({length:11},(_,i)=>String(i+10))]],science:[['○□△◇','○□△◇'.split('')]]}[SUBJ.split('|')[0].toLowerCase()];
const COLS=['#4DA3E0','#E8445A','#1B8A5A','#F5B800','#8E5CC6'],TR={col:COLS[0],U:null,ink:0,done:0,d:0,p:null};
const isShape=ch=>!/[A-Za-z0-9]/.test(ch);
function glyph(x,S,ch,mode){x.font=`bold ${S*.78}px "Trebuchet MS",Verdana,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const cx=S/2,cy=S/2+S*.03;
 if(mode==='show'){x.fillStyle=x.strokeStyle='#e6dff5';if(isShape(ch)){x.lineWidth=40;x.strokeText(ch,cx,cy)}x.fillText(ch,cx,cy);x.strokeStyle='#9a8bc7';x.lineWidth=3;x.setLineDash([10,8]);x.strokeText(ch,cx,cy);x.setLineDash([]);return}
 x.fillStyle=x.strokeStyle='#000';const w=isShape(ch)?56:0;
 if(mode==='tol'){x.lineWidth=w+44;x.strokeText(ch,cx,cy);x.fillText(ch,cx,cy);return}
 if(w){x.lineWidth=w;x.strokeText(ch,cx,cy)}x.fillText(ch,cx,cy);x.globalCompositeOperation='destination-out';x.lineWidth=30;x.strokeText(ch,cx,cy);x.globalCompositeOperation='source-over'}
function initTrace(){const c=document.getElementById('tc');if(!c)return;const v=view,S=Math.max(220,Math.min(innerWidth-40,420)),r=Math.min(window.devicePixelRatio||1,2);
 c.style.width=c.style.height=S+'px';c.width=c.height=S*r;const x=c.getContext('2d');if(!x)return;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,S,S);if(v.ch)glyph(x,S,v.ch,'show');
 TR.U=document.createElement('canvas');TR.U.width=TR.U.height=S;TR.S=S;TR.ink=0;TR.done=0;TR.d=0;
 const pt=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)*S/(b.width||S),(e.clientY-b.top)*S/(b.height||S)]},
 seg=(a,b)=>{for(const g of[x,TR.U.getContext('2d')]){g.strokeStyle=TR.col;g.lineWidth=28;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}TR.ink=1};
 c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}TR.d=1;TR.p=pt(e);seg(TR.p,TR.p)};
 c.onpointermove=e=>{if(!TR.d)return;const p=pt(e);seg(TR.p,p);TR.p=p};
 c.onpointerup=c.onpointercancel=()=>{TR.d=0}}
function scoreTrace(){const S=TR.S,mk=m=>{const k=document.createElement('canvas');k.width=k.height=S;glyph(k.getContext('2d'),S,view.ch,m);return k.getContext('2d').getImageData(0,0,S,S).data},a=mk('core'),b=mk('tol'),u=TR.U.getContext('2d').getImageData(0,0,S,S).data;
 let core=0,hit=0,ink=0,out=0;for(let k=3;k<u.length;k+=4){const c=a[k]>0,i=u[k]>0;if(c){core++;if(i)hit++}if(i){ink++;if(!(b[k]>0))out++}}
 const cov=core?hit/core:0,exc=ink?out/ink:1;return{cov,exc,stars:cov>=.65&&exc<=.3?3:cov>=.45&&exc<=.5?2:1}}
function doneTrace(){const v=view,m=document.getElementById('tm');if(!m)return;
 if(!TR.ink){m.textContent=t('Draw first!|Gambar dulu ya!');return}if(TR.done){m.textContent=t('Tap Next or Clear.|Ketuk Berikutnya atau Hapus.');return}TR.done=1;
 const st=v.ch?scoreTrace().stars:2;log('Menulis: '+(v.ch||'Gambar bebas'),'activity',[0,4,7,10][st],10);beep(st>1);
 m.textContent='⭐'.repeat(st)+' '+t(st===3?'Wonderful!|Luar biasa!':st===2?'Good! Try to stay on the lines.|Bagus! Coba ikuti garisnya.':'Nice try! Clear and try again.|Bagus sudah mencoba! Hapus dan coba lagi.');say(st===3?'Wonderful!|Luar biasa!':'Good try!|Bagus sudah mencoba!')}
P.tracehome=()=>{const v=view,tab=v.tab||0,chars=TS[tab][1];return`<h1>✍️ ${t('Writing practice|Latihan menulis')}</h1><div class="row">${TS.map(([n],i)=>btn(n,()=>{v.tab=i;render()},i===tab?'on':'')).join('')}${btn('🎨 '+t('Free draw|Gambar bebas'),()=>go('trace',{ch:'',tab}))}</div><div class="grid">${chars.map(c=>btn(`<span class="big">${c}</span>`,()=>go('trace',{ch:c,tab}),'tile')).join('')}</div>`};
P.trace=()=>{const v=view,chars=TS[v.tab||0][1],i=chars.indexOf(v.ch);setTimeout(initTrace,0);
 return`<div class="row"><b style="font-size:1.8rem">${v.ch||'🎨'}</b>${v.ch?btn('🔊',()=>say(v.ch+'|'+v.ch)):''}${btn('🌈',()=>{TR.col=COLS[(COLS.indexOf(TR.col)+1)%COLS.length]})}${btn('🧽 '+t('Clear|Hapus'),initTrace)}</div><div style="text-align:center;margin:8px 0"><canvas id="tc" style="touch-action:none;border:3px solid #6b4fa0;border-radius:20px;background:#fff;max-width:100%"></canvas></div><p id="tm" style="text-align:center">${t('Trace with your finger|Jiplak dengan jarimu')}</p><div class="row">${btn('✅ '+t('Done|Selesai'),doneTrace,'ok')}${v.ch&&i>=0?btn('➡️ '+t('Next|Berikutnya'),()=>{v.ch=chars[(i+1)%chars.length];render()}):''}</div>`};
const HT=P.home;P.home=P.arena=()=>`<div class="card" style="background:var(--blue)">${btn('✍️ '+t('Writing practice|Latihan menulis'),()=>go('tracehome'),'on')}</div>`+HT();
