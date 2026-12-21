// Poprawki z terenu (poprawki.json): wykluczenia ladowarek i restauracji zgloszone przez kierowcow
const fs=require("fs"),P=JSON.parse(fs.readFileSync(__dirname+"/poprawki.json","utf8"));
const K=111320,D=(a,b)=>Math.hypot((a.lon-b.lon)*Math.cos((a.lat+b.lat)/2*Math.PI/180)*K,(a.lat-b.lat)*K);
const blisko=(lista,p)=>p&&p.lat!=null&&lista.some(x=>D(x,p)<=60);
module.exports={
  pominLadowarke:g=>blisko(P.ladowarki,g),
  pominRestauracje:e=>blisko(P.restauracje,{lat:e.lat??e.center?.lat,lon:e.lon??e.center?.lon})
};
