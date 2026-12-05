import test from 'node:test';import assert from 'node:assert/strict';import {closestSlot} from '../src/features/soundboard/reorder.js';
const slots=[{left:0,top:0,width:100,height:100},{left:110,top:0,width:100,height:100},{left:0,top:110,width:100,height:100}];
test('nearest tile works across rows and in gaps',()=>{assert.equal(closestSlot(slots,20,20),0);assert.equal(closestSlot(slots,150,60),1);assert.equal(closestSlot(slots,55,160),2);assert.equal(closestSlot([],0,0),-1);});
