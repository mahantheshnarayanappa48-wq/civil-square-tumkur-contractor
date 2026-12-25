// Local-only approval screen: node admin/server.js
const http=require("http"),fs=require("fs"),crypto=require("crypto"),{hash,build}=require("../build.js");
const FILE="content/pages.json",token=crypto.randomBytes(16).toString("hex"),e=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
http.createServer((q,res)=>{
 if(!/^(127\.0\.0\.1|localhost):4321$/.test(q.headers.host)){res.writeHead(403);return res.end()}
 res.setHeader("X-Frame-Options","DENY");res.setHeader("Content-Security-Policy","default-src 'none'; form-action 'self'; frame-ancestors 'none'");res.setHeader("Cache-Control","no-store");
 let pages;try{pages=JSON.parse(fs.readFileSync(FILE))}catch(err){res.writeHead(500);return res.end("content/pages.json is not valid JSON")}
 if(q.method==="POST"&&(q.headers.origin&&q.headers.origin!=="http://"+q.headers.host||q.headers["content-type"]!=="application/x-www-form-urlencoded")){res.writeHead(403);return res.end()}
 if(q.method==="POST"){let b="";q.on("data",d=>{b+=d;if(b.length>1e4)q.destroy()});return q.on("end",()=>{try{const f=new URLSearchParams(b);if(f.get("token")!==token)throw Error("bad token");const p=pages.find(x=>x.slug===f.get("slug"));p.approved=p.approved===hash(p)?false:hash(p);build("public",pages);fs.writeFileSync(FILE+".tmp",JSON.stringify(pages,null,1));fs.renameSync(FILE+".tmp",FILE);res.writeHead(303,{Location:"/"});res.end()}catch(err){console.error(err);res.writeHead(400);res.end("Request failed: "+err.message)}})}
 res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});
 res.end(`<meta name="viewport" content="width=device-width,initial-scale=1"><h1>Page approval</h1>${pages.map(p=>`<h2>${e(p.title)}</h2><p>URL: /${e(p.slug)}/<br>Description: ${e(p.description)}</p>${p.sections.map(([h,t])=>`<p><b>${e(h)}.</b> ${e(t)}</p>`).join("")}<form method="post"><input type="hidden" name="token" value="${token}"><input type="hidden" name="slug" value="${e(p.slug)}"><button>${p.approved===hash(p)?"Withdraw approval":"Approve and rebuild"}</button></form>`).join("")}`)
}).listen(4321,"127.0.0.1",()=>console.log("http://127.0.0.1:4321"));
