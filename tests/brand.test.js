import test from 'node:test';import assert from 'node:assert/strict';import {BRAND_TIMING,burstVector} from '../src/core/brand.js';
test('logo letters travel outwards in opposite directions',()=>{const a=burstVector(0,10,()=>.5),b=burstVector(9,10,()=>.5);assert.equal(a.x,-85);assert.equal(b.x,85);assert.ok(a.y<0&&b.y>0);assert.ok(Number.isFinite(burstVector(0,1,()=>.5).x));});
test('logo has a brief shake and a two second recovery',()=>{assert.ok(BRAND_TIMING.shake<500);assert.equal(BRAND_TIMING.hidden,2000);assert.ok(BRAND_TIMING.fade>0);});
