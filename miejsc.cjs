const fs=require("fs");const A=new Map(fs.readFileSync("geonames/a2.txt","utf8").split("\n").filter(l=>l.startsWith("PL.")).map(l=>{const c=l.split("\t");return[c[0],c[1]]}));
const FIX={Warsaw:"Warszawa",Cracow:"Kraków"};const rows=[];
for(const l of fs.readFileSync("geonames/PL.txt","utf8").split("\n")){const c=l.split("\t");if(c[6]!=="P"||/^PPL[HQW]$/.test(c[7]))continue;rows.push({n:FIX[c[1]]||c[1],la:+c[4],lo:+c[5],p:+c[14],a:A.get("PL."+c[10]+"."+c[11])||"",f:c[7],alt:c[3]})}
const st=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/Ł/g,"L");
for(const r of rows){if(/^[\x00-\x7f]+$/.test(r.n)){const x=[r.a,...r.alt.split(",")].find(x=>/[ąćęłńóśżźŁŚŻŹĆ]/.test(x)&&st(x)===r.n);if(x)r.n=x}r.a=r.a.replace(/^Powiat (.)/,(q,c)=>"powiat "+c.toLowerCase())}
rows.sort((a,b)=>b.p-a.p||a.n.localeCompare(b.n,"pl"));
console.log(rows.length,"bez powiatu",rows.filter(r=>!r.a).length);console.log(rows.slice(0,40).map(r=>r.n+"|"+r.a).join("; "));
for(const q of["Szczyrk","Zakopane","Karpacz","Kartuzy","Ustroń","Krynica-Zdrój","Łeba","Władysławowo","Hel","Białka Tatrzańska","Wisła","Mielno","Solina"])console.log(q,rows.filter(r=>r.n===q).map(r=>r.a+" "+r.p).slice(0,4).join(" ; ")||"BRAK");
const seen=new Set(),out=[],pw=[...new Set(rows.map(r=>r.a))];
for(const r of rows){const k=r.n+"|"+r.a+"|"+r.la.toFixed(1)+r.lo.toFixed(1);if(seen.has(k))continue;seen.add(k);out.push([r.n,pw.indexOf(r.a),r.la.toFixed(3),r.lo.toFixed(3)].join("|"))}
fs.writeFileSync("strona/miejscowosci.js","window.MIEJSCA={pow:"+JSON.stringify(pw)+",m:`"+out.join("\n").replace(/[`\\$]/g,"")+"`};\n");
console.log(out.length,(fs.statSync("strona/miejscowosci.js").size/1024|0)+" KB, gzip "+(require("zlib").gzipSync(fs.readFileSync("miejscowosci.js")).length/1024|0)+" KB");console.log(pw.slice(0,12))
