// Fictional fan accounts, not actual social media users.
// Character images are resolved by exact character name within the selected series.
const cast=[
 ['emilia_tan','Re:Zero',31240,'Emilia','#e3e3ec','#b899d8',['Oh, that is actually rather cute.','I think we should leave it where it is.','Subaru, is this what you were watching?','That looks a little lonely.']],
 ['subaru.natsuki_','Re:Zero',31240,'Natsuki, Subaru','#292b30','#e58f44',['this is what my feed looks like after dying 12 times','I would have done the exact same thing','Emilia-tan please do not see my reposts','I have a terrible feeling I have watched this before']],
 ['rem.ram_maid','Re:Zero',31240,'Rem','#78b6db','#34699c',['Rem thinks the arrangement is acceptable.','Please remember to clean it afterwards.','Subaru-kun, you have been scrolling for quite a while.']],
 ['beako.library','Re:Zero',31240,'Beatrice','#e9ce85','#d85f77',['What a waste of time, I suppose.','Betty has more important things to do, in fact.','Why would you need to post this, I suppose.']],
 ['ram.roswaal','Re:Zero',31240,'Ram','#d789a5','#903b62',['Barusu would find this fascinating.','An adequate result, considering the effort.','There is no need to do that again.']],
 ['kaguya.shinomiya','Kaguya-sama',37999,'Shinomiya, Kaguya','#29262c','#ad2f4d',['This must be some sort of psychological tactic.','How cute.','I will not be the first to like this.','The president would know what to do here.']],
 ['chika.fujiwara','Kaguya-sama',37999,'Fujiwara, Chika','#e9a7bb','#67a9e6',['WAIT can we make this into a game','I could teach the president how to do that!!','why is this actually kind of fun','I would win at this']],
 ['ishigami_underrated','Kaguya-sama',37999,'Ishigami, Yuu','#32343b','#6d819d',['this is the kind of thing the algorithm thinks i want','I am going home','I cannot believe this has more likes than my post','no comment']],
 ['miyuki.studentcouncil','Kaguya-sama',37999,'Shirogane, Miyuki','#e6c77d','#42639c',['I could probably learn how to do that by tomorrow.','This seems like a useful skill.','I only watched because I was studying.']],
 ['deku.notes','My Hero Academia',31964,'Midoriya, Izuku','#416e50','#479a78',['The angle is actually quite interesting if you look closely','I might write this down in my notebook','It is a small improvement but it counts!','I think this could be a useful support item']],
 ['kacchan.boom','My Hero Academia',31964,'Bakugou, Katsuki','#e8cf94','#df6b35',['WHY AM I WATCHING THIS','MOVE IT FASTER','this is the most pointless thing ive ever seen','I could do that better']],
 ['shoto.02','My Hero Academia',31964,'Todoroki, Shouto','#e4e6ea','#b95a52',['Is this meant to be instructional?','I do not understand the significance.','It seems like a normal object.','My brother sent me something similar.']],
 ['isagi_11','Blue Lock',49596,'Isagi, Yoichi','#34495c','#4a81c4',['the positioning is actually terrible','I can see the puzzle pieces coming together','adapt to the movement','this is a surprisingly good spatial awareness drill']],
 ['bachira.bee','Blue Lock',49596,'Bachira, Meguru','#352d29','#e4ba42',['the monster told me to repost this','let it cook lol','this has good dribbling potential','why is this so fun to watch']],
 ['nagi.seishiro','Blue Lock',49596,'Nagi, Seishirou','#e6e6e8','#778e9d',['what a hassle','that looks like too much effort','watched this instead of moving','could just leave it there']],
 ['megumin.explosion','KonoSuba',30831,'Megumin','#4a332a','#ce4144',['This would benefit from a single well placed explosion.','Where is the dramatic finale?','The animation is worthy of the Crimson Demons.','It needs more explosive power.']],
 ['aqua.goddess','KonoSuba',30831,'Aqua','#79bde9','#3678c1',['A real goddess could do this much better!!','Who is paying for this','I should purify that','please send donations instead']],
 ['kazuma.satou','KonoSuba',30831,'Satou, Kazuma','#684a32','#688e52',['I cannot believe I spent time on this','somehow still better than our last quest','how much did this cost to make','not worth the skill points']],
 ['asta.wizardking','Black Clover',34572,'Asta','#c4c4b8','#222c38',['I WILL MOVE IT EVEN FURTHER','this is training now','NEVER GIVE UP ON THAT THING','I can do a thousand of these']],
 ['noelle.silva','Black Clover',34572,'Silva, Noelle','#e3e2e8','#9e73b3',['It is not like I found this interesting or anything.','Royalty would not do it like that.','This is a perfectly ordinary object.','Why did Asta send me this?']],
 ['yuno.wind','Black Clover',34572,'Yuno','#313233','#8bad8b',['The movement could be more efficient.','Asta has definitely reposted this.','Not bad.','It would be easier with wind magic.']],
 ['ai.hoshino_fan','Oshi no Ko',52034,'Hoshino, Ai','#5d4f94','#e46eb1',['This is kind of cute ☆','I love the dedication!!','What a unique little performance.','A little mystery makes it more interesting!']],
 ['kana_arima_fan','Oshi no Ko',52034,'Arima, Kana','#b95265','#e5b1b7',['I could direct this better in five minutes.','The timing is actually not bad.','Who approved the lighting?','I did not expect to sit through that.']],
 ['ruby.hoshi','Oshi no Ko',52034,'Hoshino, Ruby','#f0d49b','#e97da4',['this needs to go viral somehow','the editing is giving underground idol','wait i kind of love it','sending this to Aqua']],
 ['aqua.hoshino_','Oshi no Ko',52034,'Hoshino, Aquamarine','#e1ca83','#679ac3',['I do not see what the point is.','The framing is deliberate, I think.','I am not reposting this.','There is probably no deeper meaning.']]
];
export const FAN_ACCOUNTS=Object.freeze(cast.map(([user,series,animeId,character,hair,accent,lines])=>Object.freeze({user,series,animeId,character,hair,accent,lines:Object.freeze(lines)})));
const fans=new Map(FAN_ACCOUNTS.map(p=>[p.user,p]));
export function fanProfile(user){return fans.get(user);}
export function profileHash(s){let h=2166136261;for(const c of s.toLowerCase()){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
export function profileSpec(user){
 const fan=fans.get(user);if(fan)return {kind:'anime',fan};
 if(user==='You')return {kind:'illustration'};
 const h=profileHash(user),type=h%10;
 if(type<3)return {kind:'illustration'};
 if(type<7)return {kind:'portrait',url:'https://randomuser.me/api/portraits/thumb/'+((h>>>8)%2?'women':'men')+'/'+((h>>>11)%100)+'.jpg'};
 return {kind:'photo',url:'https://picsum.photos/seed/reels-avatar-'+(h%211)+'/80/80'};
}
export function addFanComments(reel,index){
 // Most threads receive one or two occasional fan-account replies, not a takeover.
 if(index%5===4)return reel.comments;
 const count=index%3===0?2:1;
 const additions=Array.from({length:count},(_,j)=>{
   const fan=FAN_ACCOUNTS[(index*7+j*11)%FAN_ACCOUNTS.length];
   const msg=fan.lines[Math.floor(index/3+j*2)%fan.lines.length];
   return [fan.user,msg,['3h','42m','1d','15m'][index%4],(index*17+j*9)%29];
 });
 const comments=reel.comments.slice();comments.splice(Math.min(2+index%4,comments.length),0,...additions);return comments;
}
function safeImage(url){try{const u=new URL(url);return u.protocol==='https:'&&u.hostname==='cdn.myanimelist.net'?u.href:null;}catch{return null;}}
function normalized(s){return s.toLowerCase().replace(/[^a-z0-9]/g,'');}
function variants(s){const parts=s.split(',').map(x=>x.trim());return [normalized(s),normalized(parts.reverse().join(' '))];}
export function findCharacterPicture(rows,name){
 const names=variants(name);for(const row of rows||[]){const c=row.character;if(c&&variants(c.name||'').some(n=>names.includes(n)))return safeImage(c.images?.jpg?.image_url)||safeImage(c.images?.webp?.image_url);}
 return null;
}
// One request per series, spaced to stay below Jikan's rate limit. Failed
// requests are retried only after a cooldown; the local avatar always remains.
const requests=new Map();let queue=Promise.resolve(),lastRequest=0;
function seriesCharacters(id){
 const prior=requests.get(id);if(prior&&(!prior.failed||Date.now()-prior.failed<60000))return prior.promise;
 const entry={failed:0,promise:null};
 entry.promise=queue.then(async()=>{const delay=Math.max(0,450-(Date.now()-lastRequest));if(delay)await new Promise(r=>setTimeout(r,delay));lastRequest=Date.now();const response=await fetch('https://api.jikan.moe/v4/anime/'+id+'/characters',{signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined,referrerPolicy:'no-referrer'});if(!response.ok)throw Error('Character lookup unavailable');const body=await response.json();return body.data;}).catch(()=>{entry.failed=Date.now();return [];});
 requests.set(id,entry);queue=entry.promise.then(()=>{});return entry.promise;
}
export function animePicture(fan){return seriesCharacters(fan.animeId).then(rows=>findCharacterPicture(rows,fan.character));}
