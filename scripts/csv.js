module.exports=function(text){const R=[[""]];let quoted=false;const t=text.replace(/^\uFEFF/,"");
for(let i=0;i<t.length;i++){const c=t[i],r=R[R.length-1];if(quoted){if(c!=='"')r[r.length-1]+=c;else if(t[i+1]==='"'){r[r.length-1]+=c;i++}else quoted=false}else if(c==='"')quoted=true;else if(c===",")r.push("");else if(c==="\n")R.push([""]);else if(c!=="\r")r[r.length-1]+=c}
if(quoted)throw Error("unclosed quote in CSV");const [head,...body]=R.filter(r=>r.join("").trim());
return (body||[]).map(r=>Object.fromEntries((head||[]).map((h,i)=>[h.trim().toLowerCase(),(r[i]??"").trim()])))};
