// Optional server-side fallback for queries the local rules cannot match. Never ship API keys to a browser.
// embed(texts)->vectors and llm(query, ids)->id are interchangeable functions you supply.
const cos=(a,b)=>{let d=0,x=0,y=0;a.forEach((v,i)=>{d+=v*b[i];x+=v*v;y+=b[i]*b[i]});return d/Math.sqrt(x*y||1)};
module.exports=function hybrid(local,services,{embed,llm,threshold=0.55}={}){
 return async q=>{const r=local(q);if(r.service||r.intent==="irrelevant")return r;
  const ids=Object.keys(services);q=q.replace(/\S+@\S+|\+?\d[\d ]{7,}\d/g,"[removed]");
  try{if(embed){const [v,...s]=await embed([q,...ids.map(i=>services[i].join(" "))]);const best=s.map((x,i)=>[cos(v,x),ids[i]]).sort((a,b)=>b[0]-a[0])[0];if(best[0]>=threshold)return {...r,service:best[1],action:"review: embedding suggestion"}}
   if(llm){const id=await llm(q,ids);if(ids.includes(id))return {...r,service:id,action:"review: model suggestion"}}}
  catch(e){console.error("provider failed:",e.message)}
  return r}};
