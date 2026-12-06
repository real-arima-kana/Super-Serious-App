import test from 'node:test';import assert from 'node:assert/strict';import {normalizeSettings,normalizeSound,moveItem,playbackWindow,soundColor} from '../src/features/soundboard/model.js';import {FeatureRegistry} from '../src/core/registry.js';
test('settings validate all ranges',()=>assert.deepEqual(normalizeSettings({columns:100,volume:-1,haptics:0,theme:'x'}),{columns:5,volume:0,haptics:true,theme:'dark'}));
test('invalid sound fields are normalized',()=>{const s=normalizeSound({volume:99,speed:0,color:'bad',start:-1});assert.equal(s.volume,1);assert.equal(s.speed,.5);assert.equal(s.start,0);assert.match(s.color,/^#/);});
test('reordering is immutable and bounds-safe',()=>{const a=[1,2,3];assert.deepEqual(moveItem(a,0,2),[2,3,1]);assert.deepEqual(a,[1,2,3]);assert.deepEqual(moveItem(a,0,-1),a);});
test('trim ranges validated',()=>{assert.deepEqual(playbackWindow({start:1,end:8},5),{start:1,end:5,length:4});assert.throws(()=>playbackWindow({start:3,end:2},5));});
test('feature registry rejects duplicate IDs',()=>{const f={id:'soundboard',mount(){}};const r=new FeatureRegistry().register(f);assert.equal(r.get('soundboard'),f);assert.throws(()=>r.register(f));});

test('only original stock tile colours migrate to the red and grey palette',()=>{assert.equal(soundColor('meme-bomboclat','#61434d'),'#75383e');assert.equal(soundColor('meme-bomboclat','#123456'),'#123456');assert.equal(soundColor('custom','#61434d'),'#61434d');assert.equal(soundColor('meme-bomboclat','#75383e'),'#75383e');});
