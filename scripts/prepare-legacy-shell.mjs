import fs from 'node:fs';
import postcss from 'postcss';
const page=JSON.parse(fs.readFileSync('src/approved/contact.json'));
const roots=[];
for(const url of page.styles.filter(s=>!s.includes('typography')&&!s.includes('footer')&&!s.includes('contact-layout'))) {
  const css=fs.readFileSync('public'+url,'utf8'); const root=postcss.parse(css);
  root.walkRules(rule=>{
    // Only shell rules from prototype cascade, not article/card layout.
    const selectors=rule.selectors.filter(s=>/\.header-row|\.brand\b|\.desktop-nav|\.mobile-nav|\.search-link|\.search-label|\.magnifier|\.review\b|\.skip\b|\.page-engagement|\.share-actions|\.share-control|\.share-panel|\.engagement-link|\.copy-row|\.copy-button|\.copy-feedback|\.copy-status|\.comment-source|\.challenge-invite|\.quiet-assignment|\.challenge-link|\.footer-info|\.mi-footer|\.footer-grid|\.footer-alert|\.footer-meta/.test(s));
    if(rule.selector===':root')return;
    if(!selectors.length){rule.remove();return}rule.selectors=selectors;
  });
  roots.push(root.toString());
}
fs.writeFileSync('public/mi-approved/legacy-shell.css',roots.join('\n')+'\nbody > .mi-approved-header{background:white;border-bottom:1px solid #e1ddeb;position:relative}body > .mi-approved-header .wrap{width:min(calc(100% - 48px),1180px);max-width:1180px;margin-inline:auto}body{--navy:#101d38;--deep:#4e2e9b;--purple:#7447d7;--line:#e1ddeb;--wash:#f5f3fa;--max:1180px} @media(max-width:760px){body > .mi-approved-header .wrap{width:calc(100% - 32px)}}');
