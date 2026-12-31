// Cloudflare Pages' built-in branch identity distinguishes production from previews.
import { spawnSync } from 'node:child_process';
const env = { ...process.env };
if (env.CF_PAGES === '1') {
  env.MI_RELEASE_BUILD = env.CF_PAGES_BRANCH === 'main' ? '1' : '0';
  // GTM Version 2: consent-gated analytics approved for the production branch only.
  env.MI_ANALYTICS_APPROVED = env.CF_PAGES_BRANCH === 'main' ? '1' : '0';
}
console.log('MI build mode:', env.MI_RELEASE_BUILD === '1' ? 'public release' : 'private review');
const run = spawnSync('npm', ['run', 'build:site'], { env, stdio: 'inherit', shell: process.platform === 'win32' });
if (run.error) throw run.error;
process.exit(run.status ?? 1);
