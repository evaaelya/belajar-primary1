"use strict";
// Misi bertema bab. Soal yang baru dipakai ditunda agar tidak cepat berulang.
document.head.insertAdjacentHTML('beforeend','<style>@keyframes bob{50%{transform:translateY(-8px)}}.bob .big{animation:bob 2.2s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.bob .big{animation:none}}</style>');
const DECK='mce_play_deck_'+SUBJ;
function draw(id,pool,k,key){let d={};try{d=JSON.parse(localStorage.getItem(DECK))||{}}catch{}
 const m=d[id]||{},out=shuffle([...new Map(pool.map(x=>[key(x),x])).values()]).sort((a,b)=>(m[key(a)]||0)-(m[key(b)]||0)).slice(0,k),now=Date.now();
 out.forEach(x=>m[key(x)]=now);d[id]=Object.fromEntries(Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,150));try{localStorage.setItem(DECK,JSON.stringify(d))}catch{}return shuffle(out)}
const one=(say,show,right,wrong)=>({say,show,mode:'one',items:shuffle([{l:right,ok:1},...wrong.map(l=>({l,ok:0}))])});
const all=(say,list,show='')=>({say,show,mode:'all',items:shuffle(list.map(([l,ok])=>({l,ok:ok?1:0})))});
const tapN=(say,icon,total,n,show='')=>({say,show,mode:'n',n,items:Array.from({length:total},()=>({l:icon}))});
const rep=(e,n)=>e.repeat(n),pick3=a=>shuffle(a).slice(0,3),near=n=>[n+1,n>1?n-1:n+2];
const SHAPE={'🔺':'triangles|segitiga','🟦':'squares|persegi','⚫':'circles|lingkaran'};
const MIS={
'Numbers 0–20':[()=>{const n=R2(3,15);return tapN(`Tap ${n} fish|Ketuk ${n} ikan`,'🐟',n+R2(2,5),n)},()=>{const n=R2(2,9);return one('Which group has more?|Kelompok mana lebih banyak?','',rep('🍓',n+2),[rep('🍓',n)])}],
'Ordinal numbers':[()=>{const z=shuffle(['🐶','🐱','🐰','🐼','🦁']).slice(0,4);return one('Who is last in the line?|Siapa yang paling belakang?',z.join('')+'🏁',z[3],z.slice(0,3))},()=>{const z=shuffle(['🐶','🐱','🐰','🐼','🦁','🐸']).slice(0,5),i=R2(0,4),o=['1st','2nd','3rd','4th','5th'][i];return{say:`Tap the ${o} animal from the flag|Ketuk hewan ke-${i+1} dari bendera`,show:'🚩➡️',mode:'one',items:z.map((l,k)=>({l,ok:k===i?1:0}))}}],
'Number patterns':[()=>{const even=R2(0,1);return all(even?'Tap all even numbers|Ketuk semua bilangan genap':'Tap all odd numbers|Ketuk semua bilangan ganjil',shuffle([...Array(20).keys()]).slice(0,6).map(i=>[i+1,(i+1)%2===(even?0:1)]).concat([[even?22:21,1]]))},()=>{const d=[2,5,10][R2(0,2)],a=d*R2(0,3);return one('Which stone comes next?|Batu mana berikutnya?',`🪨${a} 🪨${a+d} 🪨${a+2*d} 🐾❓`,a+3*d,[a+3*d+1,a+2*d+1])}],
'More about 20':[()=>{const n=R2(1,9);return tapN(`10 and how many make ${10+n}? Tap them|10 ditambah berapa jadi ${10+n}? Ketuk`,'⚪',10,n,'🔟 +')},()=>{const s=shuffle([...Array(21).keys()]).slice(0,4),m=Math.max(...s);return one('Feed the biggest number to the crocodile|Beri buaya bilangan terbesar','🐊',m,s.filter(x=>x!==m))}],
'2D and 3D shapes':[()=>{const k=Object.keys(SHAPE)[R2(0,2)],[e,i]=SHAPE[k].split('|');return all(`Tap all the ${e}|Ketuk semua ${i}`,shuffle(Object.keys(SHAPE).flatMap(s=>[s,s,s])).map(s=>[s,s===k]))},()=>{const g=[['⚽','🎾','🔮'],['🎲','🧊'],['🥫','🛢️','🔋']],i=R2(0,2),n=['ball|bola','cube|kubus','cylinder|tabung'][i].split('|');return all(`Tap things shaped like a ${n[0]}|Ketuk benda berbentuk ${n[1]}`,g.flatMap((x,k)=>x.map(s=>[s,k===i])))}],
'Position and movement':[()=>{const z=pick3(['🐶','🐱','🐰','🐵','🐷']),i=R2(0,2),[e,d]=['on the left|di kiri','in the middle|di tengah','on the right|di kanan'][i].split('|');return{say:`Tap the animal ${e}|Ketuk hewan ${d}`,show:'',mode:'one',items:z.map((l,k)=>({l,ok:k===i?1:0}))}},()=>{const up=R2(0,1);return one(up?'Which arrow points up?|Panah mana ke atas?':'Which arrow points down?|Panah mana ke bawah?','',up?'⬆️':'⬇️',[up?'⬇️':'⬆️','⬅️','➡️'])}],
'Make 10 and doubles':[()=>{const a=R2(1,9);return tapN('Fill the box to make 10|Isi kotak sampai 10','⬜',10,10-a,rep('🟥',a))},()=>{const a=R2(1,6);return one('The butterfly needs the same on both wings|Sayap kupu-kupu harus sama',`${rep('🔴',a)} 🦋 ❓`,rep('🔴',a),near(a).map(x=>rep('🔴',x)))}],
'Addition to 20':[()=>{const a=R2(2,6),b=R2(1,5);return one('How many ducks altogether?|Berapa bebek semuanya?',`${rep('🦆',a)}<br>➕<br>${rep('🦆',b)}`,a+b,near(a+b))},()=>{const a=R2(2,7),b=R2(1,5);return tapN(`${a} frogs, ${b} more come. Tap the total|${a} katak, datang ${b}. Ketuk jumlahnya`,'🐸',14,a+b)}],
'Subtraction to 20':[()=>{const n=R2(5,10),k=R2(1,4);return tapN(`Eat ${k} cookies|Makan ${k} kue`,'🍪',n,k)},()=>{const n=R2(5,10),k=R2(1,4);return one(`${k} balloons pop. How many are left?|${k} balon pecah. Sisa berapa?`,rep('🎈',n-k)+rep('💥',k),n-k,near(n-k))}],
'Money':[()=>{const n=R2(3,12);return tapN(`Pay ${n} with 1-coins|Bayar ${n} dengan koin 1`,'🪙',15,n,'🏪 🧸')},()=>all('Tap all the coins|Ketuk semua koin',[['🪙1',1],['🪙5',1],['🪙10',1],['💵10',0],['💵20',0],['💵50',0]])],
'Measures':[()=>{const [a,b]=shuffle([['🐘','🐭'],['🚌','🚲'],['🍉','🍇'],['🌳','🌷'],['🐋','🐟']])[0];return one('Which is heavier or bigger in real life?|Mana yang aslinya lebih besar?','⚖️',a,[b])},()=>{const s=shuffle([2,4,7]),long=R2(0,1),t0=long?7:2;return one(long?'Tap the longest snake|Ketuk ular terpanjang':'Tap the shortest snake|Ketuk ular terpendek','',rep('🟩',t0)+'🐍',s.filter(x=>x!==t0).map(x=>rep('🟩',x)+'🐍'))}],
'Handling information':[()=>{const [a,b,c]=shuffle([2,4,6]),d={'🍎':a,'🍌':b,'🍇':c},w=Object.keys(d).find(k=>d[k]===6);return one('Which fruit has the most?|Buah mana paling banyak?',Object.entries(d).map(([k,n])=>rep(k,n)).join('<br>'),w,Object.keys(d).filter(k=>k!==w))},()=>all('Put all the animals in the circle|Pilih semua hewan',[['🐶',1],['🐱',1],['🐟',1],['🚗',0],['🍎',0],['⚽',0]],'⭕')],
'Halves':[()=>all('Tap the circles that are half coloured|Ketuk lingkaran yang setengah berwarna',[['◐',1],['◑',1],['⚫',0],['⚪',0]]),()=>{const n=R2(2,6);return tapN('Give the bear half the honey pots|Beri beruang setengah madunya','🍯',n*2,n,'🐻')}],
'Time':[()=>{const h=R2(1,12);return one(`Find ${h} o’clock|Cari pukul ${h}`,'⏰',clock(h,0),[clock(h%12+1,0),clock((h+5)%12+1,0)])},()=>{const d=R2(0,1);return one(d?'When do we see the moon?|Kapan kita melihat bulan?':'When do we eat breakfast?|Kapan kita sarapan?','',d?'🌙':'🌅',[d?'🌞':'🌙','🏫'])}]};
function rounds(u,n,p){const id=`${u}: ${n}:${p}`;
 if(isMath){if(p==='mission')return draw(id,MIS[u].flatMap(g=>Array.from({length:12},g)),6,x=>x.say+x.show+x.items.map(i=>i.l+''+i.ok).sort());
  return draw(id,p==='frog'?UNITS[u][n]():Object.values(UNITS[u]).flatMap(g=>g()),6,x=>x.q+x.a).map(x=>one(x.q,esc(t(x.q)),esc(t(x.a)),x.o.filter(o=>o!==x.a).map(o=>esc(t(o)))))}
 const unit=uniq(Object.keys(UNITS[u]).flatMap(k=>pics(u,k)));let mine3=pics(u,n);if(mine3.length<3)mine3=unit;
 const have=new Set([...unit,...mine3].map(x=>x[0])),other=uniq(allSubs().filter(x=>x[0]!==u).flatMap(([a,b])=>pics(a,b))).filter(x=>!have.has(x[0]));
 const out=k=>shuffle(other).slice(0,k),wr=(x,k)=>shuffle(mine3.filter(y=>y[0]!==x[0])).slice(0,k);
 return draw(id,mine3,6,x=>x[0]).map((x,i)=>{const [e,w]=x,[en,idn]=w.split('|');
  if(p==='odd')return one('Which one does not belong?|Mana yang bukan dari bab ini?','🕵️',out(1)[0][0],[x,...wr(x,2)].map(y=>y[0]));
  if(p==='collect')return all('Collect all the pictures from this chapter|Kumpulkan semua gambar bab ini',[x,...wr(x,2)].map(y=>[y[0],1]).concat(out(3).map(y=>[y[0],0])),'🎒');
  if(p==='shadow')return one('Whose shadow is this?|Bayangan siapa ini?',`<span style="filter:brightness(0)">${e}</span>`,e,wr(x,2).map(y=>y[0]));
  if(p==='missing'){const four=shuffle([x,...wr(x,3)]);return{...one('Which one is hiding?|Gambar mana yang hilang?',four.map(y=>y===x?'❓':y[0]).join(' '),e,wr(x,0).concat(out(2)).map(y=>y[0])),peek:four.map(y=>y[0]).join(' ')}}
  const yes=R2(0,1),s=yes?x:wr(x,1)[0];return one(`Is this ${s[1].split('|')[0]}?|Apakah ini ${s[1].split('|')[1]}?`,e,yes?'👍':'👎',[yes?'👎':'👍'])})}
function mission(u,n,p){go('g2',{tp:{id:`${u}: ${n}`},u,n,kind:p,list:rounds(u,n,p),n2:0,score:0,at:-1})}
P.g2=()=>{const v=view,x=v.list[v.n2];if(!x){const h=finish(v,'activity');return h+btn('🔁 '+t('New round|Ronde baru'),()=>mission(v.u,v.n,v.kind),'on')}
 if(v.at!==v.n2){v.at=v.n2;v.sel=[];v.bad=false;v.seen=!x.peek;say(x.say)}
 const next=ok=>{beep(ok);if(ok){if(!v.bad)v.score++;v.n2++}else{v.bad=true;say('Try again|Coba lagi')}render()};
 const trail=p=>v.list.map((_,i)=>i===v.n2?p:i<v.n2?'⭐':'🪷').join('');
 const top=`<h2>${esc(v.u)}</h2><p style="font-size:1.6rem">${trail({frog:'🐸',fish:'🎣'}[v.kind]||'🚂')}</p><p>${t(x.say)}</p>${btn('🔊 '+t('Hear again|Dengar lagi'),()=>say(x.say))}`;
 if(!v.seen)return top+`<div style="font-size:3rem;text-align:center">${x.peek}</div>`+btn('🙈 '+t('I remember!|Sudah ingat!'),()=>{v.seen=true;render()},'on');
 const icon={frog:'🪷',fish:'🐟',balloon:'🎈'}[v.kind];
 return top+`<div style="font-size:2.6rem;text-align:center;margin:12px">${x.show}</div><div class="grid bob">${x.items.map((o,i)=>{const on=v.sel.includes(i);return btn(`${icon?`<span class="big">${icon}</span>`:''}<span style="font-size:${icon?'1.5':'2.2'}rem">${o.l}</span>${on?' ✅':''}`,()=>{if(x.mode==='one')return next(!!o.ok);on?v.sel.splice(v.sel.indexOf(i),1):v.sel.push(i);if(x.mode==='n')say(`${v.sel.length}|${v.sel.length}`);render()},on?'on':'')}).join('')}</div>${x.mode==='one'?'':btn('✅ '+t('Check|Periksa'),()=>next(x.mode==='n'?v.sel.length===x.n:x.items.every((o,i)=>!!o.ok===v.sel.includes(i))),'ok')}`};
const L2=P.lesson;
P.lesson=()=>{const {u,name}=view,list=isMath?[['mission','🗺️','Chapter mission|Misi bab'],['frog','🐸','Frog jump|Lompat katak']]:[['odd','🕵️','Detective|Detektif'],['collect','🎒','Collect|Kumpulkan'],['shadow','👤','Shadows|Tebak bayangan'],['missing','🙈','What’s hiding?|Apa yang hilang?'],['yesno','👍','Yes or no|Ya atau tidak']];
 return`<div class="card" style="background:var(--lav)"><h2>🗺️ ${t('Chapter adventures|Petualangan bab')}</h2><div class="grid">${list.map(([p,i,l])=>btn(`<span class="big">${i}</span>${t(l)}`,()=>mission(u,name,p),'tile')).join('')}</div>${btn('🎲 '+t('Surprise me|Kejutan'),()=>mission(u,name,list[R2(0,list.length-1)][0]),'on')}</div>`+L2()};
