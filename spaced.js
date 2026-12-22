"use strict";
// Tahap 2: tingkat kesulitan kuis dan ulangan terjadwal (soal salah muncul lagi 1, 3, lalu 7 hari kemudian).
const LVN={easy:['🌱','Easy|Mudah'],normal:['🌿','Normal|Biasa'],hard:['🌳','Challenge|Tantangan']},LVK='mce_level_'+SUBJ.split('|')[0];
const dueList=()=>{const now=Date.now();return Object.entries(mem()).flatMap(([id,m])=>(m.miss||[]).filter(x=>!x.due||x.due<=now).map(x=>({...x,_id:id})))};
function review(){const qs=shuffle(dueList()).slice(0,10);if(!qs.length)return;go('aq',{id:'Ulangan: review',qs,len:qs.length,n:0,score:0,pick:null,last:-1,again:{},gens:[],redo:review})}
const lvCard=()=>{const n=dueList().length;return`<div class="card" style="background:var(--butter)"><b>${t('Quiz level|Tingkat kuis')}</b><div class="row">${Object.entries(LVN).map(([k,[i,l]])=>btn(i+' '+t(l),()=>{LV=k;try{localStorage.setItem(lvKey(),k)}catch{}render()},LV===k?'on':'')).join('')}</div><small>${t(LV==='easy'?'6 questions, 2 choices.|6 soal, 2 pilihan.':LV==='hard'?'15 mixed questions from the chapter.|15 soal campuran satu bab.':'10 questions, 3 choices.|10 soal, 3 pilihan.')}</small>${n?`<p>${btn('🔁 '+t('Review today|Ulangan hari ini')+` (${Math.min(n,10)})`,review,'ok')}</p>`:''}</div>`};
const HL=P.home;P.home=P.arena=()=>lvCard()+HL();
