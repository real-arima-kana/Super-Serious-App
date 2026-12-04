import {FeatureRegistry} from './core/registry.js';
import {soundboard} from './features/soundboard/index.js';
const registry=new FeatureRegistry().register(soundboard);
const app=document.querySelector('#app');
const header=document.createElement('header');header.className='app-header';
const brand=document.createElement('h1');brand.textContent='super serious app.';header.append(brand);
const host=document.createElement('section');host.className='feature-host';app.append(header,host);
let active=null,navVersion=0;
async function navigate(id){const feature=registry.get(id);if(!feature)return;const version=++navVersion;active?.();active=null;host.replaceChildren();delete document.documentElement.dataset.theme;const target=document.createElement('div');host.append(target);try{const dispose=await feature.mount(target,{setTheme(theme){if(version===navVersion)document.documentElement.dataset.theme=theme;}});if(version!==navVersion){dispose?.();return;}active=dispose;}catch(e){if(version===navVersion){target.textContent='Could not open this feature. Try reloading.';console.error(e);}}}
if(registry.list().length>1){const nav=document.createElement('nav');for(const f of registry.list()){const b=document.createElement('button');b.textContent=f.label;b.onclick=()=>navigate(f.id);nav.append(b);}header.after(nav);}
navigate('soundboard');
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js').catch(console.warn);
