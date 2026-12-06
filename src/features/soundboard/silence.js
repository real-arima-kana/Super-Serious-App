// Non-destructive edge trim. Analyse decoded samples, not compressed bytes.
// Use a conservative threshold (at most -50 dBFS, and at least 34 dB below
// the selected range's peak) to protect quiet speech and fades.
const cache=new WeakMap();
export function trimSilence(buffer,window){
 const {start,end,length}=window;
 const rate=buffer.sampleRate;
 if(!Number.isFinite(rate)||rate<=0||!Number.isInteger(buffer.numberOfChannels)||buffer.numberOfChannels<1||typeof buffer.getChannelData!=='function')return window;
 const channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
 const first=Math.max(0,Math.floor(start*rate)),last=Math.min(channels[0].length,Math.ceil(end*rate));
 if(last-first<rate*.04)return window;
 let entries=cache.get(buffer);
 if(!entries){entries=new Map();cache.set(buffer,entries);}
 const key=start+':'+end;
 if(entries.has(key))return entries.get(key);
 function remember(value){if(entries.size>=16)entries.delete(entries.keys().next().value);entries.set(key,value);return value;}
 let peak=0;
 for(const samples of channels)for(let i=first;i<last;i++)peak=Math.max(peak,Math.abs(samples[i]));
 // Completely silent clips stay valid and playable.
 if(!Number.isFinite(peak)||peak===0)return remember(window);
 const threshold=Math.min(.00316227766,peak*.02);
 function audible(i){return channels.some(samples=>Math.abs(samples[i])>=threshold);}
 let a=first,b=last-1;
 while(a<last&&!audible(a))a++;
 while(b>=a&&!audible(b))b--;
 if(a>b)return remember(window);
 // Retain 12 ms of context on either side and ignore tiny changes (< 35 ms).
 // Do not touch internal pauses or extend an existing manual trim.
 const padding=Math.ceil(rate*.012),minCut=rate*.035;
 const trimmedStart=a-first>=minCut?Math.max(start,(a-padding)/rate):start;
 const trimmedEnd=last-1-b>=minCut?Math.min(end,(b+1+padding)/rate):end;
 if(trimmedEnd-trimmedStart<.005)return remember(window);
 return remember({start:trimmedStart,end:trimmedEnd,length:trimmedEnd-trimmedStart});
}
