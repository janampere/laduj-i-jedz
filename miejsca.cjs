// Laczy restauracje z OpenStreetMap z szybkimi ladowarkami z EIPA w "miejsca" (places.json)
const fs=require("fs");const J=f=>JSON.parse(fs.readFileSync(f));
const K=111320,D=(p,q)=>Math.hypot((p.lon-q.lon)*Math.cos((p.lat+q.lat)/2*Math.PI/180)*K,(p.lat-q.lat)*K);
const rj=J("roads.json"),cell=0.02,grid=new Map();
for(const w of rj.elements){const g=w.geometry;for(let i=1;i<g.length;i++){const s=[g[i-1],g[i]];for(const k of new Set(s.map(p=>Math.floor(p.lat/cell)+":"+Math.floor(p.lon/cell)))){if(!grid.has(k))grid.set(k,[]);grid.get(k).push(s)}}}
const near=o=>{const r=[],y=Math.floor(o.lat/cell),x=Math.floor(o.lon/cell);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const g=grid.get((y+i)+":"+(x+j));if(g)r.push(...g)}return r};
const xy=(o,q)=>{const c=Math.cos(o.lat*Math.PI/180)*K;return[(q.lon-o.lon)*c,(q.lat-o.lat)*K]};
const segd=(A,B)=>{const dx=B[0]-A[0],dy=B[1]-A[1],l=dx*dx+dy*dy;let u=l?-(A[0]*dx+A[1]*dy)/l:0;u=Math.max(0,Math.min(1,u));return[Math.hypot(A[0]+u*dx,A[1]+u*dy),u]};
const rd=o=>{let m=1e9;for(const[s,t]of near(o))m=Math.min(m,segd(xy(o,s),xy(o,t))[0]);return m};
const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const crosses=(o,q)=>{const O=[0,0],Q=xy(o,q);return near(o).some(([s,t])=>{const A=xy(o,s),B=xy(o,t);return cr(O,Q,A)*cr(O,Q,B)<0&&cr(A,B,O)*cr(A,B,Q)<0})};
const fast=require("./eipa.cjs");
const P=require("./poprawki.cjs");const foods=[];for(const e of J("food.json").elements){if(P.pominRestauracje(e))continue;if(!e.tags.amenity)continue;const o={lat:e.lat??e.center?.lat,lon:e.lon??e.center?.lon,b:e.tags.brand};if(o.lat==null||foods.some(s=>s.b===o.b&&D(s,o)<100))continue;foods.push(o)}
for(const o of foods)o.ch=fast.map(f=>({f,d:D(o,f)})).filter(x=>x.d<=400&&!crosses(o,x.f)).sort((a,b)=>a.d-b.d);
const places=[];for(const o of foods.filter(o=>o.ch.length)){const p=places.find(p=>p.foods.every(q=>D(q,o)<=400&&!crosses(q,o)));p?p.foods.push(o):places.push({foods:[o]})}
places.forEach((p,i)=>{p.id=i;const c=p.foods.flatMap(o=>o.ch).sort((a,b)=>a.d-b.d)[0].f;p.lat=c.lat;p.lon=c.lon;p.road=rd(c)});
console.log("miejsc w PL",places.length,"foods",foods.length);
fs.writeFileSync("places.json",JSON.stringify(places));
