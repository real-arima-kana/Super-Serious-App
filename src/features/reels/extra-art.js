// Original local vector assets, also rasterized into opaque PNG cutouts on demand.
const shapes={
 banana:'<path d="M23 32Q37 112 113 97q15-5 25-18-11 38-49 44Q29 129 18 52Z" fill="#efc840" stroke="#a47b26" stroke-width="3"/><path d="m22 34-5-9 9-5 7 15m103 46 10-7 2 8-11 7" fill="#766140"/><path d="M31 54q15 58 81 52" fill="none" stroke="#ffe68b" stroke-width="5"/>',
 mug:'<path d="M107 48q44-9 39 28-3 24-37 24" fill="none" stroke="#758d9b" stroke-width="14"/><path d="M30 40h82v79q-40 16-82 0Z" fill="#98b0ba" stroke="#627b87" stroke-width="3"/><ellipse cx="71" cy="40" rx="41" ry="12" fill="#e0e2d6" stroke="#627b87" stroke-width="3"/><ellipse cx="71" cy="41" rx="34" ry="7" fill="#74604b"/>',
 brick:'<path d="m20 52 94-18 30 28-95 20Z" fill="#c17a60"/><path d="m20 52 29 30v47l-29-30Z" fill="#8f5140"/><path d="m49 82 95-20v46l-95 21Z" fill="#ad654d"/><path d="m62 89 9-2m22 3 12-2m10 15 14-4m-70 17 16-4" stroke="#794a39" opacity=".5"/>',
 remote:'<g transform="rotate(17 80 80)"><rect x="51" y="10" width="58" height="140" rx="10" fill="#33373b" stroke="#17191b" stroke-width="3"/><circle cx="66" cy="28" r="6" fill="#bb5a4b"/><circle cx="80" cy="58" r="16" fill="#777c7c"/><circle cx="80" cy="58" r="8" fill="#34383a"/>'+Array.from({length:12},(_,i)=>'<rect x="'+(61+i%3*14)+'" y="'+(82+Math.floor(i/3)*14)+'" width="10" height="9" rx="2" fill="#8f9190"/>').join('')+'</g>',
 toothbrush:'<g transform="rotate(27 80 80)"><rect x="73" y="46" width="14" height="106" rx="7" fill="#368fa3"/><rect x="68" y="7" width="24" height="48" rx="10" fill="#478ca2"/>'+Array.from({length:7},(_,i)=>'<path d="M91 '+(13+i*5)+'h14" stroke="#e5e5da" stroke-width="4"/>').join('')+'<path d="M80 65v65" stroke="#a7cfdb" stroke-width="5" stroke-linecap="round"/></g>',
 envelope:'<rect x="16" y="43" width="128" height="82" rx="2" fill="#e6d9bc" stroke="#ab9e86" stroke-width="2"/><path d="m16 44 64 46 64-46M16 125l45-47m83 47L99 78" fill="none" stroke="#b5a68c" stroke-width="2"/><rect x="116" y="49" width="18" height="20" fill="#a5b5a4"/>',
 onion:'<path d="M80 22q-6 14-28 25C-3 91 30 139 80 139s83-48 28-92Q86 36 80 22Z" fill="#b88045" stroke="#795238" stroke-width="2"/><path d="M80 25Q25 99 65 133M80 25q55 74 15 108M80 25v110" stroke="#e0b77a" stroke-width="3" fill="none"/><path d="m80 26-7-18m7 18 7-15" stroke="#92795c" stroke-width="4"/>',
 boot:'<path d="M39 18h52l8 75 38 14q15 6 11 29H21v-22l13-20Z" fill="#5f5145" stroke="#332d29" stroke-width="3"/><path d="M22 127h126v14H22Z" fill="#33312e"/><path d="m46 38 39 1m-36 14 37 1m-35 14 38 1" stroke="#bba894" stroke-width="4"/>',
 tape:'<ellipse cx="80" cy="85" rx="64" ry="48" fill="#aa8d55"/><ellipse cx="80" cy="74" rx="64" ry="48" fill="#d8b974" stroke="#a98e5f" stroke-width="3"/><ellipse cx="80" cy="74" rx="36" ry="28" fill="#7c705a"/><ellipse cx="80" cy="70" rx="30" ry="23" fill="#eee1c4"/><path d="m135 87 13 30-33 10" fill="#d9bb7a" opacity=".8"/>',
 plug:'<path d="M78 113q0 37 40 37" stroke="#353738" stroke-width="9" fill="none"/><rect x="44" y="52" width="74" height="66" rx="12" fill="#deded3" stroke="#777a75" stroke-width="3"/><path d="M60 53V25m40 28V25M80 53V15" stroke="#a9a394" stroke-width="9"/><path d="M58 69h44" stroke="#b7b7ac" stroke-width="3"/>',
 sponge:'<path d="m18 60 97-19 29 27-98 19Z" fill="#c9b64b"/><path d="m18 60 28 27v33l-28-27Z" fill="#bca446"/><path d="m46 87 98-19v34l-98 18Z" fill="#e5cf66"/><path d="m18 60 97-19 29 27-98 19Z" fill="#537449" stroke="#3e5737" stroke-width="3"/><path d="m27 70 8 3m16 26 3 4m23-4 5 3m24-14 5 2" stroke="#9e8c44" stroke-width="3"/>',
 book:'<path d="m24 30 95-11 19 17v109l-100 8-14-18Z" fill="#6b7789" stroke="#3f4857" stroke-width="3"/><path d="m38 42 100-6v100l-100 10Z" fill="#ede6ce"/><path d="m24 30 101-10v109l-101 9Z" fill="#8191a3"/><path d="m43 56 62-7m-62 18 50-5" stroke="#d7d0bc" stroke-width="3"/>',
 bottle:'<path d="M65 23h30v30q24 12 24 38v44q-39 16-78 0V91q0-26 24-38Z" fill="#b6d6dc" fill-opacity=".85" stroke="#6d999c" stroke-width="3"/><rect x="62" y="12" width="36" height="16" rx="3" fill="#547c9d"/><path d="M43 86h74v32H43Z" fill="#e9eee5"/><path d="M56 98h48m-48 8h32" stroke="#78a0a0" stroke-width="3"/>',
 key:'<g transform="rotate(-33 80 80)"><circle cx="80" cy="40" r="27" fill="#c3aa64" stroke="#8b7646" stroke-width="3"/><circle cx="80" cy="40" r="12" fill="#716d61"/><path d="M73 64h14v76H73l-10-10v-12h10v-12H60V94h13Z" fill="#bba05b" stroke="#8b7646" stroke-width="2"/></g>',
 potato:'<path d="M23 68Q29 30 71 27q59-9 73 48 10 42-23 57H50Q5 115 23 68Z" fill="#b29365" stroke="#806747" stroke-width="3"/><path d="M44 53l5 5m48-10 5 2m14 45-4 5m-62 11 6 3m26-33 6-3" stroke="#826b47" stroke-width="4" stroke-linecap="round"/>',
 hanger:'<path d="M80 43V30q-1-15 14-15 15 0 15 14" fill="none" stroke="#777b7b" stroke-width="5" stroke-linecap="round"/><path d="m80 43-67 65q-5 7 4 10h126q9-3 4-10Z" fill="none" stroke="#ac8559" stroke-width="8" stroke-linejoin="round"/>',
 cone:'<path d="M56 14h47l35 116H21Z" fill="#e58931" stroke="#ac551d" stroke-width="3"/><path d="m43 58 72 0 9 27H35Z" fill="#eee8d5"/><rect x="12" y="125" width="136" height="18" rx="3" fill="#383c3c"/>',
 battery:'<g transform="rotate(25 80 80)"><rect x="55" y="19" width="50" height="125" rx="5" fill="#44494a"/><rect x="55" y="20" width="50" height="43" fill="#c48c56"/><rect x="68" y="10" width="24" height="11" rx="2" fill="#c8c6be"/><path d="M72 42h16m-8-8v16m-8 83h16" stroke="#f0ede2" stroke-width="4"/></g>',
 soap:'<rect x="18" y="44" width="124" height="76" rx="26" fill="#d5c6b8" stroke="#ad9c8c" stroke-width="3"/><rect x="41" y="62" width="78" height="40" rx="17" fill="none" stroke="#b9a89a" stroke-width="2"/><path d="M42 50q36-6 76 0" stroke="#eee4da" stroke-width="4" fill="none"/>',
 apple:'<path d="M80 42q-43-29-58 13-15 35 13 73 14 17 45 3 31 14 45-3 28-38 13-73-15-42-58-13Z" fill="#a94c3e" stroke="#82392f" stroke-width="3"/><path d="M80 45q-8-15 3-30" stroke="#64482f" stroke-width="5" fill="none"/><path d="M81 26q21-23 42-10-12 22-42 10" fill="#69834b"/><path d="M35 57q-10 12-5 28" fill="none" stroke="#df8572" stroke-width="6" stroke-linecap="round"/>',
 stapler:'<path d="M20 104h122v28H20Z" fill="#343e43"/><path d="M24 46h91q24 2 27 28l-10 16H24Z" fill="#7b939c" stroke="#485e67" stroke-width="3"/><path d="m24 90 102 4-102 10Z" fill="#c4c9c9"/>',
 bucket:'<path d="M30 48h100l-14 90H44Z" fill="#788e82" stroke="#4d665a" stroke-width="3"/><ellipse cx="80" cy="48" rx="50" ry="15" fill="#a5b8a9"/><ellipse cx="80" cy="48" rx="42" ry="10" fill="#415b4d"/><path d="M31 54q0-66 49-47 49-19 49 47" stroke="#a9ac9d" stroke-width="4" fill="none"/>',
 carrot:'<path d="M37 43q25-17 51 5l32 96Q70 114 37 43Z" fill="#db8a37" stroke="#b46628" stroke-width="3"/><path d="m42 44-15-30 24 18 4-28 12 30 20-22-5 33" fill="#66874b"/><path d="m52 63 17-7m-6 28 15-7m-4 25 12-6" stroke="#b66c2f" stroke-width="3"/>',
 comb:'<g transform="rotate(24 80 80)"><rect x="15" y="42" width="130" height="25" rx="7" fill="#8b674c"/>'+Array.from({length:18},(_,i)=>'<path d="M'+(19+i*7)+' 61v47" stroke="#8b674c" stroke-width="4" stroke-linecap="round"/>').join('')+'</g>',
 plate:'<ellipse cx="80" cy="80" rx="68" ry="54" fill="#e0ded3" stroke="#a4aaa4" stroke-width="3"/><ellipse cx="80" cy="80" rx="51" ry="39" fill="#f3f1e7" stroke="#c6c8bd" stroke-width="2"/>',
 stone:'<path d="M16 96 30 45 71 23l54 21 21 44-25 41-68 12Z" fill="#96958b" stroke="#73756c" stroke-width="3"/><path d="m30 45 42 27 53-28M72 72l49 57M72 72l-19 69" fill="none" stroke="#b5b5a9" stroke-width="3"/>',
 scissors:'<g transform="rotate(-16 80 80)"><path d="m50 104 53-91-18 76m25 16L54 13l17 76" fill="#c4c9c8" stroke="#747b7b" stroke-width="3"/><ellipse cx="46" cy="119" rx="25" ry="21" fill="#9f5249"/><ellipse cx="114" cy="119" rx="25" ry="21" fill="#9f5249"/><ellipse cx="46" cy="119" rx="14" ry="11" fill="#706b65"/><ellipse cx="114" cy="119" rx="14" ry="11" fill="#706b65"/><circle cx="80" cy="83" r="5" fill="#747b7b"/></g>',
 tin:'<rect x="35" y="28" width="90" height="106" fill="#b2bab6" stroke="#747e7b" stroke-width="3"/><rect x="35" y="49" width="90" height="64" fill="#d3b882"/><rect x="42" y="65" width="76" height="29" fill="#a77a55"/><ellipse cx="80" cy="28" rx="45" ry="13" fill="#d7d9cf" stroke="#747e7b" stroke-width="3"/><path d="M65 28q15-14 30 0-15 13-30 0" fill="none" stroke="#8a918e" stroke-width="3"/>',
 pear:'<path d="M80 25q-23 0-24 29C52 78 27 82 28 108q1 36 52 36t52-36C133 82 108 78 104 54q-1-29-24-29Z" fill="#a8b35e" stroke="#768644" stroke-width="3"/><path d="M80 27q-6-12 5-21" stroke="#73553a" stroke-width="5"/><path d="M62 65q-18 22-17 39" stroke="#d7d78e" stroke-width="6" fill="none"/>',
 chair:'<path d="M37 19h86v68H37Z" fill="#a07e59" stroke="#664d36" stroke-width="5"/><path d="M43 83h74l15 24H28Z" fill="#b18e64" stroke="#664d36" stroke-width="4"/><path d="m34 105-6 42m98-42 7 42M48 110v35m65-35v35" stroke="#664d36" stroke-width="8"/>',
 umbrella:'<path d="M10 76Q80-50 150 76q-15-12-30 0-20-12-40 0-20-12-40 0-15-12-30 0Z" fill="#78939d" stroke="#4e6974" stroke-width="3"/><path d="M80 16v118q0 20 19 11" stroke="#464b4d" stroke-width="5" fill="none"/><path d="M80 16Q38 48 40 76M80 16q42 32 40 60" fill="none" stroke="#567580" stroke-width="2"/>',
 box:'<path d="m20 57 94-19 26 29-94 19Z" fill="#bcac92"/><path d="m20 57 26 29v49l-26-29Z" fill="#8c806d"/><path d="m46 86 94-19v49l-94 19Z" fill="#a49681"/><path d="m20 51 94-19 29 29-96 22Z" fill="#d4c2a8" stroke="#827463" stroke-width="2"/>',
 ruler:'<g transform="rotate(-29 80 80)"><rect x="6" y="62" width="148" height="30" fill="#d8c38a" stroke="#947c50" stroke-width="2"/>'+Array.from({length:29},(_,i)=>'<path d="M'+(10+i*5)+' 63v'+(i%5===0?15:7)+'" stroke="#68593e"/>').join('')+'</g>',
 ball:'<circle cx="80" cy="80" r="58" fill="#c3baa1" stroke="#7c7566" stroke-width="3"/><path d="m80 40 25 18-10 30H65L55 58ZM65 88l-24 28m54-28 24 28M55 58l-31 4m81-4 31 4m-56-22V22" fill="#606b6d" stroke="#606b6d" stroke-width="3"/>',
 paper:'<path d="M32 13h91v134H32Z" fill="#eeeae0" stroke="#b9b9ae" stroke-width="2"/><path d="M46 35h61m-61 15h58m-58 15h61m-61 15h53m-53 15h61" stroke="#aaa9a1" stroke-width="2"/>',
 leaf:'<path d="M16 130Q10 32 139 19 130 139 16 130Z" fill="#8a9b54" stroke="#5f733f" stroke-width="3"/><path d="M11 147 125 31M47 108l-6-53m34 26 2-43m-2 43 48 12" stroke="#536c3c" stroke-width="3" fill="none"/>',
 coin:'<circle cx="80" cy="80" r="58" fill="#beaa78" stroke="#806f4f" stroke-width="4"/><circle cx="80" cy="80" r="48" fill="none" stroke="#e3d5a6" stroke-width="3"/><path d="M65 54h30L70 107" stroke="#8f7b53" stroke-width="10" fill="none"/>',
 sock:'<path d="M44 12h60v72l34 19q22 24-5 41H75L44 111Z" fill="#9aa7ab" stroke="#65777e" stroke-width="3"/><path d="M44 25h60M44 36h60" stroke="#d7dfdd" stroke-width="5"/><path d="m104 84-23 32 32 28" fill="#798b91"/>',
 doorstop:'<path d="m18 117 112-65 16 65Z" fill="#756c5d" stroke="#4d493f" stroke-width="3"/><path d="m18 117 128 0v13H18Z" fill="#4e4e49"/><path d="m49 104 66-39" stroke="#a49882" stroke-width="4"/>',
 toast:'<path d="M35 53Q12 23 49 14h62q37 9 14 39v78q-45 18-90 0Z" fill="#b9834e" stroke="#805134" stroke-width="4"/><path d="M43 57Q25 31 53 24h54q28 7 10 33v65q-37 13-74 0Z" fill="#dbb77b"/><path d="m58 72 4 3m38-15 4 2m-9 38 5 2" stroke="#bd945c" stroke-width="3"/>',
 brush:'<rect x="65" y="74" width="29" height="76" rx="13" fill="#a87c57"/><rect x="27" y="22" width="106" height="67" rx="12" fill="#ad8c67"/>'+Array.from({length:12},(_,i)=>'<path d="M'+(33+i*8)+' 29v36" stroke="#705e49" stroke-width="3"/>').join(''),
 tissue:'<path d="m15 51 41 11 42-25 45 20-17 72-47-14-45 17Z" fill="#f2efe5" stroke="#c3c3b7" stroke-width="2"/><path d="m56 62 23 53m19-78-19 78" stroke="#d1d2c8" stroke-width="2"/>',
 broom:'<path d="M80 8v91" stroke="#ac8967" stroke-width="10" stroke-linecap="round"/><path d="M59 86h42l36 61H23Z" fill="#c5ad79" stroke="#9c8459" stroke-width="3"/><path d="m64 98-17 45m34-45v45m15-45 17 45" stroke="#9c8459" stroke-width="3"/>',
 fan:'<circle cx="80" cy="62" r="55" fill="#d4d8d3" stroke="#747d7a" stroke-width="4"/><g fill="#7f9294"><path d="M80 61Q37 8 64 19t16 42"/><path d="M80 61q63-20 48 9T80 61"/><path d="M80 61q-20 63-40 41t40-41"/></g><circle cx="80" cy="62" r="9" fill="#4c5b5d"/><path d="M80 117v24m-35 4h70" stroke="#747d7a" stroke-width="8" stroke-linecap="round"/>',
 cushion:'<path d="M25 25q53 12 110 0-11 54 0 110-56-12-110 0 11-56 0-110Z" fill="#9f8e77" stroke="#756550" stroke-width="3"/><path d="M35 35q45 9 90 0-9 45 0 90-45-9-90 0 9-45 0-90Z" fill="#b3a28b"/>',
 clock:'<circle cx="80" cy="80" r="65" fill="#eee9db" stroke="#666c67" stroke-width="7"/>'+Array.from({length:12},(_,i)=>'<path d="M80 22v9" stroke="#535956" stroke-width="3" transform="rotate('+(i*30)+' 80 80)"/>').join('')+'<path d="M80 80V38m0 42 34 0" stroke="#424b49" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="80" r="5" fill="#b35b4b"/>',
 wateringcan:'<path d="M38 67q-45-21-27 30 9 24 30 7" stroke="#719483" stroke-width="9" fill="none"/><path d="M46 60q32-51 62 0" fill="none" stroke="#719483" stroke-width="8"/><path d="M35 61h80v76H35Z" fill="#82a18e" stroke="#507765" stroke-width="3"/><path d="m115 110 33-58 9 8-26 70Z" fill="#82a18e" stroke="#507765" stroke-width="3"/>',
 mouse:'<path d="M80 19q44 0 44 54v28q0 43-44 43t-44-43V73q0-54 44-54Z" fill="#8d9899" stroke="#4b585c" stroke-width="3"/><path d="M80 20v50m-44 0h88" stroke="#526063" stroke-width="3"/><rect x="74" y="32" width="12" height="24" rx="5" fill="#3d494d"/>'
};
const settings={
 desk:['#b3ada2','#8d7964','#c6b39b'],kitchen:['#c0c4bb','#a18e76','#d5c5aa'],bathroom:['#d6d9cf','#a0aba7','#e2e5dc'],pavement:['#b5b4aa','#8e8d83','#c3c1b4'],hall:['#bfb9a8','#857965','#d1c8b3'],sofa:['#c7c0b2','#8d9490','#a5aca5'],wall:['#b9bcb3','#96998f','#d9d9cf'],shelf:['#b5aea0','#83705a','#c6b098'],garden:['#9aab8b','#84795e','#a8a48b']
};
const backgrounds={sky:'#93d7ff',pink:'#f8a0cf',blue:'#3039f0',space:'#16112a',green:'#72dd68'};
const motion=['translate','rotate','scale'];
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function hash(s){let h=0;for(const c of s)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return h;}
export function hasObject(name){return Object.hasOwn(shapes,name);}
export function cutoutSource(name){
 const shape=shapes[name];if(!shape)throw Error('Unknown object '+name);
 // The opaque grey-and-white grid is part of the exported bitmap, not alpha.
 return '<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192"><rect width="192" height="192" fill="#f1f1f1"/><g fill="#c9c9c9">'+Array.from({length:72},(_,i)=>{const row=Math.floor(i/6),col=(i%6)*2+row%2;return '<rect x="'+col*16+'" y="'+row*16+'" width="16" height="16"/>';}).join('')+'</g><g transform="translate(16 16)">'+shape+'</g></svg>';
}
function dataSvg(s){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);}
function wrap(content){return '<svg class="reel-still" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+content+'</svg>';}
function anim(type,values,dur,keyTimes='0;.25;.5;.75;1'){return '<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" keyTimes="'+keyTimes+'" dur="'+dur+'s" repeatCount="indefinite"/>';}
export function extraArt(reel){
 const {kind,object,setting,id,caption}=reel,h=hash(id),shape=shapes[object];
 if(!shape)throw Error('Unknown object '+object);
 if(kind==='cutout'){
   const color=backgrounds[setting], source=dataSvg(cutoutSource(object)),dur=3+h%5;
   const text=caption.split(' '),lines=[];let line='';for(const word of text){if((line+' '+word).length>24&&line){lines.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)lines.push(line);
   const heading=lines.map((t,i)=>'<text x="180" y="'+(145+i*24)+'" text-anchor="middle" font-family="Arial,sans-serif" font-size="21" font-weight="900" fill="white" stroke="black" stroke-width="2.5" paint-order="stroke">'+esc(t)+'</text>').join('');
   const back=setting==='space'?Array.from({length:30},(_,i)=>'<circle cx="'+((i*83+h)%360)+'" cy="'+((i*131+h)%640)+'" r="'+(1+i%3)+'" fill="#fff" opacity=".8"/>').join(''):setting==='sky'?'<g fill="#fff" opacity=".85"><ellipse cx="60" cy="232" rx="72" ry="28"/><ellipse cx="302" cy="411" rx="88" ry="27"/></g>':'';
   const move=['0 0;80 -40;-45 35;30 -90;0 0','-35 35;60 10;0 -65;-65 10;-35 35','0 -40;0 65;35 0;-20 -65;0 -40','-80 0;45 0;75 30;-30 -45;-80 0'][h%4];
   const scale=['1;1.4;.7;1.15;1','1;.8;1.35;.55;1','1;1.5;1.5;.65;1','1;.6;1.1;1.4;1'][h%4];
   const turn=['0;40;-35;180;360','0;-90;45;10;0','0;180;270;300;360','0;20;-60;100;0'][h%4];
   const image='<image data-cutout="'+object+'" href="'+source+'" x="-90" y="-90" width="180" height="180"/>';
   return wrap('<rect width="360" height="640" fill="'+color+'"/>'+back+heading+'<g transform="translate(180 340)"><g>'+anim('translate',move,dur)+'<g>'+anim('rotate',turn,dur)+'<g>'+anim('scale',scale,dur)+' '+image+'</g></g></g></g>');
 }
 const [wall,table,light]=settings[setting],x=76+h%48,y=260+h%42,angle=h%21-10,s=.85+(h%25)/100;
 let room='<rect width="360" height="640" fill="'+wall+'"/><path d="M0 255 360 222V640H0Z" fill="'+table+'"/><path d="M0 258 360 225" stroke="'+light+'" stroke-width="7"/>';
 if(['pavement','hall','bathroom'].includes(setting))room+='<path d="M0 395 360 351M0 515 360 468M55 640 157 240M250 640 229 236" stroke="#444" opacity=".16" fill="none" stroke-width="3"/>';
 else if(setting==='sofa')room+='<path d="M0 234q180-70 360 0v118q-180-30-360 0Z" fill="'+light+'"/><path d="M0 384 360 351" stroke="#666" opacity=".4" stroke-width="3"/>';
 else if(setting==='garden')room+='<g fill="#647857" opacity=".4"><ellipse cx="20" cy="175" rx="95" ry="104"/><ellipse cx="320" cy="116" rx="105" ry="96"/></g>';
 else if(setting==='wall')room='<rect width="360" height="640" fill="'+wall+'"/><path d="M0 525h360v115H0Z" fill="'+table+'"/><path d="M0 525h360" stroke="'+light+'" stroke-width="12"/>';
 else room+='<path d="M0 340 360 306M0 480 360 446" stroke="#51483b" opacity=".14" fill="none" stroke-width="2"/>';
 room+='<ellipse cx="'+(x+80*s)+'" cy="'+(y+148*s)+'" rx="'+(65*s)+'" ry="18" fill="#292722" opacity=".22"/>';
 const modes={ball:'translate',paper:'rotate',leaf:'rotate',plug:'rotate',bottle:'rotate',remote:'translate',coin:'scale',sock:'translate',doorstop:'translate',sponge:'scale',toast:'translate',key:'rotate',brush:'rotate',tin:'rotate',tissue:'rotate',bucket:'rotate',apple:'translate',tape:'rotate',broom:'rotate',soap:'translate',envelope:'rotate',cone:'rotate',fan:'rotate',potato:'rotate',hanger:'rotate',ruler:'translate',plate:'rotate',cushion:'scale',clock:'rotate',wateringcan:'rotate',mouse:'translate',mug:'rotate'};
 const mode=modes[object]||motion[h%3];
 let movement='';
 if(kind==='motion'){
   const d=4+h%5;
   movement=mode==='translate'?anim('translate','0 0;0 0;'+(12+h%23)+' 2;'+(12+h%23)+' 2;0 0',d):mode==='scale'?anim('scale','1 1;1 1;.94 1.06;.94 1.06;1 1',d):anim('rotate','0 80 80;0 80 80;'+(8+h%20)+' 80 80;'+(8+h%20)+' 80 80;0 80 80',d);
 }
 const objectMarkup='<g transform="translate('+x+' '+y+') scale('+s+') rotate('+angle+' 80 80)"><g>'+movement+shape+'</g></g>';
 return wrap(room+objectMarkup+'<rect x="0" y="0" width="360" height="640" fill="#211e19" opacity=".035"/>');
}
// Convert the checkerboard plus object into an actual opaque PNG at runtime.
// Only nearby reels request this. The vector fallback remains visible if rasterizing fails.
const pngCache=new Map();
export function rasterizeCutouts(root){
 for(const target of root.querySelectorAll('image[data-cutout]')){
   const name=target.getAttribute('data-cutout');
   if(!pngCache.has(name)){
     const task=new Promise((resolve,reject)=>{
       const img=new Image();img.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=192;canvas.height=192;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');ctx.drawImage(img,0,0);resolve(canvas.toDataURL('image/png'));}catch(e){reject(e);}};img.onerror=reject;img.src=dataSvg(cutoutSource(name));
     });pngCache.set(name,task);task.catch(()=>pngCache.delete(name));
   }
   pngCache.get(name).then(png=>{if(target.isConnected)target.setAttribute('href',png);}).catch(()=>{});
 }
}
