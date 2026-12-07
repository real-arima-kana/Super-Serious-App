import {fanProfile} from './profiles.js';
// Seeded local conversation metadata. Replies stay nested beneath a stable parent.
export function seedThread(reel,rows,index){
 const replies=['I checked again, you are right','yeah I noticed that too','I was wondering the same thing','this is the update we needed','exactly what I thought','I had to replay it','same here','that was my first thought'];
 const regular=rows.filter(([user])=>!fanProfile(user));
 const replyUser=(j,offset)=>{const pool=regular.length?regular:rows;return pool[(j+offset)%pool.length][0];};
 const creatorReplies=['it stayed there afterwards','yeah, that was intentional','I will post an update if anything changes','this was the only take','nothing else happened','thanks for watching','that is correct'];
 return rows.map(([user,text,time,likes],j)=>{
   const id=reel.id+'-c'+j,likedByCreator=(index*3+j*7)%11<2;
   const children=[];
   if((index+j*5)%13<3){
     const fromCreator=(index+j)%3===0;
     children.push({id:id+'-r0',user:fromCreator?reel.creator:replyUser(j,3),text:(fromCreator?creatorReplies:replies)[(index+j)% (fromCreator?creatorReplies.length:replies.length)],time:'25m',likes:(index+j)%9,likedByCreator:!fromCreator&&(index+j)%4===0});
     if((index+j)%5===0)children.push({id:id+'-r1',user:replyUser(j,5),text:'fair enough then',time:'8m',likes:(index+j)%3,likedByCreator:false});
   }
   return Object.freeze({id,user,text,time,likes,likedByCreator,replies:Object.freeze(children.map(Object.freeze))});
 });
}
export function commentCount(reel,state){return reel.comments.reduce((n,c)=>n+1+(c.replies?.length||0),0)+state.comments.length;}
export function visibleThreads(reel,state){
 const roots=reel.comments.map(c=>({...c,replies:[...(c.replies||[])]})),byId=new Map(roots.map(c=>[c.id,c]));
 state.comments.forEach((value,i)=>{const entry=typeof value==='string'?{text:value}:value,comment={id:'local-'+i,user:'You',text:entry.text,time:'now',likes:0,likedByCreator:false,replies:[]};const parent=byId.get(entry.replyTo);if(parent)parent.replies.push(comment);else{roots.push(comment);byId.set(comment.id,comment);}});
 return roots;
}
