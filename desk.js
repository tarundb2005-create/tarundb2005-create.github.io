const $=s=>document.querySelector(s),motion=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;
function theme(dark){root.classList.toggle('dark',dark);$('#theme').setAttribute('aria-pressed',dark);$('#theme path').setAttribute('d',dark?'M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zm10 0h2v2h-2zM2 12h2v2H2zm10 0h2v2h-2zM6 4h4v2h2v4h-2v2H6v-2H4V6h2z':'M6 0h4v2H8v4h2v2h2v2h4v2h-2v2h-2v2H4v-2H2v-2H0V4h2V2h4z')}
try{theme(localStorage.tarunTheme==='dark')}catch{}
$('#theme').onclick=()=>{theme(!root.classList.contains('dark'));try{localStorage.tarunTheme=root.classList.contains('dark')?'dark':'light'}catch{}};
function clock(){$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST'}clock();setInterval(clock,15000);
let roles=['SOFTWARE DEVELOPER','AI & DATA SCIENCE','OPEN SOURCE DEV'],i=0,j=roles[0].length,dir=-1;
function type(){if(motion.matches){$('#role').textContent=roles[0];return}j+=dir;$('#role').textContent=roles[i].slice(0,j);let wait=dir<0?36:85;if(j===0){i=(i+1)%roles.length;dir=1;wait=250}else if(j===roles[i].length){dir=-1;wait=3000}setTimeout(type,wait)}setTimeout(type,3800);
const ctx=$('canvas').getContext('2d'),k='#15292f',w='#fff9dd',mid='#c2d0b9',dim='#77948c',dk='#38545a',mint='#39e8b9',deep='#078a78',amber='#ffab54',brown='#c66036';
function r(x,y,a,b,c=k){ctx.fillStyle=c;ctx.fillRect(x,y,a,b)}
function box(x,y,a,b,c,d=2){r(x+d,y,a-2*d,b);r(x,y+d,a,b-2*d);r(x+d,y+d,a-2*d,b-2*d,c)}
function star(x,y,c){r(x-1,y-4,2,10,c);r(x-5,y,10,2,c);r(x-2,y-1,4,4,c)}
function draw(t){
ctx.clearRect(0,0,160,132);
let blink=t%38===0,breath=t%26<12?1:0;
r(11,110,138,3,dim);r(19,113,122,2,mid);r(40,115,83,3,mid);r(55,118,46,2,mid);
star(23,42,mint);star(131,28,amber);star(140,58,deep);r(34,25,3,3,deep);r(147,40,2,2,amber);r(12,57,2,2,amber);if(t%16<9)star(50,14,amber);
r(20,102,121,2);r(6,103,10,1);r(144,103,10,1);
// Cable, case, bezel and cooling vents
r(114,92,14,2);r(126,94,2,12);r(114,105,13,2);
box(39,33,83,71,dim);r(44,33,72,2);r(116,35,4,2);r(111,36,4,65,mid);r(116,40,3,50,dim);for(let y=49;y<72;y+=4)r(114,y,5,2,dk);
box(36,33,77,70,mid);r(40,35,69,2,w);r(38,37,71,60,w);r(40,97,66,2,mid);r(38,94,2,5,mid);r(109,37,2,61,dim);
box(43,40,62,44,dim);r(47,42,54,2,dk);r(45,44,2,36,dk);box(47,44,54,36,'#123d40');r(51,46,46,2,'#24605c');r(49,48,2,28,'#24605c');
for(let y=51;y<78;y+=3)r(51,y,47,1,'#164547');
r(53,49,8,1,'#59968a');r(52,50,2,3,'#59968a');
for(let x of [62,82]){r(x,blink?61:55,4,blink?2:8,mint);r(x-4,65,5,2,'#ee9073')}
r(69,65,2,3,mint);r(77,65,2,3,mint);r(71,68,6,2,mint);
for(let x=44;x<61;x+=4)r(x,89,2,6,dk);
r(76,89,27,4);r(79,89,21,1,dim);r(96,94,7,2,deep);r(66,90,4,3,t%12<9?mint:deep);
r(43,103,63,2);
// Cat
ctx.save();ctx.translate(0,breath);
box(66,20,39,14,amber);r(73,18,27,4);r(76,16,20,3);r(74,20,26,8,amber);r(77,18,18,4,amber);for(let x of [81,87,93])r(x,18,3,5,brown);
r(98,22,6,9,brown);r(85,29,15,3,brown);
box(55,19,26,15,amber);for(let x of [55,73]){r(x,14,4,9);r(x+4,16,2,5);r(x+6,18,2,4);r(x+2,17,2,5,amber);r(x+2,20,6,3,amber)}r(76,13,4,9);r(78,15,2,6);r(76,16,2,5,amber);
r(59,21,18,6,amber);r(64,21,2,3,brown);r(69,21,2,3,brown);
r(59,26,5,1);r(71,26,5,1);r(65,28,5,3,w);r(66,27,3,2,brown);
box(54,30,11,6,w);box(71,30,11,6,w);
box(100,24,10,12,amber);r(102,26,6,7,amber);r(102,30,6,2,brown);box(105,32,8,11,amber);r(105,30,3,5,amber);r(107,37,4,2,brown);r(107,40,4,2,w);ctx.restore();
let z=t%20<10?0:-2;r(47,18+z,6,1,deep);r(51,19+z,2,1,deep);r(49,20+z,2,1,deep);r(47,21+z,6,1,deep);
// Plant
r(23,73,2,14);for(let [x,y,d] of [[23,63,0],[11,71,1],[27,68,1],[16,64,0]]){box(x,y,8,10,deep);r(x+2,y+2,3,4,mint);r(x+3,y+9,3,3);r(x+4,y+11,2,3);if(d)r(x+5,y+11,3,2)}
r(18,82,11,3);box(14,86,19,17,brown);r(16,90,12,9,amber);box(12,84,23,7,amber);r(15,86,12,1,w);
// Mug
box(140,86,11,12,mid);r(143,89,5,6);box(125,83,19,20,mid);r(127,85,12,14,w);r(128,85,13,2,brown);r(132,92,3,4,deep);r(130,91,7,3,deep);
for(let x of [130,136])for(let y=0;y<10;y++)r(x+Math.round(Math.sin((y+t)/2)),79-y,2,1,dim);
// Keyboard and mouse
box(35,108,69,10,dim);box(38,104,63,10,w);r(37,110,65,4,w);for(let y=106;y<=110;y+=4)for(let x=41;x<98;x+=5)r(x,y,4,2,dk);
r(55,110,24,2,dim);r(91,110,7,2,deep);box(112,104,13,12,mid);r(114,106,7,6,w);r(118,105,1,5);
}
draw(4);if(!motion.matches)setInterval(()=>{if(!document.hidden)draw(Math.floor(performance.now()/120))},120);
