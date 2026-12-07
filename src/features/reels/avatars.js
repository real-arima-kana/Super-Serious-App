import {profileSpec,animePicture,fanProfile} from './profiles.js';
// Local illustrated fallback for every fictional profile.
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
export function avatarMarkup(user){
 const fan=fanProfile(user);if(fan)return animeFallback(fan);
 const h=hash(user.toLowerCase()),pick=(a,n)=>a[(h>>>n)%a.length];
 const bg=pick(['#879a9d','#c6b5a1','#a5ac91','#8d889e','#b59a8d','#8795b0','#d2c2a0'],0);
 const skin=pick(['#edc6aa','#d8a17d','#ba805c','#915c43','#6d4534','#f0d4bd'],4);
 const hair=pick(['#29201d','#57392a','#926947','#b59a70','#1d1e21','#71645c'],7);
 const shirt=pick(['#344653','#76836b','#d5b9a3','#41434b','#914f53','#8b8a9f'],11);
 const flip=(h>>>16)%2?'translate(64 0) scale(-1 1)':'';
 const style=(h>>>19)%6,glasses=(h>>>23)%5===0;
 const start='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="64" height="64" fill="'+bg+'"/>';
 if(style===0)return start+'<circle cx="47" cy="15" r="8" fill="#f2d7a4"/><path d="M0 45 18 20 37 48 51 29 64 44V64H0Z" fill="#526b65"/><path d="M0 48 25 34 44 48 64 40V64H0Z" fill="#83968b"/><path d="M0 55Q28 45 64 55V64H0Z" fill="#c3bda6"/></svg>';
 if(style===1)return start+'<ellipse cx="32" cy="53" rx="26" ry="9" fill="#50483b" opacity=".3"/><path d="M13 19 22 6 32 19 43 6 52 19V39Q32 58 13 39Z" fill="'+hair+'"/><ellipse cx="32" cy="35" rx="19" ry="17" fill="'+skin+'"/><circle cx="25" cy="32" r="2.4" fill="#25251e"/><circle cx="39" cy="32" r="2.4" fill="#25251e"/><path d="m29 39 3 3 3-3Z" fill="#71534c"/><path d="M14 39 3 36m11 7L2 45m48-6 11-3m-11 7 12 2" stroke="#695a50"/></svg>';
 const long=(h>>>14)%3===0;
 return start+'<path d="M0 10 64 0V23L0 44Z" fill="#fff" opacity=".14"/><g transform="'+flip+'"><path d="M6 64c1-13 10-22 26-22s24 9 26 22Z" fill="'+shirt+'"/>'+(long?'<path d="M12 22Q12 2 32 2Q53 2 53 23L55 49 10 49Z" fill="'+hair+'"/>':'')+'<path d="M26 38h12v12l-6 5-6-5Z" fill="'+skin+'"/><ellipse cx="32" cy="27" rx="15" ry="20" fill="'+skin+'"/><ellipse cx="17" cy="29" rx="3" ry="5" fill="'+skin+'"/><ellipse cx="47" cy="29" rx="3" ry="5" fill="'+skin+'"/><path d="M16 24Q11 6 29 5Q50 2 49 24Q43 11 37 12Q28 23 16 24Z" fill="'+hair+'"/><path d="M21 25q4-2 8 0m6 0q4-2 8 0" stroke="'+hair+'" fill="none" stroke-linecap="round"/><circle cx="25" cy="28" r="1.6" fill="#292522"/><circle cx="39" cy="28" r="1.6" fill="#292522"/><path d="M32 29v6l2 1" stroke="#4d3024" stroke-opacity=".4" fill="none"/><path d="M27 39q5 3 10 0" stroke="#75483e" stroke-width="1.3" fill="none" stroke-linecap="round"/>'+(glasses?'<g stroke="#3c3634" stroke-width="1.5" fill="none"><rect x="19" y="24" width="12" height="9" rx="3"/><rect x="34" y="24" width="12" height="9" rx="3"/><path d="M31 27h3"/></g>':'')+'</g></svg>';
}

function animeFallback(fan){
 // A distinctive local chibi-style icon while the actual online image loads.
 const h=fan.hair,a=fan.accent;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="'+a+'"/><circle cx="32" cy="32" r="27" fill="#fff" opacity=".16"/><path d="M10 58Q13 41 32 41T54 58v6H10Z" fill="#272936"/><path d="M10 32Q7 5 32 5T54 32L57 49 8 49Z" fill="'+h+'"/><path d="M15 26Q32 13 49 26V36Q46 49 32 49T15 36Z" fill="#f5d9ca"/><path d="M10 30Q9 5 32 5T54 31L43 20 37 29 30 15 23 28 18 21Z" fill="'+h+'"/><ellipse cx="23" cy="33" rx="5" ry="7" fill="'+a+'"/><ellipse cx="41" cy="33" rx="5" ry="7" fill="'+a+'"/><circle cx="24" cy="30" r="2.3" fill="#fff"/><circle cx="42" cy="30" r="2.3" fill="#fff"/><path d="M29 43q3 2 6 0" stroke="#9d6a68" fill="none"/></svg>';
}
let observer=null;
const waiting=new WeakMap();
function showImage(el,url){return new Promise(resolve=>{if(!url||!el.isConnected){resolve(false);return;}const img=document.createElement('img');img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';img.className='reel-profile-photo';img.onload=()=>{if(el.isConnected)el.replaceChildren(img);resolve(true);};img.onerror=()=>resolve(false);img.src=url;});}
function loadAvatar(el,spec){
 if(spec.kind==='anime')animePicture(spec.fan).then(async url=>{if(!await showImage(el,url)&&el.isConnected&&(url?.startsWith('https://re-zero-anime.jp/')||url?.startsWith('https://kaguya.love/')))await showImage(el,await animePicture(spec.fan,{skipOfficial:true}));}).catch(()=>{});
 else showImage(el,spec.url);
}
export function releaseAvatars(root){for(const el of root.querySelectorAll('.reel-avatar,.reel-comment-avatar')){observer?.unobserve(el);waiting.delete(el);}}
export function attachAvatar(el,user){
 el.innerHTML=avatarMarkup(user);
 const spec=profileSpec(user);if(spec.kind==='illustration')return;
 // Avoid fetching hundreds of images when only a few profiles are visible.
 if(typeof IntersectionObserver==='function'){
   if(!observer)observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const target=entry.target,profile=waiting.get(target);observer.unobserve(target);waiting.delete(target);if(profile)loadAvatar(target,profile);}}, {rootMargin:'80px'});
   waiting.set(el,spec);observer.observe(el);
 }else if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>loadAvatar(el,spec));
}
