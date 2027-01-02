import {SOURCES,MEDIUMS,CAMPAIGNS,CONTENTS,EVENTS,RESOURCE_FILES,RESOURCE_PAGES,pick,isQA} from './mi-traffic-taxonomy-v1.mjs';
import {ROUTES} from './mi-traffic-routes-v1.mjs';
(function(){
 'use strict';
 if(location.protocol!=='https:'||location.hostname!=='murtazainsights.com'||window.MIAnonymousTrafficLoaded)return;
 window.MIAnonymousTrafficLoaded=true;
 const canonical=document.querySelector('link[rel="canonical"]');
 if(!canonical)return;
 const page=new URL(canonical.href).pathname;
 if(!ROUTES.has(page))return;
 const q=new URLSearchParams(location.search);
 // Classify the origin of referrals locally, never send the URL.
 const refSource=()=>{
  try{
   const h=new URL(document.referrer).hostname.toLowerCase();
   if(h===location.hostname)return ['internal','internal'];
   const is=(...domains)=>domains.some(d=>h===d||h.endsWith('.'+d));
   if(is('facebook.com','fb.com'))return ['facebook','social'];
   if(is('linkedin.com','lnkd.in'))return ['linkedin','social'];
   if(is('x.com','twitter.com','t.co'))return ['x','social'];
   if(is('pinterest.com','pin.it'))return ['pinterest','social'];
   if(is('threads.net','threads.com'))return ['threads','social'];
   if(is('whatsapp.com','wa.me'))return ['whatsapp','messaging'];
   if(is('instagram.com'))return ['instagram','social'];
   if(is('google.com','google.co.ke','google.co.uk'))return ['google','organic'];
   if(is('bing.com','duckduckgo.com','yahoo.com'))return [h.includes('bing')?'bing':h.includes('duckduckgo')?'duckduckgo':'yahoo','organic'];
   if(is('chatgpt.com','chat.openai.com'))return ['chatgpt','referral'];
   if(is('perplexity.ai'))return ['perplexity','referral'];
   if(is('copilot.microsoft.com'))return ['copilot','referral'];
   if(is('gemini.google.com'))return ['gemini','referral'];
   return ['other_referral','referral'];
  }catch{return ['direct_or_unknown','direct']}
 };
 const [rs,rm]=refSource();
 const tags={source:q.has('utm_source')?pick(SOURCES,q.get('utm_source')):rs,medium:q.has('utm_medium')?pick(MEDIUMS,q.get('utm_medium')):rm,campaign:pick(CAMPAIGNS,q.get('utm_campaign'),'none'),content:pick(CONTENTS,q.get('utm_content'),'none')};
 if(q.has('utm_campaign')&&!CAMPAIGNS.has((q.get('utm_campaign')||'').toLowerCase()))tags.campaign='other';
 if(q.has('utm_content')&&!CONTENTS.has((q.get('utm_content')||'').toLowerCase()))tags.content='other';
 const qa=isQA(tags);
 const allowed=()=>{
   try{
    const p=JSON.parse(localStorage.getItem('mi.analytics.preferences.v1')||'{}');
    if(p?.excluded===true)return false;
    if(navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1')return false;
    if(navigator.webdriver&&!qa)return false;
    return true;
   }catch{return false}
 };
 const send=(event,resource='none')=>{
  if(!allowed()||!EVENTS.has(event))return;
  // No cookies, raw full URLs, inputs, tracking IDs or referrer on the request.
  fetch('/api/mi-traffic',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page,event,resource,...tags}),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,cache:'no-store',mode:'same-origin'}).catch(()=>{});
 };
 let viewed=false;
 const view=()=>{
  if(viewed||document.visibilityState==='hidden'||document.prerendering)return;
  viewed=true;send('page_view',RESOURCE_PAGES[page]||'none');
 };
 if(document.visibilityState==='hidden'||document.prerendering)document.addEventListener('visibilitychange',view);else view();
 document.addEventListener('click',e=>{
   if(!e.isTrusted||!allowed())return;
   const el=e.target instanceof Element?e.target.closest('a,button'):null;
   if(!el||el.matches('[data-mi-privacy]'))return;
   if(el.matches('[data-copy-scorecard],#mi-copy,[data-copy]'))return send('copy_link_click',RESOURCE_PAGES[page]||'none');
   if(el.matches('[data-scorecard-share]'))return send('resource_share_click','budget_review_scorecard');
   if(el.matches('[data-mi-native-share],[data-mi-channel],[data-share-trigger]'))return send('share_click',RESOURCE_PAGES[page]||'none');
   if(!(el instanceof HTMLAnchorElement))return;
   let u;try{u=new URL(el.href)}catch{return}
   const rid= u.origin===location.origin ? RESOURCE_FILES[u.pathname] : null;
   if(rid){
    if(u.pathname.toLowerCase().endsWith('.xlsx'))return send('xlsx_download_click',rid);
    const kind=u.pathname.toLowerCase().endsWith('.jpg')?'jpg':'pdf';
    return send(kind+(el.hasAttribute('download')?'_download_click':'_view_click'),rid);
   }
   if(u.origin===location.origin&&u.pathname==='/subscribe/')return send('subscribe_link_click');
   if(el.matches('.discuss-challenge,.challenge-link')||u.href.includes('fuxojyrnrGqMye2E9'))return send('assignment_enquiry_click');
   if(el.id==='mi-comment'||el.getAttribute('aria-label')?.includes('private feedback')||u.hostname==='docs.google.com'&&u.pathname.includes('/forms/')||u.href.includes('7bd6s91ezQGqkLHf9'))return send('comment_click');
   if(u.hostname==='wa.me'&&u.pathname!=='/')return send('whatsapp_contact_click');
   if(u.protocol==='mailto:')return send('email_click');
   if((u.hostname==='linkedin.com'||u.hostname.endsWith('.linkedin.com'))&&u.pathname.startsWith('/in/'))return send('linkedin_outbound_click');
 },true);
})();

