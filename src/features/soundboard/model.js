export const DEFAULT_SETTINGS=Object.freeze({columns:3,volume:1,haptics:true,theme:'dark'});
export const COLORS=['#454545','#75383e','#565656','#963f46','#373737','#5d292e','#666666','#ab4b53'];
// Recolour only the five stock tiles with their original palette; preserve user-selected colours.
const LEGACY_TILE_COLORS=Object.freeze({'meme-bomboclat':['#61434d','#75383e'],'meme-drippy':['#62533f','#454545'],'meme-netherite':['#445747','#565656'],'meme-oh-my-god':['#394a59','#963f46'],'meme-deku':['#4c4565','#373737']});
export function soundColor(id,color){if(typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color))return COLORS[0];const pair=Object.hasOwn(LEGACY_TILE_COLORS,id)?LEGACY_TILE_COLORS[id]:null;return pair&&color.toLowerCase()===pair[0]?pair[1]:color;}
export function clamp(n,min,max,fallback){return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;}
export function normalizeSettings(s={}){return {columns:Math.round(clamp(s.columns,2,5,3)),volume:clamp(s.volume,0,1,1),haptics:typeof s.haptics==='boolean'?s.haptics:true,theme:['dark','light','midnight'].includes(s.theme)?s.theme:'dark'};}
export function normalizeSound(s={}){return {id:typeof s.id==='string'&&s.id?s.id:crypto.randomUUID(),name:typeof s.name==='string'?s.name.slice(0,80):'',color:soundColor(s.id,s.color),volume:clamp(s.volume,0,1,1),speed:clamp(s.speed,.5,2,1),start:clamp(s.start,0,86400,0),end:s.end==null?null:clamp(s.end,0,86400,null),loop:s.loop===true,audio:s.audio,image:s.image instanceof Blob?s.image:null};}
export function moveItem(items,from,to){if(from===to||from<0||to<0||from>=items.length||to>=items.length)return [...items];const result=[...items];result.splice(to,0,result.splice(from,1)[0]);return result;}
export function playbackWindow(sound,duration){const start=clamp(sound.start,0,duration,0),end=clamp(sound.end??duration,0,duration,duration);if(end-start<.005)throw new Error('The selected audio range is empty.');return {start,end,length:end-start};}
