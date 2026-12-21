// Pobiera dane wejsciowe (nie trzymamy ich w repo):
//   eipa  - eksport EIPA/UDT, wymaga klucza w zmiennej EIPA_KEY (limit 10 pobran plikow statycznych na godzine)
//   osm   - restauracje i drogi z OpenStreetMap (Overpass)
//   geo   - miejscowosci z GeoNames (wymaga programu unzip)
// Uzycie: EIPA_KEY=... node pobierz.cjs [eipa] [osm] [geo]   (bez argumentow = wszystko)
const fs=require("fs"),{execFileSync}=require("child_process");const co=process.argv.slice(2);const chce=x=>!co.length||co.includes(x);
const OVERPASS=["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter"];
const UA={"User-Agent":"laduj-i-jedz (github.com/amperepoint/laduj-i-jedz)"};
async function overpass(q,plik){for(const u of OVERPASS)for(let i=0;i<2;i++){try{const r=await fetch(u,{method:"POST",body:"data="+encodeURIComponent(q),headers:{...UA,"content-type":"application/x-www-form-urlencoded"},signal:AbortSignal.timeout(300000)});if(!r.ok)throw Error("http "+r.status);const t=await r.text();if(!JSON.parse(t).elements?.length)throw Error("pusto");fs.writeFileSync(plik,t);console.log(plik,(t.length/1e6).toFixed(1)+" MB");return}catch(e){console.log(u,e.message);await new Promise(r=>setTimeout(r,10000))}}throw Error("Overpass nie odpowiada: "+plik)}
async function plik(u,cel){const r=await fetch(u,{headers:UA,signal:AbortSignal.timeout(300000)});if(!r.ok)throw Error(u+" http "+r.status);fs.writeFileSync(cel,Buffer.from(await r.arrayBuffer()));console.log(cel)}
(async()=>{
 if(chce("eipa")){const k=process.env.EIPA_KEY;if(!k)throw Error("Brak EIPA_KEY");fs.mkdirSync("eipa",{recursive:true});
  for(const f of["operator","pool","station","point"]){const r=await fetch(`https://eipa.udt.gov.pl/reader/export-data/${f}/${k}`,{signal:AbortSignal.timeout(180000)});if(!r.ok)throw Error("EIPA "+f+" http "+r.status);const t=await r.text();const j=JSON.parse(t);if(!Array.isArray(j.data)||!j.data.length)throw Error("EIPA "+f+": pusty plik");fs.writeFileSync(`eipa/${f}.json`,t);console.log("eipa",f,j.data.length,j.generated??"")}}
 if(chce("osm")){
  await overpass(`[out:json][timeout:240];area["ISO3166-1"="PL"][admin_level=2]->.pl;nwr["brand"~"^(McDonald's|KFC|Burger King)$"](area.pl);out center tags;`,"food.json");
  await overpass(`[out:json][timeout:280];area["ISO3166-1"="PL"][admin_level=2]->.pl;way["highway"~"^(motorway|trunk)$"]["ref"~"^[AS][0-9]"](area.pl);out tags geom;`,"roads.json");}
 if(chce("geo")){fs.mkdirSync("geonames",{recursive:true});await plik("https://download.geonames.org/export/dump/PL.zip","geonames/PL.zip");await plik("https://download.geonames.org/export/dump/admin2Codes.txt","geonames/a2.txt");execFileSync("unzip",["-o","geonames/PL.zip","-d","geonames"],{stdio:"inherit"})}
})().catch(e=>{console.error(e.message);process.exit(1)});
