"use strict";
// Tahap 1 (paling ringan): rangkaian hari, target harian, album stiker, rapor orang tua. Hanya membaca catatan yang sudah ada.
const STK=['🦄','🐼','🌈','🐰','🌻','🍓','🦋','🐱','🐬','🍭','🌸','🐥','🧸','🎀','🐢','🦊','🐝','🍦','⛄','🐙','🌟','🎈','🦉','🏆','🦖','🚀','🤖','🦈','🐯','🦁','🐘','🦒','🐧','🐨','🐸','🐞','🍎','🍉','🍪','🧁','🎨','🎸','🎠','🚂','🚒','✈️','🏰','🎡','🌙','☀️','🍀','🌺','🐳','🦜','🦩','🐴','🦕','🎁','👑','💎'];
const dk=ts=>new Date(ts).toLocaleDateString('sv'),DAYMS=864e5;
const acts=()=>PR().filter(r=>r.kind!=='lesson');
const todayN=()=>acts().filter(r=>dk(r.ts)===dk(Date.now())).length;
const starSum=()=>PR().reduce((a,r)=>a+r.stars,0);
const goalDays=()=>{const c={};acts().forEach(r=>{const k=dk(r.ts);c[k]=(c[k]||0)+1});return Object.values(c).filter(n=>n>=3).length};
const unl=()=>typeof lvlInfo==='function'?Math.min(STK.length,6*(lvlInfo().level-1)+(lvlInfo().maxed?6:0)):0;
const streakNow=()=>{const set=new Set(PR().map(r=>dk(r.ts)));let d=new Date(),n=0;if(!set.has(dk(d)))d=new Date(Date.now()-DAYMS);while(set.has(dk(d))){n++;d=new Date(d.getTime()-DAYMS)}return n};
function toast(m){if(PF.noach)return;const e=document.createElement('div');e.style.cssText='position:fixed;left:8px;right:8px;top:calc(8px + env(safe-area-inset-top));z-index:40;background:#FFF8E1;border:2px solid #6b4fa0;border-radius:16px;padding:12px;text-align:center;font-size:1.3rem';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),4500)}
const LG0=log;log=(...a)=>{const b=unl(),n0=todayN(),r=LG0(...a),n=unl();if(n>b)setTimeout(()=>toast('🎉 '+t('Level up! New stickers!|Naik level! Stiker baru!')+' '+STK.slice(Math.max(0,n-6),n).join('')),700);else if(n0<3&&todayN()>=3)setTimeout(()=>toast('🎯 '+t('Daily goal done!|Target hari ini tercapai!')),700);return r};
const mot=()=>{const n=todayN(),into=starSum()%5;return`<div class="card" style="background:var(--pink)"><div class="row"><b>🔥 ${streakNow()} ${t('days|hari')}</b><b>🎯 ${'🟢'.repeat(Math.min(n,3))}${'⚪'.repeat(Math.max(0,3-n))}</b><b>⭐ ${starSum()}</b></div><p>${t('Next sticker|Stiker berikutnya')}: ${'⭐'.repeat(into)}${'▫️'.repeat(5-into)}</p><div class="row">${btn('🎒 '+t('Sticker album|Album stiker')+` ${unl()}/${STK.length}`,()=>go('album'),'on')}${btn('👨‍👩‍👧 '+t('For parents|Untuk orang tua'),()=>go('gate'))}</div></div>`};
P.album=()=>`<h1>🎒 ${t('Sticker album|Album stiker')}</h1><p>${t('Earn a sticker for every 5 stars and every day you finish 3 games or quizzes.|Dapat stiker tiap 5 bintang dan tiap hari menyelesaikan 3 game atau kuis.')}</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px">${STK.map((s,i)=>`<div class="card" style="text-align:center;font-size:2.4rem;margin:0;padding:8px">${i<unl()?s:'🔒'}</div>`).join('')}</div>${btn(t('Back|Kembali'),()=>go('home'),'on')}`;
P.gate=()=>{const v=view;if(!v.q){const a=R(6,12),b=R(6,12);v.q=a+b;v.a=a;v.b=b;v.o=shuffle([a+b,a+b+1,a+b-2,a+b+10])}
 return`<h2>👨‍👩‍👧 ${t('Parents only. Solve to continue:|Khusus orang tua. Jawab untuk lanjut:')}</h2><p style="font-size:2rem">${v.a} + ${v.b} = ?</p><div class="row">${v.o.map(o=>btn(o,()=>{if(o===v.q){go('home');report()}else go('gate')})).join('')}</div>${btn(t('Back|Kembali'),()=>go('home'))}`};
function report(){document.getElementById('ws')?.remove();const a=acts(),by={};
 a.filter(r=>r.total).forEach(r=>(by[r.topic]??=[]).push(r.score/r.total));
 const rows=Object.entries(by).map(([k,v])=>[k,v.reduce((x,y)=>x+y,0)/v.length]),pc=x=>Math.round(x*100)+'%',
 low=rows.filter(r=>r[1]<.8).sort((x,y)=>x[1]-y[1]).slice(0,5),top=rows.filter(r=>r[1]>=.9).sort((x,y)=>y[1]-x[1]).slice(0,3),
 miss=Object.entries(mem()).map(([k,m])=>[k,(m.miss||[]).length]).filter(x=>x[1]).sort((x,y)=>y[1]-x[1]).slice(0,5),
 days=[...Array(7)].map((_,i)=>{const k=dk(Date.now()-i*DAYMS);return[k.slice(5),a.filter(r=>dk(r.ts)===k).length]}).reverse(),
 li=(l,f)=>l.length?l.map(x=>`<li>${esc(x[0])}${f(x)}</li>`).join(''):'<li>—</li>';
 document.body.insertAdjacentHTML('beforeend',`<div id="ws"><div class="noprint row"><button id="wp">🖨️ ${esc(t('Print / PDF|Cetak / PDF'))}</button><button id="wc">✖ ${esc(t('Close|Tutup'))}</button></div><h1>${esc(curProf().av+' '+curProf().name)} · ${esc(t(SUBJ))}: ${esc(t('Learning report|Rapor belajar'))}</h1><p>${new Date().toLocaleDateString()}</p><p>🔥 ${streakNow()} ${esc(t('days in a row|hari berturut-turut'))} · 📚 ${a.length} ${esc(t('sessions|sesi'))} · ⭐ ${starSum()}</p><h2>${esc(t('Last 7 days|7 hari terakhir'))}</h2><p>${days.map(([k,n])=>`${k} ${'🟩'.repeat(Math.min(n,10))||'▫️'} ${n}`).join('<br>')}</p><h2>💪 ${esc(t('Doing well|Sudah bagus'))}</h2><ul>${li(top,x=>' — '+pc(x[1]))}</ul><h2>🔁 ${esc(t('Worth repeating|Perlu diulang'))}</h2><ul>${li(low,x=>' — '+pc(x[1]))}</ul><h2>❗ ${esc(t('Most missed questions|Banyak salah'))}</h2><ul>${li(miss,x=>' — '+x[1])}</ul><small>${esc(t('This report covers this app only.|Rapor ini hanya untuk aplikasi ini.'))}</small></div>`);
 document.getElementById('wp').onclick=()=>window.print();document.getElementById('wc').onclick=()=>document.getElementById('ws').remove()}
const HM=P.home;P.home=P.arena=()=>HM();
