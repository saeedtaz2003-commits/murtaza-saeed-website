// Cloudflare Pages' built-in branch identity distinguishes production from previews.
import { spawnSync } from 'node:child_process';
const env = { ...process.env };
if (env.CF_PAGES === '1') {
  env.MI_RELEASE_BUILD = env.CF_PAGES_BRANCH === 'main' ? '1' : '0';
  // Analytics remains off until the separate, approved provider validation is completed.
  env.MI_ANALYTICS_APPROVED = '0';
}
console.log('MI build mode:', env.MI_RELEASE_BUILD === '1' ? 'public release' : 'private review');
const run = spawnSync('npm', ['run', 'build:site'], { env, stdio: 'inherit', shell: process.platform === 'win32' });
if (run.error) throw run.error;
process.exit(run.status ?? 1);
