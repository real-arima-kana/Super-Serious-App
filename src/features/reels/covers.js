// Small original album-art designs; no actual music files or network calls.
const palettes=[['#ec497b','#382b74','#f7d981'],['#fb972d','#bf2939','#fef2cb'],['#17a6aa','#15466b','#b6f4d2'],['#8d5de7','#3a1d69','#f2c4ff'],['#adc537','#325f4b','#fff0a6'],['#ed6e5a','#4c253b','#ffd1ba'],['#3599ee','#202956','#e1efff'],['#e8c3a1','#664b35','#f9f0db']];
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
export function musicCover(reel){
 const h=hash(reel.id+reel.audio),[a,b,c]=palettes[h%palettes.length],style=(h>>>7)%7;
 const art=[
 '<circle cx="20" cy="20" r="15" fill="'+b+'"/><circle cx="20" cy="20" r="10" fill="none" stroke="'+a+'" stroke-width="1.5"/><circle cx="20" cy="20" r="5" fill="'+c+'"/><circle cx="20" cy="20" r="1.5" fill="'+b+'"/>',
 '<path d="M0 35 12 11 22 30 29 16 40 35V40H0Z" fill="'+b+'"/><circle cx="30" cy="9" r="5" fill="'+c+'"/>',
 '<path d="M0 0 40 40M0 12 28 40M12 0 40 28" stroke="'+b+'" stroke-width="7"/><rect x="11" y="11" width="18" height="18" fill="'+c+'" transform="rotate(25 20 20)"/>',
 '<rect x="5" y="7" width="30" height="25" rx="3" fill="'+b+'"/><circle cx="14" cy="20" r="6" fill="'+c+'"/><circle cx="26" cy="20" r="6" fill="'+c+'"/><path d="M13 29h14" stroke="'+a+'" stroke-width="2"/>',
 '<path d="M20 3 24 15 37 20 24 25 20 37 15 25 3 20 15 15Z" fill="'+c+'"/><circle cx="20" cy="20" r="4" fill="'+b+'"/>',
 Array.from({length:7},(_,i)=>'<rect x="'+(4+i*5)+'" y="'+(8+((h>>>i)%14))+'" width="3" height="'+(25-((h>>>i)%14))+'" rx="1.5" fill="'+(i%2?b:c)+'"/>').join(''),
 '<rect x="6" y="6" width="28" height="28" rx="3" fill="'+b+'"/><path d="M10 28 20 12 30 28Z" fill="'+c+'"/><circle cx="29" cy="11" r="3" fill="'+a+'"/>'
 ][style];
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="'+a+'"/>'+art+'<path d="M3 37h'+(4+(h%27))+'" stroke="'+c+'" stroke-width="1.3" stroke-linecap="round"/></svg>';
}
