const fs=require("fs"),crypto=require("crypto"),D=require("./engine/data.js"),C=require("./config.json"),P=require("./content/pages.json");
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hash=p=>crypto.createHash("sha256").update(JSON.stringify([p.service,p.slug,p.title,p.description,p.sections])).digest("hex").slice(0,12);
function build(out="public",pagesIn=P,C=require("./config.json")){
 if(!/^\+91 ?\d{5} ?\d{5}$/.test(C.business.phone))throw Error("config phone must be +91 and 10 digits");
 for(const [k,known] of [["verifiedServices",D.services],["verifiedLocations",D.locations]])for(const x of C[k])if(!known[x])throw Error(k+": unknown "+x);
 const preview=C.verified!==true;
 if(!/^https:\/\/[^\/]+$/.test(C.business.site))throw Error("config.business.site must be https://domain");
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+"/engine",{recursive:true});
 const live=[],map={},drafts=[];
 for(const p of pagesIn){
  const bad=[p.approved!==hash(p)&&"not approved",!C.verifiedServices.includes(p.service)&&"service unverified",!/^[a-z0-9-]+$/.test(p.slug)&&"bad slug",p.sections.flat().join(" ").split(/\s+/).length<60&&"thin",(map[p.service]||live.some(x=>x.slug===p.slug||x.title===p.title||x.description===p.description))&&"duplicate",/lorem|todo|guarantee|\bbest\b|no\. ?1|24\/7|years of experience|₹/i.test(JSON.stringify([p.title,p.description,p.sections]))&&"unverifiable claim or placeholder",["search","engine"].includes(p.slug)&&"reserved slug"].filter(Boolean);
  if(bad.length){drafts.push(p.slug+": "+bad.join(", "));continue}
  map[p.service]=`/${p.slug}/`;live.push(p)}
 const nav=`<nav><a href="/">Home</a> <a href="/search/">Find a service</a> ${live.map(p=>`<a href="/${p.slug}/">${e(p.title)}</a>`).join(" ")}</nav>`;
 const call=`<p><a href="tel:${C.business.phone.replace(/ /g,"")}">Call ${e(C.business.phone)}</a></p>`;
 const urls=[];
 const write=(path,title,desc,body,extra="")=>{const url=C.business.site+path;urls.push(url);fs.mkdirSync(out+path,{recursive:true});
  fs.writeFileSync(out+path+"index.html",`<!doctype html><html lang="en"><meta charset="utf-8">${preview?'<meta name="robots" content="noindex">':""}<meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(title)}</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${url}">${extra}<style>body{font:18px/1.6 system-ui;max-width:42rem;margin:auto;padding:1rem}nav a{display:inline-block;margin-right:1rem}input{width:100%;box-sizing:border-box;font:inherit;padding:.6rem}</style><body>${nav}<main><h1>${e(title)}</h1>${body}${call}</main></body></html>`)};
 write("/","Civil Square, Tumakuru",`Construction, renovation and repair enquiries for Civil Square in Tumakuru.`,`<p>Tell us what you need built, repaired or finished in Tumakuru and nearby areas.</p><p><a href="/search/">Find a service</a></p>`);
 for(const p of live){const ld={"@context":"https://schema.org","@type":"Service",name:p.title,provider:{"@type":"LocalBusiness",name:C.business.name,telephone:C.business.phone,url:C.business.site}};
  write(`/${p.slug}/`,p.title,p.description,p.sections.map(([h,t])=>`<h2>${e(h)}</h2><p>${e(t)}</p>`).join(""),`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`)}
 const json=o=>JSON.stringify(o).replace(/</g,"\\u003c");
 write("/search/","What work do you need?","Describe your construction or repair requirement to Civil Square.",`<input id="q" aria-label="Your requirement" placeholder="Water is dripping from the ceiling"><p id="o" aria-live="polite"></p><script src="/engine/data.js"></script><script src="/engine/engine.js"></script><script>const a=CSX.create(CSX_DATA,${json(map)},${json(C)});q.oninput=()=>{o.textContent="";if(!q.value.trim())return;const r=a(q.value);o.textContent=!r.service?"We could not identify the work. Please call us.":r.serviceName+(r.action.startsWith("review")?": please call to confirm availability. ":". ");if(r.url){const l=o.appendChild(document.createElement("a"));l.href=r.url;l.textContent="Read about this service"}}</script>`);
 for(const f of ["data.js","engine.js"])fs.copyFileSync("engine/"+f,out+"/engine/"+f);
 fs.writeFileSync(out+"/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${(preview?[]:urls).map(u=>`<url><loc>${u}</loc></url>`).join("")}</urlset>`);
 fs.writeFileSync(out+"/robots.txt",`User-agent: *\nAllow: /\nSitemap: ${C.business.site}/sitemap.xml\n`);
 fs.writeFileSync(out+"/404.html",`<!doctype html><meta charset="utf-8"><title>Page not found</title><h1>Page not found</h1><a href="/">Go to home</a>`);
 return {preview,urls,drafts,live:live.length,map}}
module.exports={build,hash};
if(require.main===module){const r=build();r.drafts.forEach(d=>console.log("DRAFT",d));console.log(`Built ${r.urls.length} URLs, ${r.live} service pages`);if(r.preview)console.warn("WARNING: config.verified is false: preview build, noindex, empty sitemap.");if(!r.live)console.warn("WARNING: no approved service pages; sitemap holds only home and search. Do not deploy yet.")}
