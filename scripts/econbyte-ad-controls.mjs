import { execFileSync } from 'node:child_process';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const source = 'operations/ad-controls';
const target = 'public/econbyte/controls-v1.json';
const features = new Set(['ads', 'analytics', 'diagnostics', 'google', 'meta', 'midpoint', 'personalized', 'rewarded', 'set_exit']);

function read(root, path) {
  return JSON.parse(readFileSync(resolve(root, path), 'utf8'));
}

function blockedList(list) {
  if (!Array.isArray(list) || list.some((name) => !features.has(name)) || new Set(list).size !== list.length) {
    throw new Error('Invalid EconByte blocked-feature list.');
  }
  return [...list].sort();
}

function validateDelivery(value) {
  if (value?.app !== 'econbyte' || value.schema !== 1 || !Number.isSafeInteger(value.revision) || value.revision < 1) {
    throw new Error('The previous EconByte delivery file must have a valid revision.');
  }
  blockedList(value.blocked);
}

function sameList(a, b) {
  return JSON.stringify(blockedList(a)) === JSON.stringify(blockedList(b));
}

export function effectivePolicy(previous, app, portfolio) {
  validateDelivery(previous);
  const blocked = new Set(blockedList(app?.blocked));
  // This app's native contextual ceiling also applies before or after a portfolio stop.
  blocked.add('personalized');
  // DudleyCore admits inventory only when its independently sourced globalAds gate is enabled.
  if (portfolio?.schema !== 1 || portfolio.globalAds !== 'enabled' ||
      Object.keys(portfolio).sort().join(',') !== 'globalAds,schema') {
    blocked.add('ads');
  }
  const desired = [...blocked].sort();
  if (sameList(previous.blocked, desired)) return previous;
  if (previous.revision >= Number.MAX_SAFE_INTEGER) throw new Error('Control revision exhausted.');
  return { app: 'econbyte', schema: 1, revision: previous.revision + 1, blocked: desired };
}

// A forward-only reader holds a high-water mark. Reusing a revision after a revert can otherwise
// strand existing installs while allowing a different state on fresh installs.
export function checkPublished(previous, candidate) {
  validateDelivery(previous);
  validateDelivery(candidate);
  if (candidate.revision < previous.revision ||
      (candidate.revision === previous.revision && !sameList(candidate.blocked, previous.blocked))) {
    throw new Error('The policy would reuse or move behind a published revision.');
  }
}

export function checkStagedPolicy(sourceBytes, stagedBytes, published) {
  if (!sourceBytes.equals(stagedBytes)) throw new Error('Staged EconByte control file differs from the approved source.');
  checkPublished(published, JSON.parse(stagedBytes));
}

function readPortfolio(root) {
  const raw = readFileSync(resolve(root, source + '/portfolio.json'), 'utf8');
  const parsed = JSON.parse(raw);
  // Only two scalar members exist in this schema. Count actual key tokens before JSON.parse can
  // discard duplicates, including escaped keys. No positive decision is accepted from extensions.
  const keys = [...raw.matchAll(/("(?:\\.|[^"\\])*")\s*:/g)].map((match) => JSON.parse(match[1]));
  return keys.sort().join(',') === 'globalAds,schema' ? parsed : null;
}

export function verifyStagedPages(root, worktree) {
  run(root, '--check');
  const staged = execFileSync('git', ['show', ':econbyte/controls-v1.json'], {cwd: worktree});
  const published = JSON.parse(execFileSync('git', ['show', 'HEAD:econbyte/controls-v1.json'], {cwd: worktree}));
  checkStagedPolicy(readFileSync(resolve(root, target)), staged, published);
}

export function run(root, command = '--check') {
  if (!['--check', '--write', '--check-pages'].includes(command)) throw new Error('Expected --check, --write or --check-pages.');
  let portfolio;
  try {
    portfolio = readPortfolio(root);
  } catch {
    // The reader web artifact must deny ads if the portfolio input disappears or is malformed.
    // Keep using the app's separate restrictions for its other optional providers.
    portfolio = null;
  }
  const previous = read(root, target);
  const desired = effectivePolicy(previous, read(root, source + '/econbyte.json'), portfolio);
  if (command !== '--write') {
    if (desired !== previous) throw new Error('EconByte policy needs regeneration. Run npm run ad-controls:write.');
    if (command === '--check-pages') {
      const published = JSON.parse(execFileSync('git', ['show', 'origin/gh-pages:econbyte/controls-v1.json'], {cwd: root, encoding:'utf8'}));
      checkPublished(published, previous);
    }
    return desired;
  }
  if (desired !== previous) {
    const file = resolve(root, target);
    const temp = file + '.tmp-' + process.pid;
    writeFileSync(temp, JSON.stringify(desired, null, 2) + '\n', {flag: 'wx'});
    renameSync(temp, file);
  }
  return desired;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  run(process.cwd(), process.argv[2]);
}
