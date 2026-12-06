import {FeatureRegistry} from './core/registry.js';
import {lazyFeature} from './core/feature-loader.js';
import {createPager} from './core/pager.js';
import {attachBrandExplosion} from './core/brand.js';
// This is the only place that defines which apps are installed, and in what order.
const registry=new FeatureRegistry()
 .register(lazyFeature({id:'soundboard',label:'Soundboard',load:()=>import('./features/soundboard/index.js').then(m=>({default:m.soundboard})),style:new URL('./features/soundboard/style.css',import.meta.url).href}))
 .register(lazyFeature({id:'placeholder',label:'Next app',load:()=>import('./features/placeholder/index.js'),style:new URL('./features/placeholder/style.css',import.meta.url).href}));
const app=document.querySelector('#app');
const header=document.createElement('header');header.className='app-header';
const brand=document.createElement('h1');const brandButton=document.createElement('button');brandButton.type='button';brandButton.className='brand-button';brandButton.textContent='super serious app.';brand.append(brandButton);header.append(brand);attachBrandExplosion(brandButton);
const host=document.createElement('section');host.className='feature-host';
const nav=document.createElement('nav');nav.className='page-nav';nav.setAttribute('aria-label','Choose app');
app.append(header,host,nav);
createPager(host,nav,registry.list());
if('serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js').catch(console.warn);
