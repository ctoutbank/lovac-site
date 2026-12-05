const {chromium}=require('playwright');const fs=require('fs');
const urls=fs.readFileSync(process.argv[2],'utf8').trim().split('\n');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1400,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('lovac.site.lang','pt')}catch(e){}});
await ctx.route(/\.(mp4|webm|jpe?g|png|webp|avif|gif)(\?|$)/,r=>r.abort());
const out={};const pg=await ctx.newPage();
for(const u of urls){try{await pg.goto('http://localhost:8790'+u,{waitUntil:'load',timeout:30000});await pg.waitForTimeout(700);
out[u]=await pg.evaluate(()=>{const t=[document.title,document.body.innerText];document.querySelectorAll('[alt],[aria-label],[placeholder],[title],meta[name=description]').forEach(e=>{['alt','aria-label','placeholder','title','content'].forEach(a=>{const v=e.getAttribute(a);if(v)t.push(v)})});
document.querySelectorAll('template').forEach(x=>t.push(x.content.textContent));return t.join('\n')});}catch(e){out[u]='';console.error(u,e.message)}}
fs.writeFileSync(process.argv[3],JSON.stringify(out));await b.close()})();
