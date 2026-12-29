document.querySelectorAll('.mobile-nav nav a').forEach(a=>a.addEventListener('click',()=>{const d=a.closest('details'); if(d)d.open=false}));
for(const e of document.querySelectorAll('#mi-year,#bb-year,[data-current-year]'))e.textContent=new Date().getFullYear();
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{const panel=button.closest('.share-panel'),field=panel.querySelector('input'),status=panel.querySelector('.copy-feedback');try{await navigator.clipboard.writeText(field.value);status.textContent='Link copied.'}catch{field.focus();field.select();status.textContent='Link selected. Copy it using your device.'}}));
document.getElementById('mi-copy')?.addEventListener('click',async()=>{const status=document.getElementById('mi-copy-status'),field=document.getElementById('share-url');try{await navigator.clipboard.writeText(field.value);status.textContent='Link copied.'}catch{document.querySelector('.share-control').open=true;field.focus();field.select();status.textContent='Link selected. Copy it using your device.'}});

// Native details retain keyboard accessibility; update visible label when opened.
document.querySelectorAll('details.article-sources > summary').forEach(summary=>{
 const details=summary.parentElement;
 const sync=()=>summary.textContent=details.open?'Close Sources & References':'Sources & References';
 sync(); details.addEventListener('toggle',sync);
});
// All Facebook destinations open separately, including dynamically generated links.
function fixFacebookLinks(root=document){for(const a of root.querySelectorAll('a[href]')){try{const h=new URL(a.href).hostname;if(/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.watch$/.test(h)){a.target='_blank';a.rel='noopener noreferrer'}}catch{}}}
fixFacebookLinks();

// WR-S01 — native share when available; the six-channel fallback remains usable without it.
document.querySelectorAll('[data-mi-native-share]').forEach(summary=>{
 const details=summary.closest('details'),url=summary.dataset.miNativeShare;
 const title=document.title.replace(/\s*[|–—]\s*Murtaza Insights\s*$/,'');
 const pin=details.querySelector('[data-mi-channel="pinterest"]');
 if(pin){const p=new URL(pin.href),image=document.querySelector('meta[property="og:image"]')?.content;if(image)p.searchParams.set('media',image);p.searchParams.set('description',title);pin.href=p.href;}
 const mail=details.querySelector('[data-mi-channel="email"]');
 if(mail){const m=new URL(mail.href);m.searchParams.set('subject',title);mail.href=m.href;}
 summary.addEventListener('click',async e=>{
  if(!navigator.share)return;
  e.preventDefault();
  if(details.open){details.open=false;return;}
  try{await navigator.share({title,url});}
  catch(err){if(err?.name!=='AbortError')details.open=true;}
 });
});
// WR-S04 — measure actual header size for sticky article and anchor navigation.
const miHeader=document.querySelector('body > .mi-approved-header, body > .site-header');
if(miHeader){
 const measure=()=>document.documentElement.style.setProperty('--mi-sticky-height',miHeader.getBoundingClientRect().height+'px');
 measure(); if('ResizeObserver' in window)new ResizeObserver(measure).observe(miHeader);window.addEventListener('resize',measure);
}

// WR-T: direct WhatsApp links are ordinary user-initiated browser navigation; no send API.
document.querySelectorAll('[data-copy-email]').forEach(b=>b.addEventListener('click',async()=>{
 const status=b.parentElement.querySelector('[role="status"]');
 try{await navigator.clipboard.writeText('murtaza.insights@gmail.com');status.textContent='Email copied.'}
 catch{status.textContent='Select and copy the email address above.'}
}));
const scorecardUrl='https://murtazainsights.com/budget-review-scorecard/';
document.querySelectorAll('[data-scorecard-share]').forEach(b=>b.addEventListener('click',async e=>{
 if(!navigator.share)return;e.preventDefault();const d=b.closest('details');
 if(d.open){d.open=false;return}
 try{await navigator.share({title:'Boardroom Budget Review Scorecard',url:scorecardUrl+'?utm_source=native_share&utm_medium=share&utm_campaign=budget_review_scorecard&utm_content=scorecard_share'})}
 catch(err){if(err?.name!=='AbortError')d.open=true}
}));
document.querySelectorAll('[data-copy-scorecard]').forEach(b=>b.addEventListener('click',async()=>{
 const status=b.parentElement.querySelector('[role="status"]');
 try{await navigator.clipboard.writeText(scorecardUrl);status.textContent='Link copied.'}
 catch{status.textContent=scorecardUrl}
}));
