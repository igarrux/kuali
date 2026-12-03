import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function verifyRelease(directory, version) {
  assert.match(version, /^\d+\.\d+\.\d+$/);
  const manifest = JSON.parse(readFileSync(join(directory, 'latest.json'), 'utf8'));
  assert.equal(manifest.version.replace(/^v/, ''), version, 'updater version does not match tag');
  assert.ok(manifest.platforms?.['darwin-aarch64'], 'Apple Silicon updater platform is missing');
  for (const platform of Object.values(manifest.platforms)) {
    const url = new URL(platform.url);
    assert.equal(url.origin, 'https://github.com');
    assert.ok(url.pathname.startsWith(`/igarrux/kuali/releases/download/v${version}/`), 'updater URL must reference this release');
    const filename = decodeURIComponent(basename(url.pathname));
    assert.equal(basename(filename), filename, 'asset must be a filename');
    assert.ok(statSync(join(directory, filename)).size > 0, 'updater archive is empty');
    assert.equal(typeof platform.signature, 'string');
    assert.ok(platform.signature.trim(), 'updater signature is missing');
    assert.equal(readFileSync(join(directory, `${filename}.sig`), 'utf8').trim(), platform.signature.trim(), 'manifest and archive signatures differ');
  }
  const dmg = `Kuali_${version}_aarch64.dmg`;
  const checksum = readFileSync(join(directory, `${dmg}.sha256`), 'utf8').trim().split(/\s+/);
  assert.equal(checksum[1], dmg, 'checksum filename does not match installer');
  assert.match(checksum[0], /^[a-f0-9]{64}$/i);
  const contents = readFileSync(join(directory, dmg));
  assert.ok(contents.length, 'installer is empty');
  assert.equal(createHash('sha256').update(contents).digest('hex'), checksum[0].toLowerCase(), 'installer checksum does not match');
  return manifest;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  verifyRelease(process.argv[2], process.argv[3]);
  console.log('Release manifest, updater files and installer checksum verified.');
}
