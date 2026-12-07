// Deliberately inconsistent editors: each cutout has an authored motion score.
// Channels are optional; omitted channels stay still. Times are fractions of a loop.
const cutoutScores={
 banana:{look:'office',duration:7,move:'-240 35;-70 35;-70 35;0 0;0 0;240 35',times:'0;.22;.45;.55;.8;1',scale:'1;1;1;1.12;1.12;1'},
 mug:{look:'sms',duration:3.8,move:'-230 0;0 0;0 0;0 0',times:'0;.38;.8;1',turn:'0;0;12;0'},
 brick:{look:'flyer',duration:4,move:'0 -330;0 -330;0 60;0 43;0 55;0 55',times:'0;.22;.45;.57;.67;1',scale:'1;1;1.25 .67;.94 1.06;1;1'},
 toothbrush:{look:'space',duration:10,move:'0 -145;125 0;0 145;-125 0;0 -145',times:'0;.25;.5;.75;1',turn:'0;90;180;270;360',scale:'.55;.55;.55;.55;.55'},
 potato:{look:'sad',duration:6,scale:'.16;.16;1.9;1.9;.16',times:'0;.34;.6;.88;1'},
 remote:{look:'desktop',duration:2.4,turn:'-7;7;-7;7;-7;0;-7',times:'0;.12;.24;.36;.48;.8;1',move:'0 0;3 0;-3 0;3 0;0 0;0 0;0 0',discrete:true},
 chair:{look:'presentation',duration:8,scale:'.7;.7;.7 1.65;.7 1.65;1.25 .75;1.25 .75',times:'0;.25;.4;.65;.8;1',discrete:true},
 key:{look:'space',duration:9,move:'-210 145;-110 75;0 0;120 -75;240 -160',times:'0;.25;.5;.75;1',turn:'-35;-35;-35;-35;-35',scale:'.3;.5;.7;.5;.15'},
 carrot:{look:'game',duration:3,move:'-115 65;-45 -15;25 65;95 -15;170 65',times:'0;.25;.5;.75;1',turn:'-20;0;20;0;-20'},
 soap:{look:'office',duration:8,move:'0 100;0 100;0 -15;0 -15;0 100',times:'0;.25;.45;.85;1',scale:'.7;.7;.7;.7;.7'},
 umbrella:{look:'weather',duration:5,move:'130 -45;50 -45;50 -45;-120 35;-230 55',times:'0;.25;.55;.8;1',turn:'20;0;0;-45;-65'},
 tape:{look:'diagram',duration:6,turn:'0;180;360;540;720',times:'0;.25;.5;.75;1',scale:'1 1;1 .12;1 1;1 .12;1 1'},
 sponge:{look:'game',duration:7,move:'0 -320;0 -120;0 50;0 62;0 50;0 50',times:'0;.2;.55;.7;.8;1',turn:'-50;-20;0;0;0;0',scale:'.5;.8;1;1.25 .8;1;1'},
 cone:{look:'desktop',duration:5,move:'0 20;0 20;0 20;0 20;0 20',times:'0;.22;.45;.75;1',scale:'.85;.85;1.08;.85;.85',turn:'0;0;-10;10;0'},
 bottle:{look:'news',duration:6,move:'-250 0;-250 0;0 0;0 0;250 0',times:'0;.15;.35;.75;1',discrete:true},
 scissors:{look:'dance',duration:2,turn:'-35;0;35;0;-35',times:'0;.25;.5;.75;1',move:'-30 0;0 -25;30 0;0 -25;-30 0'},
 apple:{look:'space',duration:3.4,move:'-300 -15;0 -15;300 -15',times:'0;.5;1',turn:'0;360;720',scale:'.75;.75;.75'},
 book:{look:'school',duration:7,turn:'-90;-90;0;0;-90',times:'0;.2;.5;.88;1',scale:'1;1;1.15;1.15;1'},
 battery:{look:'sad',duration:10,scale:'.7;.7;.7;3.3;3.3',times:'0;.35;.7;.9;1',discrete:true},
 pear:{look:'dance',duration:5,turn:'0;90;180;270;360',times:'0;.25;.5;.75;1',scale:'1 .9;.3 1;1 .9;.3 1;1 .9'},
 hanger:{look:'weather',duration:8,move:'0 155;0 155;-40 -10;80 -150;160 -300',times:'0;.25;.5;.75;1',turn:'0;0;-20;15;30',scale:'1;1;1;.7;.3'},
 stapler:{look:'documentary',duration:9,move:'0 10;0 10;0 10;0 10',times:'0;.4;.75;1',scale:'.45;.45;1.8;1.8'},
 sock:{look:'sms',duration:4.5,move:'250 60;20 60;20 60;0 0;0 0',times:'0;.3;.6;.8;1',turn:'0;0;0;180;180'},
 tin:{look:'game',duration:4,move:'-125 50;-65 43;-5 50;55 43;115 50',times:'0;.25;.5;.75;1',turn:'-8;8;-8;8;-8',discrete:true},
 clock:{look:'diagram',duration:7,turn:'0;0;1080;1080;1440',times:'0;.3;.5;.8;1'},
 ruler:{look:'school',duration:8,scale:'.6 1;1.1 1;1.1 1;1.65 1;1.65 1',times:'0;.25;.5;.75;1',discrete:true},
 plate:{look:'news',duration:4,scale:'1;1;1.35 .78;1.04;1',times:'0;.4;.52;.66;1',turn:'0;0;-12;5;0'},
 boot:{look:'documentary',duration:6,move:'-55 50;-10 30;35 50;90 30;260 50',times:'0;.25;.5;.75;1',turn:'-15;0;15;0;15'},
 fan:{look:'weather',duration:2.6,turn:'0;360;720',times:'0;.5;1',scale:'.8;1.3;.8'},
 bucket:{look:'space',duration:11,move:'0 240;0 240;0 10;0 -210;0 -390',times:'0;.2;.45;.75;1',scale:'1;1;.9;.4;.1'},
 mouse:{look:'desktop',duration:5,move:'-90 -80;70 -80;70 60;-90 60;-90 -80',times:'0;.25;.5;.75;1',discrete:true},
 wateringcan:{look:'flyer',duration:5.5,scale:'.7;.7;1.6 .45;.45 1.6;.7',times:'0;.3;.5;.7;1',turn:'0;0;90;180;360'}
};
export function cutoutScore(object){return cutoutScores[object];}
const palettes={
 office:['#dce5e4','#374c55','Georgia'],sms:['#0b0b0b','#f5f5f5','Arial'],flyer:['#f5e65b','#d12f3b','Impact'],space:['#070b25','#f5f0ff','Arial'],sad:['#222222','#fff','Georgia'],desktop:['#008080','#fff','Courier New'],presentation:['#f5f3e9','#1e3e67','Arial'],game:['#9bd3ee','#121c28','Courier New'],weather:['#779db8','#fff','Arial'],diagram:['#f1ecdc','#39443c','Courier New'],news:['#2b3656','#fff','Arial'],dance:['#ffc7df','#751c70','Impact'],school:['#f8f8f4','#242424','Comic Sans MS'],documentary:['#101010','#eee','Georgia']
};
function xml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function label(text,x,y,fill,font,size=19,align='middle',bold=false){return '<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" fill="'+fill+'" font-family="'+font+'" font-size="'+size+'" font-weight="'+(bold?'bold':'normal')+'">'+xml(text)+'</text>';}
function wrapped(text,x,y,color,font,size=19,max=25,align='middle',bold=false){const lines=[];let row='';for(const word of text.split(' ')){if(row&&(row+' '+word).length>max){lines.push(row);row=word;}else row+=(row?' ':'')+word;}if(row)lines.push(row);return lines.map((l,i)=>label(l,x,y+i*(size+5),color,font,size,align,bold)).join('');}
function track(type,values,score){return values?'<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" keyTimes="'+score.times+'" dur="'+score.duration+'s" calcMode="'+(score.discrete?'discrete':'linear')+'" repeatCount="indefinite"/>':'';}
export function editedCutout(reel,image){
 const score=cutoutScores[reel.object];if(!score)throw Error('Missing cutout score: '+reel.object);
 const {look}=score,[bg,ink,font]=palettes[look];let chrome='',front='',at='180 335';
 switch(look){
 case 'office':chrome='<rect x="20" y="87" width="320" height="435" fill="#fff"/><path d="M20 130h320M20 481h320" stroke="#9aaeb4" stroke-width="2"/>'+label('INTERNAL ANNOUNCEMENT',180,116,ink,font,15)+wrapped(reel.caption,180,167,ink,font,20,23)+label('please circulate',180,502,ink,font,12);at='180 350';break;
 case 'sms':chrome=wrapped(reel.caption,180,140,ink,font,23,22,'middle',true)+label('original quality',17,498,'#aaa',font,11,'start');at='180 326';break;
 case 'flyer':chrome='<path d="M0 0 360 640M360 0 0 640" stroke="#fff" stroke-width="100" opacity=".3"/>'+wrapped(reel.caption.toUpperCase(),180,131,ink,font,27,20,'middle',true)+label('!!!',180,506,ink,font,45);break;
 case 'space':chrome=Array.from({length:37},(_,i)=>'<circle cx="'+((i*83+21)%360)+'" cy="'+((i*131+45)%640)+'" r="'+(1+i%2)+'" fill="#fff" opacity=".8"/>').join('')+wrapped(reel.caption,180,112,ink,font,17,28);break;
 case 'sad':chrome=wrapped(reel.caption,180,171,ink,font,21,24)+label('...',180,507,'#aaa',font,20);break;
 case 'desktop':chrome='<rect x="22" y="105" width="316" height="410" fill="#c0c0c0" stroke="#fff" stroke-width="3"/><rect x="25" y="108" width="310" height="23" fill="#000080"/>'+label(reel.object+'.exe',32,124,'#fff',font,13,'start')+label('×',320,125,'#fff',font,15)+wrapped(reel.caption,180,166,'#111',font,14,27)+label('OK',180,490,'#111',font,18);break;
 case 'presentation':chrome='<rect x="18" y="100" width="324" height="420" fill="#fff" stroke="#c5c5c5"/>'+label('Slide 2',33,128,'#888',font,13,'start')+wrapped(reel.caption,35,163,ink,font,20,25,'start',true)+label('Thank you',180,500,ink,font,14);break;
 case 'game':chrome='<rect y="430" width="360" height="210" fill="#83a551"/><path d="M0 430h360" stroke="#536c32" stroke-width="12"/>'+label('LEVEL 01    SCORE 0004',180,109,ink,font,15)+wrapped(reel.caption,180,154,ink,font,18,27);at='180 335';break;
 case 'weather':chrome='<path d="M0 282q54-42 120 0t120 0 120 0v358H0Z" fill="#c2d0d2" opacity=".35"/>'+label('LOCAL UPDATE',180,109,ink,font,17,'middle',true)+wrapped(reel.caption,180,150,ink,font,21,23,'middle',true);break;
 case 'diagram':chrome=Array.from({length:18},(_,i)=>'<path d="M0 '+(i*40)+'h360M'+(i*40)+' 0v640" stroke="#7a8c79" stroke-width=".5" opacity=".35"/>').join('')+label('FIG. 1',26,107,ink,font,15,'start')+wrapped(reel.caption,180,145,ink,font,17,28)+label('not to scale',180,510,ink,font,13);break;
 case 'news':chrome='<rect x="0" y="99" width="360" height="33" fill="#a8242c"/>'+label('BREAKING (LOCAL)',180,122,'#fff',font,17,'middle',true)+'<rect x="10" y="446" width="340" height="77" fill="#f1f1f1"/>'+wrapped(reel.caption,23,469,'#161616',font,17,33,'start',true);at='180 300';break;
 case 'dance':chrome='<path d="M0 0 360 220 0 440 360 640" fill="none" stroke="#fff" stroke-width="70" opacity=".33"/>'+wrapped(reel.caption,180,132,ink,font,25,23,'middle',true)+label('★       ★       ★',180,507,ink,font,26);break;
 case 'school':chrome='<rect x="20" y="110" width="320" height="412" fill="#fff" stroke="#ccc"/>'+wrapped(reel.caption,180,152,ink,font,22,24,'middle',true)+label('Made by me',180,500,'#777',font,13);break;
 default:chrome='<rect x="0" y="155" width="360" height="305" fill="#272727"/>'+wrapped(reel.caption,180,113,ink,font,17,32)+label('footage 01',25,492,'#aaa',font,13,'start');at='180 310';
 }
 const moving='<g transform="translate('+at+')"><g>'+track('translate',score.move,score)+'<g>'+track('rotate',score.turn,score)+'<g>'+track('scale',score.scale,score)+image+'</g></g></g></g>';
 return '<rect width="360" height="640" fill="'+bg+'"/>'+chrome+moving+front;
}
// The normal scenes also get different framing, labels and editorial treatments.
const photoLooks=['snapshot','overhead','cctv','closeup','listing','notebook','landscape','flash','document','corner','split','minimal'];
export function ordinaryLook(reel){const n=Number(reel.id.split('-').pop())-1;return photoLooks[(n*7+Math.floor(n/12))%photoLooks.length];}
export function editOrdinary(reel,room,objectMarkup){
 const look=ordinaryLook(reel),caption=reel.caption;let scene=room+objectMarkup;
 switch(look){
 case 'snapshot':return '<rect width="360" height="640" fill="#151515"/><g transform="translate(16 110) scale(.91 .68)">'+scene+'</g>'+label('IMG_'+(204+Number(reel.id.slice(-3))),180,565,'#ddd','Arial',12);
 case 'overhead':return '<rect width="360" height="640" fill="#a9a094"/><g transform="translate(-35 -100) scale(1.2)">'+scene+'</g>';
 case 'cctv':return '<rect width="360" height="640" fill="#191c1d"/><g transform="translate(0 126) scale(1 .61)" opacity=".82">'+scene+'</g>'+Array.from({length:76},(_,i)=>'<path d="M0 '+(126+i*5)+'h360" stroke="#171c1d" stroke-width="1" opacity=".18"/>').join('')+label('CAM 02  ● REC',14,151,'#eee','monospace',13,'start')+label('07/12  14:06:02',346,493,'#eee','monospace',13,'end');
 case 'closeup':return '<g transform="translate(-155 -210) scale(1.85)">'+scene+'</g>';
 case 'listing':return '<rect width="360" height="640" fill="#e8e5db"/>'+label('Item condition: as shown',180,114,'#444','Arial',15)+'<g transform="translate(24 139) scale(.866 .55)">'+scene+'</g>'+wrapped(caption,180,525,'#444','Arial',15,35);
 case 'notebook':return '<rect width="360" height="640" fill="#e7e0cc"/>'+Array.from({length:16},(_,i)=>'<path d="M24 '+(100+i*28)+'h312" stroke="#9ba8a2" opacity=".4"/>').join('')+'<g transform="translate(46 135) scale(.75 .58)">'+scene+'</g>'+wrapped(caption,37,535,'#47463e','Georgia',17,34,'start');
 case 'landscape':return '<rect width="360" height="640" fill="#0a0a0a"/><g transform="translate(0 180) scale(1 .43)">'+scene+'</g>';
 case 'flash':return scene+'<rect width="360" height="640" fill="#fff1da" opacity=".19"/><path d="M0 0h360v85H0Z" fill="#000" opacity=".1"/>';
 case 'document':return '<rect width="360" height="640" fill="#e5e5e1"/>'+label('Observation '+Number(reel.id.slice(-3)),180,109,'#353535','Arial',18)+'<g transform="translate(40 130) scale(.78 .59)">'+scene+'</g>'+label('Fig. A — no further action',180,529,'#555','Georgia',13);
 case 'corner':return '<rect width="360" height="640" fill="#a29d92"/><g transform="translate(-85 5) rotate(-7 180 320) scale(1.12)">'+scene+'</g>';
 case 'split':return '<rect width="360" height="640" fill="#222"/><g transform="translate(16 111) scale(.91 .32)">'+scene+'</g><g transform="translate(16 325) scale(.91 .32)">'+scene+'</g>'+label('earlier',26,137,'#fff','Arial',13,'start')+label('later',26,352,'#fff','Arial',13,'start');
 default:return scene;
 }
}
// Distinct cadences and gestures for mundane clips; no identical global loop.
export function ordinaryMotion(object,h){
 const profiles={
 mug:['rotate','0 80 80;0 80 80;90 80 80;90 80 80;0 80 80','0;.35;.6;.95;1',8],
 ball:['translate','-42 0;-42 0;32 0;44 0;-42 0','0;.2;.6;.98;1',5],
 paper:['rotate','0 80 140;4 80 140;-3 80 140;8 80 140;0 80 140','0;.15;.4;.6;1',2.8],
 leaf:['rotate','-10 70 100;8 70 100;-18 70 100;0 70 100;-10 70 100','0;.22;.4;.85;1',3.7],
 plug:['translate','0 0;0 0;0 -8;0 -8;0 0','0;.5;.65;.95;1',7],
 bottle:['rotate','-12 80 140;9 80 140;-5 80 140;2 80 140;0 80 140;0 80 140','0;.1;.25;.4;.6;1',6],
 remote:['translate','-15 -4;-15 -4;20 4;20 4;-15 -4','0;.3;.7;.98;1',9],
 coin:['scale','1 1;1 1;.08 1;-1 1;-1 1;1 1','0;.25;.45;.55;.99;1',4],
 sock:['translate','-35 0;-35 0;30 10;30 10;-35 0','0;.25;.7;.98;1',6],
 doorstop:['translate','0 0;0 0;5 0;5 0;0 0','0;.48;.58;.9;1',6.5],
 sponge:['scale','1 .72;1 .78;1 .94;1 1;1 .72','0;.2;.65;.98;1',8],
 toast:['translate','-60 -30;-60 -30;0 0;0 0;-60 -30','0;.2;.6;.98;1',5.8],
 key:['rotate','-22 80 35;17 80 35;-11 80 35;5 80 35;0 80 35','0;.18;.4;.65;1',4.7],
 brush:['rotate','0 80 80;0 80 80;180 80 80;180 80 80;0 80 80','0;.32;.6;.98;1',7],
 tin:['rotate','0 80 80;0 80 80;35 80 80;35 80 80;0 80 80','0;.3;.5;.98;1',8.5],
 tissue:['rotate','0 40 100;-4 40 100;3 40 100;-8 40 100;0 40 100','0;.13;.5;.71;1',3.2],
 bucket:['rotate','0 80 100;0 80 100;13 80 100;13 80 100;0 80 100','0;.2;.8;.98;1',8],
 apple:['translate','-45 0;-45 0;45 0;45 0;-45 0','0;.25;.5;.98;1',6],
 tape:['rotate','0 80 80;0 80 80;325 80 80;325 80 80;0 80 80','0;.15;.75;.98;1',7.5],
 broom:['rotate','-5 80 145;-5 80 145;9 80 145;9 80 145;-5 80 145','0;.4;.6;.98;1',9],
 soap:['translate','0 0;0 0;9 3;9 3;0 0','0;.45;.7;.99;1',5],
 envelope:['scale','1 .9;1 .9;1 1.08;1 1.08;1 .9','0;.3;.55;.98;1',5.5],
 cone:['rotate','-2 80 140;3 80 140;-4 80 140;2 80 140;-2 80 140','0;.17;.44;.79;1',3.5],
 fan:['rotate','-15 80 145;15 80 145;-15 80 145','0;.5;1',8],
 potato:['rotate','-48 80 80;-48 80 80;0 80 80;0 80 80;-48 80 80','0;.2;.5;.99;1',6],
 hanger:['rotate','-18 95 20;14 95 20;-9 95 20;6 95 20;0 95 20','0;.2;.4;.65;1',6.5],
 ruler:['translate','-18 0;-18 0;0 0;0 0;-18 0','0;.35;.65;.98;1',7],
 plate:['rotate','0 80 80;0 80 80;90 80 80;90 80 80;0 80 80','0;.25;.6;.98;1',5],
 cushion:['scale','1 1;1 .8;1 .91;1 1;1 1','0;.22;.48;.8;1',7],
 clock:['rotate','0 80 80;0 80 80;6 80 80;6 80 80;12 80 80;12 80 80;0 80 80','0;.15;.16;.48;.49;.99;1',3.2],
 wateringcan:['rotate','0 80 95;0 80 95;40 80 95;40 80 95;0 80 95','0;.3;.52;.85;1',8],
 mouse:['translate','30 0;30 0;-34 0;-34 0;30 0','0;.3;.5;.99;1',4.3]
 };
 const [type,values,times,duration]=profiles[object]||['rotate','0 80 80;7 80 80;0 80 80','0;.5;1',5];
 return '<animateTransform attributeName="transform" type="'+type+'" values="'+values+'" keyTimes="'+times+'" dur="'+duration+'s" repeatCount="indefinite"/>';
}
