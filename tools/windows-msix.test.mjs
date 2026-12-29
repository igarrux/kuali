import assert from "node:assert/strict";
import test from "node:test";
import { manifest } from "./windows-msix.mjs";

test("MSIX test builds cannot masquerade as Store submissions", () => {
  assert.match(manifest("0.1.19", {}), /Name="Kuali.BuildTest"/);
  assert.throws(() => manifest("0.1.19", {MSIX_REQUIRE_IDENTITY: "true"}), /Missing Partner/);
  assert.throws(() => manifest("0.1.19", {MSIX_IDENTITY: "Example.Kuali"}), /three MSIX/);
});

test("Store manifest uses the assigned identity and a monotonic x64 version", () => {
  const env = {MSIX_IDENTITY: "Example.Kuali", MSIX_PUBLISHER: "CN=Example", MSIX_PUBLISHER_DISPLAY_NAME: "A & B"};
  const xml = manifest("0.1.19", env);
  assert.match(xml, /Name="Example.Kuali" Publisher="CN=Example"/);
  assert.match(xml, /A &amp; B/);
  assert.match(xml, /Version="1.1.19.0" ProcessorArchitecture="x64"/);
  assert.match(xml, /Executable="kuali.exe" EntryPoint="Windows.FullTrustApplication"/);
  assert.match(xml, /runFullTrust/);
  assert.doesNotMatch(xml, /BuildTest/);
  assert.match(manifest("1.0.0", env), /Version="2.0.0.0"/);
  assert.throws(() => manifest("0.1.19-beta", env));
  assert.throws(() => manifest("0.65536.1", env));
});
