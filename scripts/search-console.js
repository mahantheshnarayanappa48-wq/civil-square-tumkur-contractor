// node scripts/search-console.js Queries.csv  (Search Console > Performance > Export)
const fs=require("fs"),D=require("../engine/data.js"),C=require("../config.json"),{build}=require("../build.js");
const file=process.argv[2];if(!file){console.error("Give the Queries.csv path");process.exit(1)}
const a=require("../engine/engine.js").create(D,build().map,C);
function parse(t){const R=[[""]];let quoted=false;for(let i=0;i<t.length;i++){const c=t[i],r=R[R.length-1];if(quoted){if(c!=='"')r[r.length-1]+=c;else if(t[i+1]==='"'){r[r.length-1]+=c;i++}else quoted=false}else if(c==='"')quoted=true;else if(c===",")r.push("");else if(c==="\n")R.push([""]);else if(c!=="\r")r[r.length-1]+=c}if(quoted)throw Error("unclosed quote in CSV");return R.filter(r=>r.join(""))}
const [head,...body]=parse(fs.readFileSync(file,"utf8").replace(/^\uFEFF/,""));
const col=re=>{const i=head.findIndex(h=>re.test(h.trim()));if(i<0){console.error("Missing column "+re+" (export the Queries table in English)");process.exit(1)}return i};
const Q=col(/quer/i),K=col(/^clicks$/i),I=col(/^impressions$/i),num=v=>{const n=Number(String(v).replace(/,/g,""));if(v===undefined||v===""||!Number.isFinite(n))throw Error("bad number: "+v);return n};
const rows=body.map(r=>[r[Q],num(r[K]),num(r[I])]);
const g={};for(const [query,clicks,impr] of rows){const r=a(query),k=(r.service||"unmatched")+" | "+r.action;(g[k]??={clicks:0,impressions:0,examples:[]});g[k].clicks+=+clicks||0;g[k].impressions+=+impr||0;if(g[k].examples.length<3)g[k].examples.push(query)}
console.table(Object.entries(g).sort((x,y)=>y[1].impressions-x[1].impressions).map(([k,v])=>({group:k,...v,examples:v.examples.join("; ")})));
