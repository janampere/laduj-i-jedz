// Siec autostrad i ekspresowek do mapy w tle: skleja odcinki z roads.json (OSM) i upraszcza je. Wynik: drogi.json
const fs=require("fs");const rj=JSON.parse(fs.readFileSync("roads.json"));
function dp(g,e){if(g.length<3)return g;const k=.6157;let m=0,ix=0;const[a,b]=[g[0],g.at(-1)],dx=(b[1]-a[1])*k,dy=b[0]-a[0],l=Math.hypot(dx,dy);
 for(let i=1;i<g.length-1;i++){const x=(g[i][1]-a[1])*k,y=g[i][0]-a[0],d=l?Math.abs(x*dy-y*dx)/l:Math.hypot(x,y);if(d>m){m=d;ix=i}}return m>e?[...dp(g.slice(0,ix+1),e).slice(0,-1),...dp(g.slice(ix),e)]:[a,b]}
const lines=a=>"[\n"+a.map(x=>JSON.stringify(x)).join(",\n")+"\n]\n";
const id=p=>p.lat+","+p.lon,by=new Map(),ends=new Set(),left=new Set(rj.elements);for(const w of left){by.set(id(w.geometry[0]),w);ends.add(id(w.geometry.at(-1)))}
const net=[];const walk=w=>{if(!left.has(w))return;let g=[];while(w&&left.has(w)){left.delete(w);g.push(...w.geometry);w=by.get(id(g.at(-1)))}const l=dp(g.map(p=>[+p.lat.toFixed(3),+p.lon.toFixed(3)]),.004);if(Math.hypot(l[0][0]-l.at(-1)[0],l[0][1]-l.at(-1)[1])>.02)net.push(l)};
for(const w of [...left])if(!ends.has(id(w.geometry[0])))walk(w);for(const w of [...left])walk(w);
fs.writeFileSync("drogi.json",lines(net));console.log(net.length,"drog");
