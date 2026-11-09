const fs=require('fs');
const p='raidero-demo/index.html';
let s=fs.readFileSync(p,'utf8');
// Preserve original hero photo and the agreed Sunday hours.
s=s.replace(/(\\.hero\\{[^}]*?url\\(')[^']+('\\))/s,"$1https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=85$2");
s=s.replace(/(<td>Nedeľa<\\/td><td>)(?:Neuvedené|Zatvorené)(<\\/td>)/,"$1Zatvorené$2");
// Remove the redundant three-card strip below the hero.
s=s.replace(/<div class="facts">[\\s\\S]*?<\\/div><\\/div>(?=<section id="sluzby">)/,'');
// Place hours/address directly before the gallery.
const contact=s.match(/<section id="kontakt">[\\s\\S]*?<\\/section>/);
if(contact){s=s.replace(contact[0],'');s=s.replace('<section id="galeria"',contact[0]+'<section id="galeria"');}
// Only remove the phone text from the address block. Keep existing call buttons.
s=s.replace('<p class="muted">Tel.: +421 944 411 758</p>','');
// Improve visual hierarchy, responsiveness and accessibility without changing copy or business claims.
const css=`<style>
html{scroll-behavior:smooth}
body{font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
header{position:relative;z-index:2;border-bottom:1px solid #ffffff12}
.logo{letter-spacing:-1.2px}
nav a{transition:color .2s}nav a:hover,nav a:focus-visible{color:#ff655b}
.hero{min-height:min(690px,80vh)}
.hero .muted{max-width:560px;font-size:17px}
.hero h1{max-width:920px}
.btn{transition:transform .2s,background .2s,box-shadow .2s;box-shadow:0 8px 24px #00000020}
.btn:hover{transform:translateY(-2px);background:#ff5046}
.btn:focus-visible,a:focus-visible{outline:3px solid #fff;outline-offset:4px}
.card{border-radius:8px;transition:transform .2s,border-color .2s}
.card:hover{transform:translateY(-3px);border-color:#e63d3366}
.gallery img{transition:transform .25s,filter .25s}
.gallery img:hover{filter:brightness(1.08)}
#kontakt{background:#15171a}
#kontakt .info{align-items:start}
#kontakt h3{font-size:clamp(20px,2.5vw,28px);line-height:1.3}
.cta{padding-top:65px;padding-bottom:75px}
.cta h2{max-width:850px;margin:0}
.cta .btn{background:#111;margin-top:25px}
@media(max-width:700px){
header{padding:18px 6%}
nav{display:flex;gap:13px;font-size:10px;flex-wrap:wrap;justify-content:flex-end}
.logo{font-size:23px}
.hero{min-height:540px;background-position:60% center}
.hero h1{font-size:clamp(45px,11vw,70px);letter-spacing:-2px}
.hero .muted{font-size:15px}
section{padding:54px 6%}
h2{font-size:clamp(31px,8vw,44px)}
.card{padding:23px}
.info{gap:26px}
.gallery{gap:10px}
.gallery img,.gallery img:first-child,.gallery img:nth-child(2){height:230px}
.cta{padding:55px 6%}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{transition:none!important}}
</style>`;
s=s.replace('</head>',css+'</head>');
fs.writeFileSync(p,s);
