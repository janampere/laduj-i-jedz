// szybkie stacje z oficjalnego eksportu EIPA: zlacze CCS >=50 kW (30 = CCS1, w Polsce to bledny wpis CCS2), stacja niezawieszona
const fs=require("fs"),J=f=>JSON.parse(fs.readFileSync("eipa/"+f+".json")).data;
const O=new Map(J("operator").map(o=>[o.id,o])),P=new Map(J("pool").map(p=>[p.id,p])),S=new Map(J("station").map(s=>[s.id,s]));
const G=new Map();
for(const q of J("point")){const s=S.get(q.station_id);if(!s||s.suspended)continue;const kw=Math.max(0,...q.connectors.filter(c=>c.interfaces.some(i=>i===29||i===30)).map(c=>c.power));if(kw<50)continue;
 const p=P.get(s.pool_id);if(!p||!p.charging)continue;const g=G.get(p.id)||{id:p.id,lat:s.latitude,lon:s.longitude,kw:0,n:[0,0,0],o:O.get(p.operator_id)};g.kw=Math.max(g.kw,kw);[50,100,150].forEach((m,i)=>{if(kw>=m)g.n[i]++});G.set(p.id,g)}
const PR=require("./poprawki.cjs");const skr=JSON.parse(fs.readFileSync("operatorzy.json"));
module.exports=[...G.values()].filter(g=>!PR.pominLadowarke(g)).map(({o,...g})=>({...g,op:skr[o.id]??(o.short_name||o.name)}));
