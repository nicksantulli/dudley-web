import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { checkPublished, checkStagedPolicy, effectivePolicy, run } from './econbyte-ad-controls.mjs';

const open = {schema: 1, globalAds: 'enabled'};
const stop = {schema: 1, globalAds: 'disabled'};
const app = {blocked: ['personalized']};
const delivered = {app: 'econbyte', schema: 1, revision: 2, blocked: ['personalized']};

test('global stop and recovery preserve separate app settings', () => {
  const paused = effectivePolicy(delivered, {blocked: ['analytics', 'personalized']}, stop);
  assert.deepEqual(paused, {...delivered, revision: 3, blocked: ['ads', 'analytics', 'personalized']});
  assert.strictEqual(effectivePolicy(paused, {blocked: ['analytics','personalized']}, stop), paused);
  assert.deepEqual(effectivePolicy(paused, {blocked: ['analytics','personalized']}, open),
    {...delivered, revision: 4, blocked: ['analytics','personalized']});
  assert.deepEqual(effectivePolicy(paused, {blocked: ['ads', 'analytics','personalized']}, open), paused);
});

test('only a valid positive portfolio decision admits ad requests', () => {
  for (const malformed of [null, {}, [], false, {schema: 1, globalAds: true}, {schema: 2, globalAds: 'enabled'}, {...open, unrelated: true}]) {
    assert.deepEqual(effectivePolicy(delivered, app, malformed).blocked, ['ads','personalized']);
  }
  assert.throws(() => effectivePolicy(delivered, {blocked:['bogus']}, open));
  assert.throws(() => effectivePolicy({...delivered, revision:Number.MAX_SAFE_INTEGER}, app, stop));
  assert.deepEqual(effectivePolicy(delivered, {blocked:[]}, open), delivered);
});

test('missing and damaged operator files produce a recoverable local delivery', (t) => {
  const root = mkdtempSync(join(tmpdir(),'econbyte-ad-controls-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  const config = join(root, 'operations/ad-controls');
  const dir = join(root,'public/econbyte');
  mkdirSync(config,{recursive:true});
  mkdirSync(dir,{recursive:true});
  const file = join(dir,'controls-v1.json');
  const state = join(config,'portfolio.json');
  writeFileSync(file,JSON.stringify(delivered));
  writeFileSync(join(config,'econbyte.json'),JSON.stringify(app));
  assert.throws(() => run(root,'--check'),/regeneration/);
  assert.deepEqual(run(root,'--write').blocked,['ads','personalized']);
  assert.equal(run(root,'--check').revision,3);
  writeFileSync(state,'corrupt');
  assert.equal(run(root,'--write').revision,3);
  writeFileSync(state,'{"schema":1,"globalAds":"disabled","globalAds":"enabled"}');
  assert.equal(run(root,'--write').revision,3);
  writeFileSync(state,'{"schema":1,"globalAds":"disabled","global\\u0041ds":"enabled"}');
  assert.equal(run(root,'--write').revision,3);
  writeFileSync(state,JSON.stringify(open));
  assert.equal(run(root,'--write').revision,4);
  assert.deepEqual(JSON.parse(readFileSync(file)).blocked,['personalized']);
});

test('compare against the actual published high-water mark before full deployment', () => {
  assert.doesNotThrow(() => checkPublished(delivered, delivered));
  assert.throws(() => checkPublished(delivered, {...delivered, revision:1}));
  assert.throws(() => checkPublished(delivered, {...delivered, blocked:['ads','personalized']}));
  assert.doesNotThrow(() => checkPublished(delivered, {...delivered, revision:3, blocked:['ads','personalized']}));
});

test('the actual Pages commit cannot publish a diverging built artifact', () => {
  const source = Buffer.from(JSON.stringify(delivered));
  const stale = Buffer.from(JSON.stringify({...delivered, revision: 1}));
  assert.throws(() => checkStagedPolicy(source, stale, delivered), /differs/);
  assert.throws(() => checkStagedPolicy(stale, stale, delivered), /behind/);
  assert.doesNotThrow(() => checkStagedPolicy(source, source, delivered));
});
