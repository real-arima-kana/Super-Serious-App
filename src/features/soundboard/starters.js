// Original synthesised PCM WAV samples. No network, permissions or third-party assets.
import {normalizeSound} from './model.js';
export const STARTERS=Object.freeze([
  {
    "id": "starter-pop",
    "name": "Pop",
    "color": "#61434d",
    "duration": 0.23
  },
  {
    "id": "starter-boing",
    "name": "Boing",
    "color": "#445747",
    "duration": 0.62
  },
  {
    "id": "starter-chime",
    "name": "Chime",
    "color": "#394a59",
    "duration": 1
  },
  {
    "id": "starter-bonk",
    "name": "Bonk",
    "color": "#62533f",
    "duration": 0.35
  },
  {
    "id": "starter-laser",
    "name": "Laser",
    "color": "#4c4565",
    "duration": 0.48
  },
  {
    "id": "starter-drumroll",
    "name": "Drumroll",
    "color": "#3c3b54",
    "duration": 2.2
  }
].map(Object.freeze));
export function renderStarter(kind,rate=22050){
  const durations={pop:.23,boing:.62,chime:1,bonk:.35,laser:.48,drumroll:2.2};
  if(!Object.hasOwn(durations,kind))throw new Error("Unknown starter sound");
  const duration=durations[kind],count=Math.round(rate*duration),bytes=new Uint8Array(44+count*2),view=new DataView(bytes.buffer);
  const tag=(offset,s)=>{for(let i=0;i<s.length;i++)bytes[offset+i]=s.charCodeAt(i);};
  tag(0,"RIFF");view.setUint32(4,bytes.length-8,true);tag(8,"WAVE");tag(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);tag(36,"data");view.setUint32(40,count*2,true);
  let seed=123456789,phase=0,low=0;
  const tau=2*Math.PI;
  for(let i=0;i<count;i++){
    const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/2147483648-1;
    let x=0;
    switch(kind){
      case "pop":phase+=tau*(100+540*Math.exp(-t*25))/rate;x=(Math.sin(phase)*.73+noise*.15)*Math.exp(-t*21);break;
      case "boing":phase+=tau*(190+160*Math.exp(-t*7)+35*Math.sin(tau*11*t)*Math.exp(-t*3))/rate;x=(Math.sin(phase)*.68+Math.sin(phase*2)*.2)*Math.exp(-t*5);break;
      case "chime":x=(Math.sin(tau*659.25*t)*.44+Math.sin(tau*987.77*t)*.22+Math.sin(tau*1318.5*t)*.12)*Math.exp(-t*5);break;
      case "bonk":x=(Math.sin(tau*185*t)*.55+Math.sin(tau*431*t)*.24+noise*.15)*Math.exp(-t*15);break;
      case "laser":phase+=tau*(160+1650*Math.exp(-t*7))/rate;x=(Math.sin(phase)*.65+Math.sin(phase*2)*.12)*Math.exp(-t*4);break;
      case "drumroll":{
        const beat=t<1.78?t%.085:t-1.78;low=.9*low+.1*noise;
        x=(noise*.28+low*.44+Math.sin(tau*95*beat)*.19)*Math.exp(-beat*(t<1.78?30:10))*(.55+.45*t/duration);break;
      }
    }
    // Avoid discontinuities at the beginning and end; leave headroom for overlapping taps.
    const envelope=Math.min(1,t/.003,(duration-t)/.025);
    view.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,x*envelope*.82))*32767),true);
  }
  return bytes;
}
export function missingStarters(sounds,specs){const ids=new Set(sounds.map(sound=>sound.id));return specs.filter(spec=>!ids.has(spec.id));}
export function addStarterSounds(sounds){return [...sounds,...missingStarters(sounds,STARTERS).map(spec=>normalizeSound({id:spec.id,name:spec.name,color:spec.color,audio:new Blob([renderStarter(spec.id.slice(8))],{type:'audio/wav'})}))];}

// A one-time upgrade for older empty boards, not a reset of a user's library.
export function shouldSeedStarters(data,sounds){return data?.starterSetupComplete!==true&&sounds.length===0;}
