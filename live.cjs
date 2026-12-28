const fs=require("fs");let h=fs.readFileSync("szablon.html","utf8");
const rep=(x,y)=>{if(h.split(x).length!==2)throw Error("miss "+h.split(x).length+" "+x.slice(0,70));h=h.replace(x,()=>y)};
const cut=(a,b,y)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw Error("cut "+a);h=h.slice(0,i)+y+h.slice(j)};
const r5=x=>+x.toFixed(5);
const pl=JSON.parse(fs.readFileSync("places.json")).map(p=>({id:p.id,lat:r5(p.lat),lon:r5(p.lon),f:p.foods.map(o=>({b:o.b,c:o.ch.map(({f,d})=>[f.kw,Math.round(d),f.op||"",r5(f.lat),r5(f.lon),f.n])}))}));
rep("Wybierasz miasto startu i celu","Wpisujesz miejsce startu i celu");
rep('<select id="from"></select>','<input id="from" role="combobox" aria-expanded="false" aria-controls="l-from" autocomplete="off" spellcheck="false" placeholder="Miejscowość albo adres"><ul id="l-from" role="listbox" hidden></ul>');
rep('<select id="to"></select>','<input id="to" role="combobox" aria-expanded="false" aria-controls="l-to" autocomplete="off" spellcheck="false" placeholder="Miejscowość albo adres"><ul id="l-to" role="listbox" hidden></ul>');
rep("select,button{","#from,#to,button{");
rep("#swap{","#from,#to{cursor:text}.trip>div{position:relative}.trip ul{position:absolute;z-index:5;top:100%;left:0;min-width:100%;width:max-content;max-width:min(340px,86vw);margin:2px 0 0;padding:0;list-style:none;background:#fff;color:#0a0a0a;border:1px solid #0a0a0a}.trip>div:last-child ul{left:auto;right:0}.trip li{border:0;padding:10px 12px;cursor:pointer;min-height:44px}.trip li[aria-selected=true],.trip li:hover{background:#0a0a0a;color:#fff}.trip li span{opacity:.7;font-size:14px}#swap{");
rep("max=\"400\"","max=\"800\"");
rep("Trasy: OSRM. Stan na","Trasy: OSRM. Miejscowości: GeoNames (CC BY 4.0). Współrzędne trasy trafiają do serwera OSRM, a wpisane adresy z ulicą do wyszukiwarki Nominatim (OpenStreetMap) lub Photon. Stan danych na");
rep("let R=new Map,P=new Map,N=[],C={},st={from:'Warszawa',to:'Gdańsk',",`const PL=${JSON.stringify(pl)},N=${JSON.stringify(JSON.parse(fs.readFileSync("drogi.json")))},P=new Map(PL.map(p=>[p.id,p])),G=new Map,RC=new Map;
let run=0,st={from:'Warszawa',to:'Szczyrk',`);
rep("${s.kw}\\u00a0kW`;","${PW(s.kw)}\\u00a0kW`;");rep('${esc(x.kw)} <small>kW','${PW(x.kw)} <small>kW');rep("const walk=","const PW=k=>k>400?'400+':String(+k);const walk=");
rep("lat:c[3],lon:c[4]}}","lat:c[3],lon:c[4],n:c[5][[50,100,150].indexOf(st.kw)]}}");
rep("${x.op?', '+esc(x.op):''}</span>","${x.op?', '+esc(x.op):''}, ${stan(x.n)}</span>");
rep("const PW=","const stan=n=>n+'\\u00a0'+(n===1?'stanowisko':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'stanowiska':'stanowisk');const PW=");
rep("setItem('lij'","setItem('lij3'");
rep("rt=R.get(st.from+'>'+st.to);if(!rt)return[];","if(!rt)return[];");
rep("$('from').value=st.from;$('to').value=st.to;","");
rep("if(st.from===st.to){$('head').textContent='Wybierz dwa różne miasta';$('sum').textContent=''}\n else if(!s)","if(!rt)return;\n if(!s)");
rep("||st.from===st.to){v.innerHTML","){v.innerHTML");
rep("lab(A,st.from,","lab(A,st.from.split(',')[0],");rep("lab(B,st.to,","lab(B,st.to.split(',')[0],");
cut("$('from').onchange=","$('brands').onchange=",`for(const i of['from','to']){const e=$(i),u=$('l-'+i);let o=[],k=-1;
 const show=()=>{u.hidden=!o.length;e.setAttribute('aria-expanded',String(!!o.length));u.innerHTML=o.map((x,j)=>'<li role="option" data-j="'+j+'" aria-selected="'+(j===k)+'">'+esc(x.n)+(x.a?' <span>'+esc(x.a)+'</span>':'')+'</li>').join('')};
 const close=()=>{o=[];k=-1;show()},take=x=>{close();G.set(x.l,x.c);e.value=x.l;if(st[i]!==x.l){st[i]=x.l;go()}};
 const commit=()=>{const q=e.value.trim();if(!q){e.value=st[i];return close()}if(q===st[i])return close();const f=find(q);if(f.length)take(f[0]);else{close();st[i]=q;go()}};
 e.oninput=()=>{o=find(e.value);k=o.length?0:-1;show()};e.onfocus=()=>e.select();e.onblur=commit;
 e.onkeydown=v=>{if(v.key==='ArrowDown'||v.key==='ArrowUp'){if(!o.length)return;v.preventDefault();k=(k+(v.key==='ArrowDown'?1:o.length-1))%o.length;show()}else if(v.key==='Enter'){v.preventDefault();o[k]?take(o[k]):commit()}else if(v.key==='Escape'){e.value=st[i];close()}};
 u.onpointerdown=v=>{v.preventDefault();const l=v.target.closest('li');if(l)take(o[+l.dataset.j])}}
$('swap').onclick=()=>{[st.from,st.to]=[st.to,st.from];go()};
`);
cut("const start=async","window.claude?.hot?.snapshot",`const K=111320,D=(p,q)=>Math.hypot((p[1]-q[1])*Math.cos((p[0]+q[0])/2*Math.PI/180)*K,(p[0]-q[0])*K);
// miejscowosci z listy w pliku; adresy z ulica przez wyszukiwarke
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/ł/g,'l').replace(/[-,.]/g,' ').replace(/\\s+/g,' ').trim();
const M=(window.MIEJSCA?MIEJSCA.m.split('\\n'):[]).map(x=>{const[n,a,la,lo]=x.split('|'),p=MIEJSCA.pow[a];const w=p===n?'':p;return{n,a:w,l:w?n+', '+w:n,c:[+la,+lo],k:norm(n+' '+w)}});
function find(q){q=norm(q);if(q.length<2)return[];const a=[],b=[],d=[];for(const x of M){if(x.k===q||x.k.startsWith(q+' ')){if(a.length<7)a.push(x)}else if(x.k.startsWith(q)){if(b.length<7)b.push(x)}else if(d.length<7&&x.k.includes(' '+q))d.push(x)}return[...a,...b,...d].slice(0,7)}
const where=async q=>{if(G.has(q))return G.get(q);const f=find(q)[0];if(f){G.set(q,f.c);return f.c}
 const one=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error('http '+r.status);return r.json()},e=encodeURIComponent(q);let c,ok=0;
 try{const r=await one('https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=pl&limit=1&q='+e);ok=1;if(r[0])c=[+r[0].lat,+r[0].lon]}catch{}
 if(!c)try{const r=await one('https://photon.komoot.io/api/?limit=5&bbox=14,48.9,24.3,55&q='+e);ok=1;const p=r.features.find(f=>f.properties.countrycode==='PL');if(p)c=p.geometry.coordinates.slice().reverse()}catch{}
 if(!c)throw Error(ok?'brak:'+q:'adres');G.set(q,c);return c};
const SRV=['https://router.project-osrm.org/','https://routing.openstreetmap.de/routed-car/'],osrm=async p=>{let e;for(const s of SRV)for(let i=0;i<2;i++){try{const r=await fetch(s+p,{signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error('http '+r.status);const j=await r.json();if(j.code!=='Ok')throw Error(j.code);return j}catch(x){e=x;if(i===0)await new Promise(r=>setTimeout(r,700))}}throw e};
async function plan(a,b){const key=a+'|'+b;if(RC.has(key))return RC.get(key);
 const r=(await osrm('route/v1/driving/'+a[1]+','+a[0]+';'+b[1]+','+b[0]+'?overview=full&geometries=geojson')).routes[0],g=r.geometry.coordinates.map(c=>[c[1],c[0]]),cum=[0];
 for(let i=1;i<g.length;i++)cum.push(cum[i-1]+D(g[i-1],g[i]));const L=cum.at(-1),end=Math.min(1e4,L*.1);
 const at=m=>{let l=0,h=g.length-1;while(l<h){const k=(l+h)>>1;cum[k]<m?l=k+1:h=k}return g[l]};
 const c=[];for(const p of PL){let m=1e9,km=0;const k=Math.cos(p.lat*Math.PI/180)*K;for(let i=1;i<g.length;i++){if(Math.abs(g[i][0]-p.lat)>.06||Math.abs(g[i][1]-p.lon)>.1)continue;
   const ax=(g[i-1][1]-p.lon)*k,ay=(g[i-1][0]-p.lat)*K,dx=(g[i][1]-p.lon)*k-ax,dy=(g[i][0]-p.lat)*K-ay,l=dx*dx+dy*dy,u=l?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l)):0,d=Math.hypot(ax+u*dx,ay+u*dy);if(d<m){m=d;km=cum[i-1]+u*(cum[i]-cum[i-1])}}
  if(m<=2000&&km>=end&&km<=L-end)c.push({p,km})}
 const s=[];for(let o=0;o<c.length;o+=30){const q=c.slice(o,o+30),n=q.length,pt=[...q.map(x=>at(Math.max(0,x.km-6000))),...q.map(x=>[x.p.lat,x.p.lon]),...q.map(x=>at(Math.min(L,x.km+6000)))],ix=(f,t)=>Array.from({length:t-f},(_,i)=>i+f).join(';');
  const t=(await osrm('table/v1/driving/'+pt.map(p=>p[1].toFixed(6)+','+p[0].toFixed(6)).join(';')+'?sources='+ix(0,2*n)+'&destinations='+ix(n,3*n))).durations;
  q.forEach((x,i)=>{const e=t[i][i]+t[n+i][n+i]-t[i][n+i];if(t[i][i]!=null&&e<=630)s.push([x.p.id,x.km/1000,e])})}
 s.sort((x,y)=>x[1]-y[1]);const z=[g[0]];for(const p of g)if(D(z.at(-1),p)>400)z.push(p);z.push(g.at(-1));
 const res={km:Math.round(r.distance/1000),min:Math.round(r.duration/60),g:z,s};RC.set(key,res);return res}
async function go(){const me=++run;document.body.classList.remove('off');st.sel=null;rt=null;cur=[];$('from').value=st.from;$('to').value=st.to;$('list').innerHTML='';$('map').innerHTML='';$('head').textContent='Liczę trasę';$('sum').textContent='Sprawdzam, ile nadłożysz na każdym postoju.';
 try{const a=await where(st.from),b=await where(st.to);if(D(a,b)<2000){$('head').textContent='Wybierz dwa różne miejsca';$('sum').textContent='';return}
  const r=await plan(a,b);if(me!==run)return;rt=r;try{const u=new URLSearchParams(location.search);u.set('z',st.from);u.set('do',st.to);history.replaceState(null,'','?'+u)}catch{}render()}
 catch(e){if(me!==run)return;const m=String(e.message);if(!navigator.onLine){document.body.classList.add('off');$('head').textContent='Brak internetu - trasa wymaga połączenia';$('sum').textContent='Gdy sieć wróci, policzymy trasę ponownie.'}else if(m.startsWith('brak:')){$('head').textContent='Nie znam miejsca: '+m.slice(5);$('sum').textContent='Popraw nazwę albo wybierz podpowiedź z listy.'}else if(m==='adres'){$('head').textContent='Wyszukiwarka adresów nie odpowiada';$('sum').textContent='Wpisz samą miejscowość, to działa zawsze.'}else{$('head').textContent='Nie udało się policzyć trasy';$('sum').textContent='Serwer map nie odpowiada. Spróbuj ponownie za chwilę.'}}}
addEventListener('online',()=>{if(!rt)go()});
const start=d=>{try{const s=d?.st||JSON.parse(localStorage.getItem('lij3')||'null');if(s)st={...st,...s}}catch{}
 const q=new URLSearchParams(location.search);if(q.get('z'))st.from=q.get('z');if(q.get('do'))st.to=q.get('do');render();go()};
`);
// baner, opis do udostepniania, podpis
const logo='<img class="lg" src="logo-biale.png" alt="AmperePoint">';
const URL0="https://planer.amperepoint.com/",LI=JSON.parse(fs.readFileSync("lista.json")),TI="Planer trasy elektrykiem: ładowarka i jedzenie | AmperePoint",
DE="Wpisz trasę i zobacz, gdzie szybka ładowarka stoi obok McDonald's, KFC lub Burger Kinga. Moc w kW, dojście pieszo, nadłożone minuty. Cała Polska, za darmo.";
const FAQ=[["Przy których McDonald's w Polsce są ładowarki do samochodów elektrycznych?","Szybką ładowarkę (od 50 kW) do 400 m od restauracji ma 63 ze 147 McDonald's stojących do 1 km od autostrad i ekspresówek, czyli 43%. Pełną listę z podziałem na trasy znajdziesz wyżej, a konkretne postoje na swojej drodze po wpisaniu trasy."],
["Czy przy KFC i Burger Kingu też da się naładować auto?","Tak. Przy trasach szybką ładowarkę w zasięgu spaceru ma 52 ze 100 KFC i 13 z 26 Burger Kingów."],
["Na której autostradzie najłatwiej połączyć ładowanie z jedzeniem?","Z dłuższych tras najlepiej wypada A1: ładowarkę ma 18 z 29 restauracji trzech sieci. Dalej są S7 (18 z 34) i S6 (9 z 17). Najtrudniej jest na S3, gdzie to tylko 5 z 19."],
["Jak planer liczy nadłożony czas?","Porównuje przejazd prosto trasą z przejazdem przez dany postój, osobno dla każdego kierunku jazdy. Dzięki temu restauracja po drugiej stronie autostrady nie pojawi się jako postój bez nadkładania drogi."],
["Czy planer pokazuje, czy ładowarka jest wolna?","Nie. Zajętość, awarie i cenę sprawdź przed postojem w aplikacji operatora. Planer pokazuje moc, liczbę stanowisk, odległość od restauracji i dojazd."],
["Skąd są dane o ładowarkach?","Z Ewidencji Infrastruktury Paliw Alternatywnych prowadzonej przez Urząd Dozoru Technicznego, stan na 17.12.2026. Uwzględniamy czynne stacje ze złączem CCS. Restauracje i drogi pochodzą z OpenStreetMap. W rejestrze brakuje części stacji, więc postojów może być więcej."]];
const X=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
cut("<title>","</title>","<title>"+X(TI));
cut('<meta name="claude:search"','<meta name="viewport"','<meta name="description" content="'+X(DE)+'">\n<link rel="canonical" href="'+URL0+'">\n<meta name="robots" content="index,follow,max-image-preview:large">\n<meta property="og:type" content="website"><meta property="og:locale" content="pl_PL"><meta property="og:site_name" content="AmperePoint"><meta property="og:url" content="'+URL0+'">\n<meta property="og:title" content="Gdzie naładować auto i zjeść po drodze?"><meta property="og:description" content="'+X(DE)+'">\n<meta property="og:image" content="'+URL0+'planer-og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">\n<link rel="icon" type="image/png" href="planer-ikona.png"><meta name="theme-color" content="#ff4f1f">\n<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebApplication","@id":URL0+"#app",name:"Ładuj i jedz: planer trasy elektrykiem",url:URL0,description:DE,inLanguage:"pl",applicationCategory:"TravelApplication",operatingSystem:"Przeglądarka internetowa",isAccessibleForFree:true,offers:{"@type":"Offer",price:"0",priceCurrency:"PLN"},publisher:{"@type":"Organization",name:"AmperePoint",url:"https://www.amperepoint.pl/"}},{"@type":"FAQPage",mainEntity:FAQ.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}]}).replace(/</g,"\\u003c")+'</script>\n');
rep("<h1>Ładuj i jedz</h1>","<h1>Ładuj i jedz: planer trasy elektrykiem</h1>");
rep("h1{font-size:clamp(32px,5vw,48px)","h1{font-size:clamp(30px,4.4vw,48px)");
const LG=b=>{const[f,w,h]={"McDonald's":["mcd",28,28],KFC:["kfc",53,18],"Burger King":["bk",28,30]}[b];return'<img class="rl" src="logo-'+f+'.svg" alt="'+b+'" width="'+w+'" height="'+h+'">'};
const BR=["McDonald's","KFC","Burger King"],kw=k=>k>400?"400+":k;
const TR=[["Warszawa","Zakopane"],["Warszawa","Gdańsk"],["Warszawa","Szczyrk"],["Gdańsk","Karpacz"],["Wrocław","Kołobrzeg"],["Kraków","Władysławowo"],["Poznań","Zakopane"],["Katowice","Świnoujście"],["Łódź","Hel"],["Warszawa","Wrocław"]];
const TXT='<section class="seo in"><h2>Ładowarki przy McDonald\'s, KFC i Burger Kingu: lista według tras</h2><p>Restauracje do 1 km od autostrady lub ekspresówki, z ładowarką od 50 kW najwyżej 400 m dalej i po tej samej stronie drogi. Przy tych trasach stoją 273 restauracje trzech sieci, a szybką ładowarkę w zasięgu spaceru ma 128 z nich, czyli 47%.</p><div class="roads">'
+LI.map(x=>'<details'+(["A1","A4"].includes(x.r)?" open":"")+'><summary><h3>'+(x.r[0]==="A"?"Autostrada ":"Droga ")+x.r+'</h3><span>'+x.ok+' z '+x.all+' restauracji</span></summary><table><thead><tr><th>Okolica</th><th>Jedzenie</th><th>Moc do</th></tr></thead><tbody>'+x.m.map(m=>'<tr><td>'+X(m.n)+'</td><td>'+BR.filter(b=>m.b.includes(b)).map(LG).join("")+'</td><td>'+kw(m.kw)+' kW</td></tr>').join("")+'</tbody></table></details>').join("")
+'</div><h2>Popularne trasy elektrykiem</h2><p>Kliknij, a planer od razu policzy postoje.</p><ul class="tr">'+TR.map(([a,b])=>'<li><a href="?z='+encodeURIComponent(a)+'&amp;do='+encodeURIComponent(b)+'">'+a+' - '+b+'</a></li>').join("")
+'</ul><h2>Jak zaplanować postój z jedzeniem</h2><ol class="how"><li>Wpisz miejsce startu i celu. Wystarczy miejscowość, możesz też podać adres.</li><li>Wybierz sieć, najmniejszą moc ładowarki i ile minut możesz nadłożyć.</li><li>Ustaw, po ilu kilometrach chcesz stanąć, i kliknij Nawiguj do ładowarki.</li></ol><h2>Pytania i odpowiedzi</h2><div class="faq">'+FAQ.map(([q,a])=>'<h3>'+X(q)+'</h3><p>'+X(a)+'</p>').join("")+'</div></section>';
rep("footer{border-top:1px",`.seo{padding-block:48px 24px}.seo h2{margin:44px 0 10px}.seo h2:first-child{margin-top:0}.seo p{max-width:72ch;margin:0 0 18px}.seo h3{font-size:18px;line-height:1.35;margin:0}
.roads{columns:2;column-gap:40px;border-top:1px solid var(--ink)}details{break-inside:avoid;border-bottom:1px solid var(--line)}summary{display:flex;justify-content:space-between;gap:12px;align-items:center;min-height:50px;cursor:pointer}summary span{color:var(--mute);font-size:15px}
table{width:100%;border-collapse:collapse;font-size:15px;margin:0 0 16px}th{text-align:left;font-size:13px;color:var(--mute);font-weight:600}td,th{padding:6px 10px 6px 0;border-top:1px solid var(--line);vertical-align:top}td:last-child,th:last-child{text-align:right;padding-right:0;white-space:nowrap;font-family:"IBM Plex Mono",monospace}
.seo ul.tr{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:0}.seo .tr li{border:0}.seo .tr a{margin:0;background:none;font-weight:400;display:flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid var(--ink);color:inherit;text-decoration:none}.seo .tr a:hover{background:var(--ink);color:var(--bg)}
.seo ol.how{list-style:decimal;padding-left:22px;border:0;max-width:72ch}.seo .how li{border:0;padding:4px 0}.faq{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:22px 40px;margin-top:18px}.faq h3{margin:0 0 6px}.faq>*{min-width:0}.faq p{margin:0}
@media(max-width:820px){.roads{columns:1}}
footer{border-top:1px`);
rep("footer{border-top",`.ad{display:block;background:#ff4f1f linear-gradient(#ffffff2e 1px,#0000 1px) 0 0/72px 72px;color:#fff;text-decoration:none;position:relative;overflow:hidden;isolation:isolate}
.ad::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#ffffff2e 1px,#0000 1px) 0 0/72px 72px}
.ad i{position:absolute;z-index:-1;width:72px;height:72px;background:#ff7551}.ad i:nth-of-type(1){right:0;top:0;width:144px}.ad i:nth-of-type(2){right:72px;top:72px;background:#ff977e}.ad i:nth-of-type(3){left:0;bottom:0}
.ad .in{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:24px;align-items:center;min-height:380px}
.ad strong{display:block;font-size:clamp(34px,4.8vw,60px);line-height:1.02;letter-spacing:-.035em;font-weight:800}
.ad .t{padding-block:36px}.ad p{font:600 18px/1.4 "IBM Plex Mono",monospace;margin:18px 0 22px}.ad em{font-style:normal;display:inline-grid;place-items:center;min-height:50px;padding:0 24px;background:#0a0a0a;color:#fff;font-weight:600}
.ad img{display:block;width:100%;margin:16px 0 -60px}.ad .lg{width:190px;margin:0 0 26px}
@media(max-width:700px){.ad .in{grid-template-columns:minmax(0,1fr);gap:0}.ad .t{padding-bottom:0}.ad img:not(.lg){margin:10px 0 -24px}}
footer{border-top`);
rep("<script>{","<script src=\"miejscowosci.js\"></"+"script>\n<script>{");
rep("<footer>",'<a class="ad" target="_blank" rel="noopener" href="https://www.amperepoint.pl/products/portable-charger-b35-16a-3-7kw-type-2?utm_source=laduj-i-jedz&utm_medium=baner&utm_campaign=narzedzie"><i></i><i></i><i></i><div class="in"><div class="t">'+logo+'<strong>Na miejscu nie ma ładowarki? Wystarczy gniazdko.</strong><p>Przenośna B35, zwykłe 230 V</p><em>Zobacz B35</em></div><img src="b35-baner.png" alt="Przenośna ładowarka AmperePoint B35 z kablem Typ 2" width="612" height="639" loading="lazy" style="height:auto"></div></a>\n'+TXT.replace(/<h3>([^<]*)<\/h3><p>/g,"<div><h3>$1</h3><p>").replace(/(<div><h3>[^<]*<\/h3><p>[^<]*<\/p>)/g,"$1</div>")+'\n<footer>');
rep("Prototyp AmperePoint. Nie pokazuje","Narzędzie AmperePoint, wersja testowa. Coś się nie zgadza na miejscu? <a href=\"https://github.com/janampere/laduj-i-jedz/issues/new/choose\">Zgłoś uwagę</a> albo napisz na hello@amperepoint.com. Kod planera jest <a href=\"https://github.com/janampere/laduj-i-jedz\">otwarty</a>. Nie pokazuje");
// wyglad wg brandbooka: biale tlo, siatka na bloku pomaranczu, etykiety w Plex Mono, logotypy sieci
rep(":root{color-scheme:light dark;--bg:light-dark(#fff,#0a0a0a);--ink:light-dark(#0a0a0a,#f4f4f2);--mute:light-dark(#5c5c58,#a5a5a0);--line:light-dark(#d9d9d4,#33332f);--road:light-dark(#d3d3cd,#3a3a36);--or:#ff4f1f;--pick:light-dark(#fff0eb,#2b1610)}\n:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}",":root{color-scheme:light;--bg:#fff;--ink:#0a0a0a;--mute:#555;--line:#e2e2e2;--road:#d2d2d2;--or:#ff4f1f;--pick:#f0f0f0}");
rep('<header><div class="in">','<header><div class="in"><a class="mk" href="https://www.amperepoint.pl/?utm_source=laduj-i-jedz&utm_medium=logo&utm_campaign=narzedzie"><img src="logo-biale.png" alt="AmperePoint" width="170"></a>');
rep('<div class="row">','</div></header><div class="pan"><div class="in"><div class="row">');
rep("</div></div></header>","</div></div></div>");
rep(">⇄<",'><svg class="sw" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 6h15M13 2l4 4-4 4M18 14H3M7 10l-4 4 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><');
for(const b of BR)rep("<span>"+b+"</span>","<span>"+LG(b)+"</span>");
rep("<b>${esc(x.names.join(' + '))}</b>","<b>${x.names.map(b=>LG[b]).join('')}</b>");
rep("const PW=","const LG="+JSON.stringify(Object.fromEntries(BR.map(b=>[b,LG(b)])))+";const PW=");
rep("Strona nie jest powiązana z wymienionymi sieciami restauracji.","Strona nie jest powiązana z wymienionymi sieciami restauracji. Ich logotypy należą do właścicieli i służą tylko do oznaczenia miejsc.");
rep("</style></head>",`header{background:var(--or) linear-gradient(#ffffff2e 1px,#0000 1px) 0 0/72px 72px;color:#fff;position:relative;isolation:isolate;padding-block:24px 30px}
header::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#ffffff2e 1px,#0000 1px) 0 0/72px 72px}
.mk{display:inline-block;margin-bottom:34px}.mk img{display:block;height:auto}header p{margin:8px 0 0;font-size:19px;font-weight:600;line-height:1.35}
.pan{border-bottom:1px solid var(--line);padding-block:22px 10px}
label,legend,th{font:500 13px/1.4 "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.04em;color:var(--mute)}
.pan label:has(input){text-transform:none;letter-spacing:0}.seg span{font:600 15px "IBM Plex Mono",monospace;color:var(--ink)}.seg input:checked+span{color:#fff}
#brands{gap:8px}#brands label{margin:0}#brands span{padding:0 14px;border-color:var(--line);background:var(--pick)}#brands img{filter:grayscale(1);opacity:.35}
#brands input:checked+span{background:#fff;border-color:var(--ink);outline:1px solid var(--ink);outline-offset:-2px}#brands input:checked+span img{filter:none;opacity:1}
#brands input:focus-visible+span{outline:3px solid #1e90ff;outline-offset:2px}
.sw{width:20px;height:20px;margin:auto}.rl{display:block;flex:none}td{vertical-align:middle}li b{display:flex;gap:12px;align-items:center;min-height:30px}td .rl{display:inline-block;vertical-align:middle;margin-right:12px}td .rl[src*=kfc]{margin-block:5px}
summary span{font:500 14px "IBM Plex Mono",monospace;color:var(--mute)}li>button{align-items:center}
@media(max-width:820px){.off .map{display:none}}
@media(max-width:420px){.mk{margin-bottom:24px}#brands span{padding:0 11px}}
</style></head>`);
// getItem zostal podmieniony razem z setItem: sprawdzenie
rep("</head>",'<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};va(\'beforeSend\',e=>{try{const u=new URL(e.url);u.searchParams.delete(\'z\');u.searchParams.delete(\'do\');return {...e,url:u.toString()}}catch{return null}})</'+'script><script defer src="/_vercel/insights/script.js"></'+'script></head>');
rep("a wpisane adresy z ulicą do wyszukiwarki Nominatim (OpenStreetMap) lub Photon.","a wpisane adresy z ulicą do wyszukiwarki Nominatim (OpenStreetMap) lub Photon. Wejścia liczy Vercel Web Analytics, bez cookies i bez śledzenia między dniami; wpisane miejsca startu i celu nie trafiają do statystyk.");
// aplikacja (PWA): manifest, ikona iOS i service worker
rep('<meta name="theme-color" content="#ff4f1f">','<meta name="theme-color" content="#ff4f1f">\n<link rel="manifest" href="/manifest.webmanifest">\n<link rel="apple-touch-icon" href="/planer-ikona-apple-180.png">');
rep("</body>","<script>if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(e=>console.warn('sw',e)))</"+"script></body>");
fs.writeFileSync("strona/index.html",h);
// nowa zawartosc = nowa nazwa cache, stara jest usuwana przy aktywacji
const SW=fs.readFileSync("strona/sw.js","utf8"),hash=require("crypto").createHash("sha256").update(h).update(SW.replace(/const V='[^']*'/,""));
for(const f of JSON.parse(SW.match(/const STATIC=(\[[^\]]*\])/)[1].replace(/'/g,'"')))hash.update(fs.readFileSync("strona"+f));
fs.writeFileSync("strona/sw.js",SW.replace(/const V='[^']*'/,"const V='"+hash.digest("hex").slice(0,10)+"'"));
console.log((h.length/1024|0)+" KB, miejsc "+pl.length);
