// Temporary local feed; swap this data source for real content when needed.
export const DEMO_REELS=Object.freeze([
 Object.freeze({id:'demo-1',creator:'super.serious',initial:'S',caption:'A very serious reel.',audio:'Original audio',likes:128,comments:8,shares:12,art:'one'}),
 Object.freeze({id:'demo-2',creator:'not.so.serious',initial:'N',caption:'Another day, another reel.',audio:'Original audio',likes:2400,comments:24,shares:86,art:'two'}),
 Object.freeze({id:'demo-3',creator:'totally.serious',initial:'T',caption:'Nothing to see here. Yet.',audio:'Original audio',likes:342,comments:13,shares:20,art:'three'})
]);
export function formatCount(value){
 const n=Math.max(0,Math.floor(Number(value)||0));
 if(n>=1000000)return (n/1000000).toFixed(1).replace(/\.0$/,'')+'M';
 if(n>=1000)return (n/1000).toFixed(1).replace(/\.0$/,'')+'K';
 return String(n);
}
export function createReelState(){return {liked:false,saved:false,following:false,comments:[]};}
export function displayedLikes(reel,state){return reel.likes+(state.liked?1:0);}
