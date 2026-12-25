const fs=require("fs"),a=require("../engine/engine.js").create(require("../engine/data.js"),{},require("../config.json"));
let failed=0;for(const f of ["holdout.tsv","blind.tsv"]){let tp=0,fp=0,fn=0,ok=0;const rows=fs.readFileSync(__dirname+"/"+f,"utf8").trim().split("\n");
for(const l of rows){const [q,...w]=l.split("|"),got=a(q).service,none=w[0]==="-";if(w.includes(got||"-")){ok++;if(got)tp++}else{failed++;if(got)fp++;if(!none)fn++;console.log("MISS",q,"->",got,"expected",w.join("/"))}}
console.log(`${f} ${ok}/${rows.length} precision ${(tp/(tp+fp)).toFixed(2)} recall ${(tp/(tp+fn)).toFixed(2)} FP ${fp} FN ${fn}`)}
process.exitCode=failed?1:0;