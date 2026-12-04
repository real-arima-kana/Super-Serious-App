// Native scroll snapping owns the gesture; features have no navigation dependencies.
export function pageIndex(offset,width,count){if(!Number.isFinite(offset)||!Number.isFinite(width)||width<=0||count<1)return 0;return Math.max(0,Math.min(count-1,Math.round(offset/width)));}
export function createPager(host,nav,features,{onError=console.error}={}){
 if(!features.length)throw new Error('No features registered');
 const pages=features.map(feature=>{
   const panel=document.createElement('section');panel.className='app-page';panel.setAttribute('aria-label',feature.label);
   // Shell layout is outside the feature's own root, so feature class changes cannot break paging.
   const wrapper=document.createElement('div');wrapper.className='app-page-content';
   const root=document.createElement('div');wrapper.append(root);panel.append(wrapper);host.append(panel);
   return {feature,panel,root,theme:null,started:false,dispose:null};
 });
 let selected=-1,frame=0,destroyed=false;
 const buttons=pages.map((page,index)=>{const b=document.createElement('button');b.type='button';b.className='page-dot';b.setAttribute('aria-label',page.feature.label);b.title=page.feature.label;b.onclick=()=>go(index);nav.append(b);return b;});
 nav.hidden=pages.length<2;
 function go(index){if(destroyed||!pages[index])return;host.scrollTo({left:index*host.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 async function mount(page){
   if(page.started||destroyed)return;
   page.started=true;page.panel.setAttribute('aria-busy','true');
   try{
     const dispose=await page.feature.mount(page.root,{setTheme(theme){if(destroyed)return;page.theme=theme;if(pages[selected]===page)document.documentElement.dataset.theme=theme;}});
     if(destroyed){dispose?.();return;}page.dispose=dispose;
   }catch(error){
     if(destroyed)return;
     page.root.replaceChildren();const msg=document.createElement('p');msg.className='page-error';msg.textContent='Could not open this page.';
     const retry=document.createElement('button');retry.type='button';retry.className='secondary';retry.textContent='Retry';
     retry.onclick=()=>{page.root.replaceChildren();page.started=false;mount(page);};page.root.append(msg,retry);onError(error);
   }finally{page.panel.removeAttribute('aria-busy');}
 }
 function select(index){if(index===selected||destroyed)return;selected=index;pages.forEach((page,i)=>{page.panel.inert=i!==index;buttons[i].setAttribute('aria-current',i===index?'true':'false');});const page=pages[index];if(page.theme!==null)document.documentElement.dataset.theme=page.theme;mount(page);}
 function sync(){frame=0;select(pageIndex(host.scrollLeft,host.clientWidth,pages.length));}
 function onScroll(){if(!frame)frame=requestAnimationFrame(sync);}
 function onKey(e){if(e.target!==host||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();go(Math.max(0,Math.min(pages.length-1,selected+(e.key==='ArrowRight'?1:-1))));}
 host.addEventListener('scroll',onScroll,{passive:true});host.addEventListener('keydown',onKey);host.tabIndex=0;host.setAttribute('aria-label','App pages');
 select(0);
 return ()=>{destroyed=true;cancelAnimationFrame(frame);host.removeEventListener('scroll',onScroll);host.removeEventListener('keydown',onKey);for(const page of pages){try{page.dispose?.();}catch(error){onError(error);}}host.replaceChildren();nav.replaceChildren();};
}
