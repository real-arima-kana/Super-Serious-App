import {normalizeSound,normalizeSettings} from './model.js';
import {DEFAULT_PACK_VERSION,loadDefaults,needsDefaults,mergeDefaults} from './defaults.js';
// A separate database and schema for this feature; no shared global state.
export class SoundboardStore {
  #db;
  async open(){this.#db=await new Promise((resolve,reject)=>{const r=indexedDB.open('super-serious.soundboard',1);r.onupgradeneeded=()=>r.result.createObjectStore('board');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Close the other app tab and try again.'));});return this;}
  async load(){const data=await new Promise((resolve,reject)=>{const t=this.#db.transaction('board','readonly');const r=t.objectStore('board').get('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});const state={sounds:(data?.sounds??[]).filter(s=>s.audio instanceof Blob).map(normalizeSound),settings:normalizeSettings(data?.settings)};if(data?.defaultPackVersion!==DEFAULT_PACK_VERSION){if(needsDefaults(data,state.sounds)){try{const defaults=await loadDefaults();state.sounds=mergeDefaults(state.sounds,defaults.sounds,true);if(!data)state.settings=defaults.settings;}catch(error){if(!data)throw error;console.warn('Default soundboard upgrade deferred',error);return state;}}await this.save(state);}return state;}
  async save(state){await new Promise((resolve,reject)=>{const t=this.#db.transaction('board','readwrite');t.objectStore('board').put({...state,defaultPackVersion:DEFAULT_PACK_VERSION},'state');t.oncomplete=resolve;t.onabort=()=>reject(t.error||new Error('Could not save'));t.onerror=()=>reject(t.error);});}
  close(){this.#db?.close();}
}
