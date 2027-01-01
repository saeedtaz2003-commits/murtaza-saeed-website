// MI DA-A02: local, versioned preference; not an identity or login. Fail closed.
(() => {
  'use strict';
  const KEY='mi.analytics.preferences.v1', POLICY='2026-12-29-v1';
  const panel=document.getElementById('mi-privacy-controls');
  if (!panel) return;
  const enabled=panel.dataset.enabled==='true';
  const review=panel.dataset.review==='true';
  const actualHost=location.protocol==='https:' && location.hostname==='murtazainsights.com';
  const expiry=365*24*60*60*1000;
  const GA_DISABLE='ga-disable-G-9LRVESXQHH'; // existing baseline measurement ID; confirm property mapping before activation.
  let storageOK=true, state={};
  const get=()=>{
    try {
      const value=JSON.parse(localStorage.getItem(KEY)||'{}');
      return value && typeof value==='object' && !Array.isArray(value)?value:{};
    } catch {storageOK=false;return {};}
  };
  state=get();
  const choice=()=>{
    if(state.excluded===true)return 'excluded';
    if(state.policy!==POLICY||!['accept','decline'].includes(state.choice)||!Number.isFinite(state.at)||state.at>Date.now()||Date.now()-state.at>expiry)return 'unset';
    return state.choice;
  };
  const mayTrack=()=>enabled&&actualHost&&storageOK&&choice()==='accept';
  window[GA_DISABLE]=!mayTrack();
  function clearAnalyticsCookies(){
    for(const pair of document.cookie.split(';')){
      const name=pair.trim().split('=')[0];
      if(!/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_gac_|_gcl_)/.test(name))continue;
      for(const domain of ['', '; domain='+location.hostname, '; domain=.murtazainsights.com']){
        document.cookie=name+'=; Max-Age=0; path=/'+domain+'; SameSite=Lax';
      }
    }
  }
  // Reserve the measured footer strip height so the final page content is
  // scrollable above it, also at mobile/zoomed widths. No consent state changes.
  const prompt=document.getElementById('mi-consent-prompt');
  const reserveBannerSpace=()=>{
    const open=!prompt.hidden;
    document.documentElement.classList.toggle('mi-consent-banner-open',open);
    document.documentElement.style.setProperty('--mi-consent-banner-height',open?Math.ceil(prompt.getBoundingClientRect().height)+'px':'0px');
  };
  if(typeof ResizeObserver==='function')new ResizeObserver(reserveBannerSpace).observe(prompt);
  window.addEventListener('resize',reserveBannerSpace);
  function render(message=''){
    const current=choice();
    prompt.hidden=!(review||enabled)||current!=='unset'||!storageOK;
    document.getElementById('mi-owner-indicator').hidden=current!=='excluded';
    const status=document.getElementById('mi-privacy-choice-status');
    if(status)status.textContent=!storageOK?'Browser storage is unavailable. Analytics blocked.':current==='excluded'?'Analytics excluded on this browser.':current==='accept'?(enabled?'Google Analytics accepted.':review?'Google Analytics accepted for review only; tracking is disabled.':'Google Analytics currently disabled.') : current==='decline'?'Google Analytics declined.':'No Google Analytics choice recorded; Google Analytics blocked.';
    const notice=document.getElementById('mi-privacy-notice');
    notice.textContent=message||(!storageOK?'Your browser cannot store analytics preferences. Analytics remains blocked.':'');
    notice.hidden=!notice.textContent;
    panel.hidden=[...panel.children].every(e=>e.hidden);
    reserveBannerSpace();
    for(const b of document.querySelectorAll('[data-mi-privacy="accept"]'))b.disabled=current==='excluded'||(!enabled&&!review);
    for(const b of document.querySelectorAll('[data-mi-privacy="exclude"]'))b.disabled=current==='excluded';
    for(const b of document.querySelectorAll('[data-mi-privacy="remove"]'))b.disabled=current!=='excluded';
  }
  function set(action){
    const old=choice(), wasTracking=mayTrack();
    if(action==='accept'&&(old==='excluded'||(!enabled&&!review)))return;
    const newState={policy:POLICY,at:Date.now(),choice:action==='accept'?'accept':'decline',excluded:action==='exclude'||(old==='excluded'&&action!=='remove')};
    try{localStorage.setItem(KEY,JSON.stringify(newState));state=get();}catch{storageOK=false;state={};}
    window[GA_DISABLE]=!mayTrack();
    if(!mayTrack()){
      clearAnalyticsCookies();
      if(wasTracking||window.MIAnalyticsIsLoaded?.()){
        // Prevent future custom events now, then remove the executed tag by reloading.
        location.reload();return;
      }
    }
    render();
    if(mayTrack())window.MIAnalyticsEnable?.();
  }
  window.MIPrivacy=Object.freeze({mayTrack});
  document.addEventListener('click',event=>{
    const b=event.target instanceof Element?event.target.closest('button[data-mi-privacy]'):null;
    if(!b||!event.isTrusted)return;
    const action=b.dataset.miPrivacy;
    if(['accept','decline','exclude','remove'].includes(action))set(action);
  });
  window.addEventListener('storage',event=>{
    if(event.key!==KEY&&event.key!==null)return;
    const wasTracking=mayTrack();
    state=get();window[GA_DISABLE]=!mayTrack();
    if(!mayTrack()){clearAnalyticsCookies();if(wasTracking||window.MIAnalyticsIsLoaded?.()){location.reload();return;}}
    render();if(mayTrack())window.MIAnalyticsEnable?.();
  });
  if(!mayTrack())clearAnalyticsCookies();
  render();
  document.addEventListener('DOMContentLoaded',()=>render(),{once:true});
})();
