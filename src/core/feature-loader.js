// A broken module or stylesheet must not prevent other apps from loading.
export function lazyFeature({id,label,load,style}){
 let stylePromise;
 function loadStyle(){if(!style)return Promise.resolve();if(!stylePromise){stylePromise=new Promise((resolve,reject)=>{const link=document.createElement('link');link.rel='stylesheet';link.href=style;link.onload=resolve;link.onerror=()=>{link.remove();reject(new Error('Could not load '+label+' styles'));};document.head.append(link);});stylePromise.catch(()=>{stylePromise=null;});}return stylePromise;}
 return {id,label,async mount(root,services){const [module]=await Promise.all([load(),loadStyle()]);const feature=module.default;if(!feature||feature.id!==id||typeof feature.mount!=='function')throw new Error('Invalid feature '+id);return feature.mount(root,services);}};
}
