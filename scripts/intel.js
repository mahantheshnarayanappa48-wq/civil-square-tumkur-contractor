// node scripts/intel.js [dataDir] [out.html]  : local evidence dashboard. Never publish the output.
const fs=require("fs"),path=require("path"),csv=require("./csv.js"),K=require("../engine/knowledge.js"),D=require("../engine/data.js"),C=require("../config.json"),{build}=require("../build.js");
const e=s=>String(s??"").replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
function run(dir="data",out="reports/dashboard.html"){
 const pages=build().map,a=require("../engine/engine.js").create(D,pages,C);
 const load=(f,need)=>{const p=path.join(dir,f);if(!fs.existsSync(p))return [];const rows=csv(fs.readFileSync(p,"utf8"));for(const k of need)if(rows.length&&!(k in rows[0]))throw Error(f+": missing column "+k);return rows};
 const num=(v,f)=>{const n=Number(String(v).replace(/,/g,""));if(v===""||!Number.isFinite(n))throw Error(f+": bad number "+v);return n};
 const Q=new Map(),S={},P={};
 const row=q=>{const r=a(q),k=r.normalised;if(!Q.has(k))Q.set(k,{q,r,evidence:new Set(),imp:null,clicks:null,pos:null,gap:[]});return Q.get(k)};
 const svc=s=>S[s||"unclassified"]??={impressions:0,enquiries:0,won:0};
 for(const x of load("queries.csv",["top queries","clicks","impressions","position"])){const o=row(x["top queries"]);o.evidence.add("measured: Search Console");o.imp=num(x.impressions,"queries.csv");o.clicks=num(x.clicks,"queries.csv");o.pos=num(x.position,"queries.csv");svc(o.r.service).impressions+=o.imp}
 for(const x of load("observed.csv",["question","source","seen_on"]))row(x.question).evidence.add(`observed by you: ${x.source}, ${x.seen_on}`);
 for(const x of load("competitors.csv",["question","competitor","url","coverage","checked_on"])){const o=row(x.question);o.evidence.add("competitor page checked by you");if(/^(none|partial)$/i.test(x.coverage))o.gap.push(`${x.competitor}: ${x.coverage} (${x.checked_on}) ${x.url}`)}
 for(const x of load("enquiries.csv",["date","message","page","outcome"])){const s=svc(a(x.message).service),p=P[x.page||"not recorded"]??={enquiries:0,won:0},won=/^won$/i.test(x.outcome);s.enquiries++;p.enquiries++;if(won){s.won++;p.won++}}
 const action=o=>{const r=o.r;if(r.intent==="irrelevant")return "Ignore: not a construction enquiry";if(!r.service)return "Read it and label the service";if(!C.verifiedServices.includes(r.service))return "Decide whether you offer this";if(r.action.includes("coverage")||r.action.includes("outside"))return "Confirm you cover this area";if(!r.url)return "Draft a page or section for approval";if(o.imp>=50&&!o.clicks)return "Review page title and description";if(o.pos>10)return "Add first-hand detail and photos";return "Keep and watch enquiries"};
 const rows=[...Q.values()].sort((x,y)=>(y.imp||0)-(x.imp||0)).map(o=>{const problem=K.problems.find(p=>p[1].test(o.q));return [o.q,o.r.intent,o.r.serviceName,o.r.location,problem?.[0],K.stages.find(s=>s[1].test(o.q))?.[0],o.r.url,o.imp,o.clicks,o.pos,[...o.evidence].join("; "),o.gap.join("; "),action(o),problem&&o.r.intent!=="irrelevant"?problem[2].join(" "):"",!o.r.service?"no match":o.r.confidence>=.8?"stronger":"weaker"]});
 const table=(h,r)=>r.length?`<div><table><tr>${h.map(x=>`<th>${x}`).join("")}</tr>${r.map(c=>`<tr>${c.map(x=>`<td>${e(x??"—")}`).join("")}</tr>`).join("")}</table></div>`:"<p>No data yet. Add CSV files to the data folder, using the headers in templates.</p>";
 fs.mkdirSync(path.dirname(out),{recursive:true});
 fs.writeFileSync(out,`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Civil Square search evidence</title><style>:root{color-scheme:light dark}body{font:15px/1.4 system-ui;margin:1rem}div{overflow:auto}table{border-collapse:collapse}td,th{border:1px solid #8886;padding:.35rem;text-align:left;vertical-align:top;min-width:6rem}</style><h1>Search evidence</h1><p>Impressions, clicks and position come from your export. Intent, problem, stage, action and questions are rule-based suggestions. Match strength is not a probability.</p><input id="f" placeholder="Filter rows" aria-label="Filter rows">
<h2>Queries and opportunities</h2>${table(["Query","Intent","Service","Location","Problem","Stage","Page","Impressions","Clicks","Position","Evidence","Competitor gap","Next action","Questions to answer","Match"],rows)}
<h2>Demand against enquiries, by service</h2>${table(["Service","Impressions","Enquiries","Won"],Object.entries(S).map(([k,v])=>[k,v.impressions,v.enquiries,v.won]))}
<h2>Enquiries by page</h2>${table(["Page","Enquiries","Won"],Object.entries(P).map(([k,v])=>[k,v.enquiries,v.won]))}
<script>f.oninput=()=>document.querySelectorAll("tr").forEach(r=>{if(r.querySelector("td"))r.hidden=!r.textContent.toLowerCase().includes(f.value.toLowerCase())})</script>`);
 return rows}
module.exports=run;
if(require.main===module){try{console.log(run(process.argv[2],process.argv[3]).length+" queries -> "+(process.argv[3]||"reports/dashboard.html"))}catch(x){console.error(x.message);process.exit(1)}}
