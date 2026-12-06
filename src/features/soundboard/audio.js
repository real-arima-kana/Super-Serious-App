import {playbackWindow} from './model.js';
import {defaultPlaybackGain} from './loudness.js';
import {playbackPlan} from './playback-plan.js';
import {trimSilence} from './silence.js';
// Each play gets its own source and gain. Decode promises may be shared, never sources.
export class AudioEngine {
  #ctx;#master;#cache=new WeakMap();#active=new Set();#pending=new Set();#timers=new Set();#volume=1;#disposed=false;#emit;
  constructor(onChange=()=>{}){this.#emit=onChange;}
  get counts(){const m=new Map();for(const x of [...this.#active,...this.#pending,...this.#timers]){const c=m.get(x.id)||{playing:0,queued:0};if(this.#timers.has(x))c.queued++;else c.playing++;m.set(x.id,c);}return m;}
  #context(){if(this.#disposed)throw new Error('Audio is closed');if(!this.#ctx){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)throw new Error('Audio is unavailable');this.#ctx=new C();this.#master=this.#ctx.createGain();this.#master.gain.value=this.#volume;this.#master.connect(this.#ctx.destination);}return this.#ctx;}
  async unlock(){const c=this.#context();if(c.state!=='running')await c.resume();return c;}
  setVolume(value){this.#volume=value;if(this.#master)this.#master.gain.setTargetAtTime(value,this.#ctx.currentTime,.015);}
  async decode(blob){const c=this.#context();let p=this.#cache.get(blob);if(!p){p=blob.arrayBuffer().then(b=>c.decodeAudioData(b));this.#cache.set(blob,p);p.catch(()=>this.#cache.delete(blob));}return p;}
  #release(entry,stop=false){
    if(!this.#active.delete(entry))return;
    for(const source of entry.sources){source.onended=null;if(stop)try{source.stop();}catch{}source.disconnect();}
    entry.sources.clear();entry.gain.disconnect();
  }
  async play(sound,mode='normal'){
    if(this.#disposed)return;
    const token={id:sound.id};this.#pending.add(token);this.#emit();
    try{
      const [,buffer,level]=await Promise.all([this.unlock(),this.decode(sound.audio),defaultPlaybackGain(sound.audio)]);
      if(!this.#pending.has(token)||this.#disposed)return;
      const {start,end,length}=trimSilence(buffer,playbackWindow(sound,buffer.duration));
      const stages=playbackPlan(sound,mode,length);
      const gain=this.#ctx.createGain();gain.gain.value=sound.volume*level;gain.connect(this.#master);
      const entry={id:sound.id,gain,sources:new Set()};this.#pending.delete(token);this.#active.add(entry);
      // All four repetitions belong to one independent voice. Scheduling on the
      // audio clock avoids gaps, and stop cancels even sources not yet started.
      const when=stages.length>1?this.#ctx.currentTime+.015:0;
      try{
        for(const stage of stages){
          const source=this.#ctx.createBufferSource();entry.sources.add(source);
          source.buffer=buffer;source.playbackRate.value=stage.rate;source.connect(gain);
          source.onended=()=>{
            if(!entry.sources.delete(source))return;
            source.disconnect();
            if(entry.sources.size===0){this.#release(entry);this.#emit();}
          };
          if(stage.loop){source.loop=true;source.loopStart=start;source.loopEnd=end;source.start(when+stage.offset,start);}
          else source.start(when+stage.offset,start,length);
        }
      }catch(error){this.#release(entry,true);throw error;}
    }finally{this.#pending.delete(token);this.#emit();}
  }
  async schedule(sound,seconds,onError=console.error,mode='normal'){if(this.#disposed)return;const entry={id:sound.id,handle:null};this.#timers.add(entry);this.#emit();try{const ready=this.unlock();entry.handle=setTimeout(()=>{if(!this.#timers.delete(entry))return;this.#emit();this.play(sound,mode).catch(onError);},seconds*1000);await ready;}catch(e){clearTimeout(entry.handle);this.#timers.delete(entry);this.#emit();throw e;}}
  stop(id){for(const token of this.#pending)if(id==null||token.id===id)this.#pending.delete(token);for(const e of this.#timers)if(id==null||e.id===id){clearTimeout(e.handle);this.#timers.delete(e);}for(const e of this.#active)if(id==null||e.id===id){this.#release(e,true);}this.#emit();}
  dispose(){this.#disposed=true;this.stop();this.#ctx?.close().catch(()=>{});}
}
