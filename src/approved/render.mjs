import shared from './shared.json';
export const canonicalOrigin='https://murtazainsights.com';
export function renderHeader(path, bb=false) {
  const active=path.startsWith('/the-lighter-side/')?'/the-lighter-side/':['/budget-review-scorecard/','/if-your-bank-goes-offline/','/customer-process-scorecard/','/2027-one-page-calendar/'].includes(path)?'/free-resources/':path;
  return shared.header.replace('<header>',bb?'<header class="site-header">':'<header class="mi-approved-header">').replaceAll('href="'+active+'"','href="'+active+'" aria-current="page"').replace(/(<a aria-label="Murtaza Insights home"[^>]*?) aria-current="page"/,'$1');
}
export function renderFooter(actions='',path='/'){return '<footer class="mi-footer">'+enhanceEngagement(actions,path)+shared.footer.replace('https://forms.gle/7bd6s91ezQGqkLHf9','https://docs.google.com/forms/d/e/1FAIpQLSdtXh701PJN5uja8t-xK507WiLmo8N6P0NSqX-v_WWiMIROwA/viewform?usp=pp_url&amp;entry.2017494071='+encodeURIComponent(canonicalOrigin+path))+'</footer>';}
export function defaultActions(path,{challenge=true,comment=true}={}){
  let s=shared.engagement;
  const url=canonicalOrigin+path;
  s=s.replaceAll(encodeURIComponent(canonicalOrigin+'/'),encodeURIComponent(url)).replaceAll(canonicalOrigin+'/',url);
  if(!comment)s=s.replace(/<a[^>]*id="mi-comment"[^>]*>[\s\S]*?<\/a>/,'').replace(/<p[^>]*id="mi-comment-source"[^>]*>[\s\S]*?<\/p>/,'');
  s=s.replace('https://forms.gle/7bd6s91ezQGqkLHf9', 'https://docs.google.com/forms/d/e/1FAIpQLSdtXh701PJN5uja8t-xK507WiLmo8N6P0NSqX-v_WWiMIROwA/viewform?usp=pp_url&amp;entry.2017494071='+encodeURIComponent(url));
  return enhanceEngagement(s,path)+(challenge?shared.challenge:'');
}

const iconPaths={
 comment:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
 link:'<path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'
};
function icon(key){return '<svg class="engagement-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+iconPaths[key]+'</svg>';}
function escapeAttr(s){return s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');}
function tagged(path,source){
 const url=new URL(path,canonicalOrigin);const slug=url.pathname.split('/').filter(Boolean).at(-1)||'home';
 url.searchParams.set('utm_source',source);url.searchParams.set('utm_medium',source==='email'?'email':source==='whatsapp'?'messaging':source==='native_share'?'share':'social');url.searchParams.set('utm_campaign',slug);url.searchParams.set('utm_content','page_share');return url.toString();
}
function enhanceEngagement(s,path){
 if(!s.includes('page-engagement')||s.includes('data-mi-native-share'))return s;
 const enc=source=>encodeURIComponent(tagged(path,source));
 const links=[
 ['Facebook','https://www.facebook.com/sharer/sharer.php?u='+enc('facebook')],
 ['WhatsApp','https://wa.me/?text='+enc('whatsapp')],
 ['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+enc('linkedin')],
 ['X','https://twitter.com/intent/tweet?url='+enc('x')],
 ['Email','mailto:?subject=Murtaza%20Insights&body='+enc('email')],
 ['Pinterest','https://www.pinterest.com/pin/create/button/?url='+enc('pinterest')]
 ];
 return s.replace(/(<a[^>]*id="mi-comment"[^>]*>)/, '$1'+icon('comment'))
 .replace(/<summary class="engagement-link">/, '<summary class="engagement-link" data-mi-native-share="'+escapeAttr(tagged(path,'native_share'))+'">'+icon('share'))
 .replace(/(<button[^>]*id="mi-copy"[^>]*>)/,'$1'+icon('link'))
 .replace(/<div class="share-options">[\s\S]*?<\/div>/, '<div class="share-options">'+links.map(([name,url])=>'<a data-mi-channel="'+name.toLowerCase()+'" href="'+escapeAttr(url)+'"'+(name==='Email'?'':' target="_blank" rel="noopener noreferrer"')+'>'+name+'</a>').join('')+'</div>');
}
