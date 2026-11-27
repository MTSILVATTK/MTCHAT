(()=>{
let f=null,cur="",q=0;
const CSS="body{padding:12px!important}h1,.sub,#join label,#join input,#join .rp{display:none!important}";
function frame(room){
if(!f){
f=document.createElement("iframe");
f.allow="microphone; camera; display-capture; autoplay";
f.title="Voz";
f.style.cssText="position:fixed;border:0;z-index:5;display:none";
f.addEventListener("load",()=>{try{
const d=f.contentDocument,s=d.createElement("style"),r=d.getElementById("rm");
s.textContent=CSS;d.head.appendChild(s);if(r)r.value=cur;
}catch(e){}});
document.body.appendChild(f);
}
if(cur!==room){cur=room;f.src="sala.html?v=3&r="+encodeURIComponent(room)}
}
function update(){
q=0;
const chat=document.querySelector(".chat");
if(!chat){if(f){f.remove();f=null;cur=""}return}
const hd=chat.querySelector(".hd"),b=hd&&hd.querySelector("b"),
ch=document.querySelector(".ch.on"),sv=document.querySelector(".sv.on");
if(b&&ch&&sv&&b.textContent.trim().startsWith("🔊")){
frame((sv.dataset.s+"_"+ch.dataset.c).toLowerCase());
const r=chat.getBoundingClientRect(),t=hd.getBoundingClientRect().bottom;
Object.assign(f.style,{display:"block",left:r.left+"px",top:t+"px",width:r.width+"px",height:Math.max(r.bottom-t,0)+"px"});
}else if(f)f.style.display="none";
}
const sched=()=>{if(!q)q=requestAnimationFrame(update)};
new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
addEventListener("resize",sched);
sched();
})();
