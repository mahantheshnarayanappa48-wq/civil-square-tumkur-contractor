// Cutover to the custom domain: node scripts/set-domain.js
// Run ONLY when civilsquare.co.in DNS is about to point at GitHub Pages.
const fs=require("fs"),path=require("path");
const OLD="https://mahantheshnarayanappa48-wq.github.io/civil-square-tumkur-contractor";
const NEW="https://civilsquare.co.in",BASE="/civil-square-tumkur-contractor/";
const root=path.join(__dirname,"..");let n=0;
(function walk(d){for(const x of fs.readdirSync(d,{withFileTypes:true})){
 const p=path.join(d,x.name);
 if(x.isDirectory()){if(![".git","public","node_modules","scripts","tests"].includes(x.name))walk(p);continue}
 if(!/\.(html|xml|txt|json|js|css)$/.test(x.name))continue;
 const s=fs.readFileSync(p,"utf8"),t=s.split(OLD).join(NEW).split(BASE).join("/");
 if(t!==s){fs.writeFileSync(p,t);n++}}})(root);
fs.writeFileSync(path.join(root,"CNAME"),"civilsquare.co.in\n");
console.log("Updated "+n+" files and wrote CNAME");
