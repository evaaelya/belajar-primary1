"use strict";
try{window.PID=localStorage.getItem('mce_profile_cur')||'p1'}catch{window.PID='p1'}
const lvKey=()=>'mce_level_'+SUBJ.split('|')[0]+(PID==='p1'?'':'_'+PID),PR=()=>S.records.filter(r=>(r.pid||'p1')===PID);
let LV=(()=>{try{return localStorage.getItem(lvKey())||'normal'}catch{return'normal'}})();
const EN=`School>My school>🏫:school:sekolah,👩‍🏫:teacher:guru,📚:library:perpustakaan,🛝:playground:taman bermain
School>My friends>🤝:share:berbagi,🙋:help:menolong,😊:kind:baik hati,⚽:play:bermain
School>My classroom>🪑:chair:kursi,✏️:pencil:pensil,📏:ruler:penggaris,🎒:bag:tas
Home>My family>👩:mother:ibu,👨:father:ayah,👶:baby:bayi,👵:grandma:nenek
Home>My home>🛏️:bedroom:kamar tidur,🍳:kitchen:dapur,🛁:bathroom:kamar mandi,🛋️:living room:ruang tamu
Home>Pets>🐈:cat:kucing,🐕:dog:anjing,🐠:fish:ikan,🐇:rabbit:kelinci
All about me>Things I like doing>🎨:painting:melukis,🏊:swimming:berenang,💃:dancing:menari,📖:reading:membaca
All about me>Places I like going>🏖️:beach:pantai,🏞️:park:taman,🦁:zoo:kebun binatang,🏬:mall:pusat belanja
All about me>Foods I like>🍎:apple:apel,🍚:rice:nasi,🍞:bread:roti,🥚:egg:telur
Move it>How I can move>🏃:run:berlari,🚶:walk:berjalan,🤸:jump:melompat,🧗:climb:memanjat
Move it>Move it>👏:clap:bertepuk tangan,🦶:stamp:mengentak,👋:wave:melambai,🔄:turn:berputar
Move it>It’s fun to move>🚴:cycle:bersepeda,⛸️:skate:berseluncur,🤾:throw:melempar,🥅:kick:menendang
Things I know>Numbers>1️⃣:one:satu,3️⃣:three:tiga,5️⃣:five:lima,🔟:ten:sepuluh
Things I know>Numbers to twenty>11:eleven:sebelas,12:twelve:dua belas,15:fifteen:lima belas,20:twenty:dua puluh
Things I know>Colours>🔴:red:merah,🔵:blue:biru,🟢:green:hijau,🟡:yellow:kuning
Time>My day>🌅:wake up:bangun,🪥:brush teeth:sikat gigi,🍱:lunch:makan siang,😴:sleep:tidur
Time>My week>📅:Monday:Senin,🕌:Friday:Jumat,🎉:Saturday:Sabtu,⛪:Sunday:Minggu
Time>Watching the clock>🕒:three o’clock:pukul tiga,🕡:half past six:setengah tujuh,⏰:alarm clock:jam beker,⌚:watch:jam tangan
Seasons>The seasons>🌷:spring:musim semi,☀️:summer:musim panas,🍂:autumn:musim gugur,❄️:winter:musim dingin
Seasons>Clothes>🧥:coat:mantel,👕:T-shirt:kaus,🧣:scarf:syal,🩳:shorts:celana pendek
Seasons>Animals and seasons>🐻:bear sleeps:beruang tidur,🐣:chick hatches:anak ayam menetas,🦆:duck swims:bebek berenang,🐿️:squirrel stores nuts:tupai menyimpan kacang
Animals>Farm animals>🐄:cow:sapi,🐑:sheep:domba,🐔:hen:ayam betina,🐐:goat:kambing
Animals>Wild animals>🦁:lion:singa,🐘:elephant:gajah,🦒:giraffe:jerapah,🐒:monkey:monyet
Animals>Creepy crawlies>🐜:ant:semut,🕷️:spider:laba-laba,🐌:snail:siput,🐛:caterpillar:ulat
Let’s celebrate>Birthdays>🎂:cake:kue,🎁:present:hadiah,🎈:balloon:balon,🕯️:candle:lilin
Let’s celebrate>Eating out>📋:menu:daftar menu,🧑‍🍳:chef:koki,🍽️:plate:piring,🥤:drink:minuman
Let’s celebrate>Holidays>✈️:aeroplane:pesawat,🧳:suitcase:koper,⛺:tent:tenda,📷:camera:kamera`;
const SC=`Our body>Body parts>What covers our body?;Apa penutup tubuh kita?;Skin;Kulit~What supports our body?;Apa penopang tubuh?;Bones;Tulang~What pumps blood?;Apa pemompa darah?;Heart;Jantung~What do we use to hold?;Kita memegang dengan?;Hands;Tangan
Our body>Five senses>We see with our;Melihat dengan;Eyes;Mata~We hear with our;Mendengar dengan;Ears;Telinga~We smell with our;Mencium bau dengan;Nose;Hidung~We taste with our;Mengecap dengan;Tongue;Lidah
Our body>Alike and different>Friends can differ in;Teman bisa berbeda pada;Hair colour;Warna rambut~All people need;Semua orang butuh;Water;Air~How tall we are is our;Seberapa tinggi kita;Height;Tinggi badan~Marks unique to you;Tanda yang unik;Fingerprints;Sidik jari
Alive>Alive or never alive>Which is alive?;Mana yang hidup?;Tree;Pohon~Which was never alive?;Mana tak pernah hidup?;Stone;Batu~Living things can;Makhluk hidup bisa;Grow;Tumbuh~A toy robot is;Robot mainan adalah;Never alive;Tak pernah hidup
Alive>Needs of animals>When thirsty, animals need;Saat haus hewan butuh;Water;Air~When hungry, they need;Saat lapar butuh;Food;Makanan~To breathe, they need;Untuk bernapas butuh;Air;Udara~To stay safe, they need;Agar aman butuh;Shelter;Tempat berlindung
Plants>Plant parts>Takes in water;Menyerap air;Roots;Akar~Holds the plant up;Menegakkan tumbuhan;Stem;Batang~Makes food;Membuat makanan;Leaf;Daun~Can become fruit;Bisa menjadi buah;Flower;Bunga
Plants>What plants need>Plants drink;Tumbuhan menyerap;Water;Air~To make food they need;Untuk masak makanan butuh;Light;Cahaya~Plants use this gas around us;Gas di sekitar yang dipakai;Air;Udara~Too cold, so plants need;Terlalu dingin, butuh;Warmth;Kehangatan
Materials>Objects and materials>Which is an object?;Mana yang benda?;Chair;Kursi~A tree gives us;Pohon memberi kita;Wood;Kayu~A window’s material;Bahan jendela;Glass;Kaca~A nail’s material;Bahan paku;Metal;Logam
Materials>Changing materials>Squeeze a sponge to;Meremas spons berarti;Squash it;Memencetnya~Make a band longer;Memanjangkan karet;Stretch it;Meregangkannya~Turn a wet towel;Memutar handuk basah;Twist it;Memilinnya~Curve a wire;Melengkungkan kawat;Bend it;Membengkokkannya
Movement>Moving objects>A ball on a slope will;Bola di lereng akan;Roll;Menggelinding~A book pushed on a table will;Buku yang didorong akan;Slide;Meluncur geser~A swing goes;Ayunan bergerak;To and fro;Bolak-balik~A spinning top will;Gasing akan;Spin;Berputar
Movement>Floating and sinking>A stone in water;Batu di air;Sinks;Tenggelam~A leaf on water;Daun di air;Floats;Mengapung~Which floats?;Mana mengapung?;Empty bottle;Botol kosong~Which sinks?;Mana tenggelam?;Metal key;Kunci logam
Sound>Sources>A drum makes sound when;Drum berbunyi saat;Hit;Dipukul~A whistle needs;Peluit perlu;Blowing;Ditiup~A guitar string is;Senar gitar;Plucked;Dipetik~A maraca is;Marakas;Shaken;Digoyang
Sound>Travelling sound>Far away, sound is;Jika jauh, bunyi;Quieter;Lebih pelan~Close up, sound is;Jika dekat, bunyi;Louder;Lebih keras~Sound travels into our;Bunyi masuk ke;Ears;Telinga~To block loud sound;Menghalangi bunyi keras;Cover ears;Tutup telinga
Electricity>Electricity around us>Which uses a plug?;Mana yang dicolok?;Fridge;Kulkas~Which uses batteries?;Mana pakai baterai?;Torch;Senter~Which needs no electricity?;Mana tanpa listrik?;Book;Buku~Touch sockets?;Menyentuh stopkontak?;Never;Jangan pernah
Magnets>What magnets do>A magnet attracts;Magnet menarik;Iron nail;Paku besi~It does not attract;Tidak ditarik magnet;Paper;Kertas~A magnet can pull or;Magnet menarik atau;Push magnets;Mendorong magnet~Magnets help on a;Magnet berguna di;Fridge door;Pintu kulkas
Earth and Sun>Earth>The planet we live on;Planet tempat tinggal kita;Earth;Bumi~Salt water is in the;Air asin ada di;Sea;Laut~Land is made of rock and;Daratan dari batu dan;Soil;Tanah~Fresh water flows in a;Air tawar mengalir di;River;Sungai
Earth and Sun>Sun>The Sun is a;Matahari adalah;Star;Bintang~The Sun gives light and;Memberi cahaya dan;Heat;Panas~It seems to rise in the;Tampak terbit di;East;Timur~Look straight at it?;Boleh ditatap?;Never;Jangan pernah`;
const EN2=`School>My school>🚌:bus:bus,🚪:door:pintu,🔔:bell:bel,🚩:flag:bendera
School>My friends>🤗:hug:pelukan,👂:listen:mendengarkan,😄:laugh:tertawa,👭:together:bersama
School>My classroom>📘:book:buku,✂️:scissors:gunting,🖍️:crayon:krayon,🕐:clock:jam dinding
Home>My family>👧:sister:saudara perempuan,👦:brother:saudara laki-laki,👴:grandpa:kakek,👨‍👩‍👧:family:keluarga
Home>My home>🚪:door:pintu,🪟:window:jendela,🪑:chair:kursi,🌳:garden:kebun
Home>Pets>🐢:turtle:kura-kura,🐦:bird:burung,🐹:hamster:hamster,🦴:bone:tulang
All about me>Things I like doing>🎤:singing:bernyanyi,🍳:cooking:memasak,🚴:cycling:bersepeda,🧩:puzzles:teka-teki
All about me>Places I like going>📚:library:perpustakaan,🛝:playground:taman bermain,🎬:cinema:bioskop,🌾:farm:peternakan
All about me>Foods I like>🍌:banana:pisang,🥛:milk:susu,🥕:carrot:wortel,🍜:noodles:mi
Move it>How I can move>💃:dance:menari,🏊:swim:berenang,🐇:hop:melompat satu kaki,🐛:crawl:merangkak
Move it>Move it>👉:point:menunjuk,🤲:hold:memegang,🙇:bend:membungkuk,🫨:shake:mengguncang
Move it>It’s fun to move>🛝:slide:meluncur,🛹:skateboard:papan luncur,⚽:ball:bola,🪁:kite:layang-layang
Things I know>Numbers>2️⃣:two:dua,4️⃣:four:empat,6️⃣:six:enam,8️⃣:eight:delapan
Things I know>Numbers to twenty>13:thirteen:tiga belas,14:fourteen:empat belas,18:eighteen:delapan belas,19:nineteen:sembilan belas
Things I know>Colours>🟠:orange:jingga,🟣:purple:ungu,⚫:black:hitam,⚪:white:putih
Time>My day>🚿:shower:mandi,🥣:breakfast:sarapan,🏫:school:sekolah,🍲:dinner:makan malam
Time>My week>🏫:Tuesday:Selasa,📚:Wednesday:Rabu,🎨:Thursday:Kamis,🗓️:week:minggu
Time>Watching the clock>🕐:one o’clock:pukul satu,🕕:six o’clock:pukul enam,⏳:sand timer:jam pasir,🌙:night:malam
Seasons>The seasons>🌧️:rain:hujan,⛄:snowman:manusia salju,🌸:blossom:bunga mekar,🌬️:wind:angin
Seasons>Clothes>🧤:gloves:sarung tangan,👗:dress:gaun,🧦:socks:kaus kaki,👒:hat:topi
Seasons>Animals and seasons>🦋:butterfly flies:kupu-kupu terbang,🐝:bee buzzes:lebah berdengung,🐸:frog jumps:katak melompat,🦔:hedgehog hides:landak bersembunyi
Animals>Farm animals>🐎:horse:kuda,🐖:pig:babi,🫏:donkey:keledai,🐓:rooster:ayam jantan
Animals>Wild animals>🐅:tiger:harimau,🦓:zebra:zebra,🐊:crocodile:buaya,🐼:panda:panda
Animals>Creepy crawlies>🐝:bee:lebah,🦋:butterfly:kupu-kupu,🐞:ladybird:kumbang koksi,🪱:worm:cacing
Let’s celebrate>Birthdays>🎉:party:pesta,💌:card:kartu ucapan,🎲:game:permainan,🍭:sweets:permen
Let’s celebrate>Eating out>🍴:fork:garpu,🥄:spoon:sendok,🍕:pizza:piza,🧃:juice:jus
Let’s celebrate>Holidays>🚂:train:kereta api,🗺️:map:peta,🐚:shell:kerang,🕶️:sunglasses:kacamata hitam`;
const SC2=`Our body>Body parts>We think with our;Kita berpikir dengan;Brain;Otak~We breathe with our;Kita bernapas dengan;Lungs;Paru-paru~What grows on our head?;Apa yang tumbuh di kepala?;Hair;Rambut~Our leg bends at the;Kaki menekuk di;Knee;Lutut
Our body>Five senses>We feel hot and cold with our;Merasakan panas dingin dengan;Skin;Kulit~Seeing is the sense of;Melihat adalah indra;Sight;Penglihatan~Listening is the sense of;Mendengar adalah indra;Hearing;Pendengaran~Feeling a soft toy uses;Meraba boneka memakai;Touch;Peraba
Our body>Alike and different>Brown or blue describes;Cokelat atau biru menunjukkan;Eye colour;Warna mata~Everyone rests when they;Semua beristirahat saat;Sleep;Tidur~Years we have lived is our;Lama kita hidup disebut;Age;Usia~Friends call us by our;Teman memanggil kita dengan;Name;Nama
Alive>Alive or never alive>A wooden spoon was;Sendok kayu dulunya;Once alive;Pernah hidup~Can a rock breathe?;Bisakah batu bernapas?;No, it cannot;Tidak bisa~Do living things need water?;Makhluk hidup butuh air?;Yes, they do;Ya, butuh~With no food for too long, animals;Tanpa makan terlalu lama, hewan;Die;Mati
Alive>Needs of animals>When very tired, animals;Saat sangat lelah, hewan;Sleep;Tidur~Who cares for many baby animals?;Siapa merawat banyak bayi hewan?;Parents;Induknya~A sheep keeps warm with its;Domba hangat karena;Wool;Bulu wol
Plants>Plant parts>A new plant can grow from a;Tumbuhan baru tumbuh dari;Seed;Biji~Holds seeds inside;Menyimpan biji di dalamnya;Fruit;Buah~Rough cover of a tree;Kulit kasar pohon;Bark;Kulit kayu
Plants>What plants need>Roots often hold on in;Akar sering mencengkeram;Soil;Tanah~With no water a plant may;Tanpa air tumbuhan bisa;Wilt;Layu~Kept in the dark, leaves turn;Di tempat gelap daun menjadi;Yellow;Kuning
Materials>Objects and materials>Water bottles are often;Botol minum sering dari;Plastic;Plastik~A T-shirt’s material;Bahan kaus;Fabric;Kain~Book pages are;Halaman buku dari;Paper;Kertas~A tyre’s material;Bahan ban;Rubber;Karet
Materials>Changing materials>Use scissors to;Gunting dipakai untuk;Cut;Memotong~Make a paper card by;Membuat kartu dengan;Folding;Melipat~Ice in the sun will;Es di bawah matahari akan;Melt;Meleleh~Water in a freezer will;Air di pembeku akan;Freeze;Membeku
Movement>Moving objects>A dropped ball will;Bola yang dijatuhkan akan;Bounce;Memantul~Move a trolley away with a;Menjauhkan troli dengan;Push;Dorongan~Open a drawer with a;Membuka laci dengan;Pull;Tarikan~A bigger push makes it go;Dorongan kuat membuatnya;Faster;Lebih cepat
Movement>Floating and sinking>Water pushes objects;Air mendorong benda ke;Up;Atas~A boat floats partly due to its;Perahu terapung antara lain karena;Shape;Bentuknya~A bottle full of sand feels;Botol penuh pasir terasa;Heavy;Berat
Sound>Sources>All sounds come from things that;Bunyi berasal dari benda yang;Vibrate;Bergetar~A violin bow makes sound by;Busur biola berbunyi dengan;Rubbing;Digesek~We sing with our;Kita bernyanyi dengan;Voice;Suara~A dog can;Anjing bisa;Bark;Menggonggong
Sound>Travelling sound>Sound usually reaches us through;Bunyi biasanya sampai lewat;Air;Udara~A sound that bounces back is an;Bunyi pantulan disebut;Echo;Gema~When vibrating stops, the sound;Saat getaran berhenti, bunyi;Stops;Berhenti
Electricity>Electricity around us>Electricity travels along;Listrik mengalir lewat;Wires;Kabel~Turns a lamp on;Menyalakan lampu;Switch;Sakelar~Near electricity, hands must be;Dekat listrik tangan harus;Dry;Kering~Stores electricity for a toy;Menyimpan listrik untuk mainan;Battery;Baterai
Magnets>What magnets do>The ends of a magnet are;Ujung magnet disebut;Poles;Kutub~One pole is north, the other;Satu kutub utara, lainnya;South;Selatan~Magnets can pull things without;Magnet menarik benda tanpa;Touching;Menyentuh
Earth and Sun>Earth>Very high land;Daratan sangat tinggi;Mountain;Gunung~Land with water all around;Daratan dikelilingi air;Island;Pulau~Very dry land;Daratan sangat kering;Desert;Gurun~Water with land all around;Air dikelilingi daratan;Lake;Danau
Earth and Sun>Sun>The Sun seems to set in the;Matahari tampak terbenam di;West;Barat~Facing the Sun, we have;Menghadap Matahari berarti;Day;Siang~Blocking sunlight makes a;Menghalangi sinar membuat;Shadow;Bayangan~In strong sun, wear a;Saat terik, pakai;Hat;Topi`;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),any=a=>a[R(0,a.length-1)];
const same=s=>s+'|'+s;
const M=(en,id,a,...w)=>({q:en+'|'+id,a:same(a),o:[a,...w].map(same)});
const N=(en,id,a)=>{const s=new Set([a]);while(s.size<3)s.add(Math.max(0,a+any([-10,-2,-1,1,2,10])));return M(en,id,...s)};
const pick=(en,id,rows)=>{const r=any(rows);return M(en+' '+r[0],id+' '+r[0],r[1],...shuffle([...new Set(rows.map(x=>x[1]))].filter(x=>x!==r[1])).slice(0,2))};
const dots=n=>any(['🍎','🐟','⭐','🎈','🐥','🍓','🌸','🐞']).repeat(n),clock=(h,half)=>String.fromCodePoint((half?0x1F55C:0x1F550)+h-1);
const DAY=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],ORD=['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th'];
const add=()=>{const a=R(3,12),b=R(1,8);return N(`Count on: ${a} + ${b}`,`Hitung maju: ${a} + ${b}`,a+b)};
const sub2=(en,id)=>{const a=R(8,20),b=R(1,7);return N(`${en} ${a} − ${b}`,`${id} ${a} − ${b}`,a-b)};
const MA={
'Numbers 0–20':{'Count, read, write':()=>{const n=R(0,20),d=dots(n);return N(`How many? ${d||'(empty)'}`,`Berapa? ${d||'(kosong)'}`,n)},'See without counting':()=>{const n=R(2,10);return N(`Quick look: ${'🖐️'.repeat(n/5|0)}${'☝️'.repeat(n%5)}`,'Lihat cepat, berapa jari?',n)},'Estimate':()=>{const e=any([5,10,20]),n=e+any([-1,0]);return M(`About how many? ${'⭐'.repeat(n)}`,`Kira-kira berapa? ${'⭐'.repeat(n)}`,e,...[5,10,20].filter(x=>x!==e))}},
'Ordinal numbers':{'1st to 10th':()=>{const i=R(0,9),row=Array(10).fill('⚪');row[i]='🐱';return M(`Position from the left? ${row.join('')}`,`Urutan dari kiri? ${row.join('')}`,ORD[i],ORD[(i+1)%10],ORD[(i+9)%10])}},
'Number patterns':{'Count on and back':()=>{const d=any([1,2,10]),k=any([1,-1]),a=k>0?R(0,20):R(3*d,3*d+20),s=[0,1,2].map(i=>a+i*k*d);return N(`Next: ${s.join(', ')}, …`,`Lanjutkan: ${s.join(', ')}, …`,a+3*k*d)},'Odd and even':()=>{const n=R(1,20);return M(`Is ${n} odd or even?`,`${n} ganjil atau genap?`,n%2?'Odd':'Even',n%2?'Even':'Odd')}},
'More about 20':{'Split and group':()=>{const n=R(11,20),a=R(1,9);return N(`${n} = ${a} + ?`,`${n} = ${a} + ?`,n-a)},'Compare and order':()=>{const s=shuffle([...Array(21).keys()]).slice(0,3),big=any([0,1]);return M(`${big?'Biggest':'Smallest'}: ${s.join(', ')}`,`${big?'Terbesar':'Terkecil'}: ${s.join(', ')}`,(big?Math.max:Math.min)(...s),...s.filter(x=>x!==(big?Math.max:Math.min)(...s)))}},
'2D and 3D shapes':{'2D shapes':()=>pick('Name this:','Apa namanya:',[['🔺','triangle'],['🟦','square'],['⚫','circle'],['⭐','star'],['🔶','diamond'],['▬','rectangle']]),'3D shapes':()=>pick('Which solid is like','Bangun ruang mirip',[['⚽','sphere'],['🎲','cube'],['🥫','cylinder'],['📦','cuboid'],['🍦','cone']]),'Compare 2D and 3D':()=>pick('2D or 3D?','2D atau 3D?',[['square','2D'],['circle','2D'],['cube','3D'],['sphere','3D'],['triangle','2D'],['cylinder','3D']]),'Shape patterns':()=>{const [a,b,c]=shuffle(['🔺','🟦','⚫']);return M(`Next: ${a}${b}${a}${b}${a}`,`Berikutnya: ${a}${b}${a}${b}${a}`,b,a,c)}},
'Position and movement':{'Rotate shapes':()=>{const d=['⬆️','➡️','⬇️','⬅️'],i=R(0,3),k=R(1,3);return M(`Turn ${d[i]} ${k} quarter turn(s) clockwise`,`Putar ${d[i]} ${k} kali seperempat searah jarum jam`,d[(i+k)%4],d[(i+k+1)%4],d[(i+k+2)%4])},'Position and direction':()=>{const [a,b,c]=shuffle(['🐱','🐶','🐰']),left=any([0,1]);return M(`${a}${b}${c} What is ${left?'left':'right'} of ${b}?`,`${a}${b}${c} Apa di ${left?'kiri':'kanan'} ${b}?`,left?a:c,left?c:a,b)}},
'Make 10 and doubles':{'Pairs to 10':()=>{const a=R(0,10);return N(`${a} + ? = 10`,`${a} + ? = 10`,10-a)},'Doubles':()=>{const a=R(1,10);return N(`Double ${a}`,`Dua kali ${a}`,a*2)}},
'Addition to 20':{'Counting on':add,'Combining sets':()=>{const a=R(1,9),b=R(1,9);return N(`${'🍓'.repeat(a)} + ${'🍋'.repeat(b)}`,`${'🍓'.repeat(a)} + ${'🍋'.repeat(b)}`,a+b)},'Estimate and add':()=>{const a=any([4,9,11]),b=any([1,6,8]),e=Math.round((a+b)/5)*5;return M(`${a} + ${b} is closest to`,`${a} + ${b} paling dekat dengan`,e,e-5,e+5)}},
'Subtraction to 20':{'Counting back':()=>sub2('Count back:','Hitung mundur:'),'Taking away':()=>{const a=R(5,15),b=R(1,4);return N(`${a} 🍪, eat ${b}. Left?`,`${a} 🍪, dimakan ${b}. Sisa?`,a-b)},'Difference':()=>{const a=R(8,20),b=R(1,7);return N(`Difference between ${a} and ${b}`,`Selisih ${a} dan ${b}`,a-b)},'Estimate and subtract':()=>{const a=any([14,19,16]),b=any([4,9,6]),e=Math.round((a-b)/5)*5;return M(`${a} − ${b} is closest to`,`${a} − ${b} paling dekat dengan`,e,e+5,e+10)}},
'Money':{'Coins and notes':()=>pick('Coin or note?','Koin atau uang kertas?',[['🪙 1','Coin'],['🪙 5','Coin'],['🪙 10','Coin'],['💵 10','Note'],['💵 20','Note'],['💵 50','Note']]),'Count coins':()=>{const a=any([1,2,5,10]),b=any([1,2,5,10]);return N(`🪙${a} + 🪙${b} = ? cents`,`🪙${a} + 🪙${b} = ? sen`,a+b)}},
'Measures':{'Length':()=>pick('Which is longer:','Mana lebih panjang:',[['bus or car?','bus'],['ruler or eraser?','ruler'],['snake or ant?','snake'],['bed or shoe?','bed'],['train or bike?','train']]),'Mass':()=>pick('Which is heavier:','Mana lebih berat:',[['elephant or cat?','elephant'],['brick or feather?','brick'],['melon or grape?','melon'],['car or ball?','car'],['book or leaf?','book']]),'Capacity':()=>pick('Which holds more:','Mana menampung lebih banyak:',[['bucket or cup?','bucket'],['bathtub or bottle?','bathtub'],['jug or spoon?','jug'],['pool or sink?','pool'],['pot or thimble?','pot']]),'Scales':()=>pick('Which tool measures','Alat untuk mengukur',[['length?','ruler'],['mass?','weighing scale'],['temperature?','thermometer'],['liquid?','measuring jug'],['time?','clock']])},
'Handling information':{'Lists and tables':()=>{const a=R(1,9),b=R(1,9);return N(`Table: 🍎 ${a}, 🍌 ${b}. Total?`,`Tabel: 🍎 ${a}, 🍌 ${b}. Jumlah?`,a+b)},'Carroll and Venn':()=>pick('Sort into “red” and “fruit”:','Kelompokkan “merah” dan “buah”:',[['🍎','both'],['🍌','fruit only'],['🚒','red only'],['⚽','neither'],['🍓','both']]),'Pictograms and graphs':()=>{const a=R(4,9),b=R(1,3);return N(`🐱 ${'🟩'.repeat(a)} 🐶 ${'🟦'.repeat(b)} How many more 🐱?`,'Berapa lebih banyak 🐱?',a-b)}},
'Halves':{'Equal parts':()=>{const a=R(1,5),eq=any([0,1]);return M(`Parts of ${a} and ${eq?a:a+2}: equal?`,`Bagian ${a} dan ${eq?a:a+2}: sama besar?`,eq?'Equal':'Unequal',eq?'Unequal':'Equal')},'Half of a set':()=>{const n=R(1,10);return N(`Half of ${n*2}`,`Setengah dari ${n*2}`,n)},'Make wholes':()=>{const n=R(1,9);return N(`${n*2} halves make how many wholes?`,`${n*2} setengah menjadi berapa utuh?`,n)}},
'Time':{'Time words':()=>pick('When?','Kapan?',[['eat breakfast','morning'],['see the stars','night'],['eat lunch','midday'],['wake up','morning'],['go to sleep','night'],['the sun is highest','midday']]),'Days and months':()=>{if(R(0,1)){const i=R(0,6);return M(`Day after ${DAY[i]}`,`Hari setelah ${DAY[i]}`,DAY[(i+1)%7],DAY[(i+6)%7],DAY[(i+2)%7])}return pick('Month after','Bulan setelah',[['January','February'],['April','May'],['July','August'],['October','November']])},'Hour and half hour':()=>{const h=R(1,12),half=R(0,1),f=(x,y)=>y?`${x}:30`:`${x}:00`;return M(`What time? ${clock(h,half)}`,`Pukul berapa? ${clock(h,half)}`,f(h,half),f(h%12+1,half),f(h,!half))}}
};
// Bank kata dan fakta menjadi pilihan ganda, benar/salah, dan soal menyimak.
const TF=['True|Benar','False|Salah'];
const words=list=>list.flatMap(([e,w,i])=>{const others=shuffle(list.filter(x=>x[1]!==w)),yes=R(0,1);return[
{q:`${e} is…?|${e} adalah…?`,a:same(w),o:[w,others[0][1],others[1][1]].map(same),tr:i,sq:'What is this?|Ini apa?'},
{q:'🔊 Listen, pick the picture|🔊 Dengar, pilih gambarnya',say:same(w),sq:'Listen and tap the picture|Dengar lalu pilih gambar',a:same(e),o:[e,others[0][0],others[1][0]].map(same),tr:i},
...(/^[a-z]+$/i.test(w)?[{q:`${e} _${w.slice(1)} ?|${e} _${w.slice(1)} ?`,sq:'Which letter is missing?|Huruf apa yang hilang?',a:same(w[0]),o:[w[0],...shuffle([...'abcdfghmprst'].filter(c=>c!==w[0].toLowerCase())).slice(0,2)].map(same),tr:`${w} = ${i}`}]:[]),
{q:`${e} = “${yes?w:others[0][1]}”?|${e} = “${yes?w:others[0][1]}”?`,a:TF[yes?0:1],o:TF,tr:i,sq:`Is this “${yes?w:others[0][1]}”?|Apakah ini “${yes?w:others[0][1]}”?`}]});
const facts=list=>list.flatMap(([q,qi,a,ai])=>{const others=shuffle(list.filter(x=>x[2]!==a)),yes=R(0,1),s=yes?[a,ai]:others[0].slice(2);return[
{q:q+'|'+qi,a:a+'|'+ai,o:[[a,ai],others[0].slice(2),others[1].slice(2)].map(x=>x.join('|'))},
{q:`${q} → ${s[0]}|${qi} → ${s[1]}`,a:TF[yes?0:1],o:TF,sq:`${q} ${s[0]}. True or false?|${qi} ${s[1]}. Benar atau salah?`}]});
const AR={'English|Bahasa Inggris':{},'Math|Matematika':{},'Science|Sains':{}};
const DATA={};
for(const[key,text,split,make] of[['English|Bahasa Inggris',EN+'\n'+EN2,s=>s.split(',').map(x=>x.split(':')),words],['Science|Sains',SC+'\n'+SC2,s=>s.split('~').map(x=>x.split(';')),facts]]){
 const all={};for(const line of text.split('\n')){const [u,s,d]=line.split('>'),k=u+'>'+s;(all[k]??=[]).push(...split(d));DATA[s]=all[k];(AR[key][u]??={})[s]=()=>make(all[k])}}
for(const u in MA){AR['Math|Matematika'][u]={};for(const s in MA[u])AR['Math|Matematika'][u][s]=()=>Array.from({length:30},MA[u][s])}
const MEM=()=>PID==='p1'?'mce_s1_quizmem':'mce_s1_quizmem_'+PID;
const mem=()=>{try{return JSON.parse(localStorage.getItem(MEM()))||{}}catch{return{}}};
const keep=m=>{try{localStorage.setItem(MEM(),JSON.stringify(m))}catch{}};
const key=x=>x.q+(x.say||'')+(x.q.includes('🔊')?x.a:'');
function round(id,gens){
 if(LV==='hard'&&typeof UNITS!=='undefined'&&UNITS[id.split(': ')[0]])gens=Object.values(UNITS[id.split(': ')[0]]);
 const m=mem()[id]||{seen:{},miss:[],c:0},pool=new Map(gens.flatMap(g=>g()).map(x=>[key(x),x]));
 const missed=shuffle(m.miss.filter(x=>!x.due||x.due<=Date.now())).slice(0,3);missed.forEach(x=>pool.delete(key(x)));
 const fresh=shuffle([...pool.values()]).sort((a,b)=>(m.seen[key(a)]||0)-(m.seen[key(b)]||0)).slice(0,{easy:6,normal:10,hard:15}[LV]-missed.length);
 go('aq',{id,gens,qs:shuffle([...missed,...fresh]),n:0,score:0,pick:null,last:-1,again:{},len:missed.length+fresh.length});
}
function answer(v,x,o){
 v.pick=o;const ok=o===x.a,all=mem(),m=all[x._id||v.id]||={seen:{},miss:[],c:0},k=key(x),prev=m.miss.find(y=>key(y)===k),late=v.n>=v.len,DAY=864e5;
 m.seen[k]=++m.c;m.miss=m.miss.filter(y=>key(y)!==k);
 if(late&&prev)m.miss.push(prev);else if(ok&&prev){const b=(prev.box||0)+1;if(b<3)m.miss.push({...prev,box:b,due:Date.now()+[1,3,7][b]*DAY})}
 if(!ok){if(!late)m.miss=[...m.miss,{...x,box:0,due:Date.now()+DAY}].slice(-30);v.wait=true;setTimeout(()=>{v.wait=false;if(view===v)render()},2500)}
 const old=Object.entries(m.seen).sort((a,b)=>b[1]-a[1]).slice(0,200);m.seen=Object.fromEntries(old);keep(all);
 if(v.n<v.len){if(ok)v.score++;else if(!v.again[k]){v.again[k]=1;v.qs.push(x)}}
 say(ok?'Great job!|Hebat!':'Let’s learn it.|Ayo pelajari.');render();
}
P.arena=()=>{const s=view.s;return`<h1>🎯 ${t('Lessons and quizzes|Materi dan Kuis')}</h1><div class="row">${Object.keys(AR).map(k=>btn(t(k),()=>{view.s=k;render()},s===k?'on':'')).join('')}</div>`+(s?Object.entries(AR[s]).map(([u,subs])=>`<div class="card"><h2>${u}</h2><div class="row">${Object.entries(subs).map(([n,g])=>btn('📖 '+n,()=>go('lesson',{s,u,name:n}))).join('')}${btn('🔀 '+t('Mixed|Campuran'),()=>round(`${u}: mixed`,Object.values(subs)),'on')}</div></div>`).join(''):'')};
P.aq=()=>{const v=view,x=v.qs[v.n],total=v.len;
 if(!x){if(!v.saved){v.stars=log(v.id,'quiz',v.score,total);v.saved=true}return`<div class="card"><h2>${'⭐'.repeat(v.stars)}</h2><p>${esc(v.id)}<br>${v.score}/${total}</p></div><div class="row">${btn(t('Play again|Main lagi'),()=>round(v.id,v.gens),'on')}${btn(t('Choose another|Pilih lainnya'),()=>go('arena'))}</div>`}
 if(v.shown!==v.n){v.shown=v.n;const others=shuffle(x.o.filter(o=>o!==x.a)).slice(0,LV==='easy'?1:9);if(x.o!==TF){const at=shuffle([...others.keys(),others.length]).find(i=>i!==v.last);others.splice(at,0,x.a);v.opts=others;v.last=at}else v.opts=TF}
 const done=v.pick!==null;
 return`<p>${v.n+1} / ${v.qs.length}${v.n>=v.len?' · '+t('Try again|Ulangi'):''}</p><div class="card"><h2>${esc(t(x.q))}</h2>${x.say?btn('🔊 '+t('Play|Putar'),()=>say(x.say)):''}</div><div class="grid">${v.opts.map(o=>btn((done&&o===x.a?'✅ ':'')+esc(t(o)),()=>answer(v,x,o),done?(o===x.a?'ok':v.pick===o?'no':''):'',done)).join('')}</div>${done?`<p>${x.tr?esc(x.tr):''}</p>${btn(t(v.wait?'Look at the answer…|Lihat jawabannya…':'Next|Lanjut'),()=>{v.n++;v.pick=null;render()},'on',v.wait)}`:''}`};

const LES=Object.fromEntries(`My school~This is my school. I learn here.~Ini sekolahku. Aku belajar di sini.
My friends~My friends and I share and play.~Aku dan teman berbagi dan bermain.
My classroom~There is a chair in my classroom.~Ada kursi di kelasku.
My family~This is my family. I love them.~Ini keluargaku. Aku menyayangi mereka.
My home~My home has many rooms.~Rumahku punya banyak ruangan.
Pets~I feed my pet and give it water.~Aku memberi hewan peliharaan makan dan minum.
Things I like doing~Say: I like painting.~Ucapkan: I like painting (aku suka melukis).
Places I like going~Say: I like going to the park.~Ucapkan: aku suka pergi ke taman.
Foods I like~Say: I like apples.~Ucapkan: I like apples (aku suka apel).
How I can move~Say: I can run.~Ucapkan: I can run (aku bisa berlari).
Move it~Listen, then do: clap your hands!~Dengar lalu lakukan: tepuk tangan!
It’s fun to move~Moving is fun and keeps us healthy.~Bergerak itu seru dan menyehatkan.
Numbers~Count: one, two, three, four, five.~Hitung dalam bahasa Inggris: one sampai five.
Numbers to twenty~Numbers 13 to 19 end in “teen”.~Angka 13 sampai 19 berakhiran “teen”.
Colours~Say: The ball is red.~Ucapkan: The ball is red (bolanya merah).
My day~In the morning I wake up. At night I sleep.~Pagi aku bangun. Malam aku tidur.
My week~A week has seven days.~Seminggu ada tujuh hari.
Watching the clock~The short hand shows the hour.~Jarum pendek menunjukkan jam.
The seasons~Some places have four seasons.~Sebagian tempat punya empat musim.
Clothes~We wear a coat when it is cold.~Kita memakai mantel saat dingin.
Animals and seasons~Animals change what they do as seasons change.~Perilaku hewan berubah mengikuti musim.
Farm animals~Farm animals live on a farm.~Hewan ternak tinggal di peternakan.
Wild animals~Wild animals find their own food.~Hewan liar mencari makan sendiri.
Creepy crawlies~These are small animals that creep or fly.~Ini hewan kecil yang merayap atau terbang.
Birthdays~Say: Happy birthday!~Ucapkan: Happy birthday (selamat ulang tahun)!
Eating out~Say: Can I have juice, please?~Ucapkan untuk meminta jus dengan sopan.
Holidays~On holiday we rest and visit places.~Saat liburan kita beristirahat dan berkunjung.
Body parts~Bones support us, and skin covers us.~Tulang menopang, dan kulit menutupi tubuh.
Five senses~We see, hear, smell, taste and touch.~Kita melihat, mendengar, mencium, mengecap, meraba.
Alike and different~People are alike in some ways and different in others.~Manusia punya persamaan dan perbedaan.
Alive or never alive~Living things grow and need food. A stone was never alive.~Makhluk hidup tumbuh dan butuh makan. Batu tak pernah hidup.
Needs of animals~Animals need food, water, air and shelter.~Hewan butuh makanan, air, udara, dan tempat berlindung.
Plant parts~Roots, stem, leaves and flowers each have a job.~Akar, batang, daun, dan bunga punya tugas.
What plants need~Plants need water, light, air and warmth.~Tumbuhan butuh air, cahaya, udara, dan kehangatan.
Objects and materials~An object is a thing. A material is what it is made of.~Benda adalah barangnya. Bahan adalah pembuatnya.
Changing materials~We can squash, bend, twist and stretch some materials.~Sebagian bahan bisa dipencet, dibengkokkan, dipilin, diregangkan.
Moving objects~Things can roll, slide, spin or swing.~Benda bisa menggelinding, meluncur, berputar, atau berayun.
Floating and sinking~Some objects float and some sink. Predict, then test.~Ada yang mengapung, ada yang tenggelam. Tebak lalu uji.
Sources~Sounds come from things that vibrate.~Bunyi berasal dari benda yang bergetar.
Travelling sound~Sound gets quieter as we move away.~Bunyi makin pelan saat kita menjauh.
Electricity around us~Many things use electricity. Never touch sockets.~Banyak benda memakai listrik. Jangan sentuh stopkontak.
What magnets do~Magnets attract some metals, such as iron.~Magnet menarik sebagian logam, misalnya besi.
Earth~Earth has land and water. Land has rock and soil.~Bumi punya daratan dan air. Daratan berisi batu dan tanah.
Sun~The Sun is a star. Never look straight at it.~Matahari adalah bintang. Jangan menatapnya langsung.
Count, read, write~Touch each object once as you count. Then write the number.~Sentuh tiap benda sekali saat menghitung, lalu tulis angkanya.
See without counting~A full hand is 5. See it without counting.~Satu tangan penuh adalah 5, tanpa perlu dihitung.
Estimate~Estimate means a sensible guess. Then count to check.~Perkirakan dulu, lalu hitung untuk memeriksa.
1st to 10th~1st, 2nd, 3rd, then 4th to 10th show position.~Angka urutan menunjukkan posisi: ke-1 sampai ke-10.
Count on and back~Count in 1s, 2s or 10s, forwards or back.~Hitung loncat 1, 2, atau 10, maju atau mundur.
Odd and even~Even numbers make pairs. Odd numbers have one left.~Genap bisa berpasangan. Ganjil bersisa satu.
Split and group~14 is one ten and four ones.~14 adalah satu puluhan dan empat satuan.
Compare and order~A bigger number is further along the number line.~Bilangan lebih besar berada lebih jauh di garis bilangan.
2D shapes~2D shapes are flat: circle, square, triangle.~Bangun datar: lingkaran, persegi, segitiga.
3D shapes~3D shapes are solid: cube, sphere, cylinder.~Bangun ruang: kubus, bola, tabung.
Compare 2D and 3D~A square is flat. A cube has square faces.~Persegi itu datar. Kubus punya sisi berbentuk persegi.
Shape patterns~A pattern repeats. Find the part that repeats.~Pola berulang. Cari bagian yang diulang.
Rotate shapes~A quarter turn clockwise moves up to right.~Seperempat putaran searah jarum jam: atas menjadi kanan.
Position and direction~Use left, right, above, below, between.~Gunakan kiri, kanan, atas, bawah, di antara.
Pairs to 10~Pairs make 10: 6 and 4, 7 and 3.~Pasangan 10: 6 dan 4, 7 dan 3.
Doubles~Double means the same number twice.~Dua kali berarti bilangan yang sama dijumlahkan.
Counting on~Start at the bigger number and count on.~Mulai dari bilangan besar lalu hitung maju.
Combining sets~Put two sets together and find the total.~Gabungkan dua kelompok lalu cari jumlahnya.
Estimate and add~Guess first, then add to check.~Perkirakan dulu, lalu jumlahkan.
Counting back~Start at the big number and count back.~Mulai dari bilangan besar lalu hitung mundur.
Taking away~Take some away. Count what is left.~Ambil sebagian, hitung sisanya.
Difference~The difference is how far apart two numbers are.~Selisih adalah jarak antara dua bilangan.
Estimate and subtract~Guess first, then subtract to check.~Perkirakan dulu, lalu kurangkan.
Coins and notes~Coins are metal. Notes are paper money.~Koin dari logam. Uang kertas berupa lembaran.
Count coins~Add the values, not the number of coins.~Jumlahkan nilainya, bukan banyak koinnya.
Length~Line up the ends to compare length.~Sejajarkan ujungnya untuk membandingkan panjang.
Mass~On a balance, the heavier side goes down.~Di neraca, sisi lebih berat turun.
Capacity~Capacity is how much a container holds.~Kapasitas adalah banyaknya isi wadah.
Scales~Rulers, scales, jugs and thermometers measure.~Penggaris, timbangan, gelas ukur, termometer untuk mengukur.
Lists and tables~Lists and tables keep information tidy.~Daftar dan tabel merapikan informasi.
Carroll and Venn~Sort by rules. The Venn overlap fits both.~Kelompokkan. Irisan diagram Venn memenuhi keduanya.
Pictograms and graphs~Pictures or blocks show how many.~Gambar atau balok menunjukkan banyaknya.
Equal parts~Halves are two equal parts.~Setengah adalah dua bagian sama besar.
Half of a set~Share into two equal groups.~Bagi menjadi dua kelompok sama banyak.
Make wholes~Two halves make one whole.~Dua setengah menjadi satu utuh.
Time words~Morning, afternoon, night, before and after.~Pagi, siang, malam, sebelum, dan sesudah.
Days and months~There are 7 days and 12 months.~Ada 7 hari dan 12 bulan.
Hour and half hour~Long hand at 12 is o’clock, at 6 is half past.~Jarum panjang di 12 tepat, di 6 lewat setengah.`.split('\n').map(l=>{const [n,e,i]=l.split('~');return[n,e+'|'+i]}));
P.lesson=()=>{const v=view,{s,u,name}=v,g=AR[s][u][name],text=LES[name],d=DATA[name];let body;
 if(!d){v.ex||=g()[0];body=`<div class="card"><h2>${t('Try an example|Coba contoh')}</h2><p>${esc(t(v.ex.q))}</p>${v.show?`<p><b>✅ ${esc(t(v.ex.a))}</b></p>`:btn(t('Show answer|Lihat jawaban'),()=>{v.show=true;render()})} ${btn(t('New example|Contoh baru'),()=>{v.ex=null;v.show=false;render()})}</div>`}
 else if(s.startsWith('English'))body=`<p>${t('Tap a card to hear the word.|Ketuk kartu untuk mendengar kata.')}</p><div class="grid">${d.map(([e,w,i])=>btn(`<span class="big">${e}</span>${esc(t(w+'|'+i))}`,()=>say(w+'|'+i),'tile')).join('')}</div>`;
 else body=`<p>${t('Tap a card to see the answer.|Ketuk kartu untuk melihat jawaban.')}</p>${d.map(([q,qi,a,ai],k)=>`<p>${btn(esc(t(q+'|'+qi))+(v.open===k?`<br>✅ ${esc(t(a+'|'+ai))}`:''),()=>{v.open=k;say(a+'|'+ai);render()})}</p>`).join('')}`;
 return`<h1>${esc(name)}</h1><div class="card">${esc(t(text))}<br>${btn('🔊 '+t('Listen|Dengar'),()=>say(text))}</div>${body}<div class="row">${btn('📝 '+t('Start quiz|Mulai kuis'),()=>round(`${u}: ${name}`,[g]),'on')}${btn(t('I have read this|Sudah kubaca'),()=>{log(`${u}: ${name}`,'lesson',0,0);go('arena',{s})})}${btn(t('Back|Kembali'),()=>go('arena',{s}))}</div>`};
const missing=Object.values(AR).flatMap(x=>Object.values(x).flatMap(Object.keys)).filter(n=>!LES[n]);
if(missing.length)console.warn('Materi belum ada:',missing);
