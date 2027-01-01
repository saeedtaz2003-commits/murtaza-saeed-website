import {SOURCES,MEDIUMS,CAMPAIGNS,CONTENTS,EVENTS,RESOURCES,isQA} from '../../public/mi-approved/mi-traffic-taxonomy-v1.mjs';
import {ROUTES} from '../../public/mi-approved/mi-traffic-routes-v1.mjs';
// Anonymous daily buckets only; no timestamp, IP, user agent, headers, session ID or request log stored.
const SCHEMA = 'CREATE TABLE IF NOT EXISTS mi_traffic_daily (day TEXT NOT NULL, page TEXT NOT NULL, event TEXT NOT NULL, resource TEXT NOT NULL, source TEXT NOT NULL, medium TEXT NOT NULL, campaign TEXT NOT NULL, content TEXT NOT NULL, qa INTEGER NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(day,page,event,resource,source,medium,campaign,content,qa)) WITHOUT ROWID';
const UPSERT = 'INSERT INTO mi_traffic_daily (day,page,event,resource,source,medium,campaign,content,qa,count) VALUES (?,?,?,?,?,?,?,?,?,1) ON CONFLICT(day,page,event,resource,source,medium,campaign,content,qa) DO UPDATE SET count=count+1';
const READ_QA = 'SELECT count FROM mi_traffic_daily WHERE day=? AND page=? AND event=? AND resource=? AND source=? AND medium=? AND campaign=? AND content=? AND qa=1';
let schemaPromise;
const response=(status,body=null)=>new Response(body,{status,headers:{'Cache-Control':'no-store','Content-Type':'application/json','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}});
const valid=(set,value)=>typeof value==='string'&&set.has(value);
export async function onRequest({request,env}){
 const url=new URL(request.url);
 if(url.hostname!=='murtazainsights.com'||url.protocol!=='https:')return response(404);
 if(request.method!=='POST')return response(405);
 if(request.headers.get('Origin')!=='https://murtazainsights.com'||(request.headers.get('Sec-Fetch-Site')&&request.headers.get('Sec-Fetch-Site')!=='same-origin'))return response(403);
 if(request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1')return response(204);
 if(!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')||Number(request.headers.get('Content-Length')||0)>1024)return response(400);
 let p;try{const raw=await request.text();if(raw.length>1024)return response(400);p=JSON.parse(raw)}catch{return response(400)}
 if(!p||Object.keys(p).sort().join(',')!=='campaign,content,event,medium,page,resource,source')return response(400);
 if(!valid(ROUTES,p.page)||!valid(EVENTS,p.event)||!valid(RESOURCES,p.resource)||!valid(SOURCES,p.source)||!valid(MEDIUMS,p.medium)||!valid(CAMPAIGNS,p.campaign)||!valid(CONTENTS,p.content))return response(400);
 const qa=isQA(p)?1:0;
 // Transient bot detection only; do not persist or use User-Agent as an identifier.
 const ua=request.headers.get('User-Agent')||'';
 if(!qa&&(!ua||/bot|spider|crawl|slurp|headless|preview|facebookexternalhit|twitterbot|curl|python|wget|lighthouse|monitor/i.test(ua)||request.cf?.botManagement?.verifiedBot===true||request.cf?.verifiedBotCategory))return response(204);
 if(!env.MI_TRAFFIC)return response(503);
 const day=new Date(Date.now()+3*60*60*1000).toISOString().slice(0,10);
 const values=[day,p.page,p.event,p.resource,p.source,p.medium,p.campaign,p.content,qa];
 try{
  if(!schemaPromise)schemaPromise=env.MI_TRAFFIC.prepare(SCHEMA).run().catch(e=>{schemaPromise=undefined;throw e});
  await schemaPromise;
  const out=await env.MI_TRAFFIC.prepare(UPSERT).bind(...values).run();
  if(!out.success)return response(503);
  // Synthetic QA rows only: confirm the persisted count without exposing real visitor data.
  if(qa){const row=await env.MI_TRAFFIC.prepare(READ_QA).bind(...values.slice(0,8)).first();return response(200,JSON.stringify({recorded:true,qa:true,count:Number(row?.count||0)}))}
  return response(204);
 }catch{return response(503)}
}
