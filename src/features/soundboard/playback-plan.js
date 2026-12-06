// A finite, sample-timed sequence; no timers or UI state in playback planning.
export const SEQUENCE_RATES=Object.freeze([1,1.5,2,0.65]);
export function playbackPlan(sound,mode,length){
 const base=Number.isFinite(sound.speed)&&sound.speed>0?sound.speed:1;
 if(mode!=='sequence')return [{rate:base,offset:0,loop:mode==='repeat'||sound.loop===true}];
 let offset=0;return SEQUENCE_RATES.map(multiplier=>{const rate=base*multiplier;const stage={rate,offset,loop:false};offset+=length/rate;return stage;});
}
