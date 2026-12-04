// A temporary, independent page used to test horizontal navigation.
export default {id:'placeholder',label:'Next app',mount(root){root.classList.add('placeholder-page');const label=document.createElement('p');label.textContent='Nothing serious yet.';root.append(label);return ()=>root.replaceChildren();}};
