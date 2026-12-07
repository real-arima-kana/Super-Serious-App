// Incrementally reconcile append-only local comment data and expand replies in place.
export function createThreadView(list,{node,renderRow}){
 const entries=new Map();
 function syncToggle(entry){
   const n=entry.data.replies.length;
   entry.toggle.hidden=n===0;entry.toggle.setAttribute('aria-expanded',String(entry.expanded));
   entry.toggle.textContent=entry.expanded?'Hide replies':'View '+n+' '+(n===1?'reply':'replies');
   entry.replies.hidden=!entry.expanded;
 }
 function appendReplies(entry){
   for(const c of entry.data.replies){if(entry.children.has(c.id))continue;entry.replies.append(renderRow(c,entry.data.id));entry.children.add(c.id);}
 }
 function setExpanded(id,value){
   const entry=entries.get(id);if(!entry)return;
   entry.expanded=value&&entry.data.replies.length>0;
   if(entry.expanded)appendReplies(entry);
   syncToggle(entry);
 }
 function sync(threads){
   for(const data of threads){
     let entry=entries.get(data.id);
     if(!entry){
       const thread=node('div','reel-thread'),toggle=node('button','reel-view-replies'),replies=node('div','reel-comment-replies');
       toggle.type='button';replies.hidden=true;
       entry={data,toggle,replies,expanded:false,children:new Set()};
       entries.set(data.id,entry);
       toggle.onclick=()=>setExpanded(data.id,!entry.expanded);
       thread.append(renderRow(data,null),toggle,replies);list.append(thread);
     }
     entry.data=data;
     if(entry.expanded)appendReplies(entry);
     syncToggle(entry);
   }
 }
 return {sync,setExpanded};
}
