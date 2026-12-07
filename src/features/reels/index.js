import {dialog,notify} from '../../core/dom.js';
import {DEMO_REELS,formatCount,createReelState,displayedLikes,displayedComments,displayedReposts,isDoubleTap,shuffleReels} from './model.js';
import {createMediaWindow} from './media-window.js';
import {visibleThreads} from './comment-threads.js';
import {musicCover} from './covers.js';
import {attachAvatar,releaseAvatars} from './avatars.js';
import {createImmersive} from './immersive.js';
const icons={
 repost:'<path d="m16 3 4 4-4 4M4 11V9a2 2 0 0 1 2-2h14M8 21l-4-4 4-4m12 0v2a2 2 0 0 1-2 2H4"/>',
 expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 plus:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 7v10M7 12h10"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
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
function avatar(user,cls){const el=node('span',cls);attachAvatar(el,user);el.setAttribute('aria-hidden','true');return el;}
function pressed(button,value){button.setAttribute('aria-pressed',String(value));}
export default {id:'reels',label:'Reels',mount(root,{setTheme=()=>{}}={}){
 root.classList.add('reels-page');setTheme('reels');
 const reels=shuffleReels(DEMO_REELS);
 const states=new Map(reels.map(r=>[r.id,createReelState()]));
 const feed=node('section','reels-feed');feed.setAttribute('aria-label','Sample reels');feed.tabIndex=0;
 const top=node('header','reels-top');const heading=iconButton('plus','Create reel','reel-icon reels-create-top');const camera=iconButton('camera','Camera');heading.onclick=()=>notify('Video creation is not available in this preview.');
 camera.onclick=()=>notify('Video creation is not available in this preview.');
 const tools=node('div','reels-top-tools'),expand=iconButton('expand','Full screen','reel-icon reels-expand');tools.append(expand,camera);top.append(heading,tools);root.append(feed,top);
 let currentDialog=null;
 const nav=node('nav','reels-bottom-nav');nav.setAttribute('aria-label','Reels preview navigation');
 const navItems=[['home','Home'],['search','Search'],['plus','Create'],['video','Reels'],['profile','Profile']];
 for(const [name,label] of navItems){const item=iconButton(name,label);if(name==='video')item.setAttribute('aria-current','page');item.onclick=()=>{if(name!=='video')notify(label+' is not available in this preview.');};nav.append(item);}
 const immersive=createImmersive(root,feed,top,nav,{beforeExit(){if(currentDialog?.open)currentDialog.close();}});
 expand.onclick=()=>immersive.enter();
 function sheet(title){if(currentDialog?.open)currentDialog.close();const s=dialog(title);currentDialog=s.d;s.d.classList.add('reels-sheet');s.d.addEventListener('close',()=>{releaseAvatars(s.d);if(currentDialog===s.d)currentDialog=null;},{once:true});return s;}
 function renderReel(reel){
   const state=states.get(reel.id);
   const post=node('article','reel-post');post.dataset.reelId=reel.id;post.setAttribute('aria-label','Sample reel by '+reel.creator);
   const media=node('div','reel-media');post.append(media);
   const rail=node('div','reel-rail');
   const like=action('heart','Like',reel.likes),comment=action('comment','Comments',displayedComments(reel,state)),repost=action('repost','Repost',reel.reposts),share=action('share','Share',reel.shares),save=action('bookmark','Save'),more=action('more','More options');
   const audioCover=node('div','reel-audio-cover');audioCover.innerHTML=musicCover(reel);audioCover.setAttribute('aria-hidden','true');
   function setLike(value){state.liked=value;pressed(like.b,value);like.b.setAttribute('aria-label',value?'Unlike':'Like');like.value.textContent=formatCount(displayedLikes(reel,state));if(value&&!matchMedia('(prefers-reduced-motion: reduce)').matches)like.b.animate?.([{transform:'scale(.9)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:210});}
   like.b.onclick=()=>setLike(!state.liked);pressed(like.b,false);
   // Click-based recognition works for touch and mouse; a swipe produces no click.
   let lastTap=null,burst=null;
   media.onclick=e=>{
     if(e.detail===0)return;
     const tap={time:e.timeStamp,x:e.clientX,y:e.clientY};
     if(!isDoubleTap(lastTap,tap)){lastTap=tap;return;}
     lastTap=null;setLike(true);burst?.remove();
     const heart=node('div','reel-heart-burst');heart.innerHTML=svg('heart');heart.setAttribute('aria-hidden','true');
     burst=heart;post.append(heart);heart.addEventListener('animationend',()=>{heart.remove();if(burst===heart)burst=null;},{once:true});
   };
   repost.b.classList.add('reel-repost');pressed(repost.b,false);
   repost.b.onclick=()=>{state.reposted=!state.reposted;pressed(repost.b,state.reposted);repost.b.setAttribute('aria-label',state.reposted?'Undo repost':'Repost');repost.value.textContent=formatCount(displayedReposts(reel,state));};
   comment.b.onclick=()=>{
     const {d,content,open}=sheet('Comments');d.classList.add('reels-comment-sheet');const list=node('div','reel-comments');
     const form=node('form','reel-comment-form'),input=node('input');input.type='text';input.placeholder='Add a comment…';input.maxLength=280;input.required=true;input.setAttribute('aria-label','Comment');const send=node('button','primary','Post');send.type='submit';form.append(input,send);
     const replyBar=node('div','reel-reply-target'),cancel=node('button','','×');cancel.type='button';cancel.setAttribute('aria-label','Cancel reply');replyBar.hidden=true;
     let replying=null;const expanded=new Set();
     function clearReply(){replying=null;replyBar.hidden=true;input.placeholder='Add a comment…';}
     cancel.onclick=clearReply;
     function replyTo(c,parentId){replying=parentId||c.id;replyBar.replaceChildren(node('span','','Replying to '+c.user),cancel);replyBar.hidden=false;input.placeholder='Reply to '+c.user+'…';input.focus();}
     function row(c,parentId){
       const el=node('div','reel-comment'),portrait=avatar(c.user,'reel-comment-avatar'),body=node('div','reel-comment-body'),meta=node('div','reel-comment-meta');
       meta.append(node('strong','',c.user),node('span','',c.time));
       if(c.user===reel.creator)meta.append(node('span','reel-author-label','Author'));
       body.append(meta,node('p','',c.text));
       const actions=node('div','reel-comment-actions'),reply=node('button','','Reply');reply.type='button';reply.onclick=()=>replyTo(c,parentId);actions.append(reply);
       if(c.likedByCreator){const marker=node('span','reel-creator-liked');const mini=avatar(reel.creator,'reel-comment-avatar reel-creator-mini');const tiny=node('span','reel-creator-heart');tiny.innerHTML=svg('heart');marker.append(mini,tiny,node('span','','Liked by creator'));actions.append(marker);}
       body.append(actions);
       const heart=iconButton('heart','Like comment','reel-comment-likes'),count=node('small','','');
       heart.append(count);
       function update(){const liked=state.commentLikes.has(c.id);pressed(heart,liked);heart.setAttribute('aria-label',liked?'Unlike comment':'Like comment');count.textContent=String(c.likes+(liked?1:0));}
       heart.onclick=()=>{if(state.commentLikes.has(c.id))state.commentLikes.delete(c.id);else state.commentLikes.add(c.id);update();};update();
       el.append(portrait,body,heart);return el;
     }
     function redraw(){
       const top=list.scrollTop;releaseAvatars(list);list.replaceChildren();
       for(const c of visibleThreads(reel,state)){
         const thread=node('div','reel-thread');thread.append(row(c,null));
         if(c.replies.length){
           const toggle=node('button','reel-view-replies',expanded.has(c.id)?'Hide replies':'View '+c.replies.length+' '+(c.replies.length===1?'reply':'replies'));toggle.type='button';toggle.setAttribute('aria-expanded',String(expanded.has(c.id)));toggle.onclick=()=>{if(expanded.has(c.id))expanded.delete(c.id);else expanded.add(c.id);redraw();};thread.append(toggle);
           if(expanded.has(c.id)){const replies=node('div','reel-comment-replies');for(const child of c.replies)replies.append(row(child,c.id));thread.append(replies);}
         }
         list.append(thread);
       }
       list.scrollTop=top;
     }
     form.onsubmit=e=>{e.preventDefault();const value=input.value.trim();if(!value)return;if(replying){state.comments.push({text:value,replyTo:replying});expanded.add(replying);}else state.comments.push(value);input.value='';clearReply();comment.value.textContent=formatCount(displayedComments(reel,state));redraw();};
     redraw();content.append(list,replyBar,form);open();
   };
   share.b.onclick=()=>{if(immersive.active){immersive.exit();return;}const {content,open}=sheet('Share');content.append(node('p','muted','Sharing will be available when real reels are added.'));open();};
   pressed(save.b,false);save.b.onclick=()=>{state.saved=!state.saved;pressed(save.b,state.saved);save.b.setAttribute('aria-label',state.saved?'Unsave':'Save');notify(state.saved?'Saved for this session.':'Removed from saved.');};
   more.b.onclick=()=>{const {content,open}=sheet('Reel options');const option=node('button','secondary',state.saved?'Remove from saved':'Save reel');option.type='button';option.onclick=()=>{save.b.click();currentDialog?.close();};content.append(option,node('p','muted','Sample reel · no video attached'));open();};
   rail.append(like.b,comment.b,repost.b,share.b,save.b,more.b,audioCover);post.append(rail);
   const details=node('div','reel-details'),creator=node('div','reel-creator');
   const portrait=avatar(reel.creator,'reel-avatar');
   const name=node('strong','reel-username',reel.creator);const follow=node('button','reel-follow','Follow');follow.type='button';pressed(follow,false);
   follow.onclick=()=>{state.following=!state.following;pressed(follow,state.following);follow.textContent=state.following?'Following':'Follow';};
   creator.append(portrait,name,follow);const caption=node('p','reel-caption',reel.caption);const audio=node('div','reel-audio');audio.innerHTML=svg('music');audio.append(node('span','',reel.creator+' · '+reel.audio));details.append(creator,caption,audio);post.append(details);
   return post;
 }
 feed.append(...reels.map(renderReel));
 const disposeMedia=createMediaWindow(feed,reels);
 return ()=>{disposeMedia();immersive.dispose();releaseAvatars(root);if(currentDialog?.open)currentDialog.close();root.classList.remove('reels-page');root.replaceChildren();};
}};
