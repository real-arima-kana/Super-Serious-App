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
 ['aqua.hoshino_','Oshi no Ko',52034,'Hoshino, Aquamarine','#e1ca83','#679ac3',['I do not see what the point is.','The framing is deliberate, I think.','I am not reposting this.','There is probably no deeper meaning.']],
 ["roswaal.longvowels","Re:Zero",31240,"Mathers, Roswaal L.","#3c57a6","#d45265",["How very interesting, indeeeed.","The timing is quite deliberate."]],
 ["reinhard.astrea","Re:Zero",31240,"van Astrea, Reinhard","#be5640","#3269ab",["I am glad nobody was injured.","I could help move it if needed."]],
 ["otto.merchant","Re:Zero",31240,"Suwen, Otto","#a59f85","#559579",["What exactly is the business model here?","I am not transporting that for free."]],
 ["felt.royal","Re:Zero",31240,"Felt","#e9c35a","#bc4f49",["how much is that worth","i could sell that"]],
 ["hayasaka.ai","Kaguya-sama",37999,"Hayasaka, Ai","#f3cb73","#4c8eb3",["I am not explaining this to Kaguya-sama.","This is what my break looks like."]],
 ["miko.rules","Kaguya-sama",37999,"Iino, Miko","#896c55","#c79d8e",["Is posting this during class permitted?","The comments need moderation."]],
 ["ochaco.zero","My Hero Academia",31964,"Uraraka, Ochako","#885b40","#e29bb2",["I could make it float for you!","this is surprisingly cute"]],
 ["iida.classrep","My Hero Academia",31964,"Iida, Tenya","#26364b","#6e94be",["Please operate the equipment responsibly.","This is not an appropriate use of study time."]],
 ["allmight.smile","My Hero Academia",31964,"All Might","#ecc14b","#3363b6",["A small but admirable achievement!","Excellent dedication, young person!"]],
 ["reo.mikage","Blue Lock",49596,"Mikage, Reo","#8861b2","#9d86d2",["Nagi would watch this instead of training.","I could probably buy the whole set."]],
 ["rin.itoshi","Blue Lock",49596,"Itoshi, Rin","#344349","#577e74",["lukewarm","not worth analysing"]],
 ["chigiri.44","Blue Lock",49596,"Chigiri, Hyouma","#d45c83","#dca0b1",["could have been faster","the timing is decent"]],
 ["darkness.knight","KonoSuba",30831,"Lalatina, Dustiness Ford","#e9ca6a","#bb8a42",["I volunteered to stand there for the entire recording.","A rather demanding task."]],
 ["yun_yun.please","KonoSuba",30831,"Yunyun","#644252","#c96375",["Can I join the next one?","I liked it! Does anyone want to be friends?"]],
 ["yami.captain","Black Clover",34572,"Sukehiro, Yami","#343134","#76857b",["surpass your limits and move it again","I'm on my break"]],
 ["luck.voltia","Black Clover",34572,"Voltia, Luck","#e9c866","#75a4c4",["can I fight it","looks like a warm up"]],
 ["akane.kurokawa","Oshi no Ko",52034,"Kurokawa, Akane","#7c91ba","#b89ac5",["The creator probably intended this as a visual joke.","I watched the original three times to understand it."]],
 ["memcho.fan","Oshi no Ko",52034,"MEM-cho","#f1d16b","#e28eb6",["this has no business doing numbers","the algorithm is wild today"]],
 ["bocchi.guitarhero","Bocchi the Rock!",47917,"Gotou, Hitori","#f3a7d8","#e991c2",["I would probably watch this in silence.","I accidentally liked this and now I have to move countries."]],
 ["nijika.drums","Bocchi the Rock!",47917,"Ijichi, Nijika","#efd068","#d5a34c",["Bocchi-chan sent me this at 2am.","The timing is actually pretty good!"]],
 ["ryo.bass","Bocchi the Rock!",47917,"Yamada, Ryou","#5667ae","#9ba9df",["financially irresponsible editing","I would sell my bass to fund the sequel"]],
 ["kita.ikuyo","Bocchi the Rock!",47917,"Kita, Ikuyo","#e66b67","#f4a966",["this is weirdly cute!!","we should totally make this trend"]],
 ["seika.starry","Bocchi the Rock!",47917,"Ijichi, Seika","#d9bd79","#947c5b",["Nijika, get back to practice.","The lighting is fine."]],
 ["ayanokoji.room","Classroom of the Elite",35507,"Ayanokouji, Kiyotaka","#75604a","#a4a6a9",["People react predictably to ordinary things.","There is no need to intervene."]],
 ["suzune.classroom","Classroom of the Elite",35507,"Horikita, Suzune","#35323e","#b18a9d",["The execution is inefficient.","There was no need to record this."]],
 ["kei.karuizawa","Classroom of the Elite",35507,"Karuizawa, Kei","#eac97e","#eb9eaf",["why did you send me this","this is actually kind of funny"]],
 ["ryuen.classc","Classroom of the Elite",35507,"Ryuuen, Kakeru","#905c61","#5b4555",["So this is what class D does all day.","interesting"]],
 ["kushida.kikyo","Classroom of the Elite",35507,"Kushida, Kikyou","#c5a478","#e1c4af",["I love how creative everyone is!","I sent this to the group chat ♡"]],
 ["gojo.sixeyes","Jujutsu Kaisen",40748,"Gojou, Satoru","#eef2fc","#88bff4",["This object has limitless potential.","Strongest reel today."]],
 ["megumi.shadows","Jujutsu Kaisen",40748,"Fushiguro, Megumi","#273345","#7b90a3",["This feels unnecessary.","Why did Itadori send me this?"]],
 ["yuji.mainchar","Jujutsu Kaisen",40748,"Itadori, Yuuji","#d99787","#d66c59",["okay that was actually kind of fun","this is weirdly wholesome"]],
 ["nobara.hammer","Jujutsu Kaisen",40748,"Kugisaki, Nobara","#a06b49","#d6a17d",["Finally something with attitude.","It needed better lighting."]],
 ["nanami.overtime","Jujutsu Kaisen",40748,"Nanami, Kento","#d9bc77","#637a91",["This should have been an email.","I am not watching this after six."]],
 ["maki.zenin","Jujutsu Kaisen",40748,"Zenin, Maki","#314a42","#75a28f",["The technique needs work.","Just pick it up normally."]],
 ["panda.jujutsu","Jujutsu Kaisen",40748,"Panda","#dedede","#55575d",["panda approves","I have no further comments."]]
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
// Stable, rare cameos rather than repeating catchphrases in every thread.
// Choose 60 distinct slots in 110 posts; one character appears only once.
const fanSlots=new Map();
const uniqueLines=new Set();
for(let i=0;i<FAN_ACCOUNTS.length;i++){
 const fan=FAN_ACCOUNTS[(i*23)%FAN_ACCOUNTS.length];
 const slot=(i*47+9)%110;
 const choices=fan.lines.filter(line=>!uniqueLines.has(line.trim().toLowerCase()));
 if(!choices.length)continue;
 const msg=choices[profileHash(fan.user)%choices.length];
 uniqueLines.add(msg.trim().toLowerCase());fanSlots.set(slot,[fan.user,msg,['3h','42m','1d','15m'][i%4],(i*17)%29]);
}
export function addFanComments(reel,index){
 const cameo=fanSlots.get(index);if(!cameo)return reel.comments;
 const comments=reel.comments.slice();comments.splice(Math.min(2+index%6,comments.length),0,cameo);return comments;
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
 entry.promise=queue.then(async()=>{const delay=Math.max(0,1000-(Date.now()-lastRequest));if(delay)await new Promise(r=>setTimeout(r,delay));lastRequest=Date.now();const response=await fetch('https://api.jikan.moe/v4/anime/'+id+'/characters',{signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined,referrerPolicy:'no-referrer'});if(!response.ok)throw Error('Character lookup unavailable');const body=await response.json();return body.data;}).catch(()=>{entry.failed=Date.now();return [];});
 requests.set(id,entry);queue=entry.promise.then(()=>{});return entry.promise;
}
// Verified thumbnails from the official Re:Zero character page.
const directPortraits={
 'subaru.natsuki_':'1c','emilia_tan':'2a','rem.ram_maid':'4c','ram.roswaal':'5c','beako.library':'6a','roswaal.longvowels':'7b','reinhard.astrea':'9b','otto.merchant':'21'
};
const kaguyaPortraits={'kaguya.shinomiya':'01','miyuki.studentcouncil':'02','chika.fujiwara':'03','ishigami_underrated':'04','miko.rules':'05','hayasaka.ai':'06'};
export function officialPortrait(fan){const key=directPortraits[fan.user],kaguya=kaguyaPortraits[fan.user];return key?'https://re-zero-anime.jp/tv/assets/character/n/'+key+'.webp':kaguya?'https://kaguya.love/2nd/assets/img/chara/thumb_chara'+kaguya+'.png':null;}
const aniListCache=new Map();
async function aniListPicture(fan){
 // Retrieve a character roster by the MAL series ID, avoiding same-name characters from other series.
 if(!aniListCache.has(fan.animeId)){
   const query='query($id:Int){Media(idMal:$id,type:ANIME){characters(page:1,perPage:50,sort:ROLE){nodes{name{full alternative} image{large medium}}}}}';
   const promise=fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({query,variables:{id:fan.animeId}}),signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(8000):undefined,referrerPolicy:'no-referrer'}).then(async r=>{if(!r.ok)throw Error('AniList unavailable');const body=await r.json();return body.data?.Media?.characters?.nodes||[];}).catch(()=>{aniListCache.delete(fan.animeId);return [];});
   aniListCache.set(fan.animeId,promise);
 }
 const rows=await aniListCache.get(fan.animeId),names=variants(fan.character);
 for(const row of rows){const alternatives=[row.name?.full,...(row.name?.alternative||[])].filter(Boolean);if(alternatives.some(n=>variants(n).some(v=>names.includes(v)))){const url=row.image?.large||row.image?.medium;try{const u=new URL(url);if(u.protocol==='https:'&&u.hostname==='s4.anilist.co')return u.href;}catch{}}}
 return null;
}
export async function animePicture(fan,{skipOfficial=false}={}){
 const direct=officialPortrait(fan);if(direct&&!skipOfficial)return direct;
 const key='ssa-anime-portrait-v2:'+fan.user;let cached=null;
 try{cached=localStorage.getItem(key);if(cached){const u=new URL(cached);if(u.protocol==='https:'&&['cdn.myanimelist.net','s4.anilist.co'].includes(u.hostname))return cached;}}catch{}
 // Two independent sources for real character art. The local drawing is only a fallback.
 const url=await aniListPicture(fan)||findCharacterPicture(await seriesCharacters(fan.animeId),fan.character);
 if(url)try{localStorage.setItem(key,url);}catch{}
 return url;
}
