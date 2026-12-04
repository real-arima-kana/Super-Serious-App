// Bundled defaults use the same versioned backup format as user exports.
import {importBoard} from './backup.js';
const LEGACY_IDS=new Set(["starter-pop","starter-boing","starter-chime","starter-bonk","starter-laser","starter-drumroll"]);
export const DEFAULT_PACK_VERSION=1;
export function needsDefaults(data,sounds){return !data||(!data.defaultPackVersion&&(sounds.length===0||sounds.some(s=>LEGACY_IDS.has(s.id))));}
export function mergeDefaults(sounds,defaults,replaceLegacy=false){const kept=replaceLegacy?sounds.filter(s=>!LEGACY_IDS.has(s.id)):sounds.slice();const ids=new Set(kept.map(s=>s.id));const missing=defaults.filter(s=>!ids.has(s.id));return replaceLegacy?[...missing,...kept]:[...kept,...missing];}
export async function loadDefaults(){const response=await fetch(new URL('./default-board.json',import.meta.url));if(!response.ok)throw new Error('Default soundboard unavailable.');return importBoard(await response.blob());}
