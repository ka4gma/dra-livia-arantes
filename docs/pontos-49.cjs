const fs=require('fs'),p=require(process.argv[2]),S=process.argv[3];(async()=>{const b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new'});const g=await b.newPage();await g.setViewport({width:1300,height:900});await g.goto('http://localhost:5188/',{waitUntil:'load'});
const out=await g.evaluate(async()=>{await document.fonts.load('400 600px "Instrument Serif"');const res=[];
const fam=getComputedStyle(document.querySelector('.score')).fontFamily;
for(const lw of [14,26,38]){const c=document.createElement('canvas');c.width=1000;c.height=800;const x=c.getContext('2d',{willReadFrequently:true});x.font='400 700px '+fam;x.lineWidth=lw;x.lineJoin='round';
let px=60;for(const ch of '4,9'){x.fillText(ch,px,600);x.strokeText(ch,px,600);px+=x.measureText(ch).width+(ch=='4'?6:14)}
const d=x.getImageData(0,0,1000,800).data,inn=(u,v)=>u>=0&&v>=0&&u<1000&&v<800&&d[((v|0)*1000+(u|0))*4+3]>128;
const make=(s,ox,oy)=>{const r=[];let j=0;for(let v=oy;v<800;v+=s*.866,j++)for(let u=ox+(j%2)*s/2;u<1000;u+=s)if(inn(u,v))r.push([u,v]);return r};
let best=null;for(let s=16;s<34;s+=.1)for(let o=0;o<4;o++){const r=make(s,o*s/4,o*s/5);if(r.length==212&&(!best||s>best.s))best={s,r}}
res.push({lw,s:best?.s,r:best?.r})}return res});
fs.writeFileSync(S+'/dots.json',JSON.stringify(out));
await g.setContent('<body style="margin:0;background:#eef1f4">'+out.map(o=>o.r?`<svg width=420 height=420 viewBox="0 0 1000 800">${o.r.map(q=>`<circle cx=${q[0]} cy=${q[1]} r=${o.s*.4} fill="#2f4fd8"/>`).join('')}</svg>`:'x').join(''));await g.screenshot({path:S+'/dots.png',clip:{x:0,y:0,width:1290,height:430}});console.log(out.map(o=>[o.lw,o.s,o.r?.length]));await b.close()})()
