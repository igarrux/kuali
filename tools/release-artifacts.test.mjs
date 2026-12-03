import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { verifyRelease } from './verify-release.mjs';

function fixture(t) {
  const directory = mkdtempSync(join(tmpdir(), 'kuali-release-test-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const dmg = 'Kuali_0.1.18_aarch64.dmg';
  const archive = 'Kuali.app.tar.gz';
  const data = Buffer.from('fixture installer');
  const manifest = { version: '0.1.18', platforms: { 'darwin-aarch64': {
    url: `https://github.com/igarrux/kuali/releases/download/v0.1.18/${archive}`,
    signature: 'fixture-signature',
  } } };
  writeFileSync(join(directory, dmg), data);
  writeFileSync(join(directory, `${dmg}.sha256`), `${createHash('sha256').update(data).digest('hex')}  ${dmg}\n`);
  writeFileSync(join(directory, archive), 'fixture archive');
  writeFileSync(join(directory, `${archive}.sig`), 'fixture-signature\n');
  const save = () => writeFileSync(join(directory, 'latest.json'), JSON.stringify(manifest));
  save();
  return { directory, manifest, save, archive, dmg };
}

test('a complete release is eligible for publication', (t) => {
  const f = fixture(t);
  assert.equal(verifyRelease(f.directory, '0.1.18').version, '0.1.18');
});
for (const missing of ['latest.json', 'Kuali.app.tar.gz', 'Kuali.app.tar.gz.sig', 'Kuali_0.1.18_aarch64.dmg', 'Kuali_0.1.18_aarch64.dmg.sha256']) {
  test(`refuses publication when ${missing} is missing`, (t) => {
    const f = fixture(t); rmSync(join(f.directory, missing));
    assert.throws(() => verifyRelease(f.directory, '0.1.18'));
  });
}
test('rejects a stale updater version or URL', (t) => {
  const f = fixture(t); f.manifest.version = '0.1.17'; f.save();
  assert.throws(() => verifyRelease(f.directory, '0.1.18'));
  f.manifest.version = '0.1.18'; f.manifest.platforms['darwin-aarch64'].url = 'https://github.com/igarrux/kuali/releases/download/v0.1.17/Kuali.app.tar.gz'; f.save();
  assert.throws(() => verifyRelease(f.directory, '0.1.18'));
});
test('rejects a mismatched signature and corrupt installer', (t) => {
  const f = fixture(t); f.manifest.platforms['darwin-aarch64'].signature = 'wrong'; f.save();
  assert.throws(() => verifyRelease(f.directory, '0.1.18'));
  f.manifest.platforms['darwin-aarch64'].signature = 'fixture-signature'; f.save();
  writeFileSync(join(f.directory, f.dmg), 'corrupted');
  assert.throws(() => verifyRelease(f.directory, '0.1.18'));
});
test('rejects a missing target platform', (t) => {
  const f = fixture(t); f.manifest.platforms = {}; f.save();
  assert.throws(() => verifyRelease(f.directory, '0.1.18'));
});


test('workflow keeps artifacts in a draft until uploaded files pass verification', () => {
  const workflow = readFileSync(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8');
  assert.match(workflow, /gh release create[^]*?--draft --title/);
  assert.match(workflow, /releaseDraft: true/);
  assert.doesNotMatch(workflow, /releaseDraft: false/);
  const verify = workflow.indexOf('node tools/verify-release.mjs');
  const publish = workflow.indexOf('gh release edit "$GITHUB_REF_NAME" --draft=false --latest');
  assert.ok(verify > workflow.indexOf('gh release upload'));
  assert.ok(publish > verify);
});
