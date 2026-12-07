// Only the current reel and two neighbours either side own artwork.
// All post shells retain their height, buttons, comments and local state.
import {feedIndex} from './model.js';
import {reelArt} from './art.js';
import {rasterizeCutouts} from './extra-art.js';
export function mediaRange(index,count,radius=2){
 const n=Math.max(0,Math.floor(count));if(!n)return [];
 const i=Math.max(0,Math.min(n-1,Math.floor(index)||0)),r=Math.max(0,Math.floor(radius)||0);
 return Array.from({length:Math.min(n-1,i+r)-Math.max(0,i-r)+1},(_,j)=>Math.max(0,i-r)+j);
}
export function createMediaWindow(feed,reels){
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),mounted=new Map();
 let frame=0,disposed=false,inView=typeof IntersectionObserver!=='function';
 function sync(){
   frame=0;if(disposed||feed.clientHeight<=0)return;
   const index=feedIndex(feed.scrollTop,feed.clientHeight,reels.length),wanted=new Set(mediaRange(index,reels.length));
   for(const [i,media] of mounted)if(!wanted.has(i)){media.replaceChildren();mounted.delete(i);}
   for(const i of wanted){
     if(!mounted.has(i)){
       const media=feed.children[i]?.querySelector('.reel-media');if(!media)continue;
       media.innerHTML=reelArt(reels[i].art);mounted.set(i,media);rasterizeCutouts(media);
     }
     const scene=mounted.get(i).querySelector('svg');
     if(inView&&!document.hidden&&!motion.matches&&i===index)scene?.unpauseAnimations?.();else scene?.pauseAnimations?.();
   }
 }
 function schedule(){if(!frame&&!disposed)frame=requestAnimationFrame(sync);}
 const visible=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries)if(e.target===feed)inView=e.isIntersecting&&e.intersectionRatio>.3;schedule();},{threshold:[0,.3,1]}):null;
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
 visible?.observe(feed);resize?.observe(feed);feed.addEventListener('scroll',schedule,{passive:true});motion.addEventListener?.('change',schedule);document.addEventListener('visibilitychange',schedule);window.addEventListener('resize',schedule);schedule();
 return ()=>{disposed=true;cancelAnimationFrame(frame);visible?.disconnect();resize?.disconnect();feed.removeEventListener('scroll',schedule);motion.removeEventListener?.('change',schedule);document.removeEventListener('visibilitychange',schedule);window.removeEventListener('resize',schedule);for(const media of mounted.values())media.replaceChildren();mounted.clear();};
}
