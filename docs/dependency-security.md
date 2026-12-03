# Dependency security update (2026-12-03)

This update replaces the outdated Dependabot proposals #13 and #25. It updates
stable direct releases and refreshes compatible transitive dependencies.
It does not assert that the dependency graph is vulnerability-free.

## Versions and compatibility

- Website: Wrangler 4.170.0, sharp 0.35.6, ws 8.23.1, undici 7.30.2.
- Miniflare pins older sharp/ws releases. npm overrides keep their same
  API lines while selecting patched releases. Remove the overrides when the
  upstream dependency requirements include these fixes.
- Native: Sherpa ONNX and its sys crate 2.0.3, Tauri updater 2.14.1,
  zip 9.9.0, rusqlite 0.43.0 with bundled SQLite.
- Rust 1.94 is required by the resolved Tauri plugin graph. Node 22.12+ is
  required by Wrangler. CI, release builds and contributor docs match.

The API migrations preserve timestamp validation when reading SQLite values,
initialize the new Sherpa segment confidence field, and use Tauri's supported
templated tray icon builder.

## Audit status

Using the same RustSec database, the original sandbox lockfile reports 52
vulnerability entries; the updated lockfile reports 18. Ten unmaintained
package warnings remain. npm audit reports zero vulnerabilities. These counts
describe advisory matches, not confirmed exploitable paths.

Remaining Rust advisories are retained visibly; no ignore list was added:

| Package | Version | Advisory |
| --- | --- | --- |
| crypto-bigint | 0.5.5 | [RUSTSEC-2026-0387](https://rustsec.org/advisories/RUSTSEC-2026-0387.html) |
| curve25519-dalek | 4.1.3 | [RUSTSEC-2026-0620](https://rustsec.org/advisories/RUSTSEC-2026-0620.html) |
| libcrux-aesgcm | 0.0.7 | [RUSTSEC-2026-0209](https://rustsec.org/advisories/RUSTSEC-2026-0209.html) |
| libcrux-aesgcm | 0.0.7 | [RUSTSEC-2026-0211](https://rustsec.org/advisories/RUSTSEC-2026-0211.html) |
| libcrux-chacha20poly1305 | 0.0.7 | [RUSTSEC-2026-0124](https://rustsec.org/advisories/RUSTSEC-2026-0124.html) |
| libcrux-kem | 0.0.7 | [RUSTSEC-2026-0330](https://rustsec.org/advisories/RUSTSEC-2026-0330.html) |
| libcrux-kem | 0.0.7 | [RUSTSEC-2026-0331](https://rustsec.org/advisories/RUSTSEC-2026-0331.html) |
| libcrux-secrets | 0.0.5 | [RUSTSEC-2026-0212](https://rustsec.org/advisories/RUSTSEC-2026-0212.html) |
| libcrux-sha3 | 0.0.8 | [RUSTSEC-2026-0207](https://rustsec.org/advisories/RUSTSEC-2026-0207.html) |
| libcrux-sha3 | 0.0.8 | [RUSTSEC-2026-0208](https://rustsec.org/advisories/RUSTSEC-2026-0208.html) |
| ringbuf | 0.4.8 | [RUSTSEC-2026-0293](https://rustsec.org/advisories/RUSTSEC-2026-0293.html) |
| rustls | 0.22.4 | [RUSTSEC-2026-0346](https://rustsec.org/advisories/RUSTSEC-2026-0346.html) |
| rustls | 0.22.4 | [RUSTSEC-2026-0349](https://rustsec.org/advisories/RUSTSEC-2026-0349.html) |
| rustls-webpki | 0.102.8 | [RUSTSEC-2026-0049](https://rustsec.org/advisories/RUSTSEC-2026-0049.html) |
| rustls-webpki | 0.102.8 | [RUSTSEC-2026-0098](https://rustsec.org/advisories/RUSTSEC-2026-0098.html) |
| rustls-webpki | 0.102.8 | [RUSTSEC-2026-0099](https://rustsec.org/advisories/RUSTSEC-2026-0099.html) |
| rustls-webpki | 0.102.8 | [RUSTSEC-2026-0104](https://rustsec.org/advisories/RUSTSEC-2026-0104.html) |
| rustls-webpki | 0.102.8 | [RUSTSEC-2026-0382](https://rustsec.org/advisories/RUSTSEC-2026-0382.html) |

Serenity 0.12.5 still selects tokio-tungstenite 0.21 / rustls 0.22.
The pinned Songbird fork selects ringbuf 0.4 and davey 0.1, whose MLS
dependencies retain older elliptic-curve libraries. Their patched versions
require incompatible dependency-line changes; forcing Cargo versions would
not establish Discord compatibility. Follow-up work must port and test the
Discord voice/DAVE integration before upgrading those parents.

The libcrux entries are optional dependencies retained in Cargo.lock.
`cargo tree --locked --target all --edges normal,build -i libcrux-chacha20poly1305`
prints no active path with the current features; this does not justify hiding
the advisories or claiming the optional backend is fixed.

## Recheck

```sh
npm ci
npm audit
npm run check:website
cargo audit
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --locked -p kuali-stt -p kuali-memory
```

`cargo audit` currently exits nonzero for the residual advisories above.
Full workspace tests and macOS packaging also run in PR CI. Native tests that
need local models or provider credentials remain explicitly ignored.
