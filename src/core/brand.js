// Self-contained header Easter egg. No feature state, audio or external assets.
export const BRAND_TIMING=Object.freeze({shake:350,burst:520,hidden:2000,fade:430});
export function burstVector(index,count,random=Math.random){
 const position=count>1?index/(count-1)*2-1:0;
 const direction=index%2===0?-1:1;
 return {x:position*85+(random()-.5)*70,y:direction*(35+random()*90),rotation:(random()-.5)*380};
}
export function attachBrandExplosion(button){
 const label=button.textContent,wordmark=document.createElement('span');wordmark.className='brand-wordmark';wordmark.setAttribute('aria-hidden','true');
 const letters=[];
 for(const character of label){
   if(character===' '){wordmark.append(document.createTextNode(' '));continue;}
   const span=document.createElement('span');span.className='brand-letter';span.textContent=character;wordmark.append(span);letters.push(span);
 }
 button.replaceChildren(wordmark);button.setAttribute('aria-label',label+' Activate logo animation');
 let busy=false;
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 async function explode(){
   if(busy)return;
   busy=true;button.setAttribute('aria-disabled','true');
   const animations=[];
   function animate(target,frames,options){const animation=target.animate(frames,options);animations.push(animation);return animation;}
   try{
     const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
     if(typeof button.animate!=='function'||reduced){
       wordmark.style.opacity='0';await wait(BRAND_TIMING.hidden);
     }else{
       await animate(button,[{transform:'translateX(0) rotate(0deg)'},{transform:'translateX(-3px) rotate(-2deg)'},{transform:'translateX(4px) rotate(2deg)'},{transform:'translateX(-5px) rotate(-3deg)'},{transform:'translateX(5px) rotate(3deg)'},{transform:'translateX(-3px) rotate(-2deg)'},{transform:'translateX(0) rotate(0deg)'}],{duration:BRAND_TIMING.shake,easing:'linear'}).finished;
       for(let i=0;i<letters.length;i++){
         const {x,y,rotation}=burstVector(i,letters.length);
         animate(letters[i],[{transform:'translate(0,0) rotate(0deg) scale(1)',opacity:1},{transform:'translate('+x*.45+'px,'+y*.45+'px) rotate('+rotation*.4+'deg) scale(1.13)',color:'var(--accent)',opacity:1,offset:.25},{transform:'translate('+x+'px,'+y+'px) rotate('+rotation+'deg) scale(.25)',color:'var(--accent)',opacity:0}],{duration:BRAND_TIMING.burst,easing:'cubic-bezier(.12,.72,.24,1)',fill:'forwards'});
       }
       await wait(BRAND_TIMING.hidden);
     }
     for(const a of animations)a.cancel();
     wordmark.style.opacity='';
     if(typeof button.animate==='function'&&!reduced)await animate(wordmark,[{opacity:0},{opacity:1}],{duration:BRAND_TIMING.fade,easing:'ease-out'}).finished;
   }catch{
     // Animation cancellation or an unsupported browser must never hide the logo.
   }finally{
     for(const a of animations)a.cancel();
     wordmark.style.opacity='';button.removeAttribute('aria-disabled');busy=false;
   }
 }
 button.addEventListener('click',explode);
}
