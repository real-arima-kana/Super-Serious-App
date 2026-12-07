import {feedIndex} from './model.js';
// Move the existing feed into a modal so interactions and position are retained.
// Native fullscreen is optional; show the modal after the native request so it
// is on top of the fullscreen element and subsequent sheets can appear above it.
export function createImmersive(root,feed,top,nav,{beforeExit=()=>{}}={}){
 const modal=document.createElement('dialog');modal.className='reels-immersive';modal.setAttribute('aria-label','Full-screen reels preview');
 const view=document.createElement('div');view.className='reels-page reels-full-view';modal.append(view);
 let active=false,nativeOwned=false,pending=false,disposed=false,frame=0,generation=0;
 const index=()=>feedIndex(feed.scrollTop,feed.clientHeight,feed.children.length);
 function restore(i){
   cancelAnimationFrame(frame);
   const apply=()=>{feed.scrollTop=i*feed.clientHeight;};
   apply();frame=requestAnimationFrame(()=>{frame=0;apply();});
 }
 function leaveNative(){
   if(document.fullscreenElement!==document.documentElement||typeof document.exitFullscreen!=='function')return Promise.resolve();
   try{return Promise.resolve(document.exitFullscreen()).catch(()=>{});}catch{return Promise.resolve();}
 }
 function exit(){
   if(!active)return;
   const i=index(),ticket=++generation;active=false;beforeExit();
   root.append(feed,top);modal.close();modal.remove();restore(i);
   const owned=nativeOwned;nativeOwned=false;
   if(owned)leaveNative().then(()=>{if(!active&&!disposed&&generation===ticket)restore(i);});
   root.querySelector('.reels-expand')?.focus({preventScroll:true});
 }
 function show(i){
   if(disposed||root.closest('[inert]'))return false;
   active=true;view.append(feed,top,nav);document.body.append(modal);
   try{modal.showModal();}catch{active=false;root.append(feed,top);modal.remove();restore(i);return false;}
   restore(i);return true;
 }
 function enter(){
   if(active||pending||disposed)return;
   const i=index();++generation;
   if(document.fullscreenElement||typeof document.documentElement.requestFullscreen!=='function'){show(i);return;}
   // Invoke inside the original button click to preserve user activation.
   pending=true;
   let request;
   try{request=document.documentElement.requestFullscreen();}
   catch{pending=false;show(i);return;}
   Promise.resolve(request).then(()=>{
     pending=false;
     const owns=document.fullscreenElement===document.documentElement;
     nativeOwned=owns;
     if(!show(i)){nativeOwned=false;if(owns)leaveNative();}
   },()=>{pending=false;show(i);});
 }
 function onNativeChange(){if(active&&nativeOwned&&!document.fullscreenElement){nativeOwned=false;exit();}}
 function cancel(e){e.preventDefault();exit();}
 modal.addEventListener('cancel',cancel);document.addEventListener('fullscreenchange',onNativeChange);
 return {enter,exit,get active(){return active;},dispose(){disposed=true;exit();cancelAnimationFrame(frame);document.removeEventListener('fullscreenchange',onNativeChange);modal.removeEventListener('cancel',cancel);modal.remove();}};
}
