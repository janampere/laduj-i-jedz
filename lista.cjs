// lista miejsc wg drogi do tresci SEO (do 1 km od trasy, ladowarka >=50 kW do 400 m, bez przechodzenia przez trase)
const fs=require("fs");const J=f=>JSON.parse(fs.readFileSync(f));
const K=111320,D=(p,q)=>Math.hypot((p.lon-q.lon)*Math.cos((p.lat+q.lat)/2*Math.PI/180)*K,(p.lat-q.lat)*K);
const S=J("wynik.json").filter(o=>o.road<=1000),ok=o=>o.c.filter(f=>f.d<=400&&!f.x);
const A=new Map(fs.readFileSync("geonames/a2.txt","utf8").split("\n").filter(l=>l.startsWith("PL.")).map(l=>l.split("\t").slice(0,2)));
const G=fs.readFileSync("geonames/PL.txt","utf8").split("\n").map(l=>l.split("\t")).filter(c=>c[6]==="P"&&!/^PPL[XHQW]$/.test(c[7])&&+c[14]>=800).map(c=>({n:((a)=>a&&!a.startsWith("Powiat")?a:c[1]==="Warsaw"?"Warszawa":c[1])(A.get("PL."+c[10]+"."+c[11])),lat:+c[4],lon:+c[5],p:+c[14]}));
const loc=o=>{const big=G.filter(g=>g.p>1e5&&D(g,o)<Math.sqrt(g.p)*12).sort((a,b)=>D(a,o)-D(b,o))[0];return(big||G.reduce((a,b)=>D(b,o)<D(a,o)?b:a)).n};
const R={};for(const o of S){const r=(o.ref||"").split(";").find(x=>/^[AS]\d+$/.test(x));if(!r)continue;(R[r]??={all:0,ok:0,m:[]}).all++;const c=ok(o);if(!c.length)continue;R[r].ok++;
 const x=R[r].m.find(x=>D(x,o)<=400);const e={b:o.brand,kw:Math.max(...c.map(f=>f.kw)),d:c[0].d};if(x){if(!x.b.includes(e.b))x.b.push(e.b);x.kw=Math.max(x.kw,e.kw);x.d=Math.min(x.d,e.d)}else R[r].m.push({lat:o.lat,lon:o.lon,b:[e.b],kw:e.kw,d:e.d,n:loc(o)})}
const out=Object.entries(R).filter(([,v])=>v.m.length).sort((a,b)=>a[0][0].localeCompare(b[0][0])||+a[0].slice(1)-+b[0].slice(1)).map(([r,v])=>{const la=v.m.map(x=>x.lat),lo=v.m.map(x=>x.lon),ns=(Math.max(...la)-Math.min(...la))*1.6>Math.max(...lo)-Math.min(...lo);v.m.sort((a,b)=>ns?b.lat-a.lat:a.lon-b.lon);return{r,all:v.all,ok:v.ok,ns,m:v.m}});
fs.writeFileSync("lista.json",JSON.stringify(out));const br=b=>S.filter(o=>o.brand===b);
console.log(out.map(x=>x.r+" "+x.ok+"/"+x.all+": "+x.m.map(m=>m.n+" "+m.b.map(b=>b[0]).join("")+m.kw).join(", ")).join("\n"));
console.log("miejsc",out.reduce((a,x)=>a+x.m.length,0),["McDonald's","KFC","Burger King"].map(b=>b+" "+br(b).filter(o=>ok(o).length).length+"/"+br(b).length).join(" "));
