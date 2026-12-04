import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {webcrypto} from 'node:crypto';import {defaultPlaybackGain} from '../src/features/soundboard/loudness.js';
if(!globalThis.crypto?.subtle)Object.defineProperty(globalThis,'crypto',{value:webcrypto,configurable:true});
test('exact original audio receives measured gain regardless of tile metadata',async()=>{
 const board=JSON.parse(await readFile(new URL('../src/features/soundboard/default-board.json',import.meta.url),'utf8'));
 const expected=new Map([[36190,8.790225],[34944,1.42725],[151533,1.127197],[27002,0.248313],[307306,0.39355]]);
 assert.equal(board.sounds.length,5);
 for(const sound of board.sounds){const bytes=Buffer.from(sound.audio.split(',')[1],'base64');const blob=new Blob([bytes]);assert.equal(await defaultPlaybackGain(blob),expected.get(bytes.length));assert.equal(await defaultPlaybackGain(blob),expected.get(bytes.length));bytes[0]^=1;assert.equal(await defaultPlaybackGain(new Blob([bytes])),1);}
});
test('unrelated custom audio retains unity gain',async()=>assert.equal(await defaultPlaybackGain(new Blob(['custom'])),1));
