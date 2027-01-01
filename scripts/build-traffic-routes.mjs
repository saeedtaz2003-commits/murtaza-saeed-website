// Publish one exact canonical path allowlist for browser and server. No raw dynamic paths.
import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('dist'), routes=new Set();
function walk(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name);
  if(entry.isDirectory())walk(file);
  else if(entry.name==='index.html'){
   const html=fs.readFileSync(file,'utf8');
   const m=html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)||html.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i);
   if(!m)continue;
   const u=new URL(m[1]);
   if(u.hostname==='murtazainsights.com'&&!u.search&&!u.hash&&!u.pathname.startsWith('/charts/')&&u.pathname!=='/404/')routes.add(u.pathname);
  }
 }
}
walk(root);
if(!routes.has('/')||!routes.has('/about/')||!routes.has('/in-depth-profile/'))throw Error('MI analytics route map incomplete');
const data='// Generated from built canonical public pages.\nexport const ROUTES = new Set('+JSON.stringify([...routes].sort())+');\n';
for(const dir of ['public/mi-approved','dist/mi-approved'])fs.writeFileSync(path.join(dir,'mi-traffic-routes-v1.mjs'),data);
console.log('MI anonymous analytics: '+routes.size+' allowlisted routes.');
