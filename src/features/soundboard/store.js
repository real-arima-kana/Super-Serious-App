import {normalizeSound,normalizeSettings} from './model.js';
import {addStarterSounds,shouldSeedStarters} from './starters.js';
// A separate database and schema for this feature; no shared global state.
export class SoundboardStore {
  #db;
  async open(){this.#db=await new Promise((resolve,reject)=>{const r=indexedDB.open('super-serious.soundboard',1);r.onupgradeneeded=()=>r.result.createObjectStore('board');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Close the other app tab and try again.'));});return this;}
  async load(){const data=await new Promise((resolve,reject)=>{const t=this.#db.transaction('board','readonly');const r=t.objectStore('board').get('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});const state={sounds:(data?.sounds??[]).filter(s=>s.audio instanceof Blob).map(normalizeSound),settings:normalizeSettings(data?.settings)};if(data?.starterSetupComplete!==true){if(shouldSeedStarters(data,state.sounds))state.sounds=addStarterSounds(state.sounds);await this.save(state);}return state;}
  async save(state){await new Promise((resolve,reject)=>{const t=this.#db.transaction('board','readwrite');t.objectStore('board').put({...state,starterSetupComplete:true},'state');t.oncomplete=resolve;t.onabort=()=>reject(t.error||new Error('Could not save'));t.onerror=()=>reject(t.error);});}
  close(){this.#db?.close();}
}
