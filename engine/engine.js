(function(g){
const norm=s=>s.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{M}\p{N}]+/gu," ").trim();
function lev(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}
function create(D,pages={},cfg={verifiedServices:[],verifiedLocations:[]}){
 const vocab=new Set();for(const s of [...Object.values(D.services).map(v=>v[1]),...Object.values(D.locations),...D.intents.map(i=>i[1])])norm(s).split(" ").forEach(w=>vocab.add(w));
 const fix=w=>{if(vocab.has(w)||w.length<5||Object.values(NOT).some(x=>x.test(w))||!/^[a-z]+$/.test(w))return w;let best=w,d=w.length>9?3:2;for(const v of vocab){if(v.length<4)continue;const n=lev(w,v);if(n<d){d=n;best=v}}return best};
 const cache=new Map();
 const has=(q,p)=>/[^\x00-\x7f]/.test(p)?q.includes(norm(p)):(" "+q+" ").includes(" "+norm(p)+" ");
 const NOT={employment:/\b(jobs|job openings?|vacanc\w*|salary|daily wage|hiring)\b/,cleaning:/\bclean(ing|er|ers)?\b|ಸ್ವಚ್ಛ/,learning:/\b(course|classes|training|tutorial|meaning|recipes?)\b/,shopping:/\b(dealers?|suppliers?|buy|online|(paint|hardware|tile|tiles|cement) (shop|store|showroom))\b/,property:/\b(for rent|for sale|rental|home loan)\b|ಬಾಡಿಗೆ/,unrelated:/\b(income tax|tax slab|gst|bill payment|electricity bill|download|ms paint|game|jacket|sofa|face|nail|bike|mobile|laptop|car(?! (parking|porch|shed)))\b/};
 return function analyse(raw){
  raw=String(raw).slice(0,300);if(cache.size>500)cache.clear();
  if(cache.has(raw))return cache.get(raw);
  const q=norm(raw).split(" ").map(fix).join(" ");
  const scores=Object.entries(D.services).map(([id,[,ph]])=>[id,ph.split("|").filter(p=>has(q,p)).reduce((a,p)=>a+norm(p).length+(p.includes(" ")?6:0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  if(!scores.length&&/\d+ ?x ?\d+/.test(q)&&/construct/.test(q))scores.push(["house",10]);
  if(!scores.length&&/\b(house|home|mane)\b/.test(q)&&/\b(construct\w*|build\w*|kattu\w*)\b/.test(q))scores.push(["house",10]);
  const category=Object.keys(NOT).find(k=>NOT[k].test(q))||null,blocked=!!category;
  const wet=/\b(drip\w*|leak\w*|seep\w*|damp\w*|wet|sorut\w*|peeling after rain|water coming)\b|ಸೋರ/.test(q),part=/\b(roof|terrace|ceiling|wall|chhavani|mane)\b|ಛಾವಣಿ|ಗೋಡೆ/.test(q);
  if(/\b(plumber|plumbing|tap|pipe)\b/.test(q))scores.unshift(["plumbing",99]);else if(wet&&part)scores.unshift(["waterproof",99]);
  if(blocked)scores.length=0;
  const service=scores[0]?.[0]||null;
  const location=Object.entries(D.locations).find(([,a])=>a.split("|").some(p=>has(q,p)))?.[0]||null;
  const outside=D.outside.find(o=>has(q,o))||null;
  const intent=blocked?"irrelevant":D.intents.find(([,a])=>a.split("|").some(p=>has(q,p)))?.[0]||"info";
  const plot=raw.match(/\b(\d{2,3})\s*[x×*]\s*(\d{2,3})\b/i);
  const fl=q.match(/\bg ?(\d)\b/)?.[1];
  const floors=fl?"G+"+fl:/\b(two floor|2 floor|duplex)/.test(q)?"G+1":null;
  const offered=cfg.verifiedServices.includes(service);
  const confidence=!service?0:Math.min(0.95,0.6+(scores[1]?0:0.15)+(location?0.1:0)+(intent!=="info"?0.1:0));
  const action=!service?"review: unmatched":outside?"review: outside service area":!offered?"review: confirm service is offered":(location&&!cfg.verifiedLocations.includes(location))?"review: confirm coverage":pages[service]?"route to page":"content gap: draft page";
  const r={category,query:raw,normalised:q,service,serviceName:service?D.services[service][0]:null,related:scores.slice(1,4).map(x=>x[0]),location:location||(outside?"outside: "+outside:null),intent,plot:plot?plot[1]+"x"+plot[2]:null,floors,confidence:+confidence.toFixed(2),url:pages[service]||null,action};
  cache.set(raw,r);return r}}
g.CSX={create,norm};if(typeof module!=="undefined")module.exports=g.CSX})(globalThis);
