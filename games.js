"use strict";
// Game bergambar dan bersuara. Isi materi tidak diubah.
const PIC=Object.fromEntries('Skin:✋,Bones:🦴,Heart:❤️,Hands:👐,Brain:🧠,Lungs:🫁,Hair:💇,Knee:🦵,Eyes:👀,Ears:👂,Nose:👃,Tongue:👅,Sight:👓,Hearing:🎧,Touch:👆,Water:💧,Height:📏,Fingerprints:🫆,Eye colour:👁️,Sleep:😴,Age:🎂,Name:📛,Tree:🌳,Stone:🪨,Grow:🌱,Once alive:🥄,Food:🍲,Air:🌬️,Shelter:🏠,Parents:👪,Wool:🐑,Roots:🫚,Stem:🎋,Leaf:🍃,Flower:🌸,Seed:🌰,Fruit:🍎,Bark:🪵,Light:💡,Warmth:🔥,Soil:🟫,Wilt:🥀,Yellow:🟡,Chair:🪑,Wood:🪵,Glass:🥛,Metal:🔩,Plastic:🧴,Fabric:👕,Paper:📄,Rubber:🛞,Cut:✂️,Folding:💌,Melt:🫠,Freeze:🧊,Roll:⚽,Slide:🛝,Spin:🌀,Bounce:🏀,Push:👉,Pull:🪢,Faster:💨,Sinks:⚓,Floats:🛟,Empty bottle:🍾,Metal key:🔑,Up:⬆️,Heavy:🏋️,Hit:🥁,Blowing:🌬️,Plucked:🎸,Shaken:🪇,Vibrate:📳,Rubbing:🎻,Voice:🎤,Bark:🐕,Quieter:🤫,Louder:📢,Cover ears:🙉,Echo:🏔️,Stops:🛑,Fridge:🧊,Torch:🔦,Book:📕,Wires:🔌,Switch:🎚️,Battery:🔋,Iron nail:📌,Fridge door:🚪,Poles:🧲,South:⬇️,Earth:🌍,Sea:🌊,River:🏞️,Mountain:⛰️,Island:🏝️,Desert:🏜️,Lake:🦆,Star:⭐,Heat:🥵,East:🌅,West:🌇,Day:☀️,Shadow:👤,Hat:👒'.split(',').map(x=>x.split(':')));
const isMath=SUBJ.startsWith('Math'),R2=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const uniq=a=>[...new Map(a.map(x=>[x[0],x])).values()];
function pics(u,n){const d=DATA[n];if(SUBJ.startsWith('English'))return d.map(([e,w,i])=>[e,w+'|'+i]);return uniq(d.filter(x=>PIC[x[2]]).map(x=>[PIC[x[2]],x[2]+'|'+x[3]]))}
const allSubs=()=>Object.entries(UNITS).flatMap(([u,s])=>Object.keys(s).map(n=>[u,n]));
function play2(u,n,p){
 const v={tp:{id:`${u}: ${n}`},n:0,score:0,at:-1};
 if(!isMath){let mine2=pics(u,n);
  if(mine2.length<4)mine2=uniq([...mine2,...shuffle(Object.keys(UNITS[u]).flatMap(k=>pics(u,k)))]);
  v.name=n;v.items=mine2;
  if(p==='basket'){const have=new Set(mine2.map(x=>x[0]));for(const [ou,on] of shuffle(allSubs().filter(x=>x[1]!==n))){const o=pics(ou,on).filter(x=>!have.has(x[0]));if(o.length>=3){v.other=on;v.others=o;break}}
   v.list=shuffle([...shuffle(mine2).slice(0,3).map(x=>[...x,0]),...shuffle(v.others).slice(0,3).map(x=>[...x,1])])}
  else if(p==='peek'){v.cards=shuffle(shuffle(mine2).slice(0,4).flatMap((x,i)=>[{i,x},{i,x}]));v.open=[];v.done=[];v.miss=0}
  else v.list=shuffle(mine2).slice(0,6)}
 else v.list=Array.from({length:5},()=>p==='order'?shuffle([...Array(21).keys()]).slice(0,4):R2(1,p==='fill'?10:12));
 go('g_'+p,v);
}
const head=(v,en,id)=>`<h2>${t(en+'|'+id)}</h2><p>${'🟢'.repeat(v.n)}${'⚪'.repeat(v.list.length-v.n)}</p>${btn('🔊 '+t('Hear again|Dengar lagi'),()=>say(v.voice))}`;
function tell(v,text){v.voice=text;if(v.at!==v.n){v.at=v.n;v.picked=0;v.bad=false;say(text)}}
function judge(v,ok){beep(ok);if(ok){if(!v.bad)v.score++;v.n++}else v.bad=true;render()}
const end=v=>{v.tp??={};return finish(v,'activity')};
P.g_hear=()=>{const v=view,x=v.list[v.n];if(!x)return end(v);
 if(v.at!==v.n)v.opts=shuffle([x,...shuffle(v.items.filter(y=>y[0]!==x[0])).slice(0,2)]);
 tell(v,x[1]);
 return head(v,'Listen and tap the picture','Dengar, lalu ketuk gambarnya')+`<div class="grid">${v.opts.map(o=>btn(`<span class="big">${o[0]}</span>`,()=>judge(v,o===x),'tile')).join('')}</div>`};
P.g_basket=()=>{const v=view,x=v.list[v.n];if(!x)return end(v);
 tell(v,x[1]);
 return head(v,'Which basket?','Masuk keranjang mana?')+`<div style="font-size:5rem;text-align:center">${x[0]}</div><div class="grid">${[[v.name,v.items],[v.other,v.others]].map(([name,list],k)=>btn(`<span class="big">🧺</span>${list.slice(0,3).map(y=>y[0]).join('')}<br><small>${esc(name)}</small>`,()=>judge(v,x[2]===k),'tile')).join('')}</div>`};
P.g_peek=()=>{const v=view;if(v.done.length*2===v.cards.length){v.list=v.done;v.score=Math.max(1,v.done.length-v.miss);return end(v)}
 return`<h2>${t('Find two the same|Cari dua gambar yang sama')}</h2><div class="grid">${v.cards.map((c,k)=>{const up=v.open.includes(k)||v.done.includes(c.i);return btn(`<span class="big">${up?c.x[0]:'🎁'}</span>`,()=>{if(up||v.open.length>1)return;v.open.push(k);say(c.x[1]);if(v.open.length===2){const [a,b]=v.open.map(j=>v.cards[j]),ok=a.i===b.i;beep(ok);if(ok){v.done.push(a.i);v.open=[]}else{v.miss++;setTimeout(()=>{v.open=[];if(view===v)render()},1200)}}render()},'tile'+(v.done.includes(c.i)?' ok':''))}).join('')}</div>`};
P.g_count=()=>{const v=view,x=v.list[v.n];if(!x)return end(v);
 if(v.at!==v.n){v.food=['🍎','🐠','⭐','🎈','🐥'][R2(0,4)];v.opts=shuffle([x,x+1,x>1?x-1:x+2])}
 tell(v,'How many?|Ada berapa?');
 return head(v,'Count and tap','Hitung lalu ketuk')+`<div style="font-size:2.6rem;text-align:center">${v.food.repeat(x)}</div><div class="grid">${v.opts.map(o=>btn(`<span class="big">${o}</span>`,()=>{say(o+'|'+o);judge(v,o===x)},'tile')).join('')}</div>`};
P.g_fill=()=>{const v=view,x=v.list[v.n];if(!x)return end(v);
 tell(v,`Put ${x} apples in the basket|Masukkan ${x} apel ke keranjang`);
 return head(v,'Fill the basket','Isi keranjang')+`<div style="font-size:4rem;text-align:center">${x}</div><div class="card" style="font-size:2rem">🧺 ${'🍎'.repeat(v.picked)}</div><div class="row">${btn('➕🍎',()=>{v.picked=Math.min(20,v.picked+1);say(`${v.picked}|${v.picked}`);render()},'on')}${btn('➖',()=>{v.picked=Math.max(0,v.picked-1);render()})}${btn('✅',()=>judge(v,v.picked===x),'ok')}</div>`};
P.g_order=()=>{const v=view,x=v.list[v.n];if(!x)return end(v);
 tell(v,'Tap from smallest to biggest|Ketuk dari yang terkecil');
 const sorted=[...x].sort((a,b)=>a-b);
 return head(v,'Small to big','Kecil ke besar')+`<div class="grid">${x.map(o=>{const got=sorted.indexOf(o)<v.picked;return btn(`<span class="big">${got?'✅':'🫧'}</span>${o}`,()=>{if(o!==sorted[v.picked]){v.bad=true;beep(false);render();return}say(o+'|'+o);if(++v.picked===4)judge(v,true);else{beep(true);render()}},'tile',got)}).join('')}</div>`};
const L1=P.lesson;
P.lesson=()=>{const {u,name}=view,list=isMath?[['count','🍎','Count|Hitung'],['fill','🧺','Fill basket|Isi keranjang'],['order','🫧','Bubbles in order|Urutkan gelembung']]:[['hear','👂','Hear and tap|Dengar dan ketuk'],['basket','🧺','Sort baskets|Pilah keranjang'],['peek','🎁','Gift match|Cocokkan kado']];
 return`<div class="card" style="background:var(--mint)"><h2>🎮 ${t('Play with pictures|Main dengan gambar')}</h2><div class="grid">${list.map(([p,i,l])=>btn(`<span class="big">${i}</span>${t(l)}`,()=>play2(u,name,p),'tile')).join('')}</div></div>`+L1()};
const Q1=P.aq;
P.aq=()=>{const h=Q1(),v=view,x=v.qs[v.n];return x?btn('🔊 '+t('Read to me|Bacakan untukku'),()=>say([0,1].map(i=>[x.sq||x.q,...v.opts].map(s=>s.split('|')[i]??s).join('. ')).join('|')))+h:h};
