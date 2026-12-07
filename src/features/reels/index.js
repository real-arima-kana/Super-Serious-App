import {dialog,notify} from '../../core/dom.js';
import {DEMO_REELS,formatCount,createReelState,displayedLikes} from './model.js';
const icons={
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
 comment:'<path d="M21 11.5a8.8 8.8 0 0 1-9 8.5 10 10 0 0 1-3.9-.8L3 21l1.6-4.6A8.5 8.5 0 0 1 3 11.5 8.8 8.8 0 0 1 12 3a8.8 8.8 0 0 1 9 8.5Z"/>',
 share:'<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/>',
 bookmark:'<path d="M6 4h12v17l-6-4-6 4V4Z"/>',
 more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 camera:'<rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1-2h6l1 2"/>',
 music:'<path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3c1.7 0 3 1.3 3 3Zm11-2a3 3 0 1 1-3-3c1.7 0 3 1.3 3 3Z"/>',
 video:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M8 3l4 6m4-6 4 6m-10 4 5 3-5 3Z"/>'
};
function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function svg(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';}
function iconButton(name,label,cls='reel-icon'){const b=node('button',cls);b.type='button';b.setAttribute('aria-label',label);b.title=label;b.innerHTML=svg(name);return b;}
function action(name,label,count){const b=iconButton(name,label,'reel-action');const value=node('span','reel-count',count==null?'':formatCount(count));if(count!=null)b.append(value);return {b,value};}
function pressed(button,value){button.setAttribute('aria-pressed',String(value));}
export default {id:'reels',label:'Reels',mount(root,{setTheme=()=>{}}={}){
 root.classList.add('reels-page');setTheme('reels');
 const states=new Map(DEMO_REELS.map(r=>[r.id,createReelState()]));
 const feed=node('section','reels-feed');feed.setAttribute('aria-label','Sample reels');feed.tabIndex=0;
 const top=node('header','reels-top');const heading=node('h2','','Reels');const camera=iconButton('camera','Create reel');
 camera.onclick=()=>notify('Video creation is not available in this preview.');
 top.append(heading,camera);root.append(feed,top);
 let currentDialog=null;
 function sheet(title){if(currentDialog?.open)currentDialog.close();const s=dialog(title);currentDialog=s.d;s.d.classList.add('reels-sheet');s.d.addEventListener('close',()=>{if(currentDialog===s.d)currentDialog=null;},{once:true});return s;}
 function renderReel(reel){
   const state=states.get(reel.id);
   const post=node('article','reel-post');post.dataset.reelId=reel.id;post.setAttribute('aria-label','Sample reel by '+reel.creator);
   const media=node('div','reel-media reel-art-'+reel.art);
   const placeholder=node('div','reel-placeholder');placeholder.innerHTML=svg('video');placeholder.append(node('span','','Video preview'));media.append(placeholder);post.append(media);
   const rail=node('div','reel-rail');
   const like=action('heart','Like',reel.likes),comment=action('comment','Comments',reel.comments),share=action('share','Share',reel.shares),save=action('bookmark','Save'),more=action('more','More options');
   const audioCover=node('div','reel-audio-cover');audioCover.innerHTML=svg('music');audioCover.setAttribute('aria-hidden','true');
   function setLike(value){state.liked=value;pressed(like.b,value);like.b.setAttribute('aria-label',value?'Unlike':'Like');like.value.textContent=formatCount(displayedLikes(reel,state));if(value&&!matchMedia('(prefers-reduced-motion: reduce)').matches)like.b.animate?.([{transform:'scale(.9)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:210});}
   like.b.onclick=()=>setLike(!state.liked);pressed(like.b,false);
   media.ondblclick=()=>setLike(true);
   comment.b.onclick=()=>{
     const {content,open}=sheet('Comments');const hint=node('p','muted','Preview comments are local only.');const list=node('div','reel-comments');
     function redraw(){list.replaceChildren();if(!state.comments.length)list.append(node('p','muted','No demo comments yet.'));for(const c of state.comments){const row=node('div','reel-comment');row.append(node('strong','','You'),node('p','',c));list.append(row);}}
     const form=node('form','reel-comment-form'),input=node('input');input.type='text';input.placeholder='Add a comment…';input.maxLength=280;input.required=true;input.setAttribute('aria-label','Comment');const send=node('button','primary','Post');send.type='submit';form.append(input,send);
     form.onsubmit=e=>{e.preventDefault();const value=input.value.trim();if(!value)return;state.comments.push(value);input.value='';comment.value.textContent=formatCount(reel.comments+state.comments.length);redraw();};
     redraw();content.append(hint,list,form);open();
   };
   share.b.onclick=()=>{const {content,open}=sheet('Share');content.append(node('p','muted','Sharing will be available when real reels are added.'));open();};
   pressed(save.b,false);save.b.onclick=()=>{state.saved=!state.saved;pressed(save.b,state.saved);save.b.setAttribute('aria-label',state.saved?'Unsave':'Save');notify(state.saved?'Saved for this session.':'Removed from saved.');};
   more.b.onclick=()=>{const {content,open}=sheet('Reel options');const option=node('button','secondary',state.saved?'Remove from saved':'Save reel');option.type='button';option.onclick=()=>{save.b.click();currentDialog?.close();};content.append(option,node('p','muted','Sample reel · no video attached'));open();};
   rail.append(like.b,comment.b,share.b,save.b,more.b,audioCover);post.append(rail);
   const details=node('div','reel-details'),creator=node('div','reel-creator');
   const avatar=node('span','reel-avatar',reel.initial);avatar.setAttribute('aria-hidden','true');
   const name=node('strong','reel-username',reel.creator);const follow=node('button','reel-follow','Follow');follow.type='button';pressed(follow,false);
   follow.onclick=()=>{state.following=!state.following;pressed(follow,state.following);follow.textContent=state.following?'Following':'Follow';};
   creator.append(avatar,name,follow);const caption=node('p','reel-caption',reel.caption);const audio=node('div','reel-audio');audio.innerHTML=svg('music');audio.append(node('span','',reel.creator+' · '+reel.audio));details.append(creator,caption,audio);post.append(details);
   return post;
 }
 feed.append(...DEMO_REELS.map(renderReel));
 return ()=>{if(currentDialog?.open)currentDialog.close();root.classList.remove('reels-page');root.replaceChildren();};
}};
