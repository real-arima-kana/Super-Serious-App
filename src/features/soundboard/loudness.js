// Playback-only gains measured with ITU-R BS.1770 integrated loudness, target -18 LUFS.
// Netherite was measured with the original saved trim. Match original bytes,
// not tile IDs, so edited/replaced audio is never given the wrong gain.
const recordings=new Map([
  [
    36190,
    {
      "hash": "9d7ebcc4b6b4c5578f163777c0e829d105255f441a6a311c179591ef0d7f8fee",
      "gain": 8.790225
    }
  ],
  [
    34944,
    {
      "hash": "33571dc42ccfd4bb24ce1795cb165f22e66093f49711a0fb9548b28bda8f9358",
      "gain": 1.42725
    }
  ],
  [
    151533,
    {
      "hash": "7a8963592eadb6f14725b0649dc3bf0ef70f22d67523744ece94ee3bf45762e1",
      "gain": 1.127197
    }
  ],
  [
    27002,
    {
      "hash": "a7644c29ba16e100b3d57d171539691e302545ca098ff18c77cc8748178ae0df",
      "gain": 0.248313
    }
  ],
  [
    307306,
    {
      "hash": "f89b2b4f5d6424b14ae8630d76d142f1ddb2205edb3003b83ce2ad889ab58684",
      "gain": 0.39355
    }
  ]
]);
const cache=new WeakMap();
export function defaultPlaybackGain(blob){
 if(!blob||!recordings.has(blob.size)||!globalThis.crypto?.subtle)return Promise.resolve(1);
 if(!cache.has(blob)){
   const expected=recordings.get(blob.size);
   const gain=blob.arrayBuffer().then(bytes=>globalThis.crypto.subtle.digest('SHA-256',bytes)).then(hash=>{
     const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
     return hex===expected.hash?expected.gain:1;
   }).catch(()=>1);
   cache.set(blob,gain);
 }
 return cache.get(blob);
}
