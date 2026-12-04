import {normalizeSound,playbackWindow} from './model.js';
import {STARTERS} from './starters.js';
import {dialog,notify} from '../../core/dom.js';
// The catalog links to the exact user-selected recordings. Files are stored locally,
// never transformed or re-encoded; the trim is only a playback boundary.
export const MEMES=Object.freeze([
  {
    "id": "meme-bomboclat",
    "name": "Bomboclat Wallahi",
    "color": "#61434d",
    "source": "https://www.myinstants.com/en/instant/bomboclat-wallahi-16805/"
  },
  {
    "id": "meme-drippy",
    "name": "Drippy Cheese",
    "color": "#62533f",
    "source": "https://www.myinstants.com/en/instant/drippy-cheese-98619/"
  },
  {
    "id": "meme-netherite",
    "name": "3 Netherite Ingots",
    "color": "#445747",
    "source": "https://www.myinstants.com/en/instant/3-netherite-ingots-23996/",
    "audioUrl": "https://www.myinstants.com/media/sounds/3-netherite-ingots.mp3",
    "trimTail": 2
  },
  {
    "id": "meme-oh-my-god",
    "name": "Oh My God",
    "color": "#394a59",
    "source": "https://www.myinstants.com/en/instant/oh-my-god-meme-88573/",
    "audioUrl": "https://www.myinstants.com/media/sounds/oh-my-god-meme.mp3"
  },
  {
    "id": "meme-deku",
    "name": "Deku Stop Diggling Me",
    "color": "#4c4565",
    "source": "https://www.101soundboards.com/sounds/66567650-deku-stop-tickling-me-1"
  }
].map(Object.freeze));
export function trimEnd(duration,tail=0){if(!Number.isFinite(duration)||duration<=0||!Number.isFinite(tail)||tail<0||duration-tail<.005)throw new Error('Audio is too short or invalid.');return tail?duration-tail:null;}
export function replaceDefaults(sounds,pack,starterIds){const ids=new Set([...starterIds,...pack.map(s=>s.id)]);return [...pack,...sounds.filter(s=>!ids.has(s.id))];}
export async function prepareMeme(spec,file,decode){
 if(!(file instanceof Blob)||!file.size)throw new Error('Choose a non-empty audio file.');
 const decoded=await decode(file);
 const sound=normalizeSound({id:spec.id,name:spec.name,color:spec.color,audio:file,start:0,end:trimEnd(decoded.duration,spec.trimTail??0),speed:1,volume:1,loop:false});
 playbackWindow(sound,decoded.duration);return sound;
}
export function openMemePack(engine,onInstall){
 const {d,content,open}=dialog('Meme pack');
 const ready=new Map(),rows=new Map();let closed=false,busy=false;
 const hint=document.createElement('p');hint.className='muted';hint.textContent='Download the original MP3s from the source links, then select them here. Your custom sounds will stay.';content.append(hint);
 const install=document.createElement('button');install.type='button';install.className='primary';
 function refresh(){install.disabled=busy||ready.size!==MEMES.length;install.textContent='Install meme pack ('+ready.size+'/'+MEMES.length+')';}
 for(const spec of MEMES){
   const row=document.createElement('div');row.className='field';const name=document.createElement('strong');name.textContent=spec.name;row.append(name);
   const link=document.createElement('a');link.href=spec.source;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Open original / download MP3';link.style.color='var(--accent)';row.append(link);
   const input=document.createElement('input');input.type='file';input.accept='audio/*,.mp3,.wav,.ogg,.m4a,.webm';input.setAttribute('aria-label','Audio for '+spec.name);
   const status=document.createElement('small');status.textContent=spec.trimTail?'Last 2 seconds excluded automatically.':'Full original audio.';
   let revision=0;
   async function load(file){const v=++revision;ready.delete(spec.id);refresh();status.textContent='Checking audio…';try{const sound=await prepareMeme(spec,file,b=>engine.decode(b));if(closed||v!==revision)return;ready.set(spec.id,sound);status.textContent='Ready'+(spec.trimTail?' · last 2 seconds excluded':'');}catch(e){if(!closed&&v===revision)status.textContent=e.message||'Invalid audio.';}finally{if(!closed)refresh();}}
   input.onchange=()=>{if(input.files[0])load(input.files[0]);};row.append(input,status);
   if(spec.audioUrl){const auto=document.createElement('button');auto.type='button';auto.className='secondary';auto.textContent='Try direct import';auto.onclick=async()=>{auto.disabled=true;const before=revision;try{const r=await fetch(spec.audioUrl,{mode:'cors',signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error('Download failed');const blob=await r.blob();if(!closed&&revision===before)await load(blob);}catch{if(!closed&&revision===before)status.textContent='Direct download unavailable. Use the original link and select the MP3.';}finally{auto.disabled=false;}};row.append(auto); }
   rows.set(spec.id,row);content.append(row);
 }
 install.onclick=async()=>{if(busy||closed||ready.size!==MEMES.length)return;busy=true;refresh();const selected=MEMES.map(s=>ready.get(s.id));try{await onInstall(old=>({...old,sounds:replaceDefaults(old.sounds,selected,STARTERS.map(s=>s.id))}));if(!closed){d.close();notify('Meme pack installed.');}}catch(e){if(!closed)notify(e.message||'Could not install meme pack.');}finally{busy=false;if(!closed)refresh();}};
 content.append(install);refresh();d.addEventListener('close',()=>{closed=true;ready.clear();});open();return d;
}
