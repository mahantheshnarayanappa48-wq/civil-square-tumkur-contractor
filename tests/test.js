const assert=require("assert"),D=require("../engine/data.js"),a=require("../engine/engine.js").create(D,{},require("../config.json"));
// Hand-written cases: [query, service, location]
const H=[["Who can build my house?","house",null],["Looking for a house builder","house",null],["Need someone to construct a home","house",null],["Best residential construction contractor","house",null],["House painting in Tumkur","painting","Tumakuru"],["Need a compound wall only near Gubbi","compound","Gubbi"],["Construction cost for 30x40 site","house",null],["bathroom waterproofing contractors near Gubbi","waterproof","Gubbi"],["terrace leaking in tiptur","waterproof","Tiptur"],["compund wal contracter tumkur","compound","Tumakuru"],["ತುಮಕೂರು ಮನೆ ನಿರ್ಮಾಣ","house","Tumakuru"],["mane kattabeku kunigal","house","Kunigal"],["gare kelsa beku sira","masonry","Sira"],["foundation contractors near Gubbi","foundation","Gubbi"],["rcc slab contractors","rcc",null],["current bill payment tumkur",null,"Tumakuru"],["slab rate for income tax",null,null],["paint shop near me",null,null],["toilet cleaner price",null,null],["my roof drips when it rains","waterproof",null],["someone to fix cracked walls","renovation",null],["shed for my factory","commercial",null]];
let fail=[];for(const [q,s,l] of H){const r=a(q);if(r.service!==s||r.location!==l)fail.push(`${q} -> ${r.service}/${r.location} (expected ${s}/${l})`)}
console.log(`Hand-written: ${H.length-fail.length}/${H.length}`);fail.forEach(f=>console.log("  MISS",f));
// Generated regression: built from the engine's own phrases, so it is NOT an accuracy measure
let n=0,ok=0;const T=[(s,l)=>`${s} in ${l}`,(s,l)=>`${s} cost ${l}`,(s,l)=>`need ${s} near ${l}`];
for(const [id,[,ph]] of Object.entries(D.services))for(const [l,al] of Object.entries(D.locations))T.forEach(t=>{const r=a(t(ph.split("|")[0],al.split("|")[0]));n++;ok+=r.service===id&&r.location===l});
console.log(`Generated regression: ${ok}/${n}`);
const t=performance.now();for(let i=0;i<1000;i++)a("need painter in gubbi "+i);console.log("ms per uncached query:",((performance.now()-t)/1000).toFixed(3));
assert.strictEqual(fail.length,0,"expected results are wrong");assert.strictEqual(ok,n);
const fs=require("fs"),{build,hash}=require("../build.js"),P=require("../content/pages.json"),base=require("../config.json");
const out="/tmp/csx-test",cfg={...base,verified:true},copy=()=>JSON.parse(JSON.stringify(P)),ok_=p=>({...p,approved:hash(p)});
assert.strictEqual(build(out,copy(),cfg).live,0,"unapproved published");
const all=copy().map(ok_),r=build(out,all,cfg);assert.strictEqual(r.live,2,"unverified compound page must stay out");
const map=fs.readFileSync(out+"/sitemap.xml","utf8");assert.strictEqual(map.match(/<loc>/g).length,r.urls.length);
for(const u of r.urls){const h=fs.readFileSync(out+new URL(u).pathname+"index.html","utf8");assert(map.includes(`<loc>${u}</loc>`)&&h.includes(`rel="canonical" href="${u}"`)&&!h.includes("noindex"));
 for(const [,l] of h.matchAll(/(?:href|src)="(\/[^"]*)"/g))assert(fs.existsSync(out+l+(l.endsWith("/")?"index.html":"")),"broken link "+l);
 for(const [,j] of h.matchAll(/ld\+json">(.*?)<\/script>/g))assert.strictEqual(JSON.parse(j)["@type"],"Service")}
build(out,all,{...cfg,verified:false});assert(!fs.readFileSync(out+"/sitemap.xml","utf8").includes("<loc>"));
const claim=copy()[1];claim.sections[0][1]+=" Best guarantee.";assert.strictEqual(build(out,[ok_(claim)],cfg).live,0);
const edited=ok_(copy()[1]);edited.title+=" x";assert.strictEqual(build(out,[edited],cfg).live,0,"edit must cancel approval");
require("../engine/providers.js")(a,D.services,{llm:async()=>"house"})("zzz qqq").then(x=>{assert.strictEqual(x.service,"house");console.log("Build and safety checks passed")});
