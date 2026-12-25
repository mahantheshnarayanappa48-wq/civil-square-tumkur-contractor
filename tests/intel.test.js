// Synthetic fixtures, used only to test the arithmetic and safety
const assert=require("assert"),fs=require("fs"),run=require("../scripts/intel.js"),d="/tmp/intel",w=(f,s)=>fs.writeFileSync(d+"/"+f,s);
fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d);
assert.strictEqual(run(d,d+"/o.html").length,0);
w("queries.csv",'Top queries,Clicks,Impressions,CTR,Position\n"<img src=x> painting tumkur",1,"1,200",1%,8\n');
w("enquiries.csv","date,message,page,outcome\n2026-01-01,need painter PRIVATE 9000000000,/search/,won\n");
assert.strictEqual(run(d,d+"/o.html")[0][7],1200);
const h=fs.readFileSync(d+"/o.html","utf8");assert(!h.includes("<img")&&!h.includes("PRIVATE")&&h.includes("<td>painting<td>1200<td>1<td>1"));
w("queries.csv","Top queries,Clicks,Impressions,Position\nx,a,1,1\n");assert.throws(()=>run(d,d+"/o.html"),/bad number/);
console.log("Intelligence dashboard checks passed");
