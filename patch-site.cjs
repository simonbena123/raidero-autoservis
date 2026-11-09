const fs=require('fs');
const p='raidero-demo/index.html';
let s=fs.readFileSync(p,'utf8');
s=s.replace(/(\.hero\{[^}]*?url\(')[^']+('\))/s,"$1https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=85$2");
s=s.replace(/(<td>Nedeľa<\/td><td>)(?:Neuvedené|Zatvorené)(<\/td>)/,"$1Zatvorené$2");
const js=`<script>
document.addEventListener('DOMContentLoaded',function(){
 const norm=t=>(t||'').replace(/\\s+/g,' ').trim().toUpperCase();
 const nodes=[...document.querySelectorAll('h1,h2,h3,h4')];
 const contactHeading=nodes.find(e=>norm(e.textContent).includes('OTVÁRACIE HODINY A KONTAKT'));
 const galleryHeading=nodes.find(e=>/GALÉRIA|GALERIA|NAŠA PRÁCA|NAŠE PRÁCE|FOTOGALÉRIA/.test(norm(e.textContent)));
 function sectionOf(el){if(!el)return null;return el.closest('section')||el.parentElement?.parentElement;}
 const contact=sectionOf(contactHeading), gallery=sectionOf(galleryHeading);
 if(contact&&gallery&&contact!==gallery){gallery.parentNode.insertBefore(contact,gallery);}
 const marker=[...document.querySelectorAll('small,span,p,div')].find(e=>e.children.length===0&&norm(e.textContent).includes('ÚDAJE PODĽA VEREJNÉHO PROFILU'));
 if(marker){let el=marker;for(let i=0;i<5&&el.parentElement;i++){el=el.parentElement;const t=norm(el.textContent);if(t.includes('IVANKA PRI DUNAJI')&&t.includes('944 411 758')&&t.includes('08:00')){el.style.display='none';break;}}}


 // Remove phone number only from the address/location block.
 const location=[...document.querySelectorAll('h1,h2,h3,h4,h5,p,span,div')].find(e=>e.children.length===0&&/IVANKA PRI DUNAJI/i.test(e.textContent||''));
 if(location){
   const card=location.closest('.card,.info-card,.stat,.feature')||location.parentElement?.parentElement;
   if(card){
     [...card.querySelectorAll('a,p,span,div,strong,b')].filter(e=>e.children.length===0&&/944\\s*411\\s*758/.test(e.textContent||'')).forEach(e=>{if(e.parentElement&&e.parentElement.children.length===1&&e.parentElement!==card)e.parentElement.remove();else e.remove();});
   }
 }

});
</script>`;
s=s.replace('</body>',js+'</body>');
fs.writeFileSync(p,s);
