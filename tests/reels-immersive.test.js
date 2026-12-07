import test from 'node:test';import assert from 'node:assert/strict';
import {createImmersive} from '../src/features/reels/immersive.js';
function setup(native){
 const listeners=new Map();
 class Element{
   constructor(tag){this.tag=tag;this.children=[];this.parent=null;this.scrollTop=0;this.open=false;this.handlers=new Map();}
   append(...items){for(const x of items){x.remove();x.parent=this;this.children.push(x);}}
   remove(){if(this.parent){const parent=this.parent;parent.children=parent.children.filter(x=>x!==this);this.parent=null;}}
   setAttribute(){} closest(){return null;} querySelector(){return null;}
   showModal(){this.open=true;}close(){this.open=false;}
   addEventListener(n,f){this.handlers.set(n,f);}removeEventListener(n){this.handlers.delete(n);}
   get clientHeight(){return this.parent?.className==='reels-page reels-full-view'?800:500;}
 }
 const document={createElement:t=>new Element(t),body:new Element('body'),documentElement:new Element('html'),fullscreenElement:null,addEventListener(n,f){listeners.set(n,f)},removeEventListener(n){listeners.delete(n)}};
 if(native){document.documentElement.requestFullscreen=()=>{if(native==='reject')return Promise.reject(Error('denied'));document.fullscreenElement=document.documentElement;return Promise.resolve();};document.exitFullscreen=()=>{document.fullscreenElement=null;listeners.get('fullscreenchange')?.();return Promise.resolve();};}
 const old={document:globalThis.document,requestAnimationFrame:globalThis.requestAnimationFrame,cancelAnimationFrame:globalThis.cancelAnimationFrame};
 globalThis.document=document;globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
 const root=new Element('div'),feed=new Element('section'),top=new Element('header'),nav=new Element('nav');
 feed.append(...Array.from({length:5},()=>new Element('article')));root.append(feed,top);feed.scrollTop=1000;
 const immersive=createImmersive(root,feed,top,nav);
 return {document,root,feed,immersive,listeners,cleanup(){immersive.dispose();for(const [key,value] of Object.entries(old)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}}};
}
test('modal fallback keeps the same feed and current post on entry and exit',()=>{const s=setup(false);try{s.immersive.enter();assert.equal(s.immersive.active,true);assert.equal(s.feed.scrollTop,1600);s.feed.scrollTop=2400;s.immersive.exit();assert.equal(s.immersive.active,false);assert.equal(s.feed.parent,s.root);assert.equal(s.feed.scrollTop,1500);}finally{s.cleanup();}});
test('native fullscreen exit restores normal mode and denied fullscreen falls back',async()=>{for(const native of [true,'reject']){const s=setup(native);try{s.immersive.enter();await Promise.resolve();assert.equal(s.immersive.active,true);assert.equal(s.feed.scrollTop,1600);if(native===true){s.document.fullscreenElement=null;s.listeners.get('fullscreenchange')();assert.equal(s.immersive.active,false);}else s.immersive.exit();assert.equal(s.feed.parent,s.root);assert.equal(s.feed.scrollTop,1000);}finally{s.cleanup();}}});
