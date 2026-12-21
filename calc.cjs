const fs=require("fs");const J=f=>JSON.parse(fs.readFileSync(f));
const fj=J("food.json"),rj=J("roads.json");
console.log("OSM food ts",fj.osm3s&&fj.osm3s.timestamp_osm_base,"| roads ts",rj.osm3s.timestamp_osm_base);
const act=require("./eipa.cjs");console.log("EIPA CCS>=50",act.length);
const K=111320,kx=Math.cos(52*Math.PI/180)*K;
const P=(lat,lon)=>[lon*kx,lat*K];
// local-corrected distance
const D=(p,q)=>{const c=Math.cos((p.lat+q.lat)/2*Math.PI/180)*K;return Math.hypot((p.lon-q.lon)*c,(p.lat-q.lat)*K)};
const seen=[];
const PR=require("./poprawki.cjs");for(const e of fj.elements){if(PR.pominRestauracje(e))continue;const lat=e.lat??e.center?.lat,lon=e.lon??e.center?.lon;if(lat==null)continue;
 if(e.tags.disused||e.tags["disused:amenity"]||(!e.tags.amenity))continue;
 const brand=e.tags.brand;const o={lat,lon,brand,city:e.tags["addr:city"],id:e.type+"/"+e.id};
 if(!seen.some(s=>s.brand===brand&&D(s,o)<100))seen.push(o);}
// road grid
const cell=0.02,grid=new Map();
for(const w of rj.elements){const g=w.geometry;for(let i=1;i<g.length;i++){const s=[g[i-1],g[i],w.tags];
 const ks=new Set([[g[i-1],0],[g[i],0]].map(([p])=>Math.floor(p.lat/cell)+":"+Math.floor(p.lon/cell)));
 for(const k of ks){if(!grid.has(k))grid.set(k,[]);grid.get(k).push(s);}}}
const near=o=>{const r=[],y=Math.floor(o.lat/cell),x=Math.floor(o.lon/cell);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const g=grid.get((y+i)+":"+(x+j));if(g)r.push(...g)}return r};
const xy=(o,q)=>{const c=Math.cos(o.lat*Math.PI/180)*K;return[(q.lon-o.lon)*c,(q.lat-o.lat)*K]};
function rd(o){let m=1e9,ref="";for(const[s,t,tg]of near(o)){const A=xy(o,s),B=xy(o,t);const dx=B[0]-A[0],dy=B[1]-A[1],l=dx*dx+dy*dy;let u=l?-(A[0]*dx+A[1]*dy)/l:0;u=Math.max(0,Math.min(1,u));const d=Math.hypot(A[0]+u*dx,A[1]+u*dy);if(d<m){m=d;ref=tg.ref}}return{m,ref}}
const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function crosses(o,q){const O=[0,0],Q=xy(o,q);return near(o).some(([s,t])=>{const A=xy(o,s),B=xy(o,t);return cr(O,Q,A)*cr(O,Q,B)<0&&cr(A,B,O)*cr(A,B,Q)<0})}
const fast=act;
const out=[];
for(const o of seen){const r=rd(o);if(r.m>2000)continue;
 const c=fast.map(f=>({...f,d:D(o,f)})).filter(f=>f.d<=3000).sort((x,y)=>x.d-y.d);
 for(const f of c)if(f.d<=1000)f.x=crosses(o,f);
 out.push({...o,road:r.m,ref:r.ref,c});}
const pct=(n,d)=>`${n}/${d} = ${(100*n/d).toFixed(0)}%`;
const brands=[...new Set(seen.map(s=>s.brand))];
console.log("restauracje razem (bbox)",seen.length,brands.map(b=>b+":"+seen.filter(s=>s.brand===b).length).join(" "));
const has=(o,m,kw,nox)=>o.c.some(f=>f.d<=m&&f.kw>=kw&&(!nox||!f.x));
for(const R of [500,1000,2000]){const S=out.filter(o=>o.road<=R);console.log("\n== do",R,"m od trasy");
 for(const b of [null,...brands]){const T=S.filter(o=>!b||o.brand===b);if(!T.length)continue;
 console.log((b||"RAZEM").padEnd(12),"50kW/400m",pct(T.filter(o=>has(o,400,50)).length,T.length),"| bez przecinania trasy",pct(T.filter(o=>has(o,400,50,1)).length,T.length),"| 100kW",pct(T.filter(o=>has(o,400,100,1)).length,T.length),"| 150kW",pct(T.filter(o=>has(o,400,150,1)).length,T.length),"| 200m",pct(T.filter(o=>has(o,200,50,1)).length,T.length),"| 1km",pct(T.filter(o=>has(o,1000,50)).length,T.length));}}
const S=out.filter(o=>o.road<=1000);const g={};
for(const o of S)for(const r of (o.ref||"?").split(";").filter(r=>/^[AS]\d+$/.test(r)).slice(0,1)){g[r]??=[0,0];g[r][1]++;if(has(o,400,50,1))g[r][0]++}
console.log("\nper droga (1 km):",Object.entries(g).filter(x=>x[1][1]>=5).sort((a,b)=>b[1][1]-a[1][1]).map(([k,v])=>k+" "+pct(...v)).join(" | "));
// perspektywa ladowarki
const fr=fast.filter(f=>rd(f).m<=1000);const wf=fr.filter(f=>seen.some(o=>D(o,f)<=400&&!crosses(o,f)));
console.log("szybkie stacje do 1 km od trasy",fr.length,"z jedzeniem do 400 m",pct(wf.length,fr.length));
const A=S.filter(o=>!has(o,400,50,1)).sort((x,y)=>(x.c[0]?.d??1e9)-(y.c[0]?.d??1e9));
console.log("\nbez ladowarki, najblizsza:",A.length,"mediana m",Math.round(A[Math.floor(A.length/2)]?.c[0]?.d??-1));
for(const o of A.slice(-15))console.log(o.brand,o.ref,o.lat.toFixed(4),o.lon.toFixed(4),o.id,"najbl.",o.c[0]?Math.round(o.c[0].d)+" m":">3 km");
fs.writeFileSync("wynik.json",JSON.stringify(out));
