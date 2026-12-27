(function(){
var d=document;
// close mobile menu when a link is tapped
var mn=d.querySelector('.mn');if(mn){mn.addEventListener('click',function(e){if(e.target.closest('a'))mn.removeAttribute('open')});}
// contact form -> prefilled WhatsApp message
var f=d.getElementById('enq');
if(f){f.addEventListener('submit',function(e){
 var g=function(id){var el=d.getElementById(id);return el?el.value.trim():''};
 var parts=['Hello Mahantesh, I found Civil Square\'s website.'];
 if(g('f-svc'))parts.push('Service needed: '+g('f-svc')+'.');
 if(g('f-loc'))parts.push('Location: '+g('f-loc')+'.');
 if(g('f-msg'))parts.push(g('f-msg'));
 if(g('f-name'))parts.push('- '+g('f-name'));
 var url='https://wa.me/918217029495?text='+encodeURIComponent(parts.join(' '));
 e.preventDefault();window.open(url,'_blank','noopener');
});
var mt=d.getElementById('mailto');
if(mt){mt.addEventListener('click',function(){
 var b='Service: '+(d.getElementById('f-svc').value||'')+'\nLocation: '+(d.getElementById('f-loc').value||'')+'\n\n'+(d.getElementById('f-msg').value||'')+'\n\n'+(d.getElementById('f-name').value||'');
 mt.href='mailto:mahantheshnarayanappa48@gmail.com?subject='+encodeURIComponent('Enquiry for Civil Square')+'&body='+encodeURIComponent(b);});}
}
// lightweight on-site search (loads index only when used)
var q=d.getElementById('q'),res=d.getElementById('res'),idx=null,loading=false,pend=null;
function norm(s){return (s||'').toLowerCase()}
function load(cb){pend=cb;if(idx)return cb();if(loading)return;loading=true;
 fetch(q.getAttribute('data-index')).then(function(r){return r.json()}).then(function(j){idx=j;if(pend)pend()}).catch(function(){loading=false;res.textContent='Search is unavailable; please browse the services menu.'});}
function run(){var t=norm(q.value).trim();res.textContent='';if(t.length<2)return;
 var w=t.split(/\s+/),out=[];
 for(var i=0;i<idx.length&&out.length<8;i++){var e=idx[i],h=norm(e[0]+' '+e[1]);var ok=true;for(var k=0;k<w.length;k++){if(h.indexOf(w[k])<0){ok=false;break}}if(ok)out.push(e)}
 if(!out.length){res.textContent='No match – try WhatsApp or call us.';return}
 out.forEach(function(e){var a=d.createElement('a');a.href=e[2];a.textContent=e[0]+(e[1]?'  ·  '+e[1]:'');res.appendChild(a)});}
if(q&&res){q.addEventListener('input',function(){load(run)});q.addEventListener('focus',function(){load(run)});}
})();

// Analytics stays off until GA_ID holds a GA4 Measurement ID (public value, not a secret).
(function(){var GA_ID='';if(!GA_ID)return;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
gtag('js',new Date());gtag('config',GA_ID);
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
var n=h.indexOf('tel:')===0?'phone_click':h.indexOf('https://wa.me/')===0?'whatsapp_click':h.indexOf('mailto:')===0?'email_click':'';if(n)gtag('event',n,{page_path:location.pathname})});
var f=document.getElementById('enq');if(f)f.addEventListener('submit',function(){gtag('event','enquiry_whatsapp_open')});})();
