// Pointer-based sorting works with mouse, pen and touch. The grid is the only
// owner of this gesture; no knowledge of the app shell or sound data is needed.
export function closestSlot(rects,x,y){
 let best=-1,distance=Infinity;
 rects.forEach((r,i)=>{const d=(x-(r.left+r.width/2))**2+(y-(r.top+r.height/2))**2;if(d<distance){distance=d;best=i;}});
 return best;
}
export function createReorder(grid,{enabled,onMove,onLift=()=>{}}){
 let drag=null,suppressClick=false,frame=0;
 const wrappers=()=>Array.from(grid.children).filter(el=>el.hasAttribute('data-sound-id'));
 function scrollParent(){let el=grid.parentElement;while(el){if(/auto|scroll/.test(getComputedStyle(el).overflowY))return el;el=el.parentElement;}return null;}
 function animateShift(before,items){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(const el of items){if(el===drag?.item)continue;const old=before.get(el),next=el.getBoundingClientRect(),tile=el.firstElementChild;if(!old||!tile)continue;const x=old.left-next.left,y=old.top-next.top;if(!x&&!y)continue;tile.getAnimations?.().forEach(a=>a.cancel());tile.animate?.([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate(0,0)'}],{duration:180,easing:'cubic-bezier(.2,.75,.25,1)'});}}
 function place(x,y){
   if(!drag?.started)return;
   drag.ghost.style.left=(x-drag.offsetX)+'px';drag.ghost.style.top=(y-drag.offsetY)+'px';
   const items=wrappers(),to=closestSlot(items.map(el=>el.getBoundingClientRect()),x,y),from=items.indexOf(drag.item);
   if(to<0||from<0||to===from)return;
   const before=new Map(items.map(el=>[el,el.getBoundingClientRect()]));
   const target=items[to];grid.insertBefore(drag.item,to>from?target.nextSibling:target);
   animateShift(before,items);
 }
 function autoScroll(){
   frame=0;if(!drag?.started)return;
   const scroller=drag.scroller;
   if(scroller){const r=scroller.getBoundingClientRect(),top=Math.max(0,r.top),bottom=Math.min(innerHeight,r.bottom),edge=Math.min(65,(bottom-top)/4);let delta=0;
     if(drag.y<top+edge)delta=-Math.min(18,(top+edge-drag.y)*.28);
     else if(drag.y>bottom-edge)delta=Math.min(18,(drag.y-bottom+edge)*.28);
     if(delta){const old=scroller.scrollTop;scroller.scrollTop+=delta;if(old!==scroller.scrollTop)place(drag.x,drag.y);}
   }
   frame=requestAnimationFrame(autoScroll);
 }
 function begin(e){
   if(drag||!enabled()||!e.isPrimary||e.button!==0)return;
   const tile=e.target.closest?.('.sound-tile'),item=tile?.parentElement;if(!item||item.parentElement!==grid||!item.hasAttribute('data-sound-id'))return;
   suppressClick=false;
   const rect=tile.getBoundingClientRect();
   drag={pointerId:e.pointerId,item,tile,original:wrappers(),startX:e.clientX,startY:e.clientY,x:e.clientX,y:e.clientY,offsetX:e.clientX-rect.left,offsetY:e.clientY-rect.top,rect,scroller:scrollParent(),started:false,ghost:null};
   window.addEventListener('pointermove',move,{passive:false});window.addEventListener('pointerup',up);window.addEventListener('pointercancel',cancelPointer);window.addEventListener('blur',cancel);
 }
 function move(e){
   if(!drag||e.pointerId!==drag.pointerId)return;
   if(!enabled()||!drag.item.isConnected){cancel();return;}
   drag.x=e.clientX;drag.y=e.clientY;
   if(!drag.started){
     if(Math.hypot(drag.x-drag.startX,drag.y-drag.startY)<8)return;
     drag.started=true;suppressClick=true;
     const ghost=document.createElement('div');ghost.className='soundboard soundboard-drag-ghost';ghost.setAttribute('aria-hidden','true');ghost.inert=true;
     ghost.style.width=drag.rect.width+'px';ghost.style.height=drag.rect.height+'px';ghost.append(drag.tile.cloneNode(true));document.body.append(ghost);drag.ghost=ghost;
     drag.item.classList.add('drag-source');grid.classList.add('is-dragging');
     try{grid.setPointerCapture(e.pointerId);}catch{}
     onLift();frame=requestAnimationFrame(autoScroll);
   }
   if(e.cancelable)e.preventDefault();place(drag.x,drag.y);
 }
 function finish(commit){
   if(!drag)return;const d=drag;drag=null;
   window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',cancelPointer);window.removeEventListener('blur',cancel);
   cancelAnimationFrame(frame);frame=0;
   if(!d.started)return;
   const finalIndex=wrappers().indexOf(d.item),initialIndex=d.original.indexOf(d.item);
   d.ghost?.remove();d.item.classList.remove('drag-source');grid.classList.remove('is-dragging');
   try{if(grid.hasPointerCapture(d.pointerId))grid.releasePointerCapture(d.pointerId);}catch{}
   if(!commit){const add=grid.querySelector('.add-tile');for(const el of d.original)if(el.parentElement===grid)grid.insertBefore(el,add);}
   else if(finalIndex>=0&&finalIndex!==initialIndex)onMove(d.item.dataset.soundId,finalIndex);
 }
 function up(e){if(drag&&e.pointerId===drag.pointerId)finish(true);}
 function cancelPointer(e){if(drag&&e.pointerId===drag.pointerId)finish(false);}
 function cancel(){finish(false);}
 function click(e){if(suppressClick&&e.detail!==0){suppressClick=false;e.preventDefault();e.stopImmediatePropagation();}}
 function resetClick(){if(!drag)suppressClick=false;}
 function key(e){if(!enabled()||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;const item=e.target.closest?.('[data-sound-id]');if(item?.parentElement!==grid)return;const items=wrappers(),i=items.indexOf(item),columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length,delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[e.key],to=Math.max(0,Math.min(items.length-1,i+delta));e.preventDefault();if(to!==i)onMove(item.dataset.soundId,to,true);}
 grid.addEventListener('pointerdown',resetClick,true);grid.addEventListener('pointerdown',begin);grid.addEventListener('click',click,true);grid.addEventListener('keydown',key);
 return {cancel,dispose(){cancel();grid.removeEventListener('pointerdown',resetClick,true);grid.removeEventListener('pointerdown',begin);grid.removeEventListener('click',click,true);grid.removeEventListener('keydown',key);}};
}
