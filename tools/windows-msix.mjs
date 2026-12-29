import { readFileSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

const config = JSON.parse(readFileSync(new URL("../src-tauri/tauri.conf.json", import.meta.url)));
const windows = JSON.parse(readFileSync(new URL("../src-tauri/tauri.windows.conf.json", import.meta.url)));

function xml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function manifest(version, env) {
  const name = env.MSIX_IDENTITY?.trim();
  const publisher = env.MSIX_PUBLISHER?.trim();
  const display = env.MSIX_PUBLISHER_DISPLAY_NAME?.trim();
  const preview = !name && !publisher && !display;
  if (preview && env.MSIX_REQUIRE_IDENTITY === "true") throw Error("Missing Partner Center identity");
  if (!preview && (!/^[a-zA-Z0-9.-]{3,50}$/.test(name || "") || !publisher?.startsWith("CN=") || !display)) {
    throw Error("Set all three MSIX identity fields from Partner Center");
  }
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw Error("Expected a numeric major.minor.patch");
  // MSIX requires a positive major and reserves the revision for the Store.
  const [major, minor, patch] = version.split(".").map(Number);
  const parts = [major + 1, minor, patch, 0];
  if (parts.some(n => n > 65535)) throw Error("MSIX version component out of range");
  const title = preview ? "Kuali (CI)" : "Kuali";
  return `<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
 xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
 xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
 IgnorableNamespaces="uap rescap">
  <Identity Name="${xml(name || "Kuali.BuildTest")}" Publisher="${xml(publisher || "CN=Kuali Build Test")}"
    Version="${parts.join(".")}" ProcessorArchitecture="x64" />
  <Properties>
    <DisplayName>${title}</DisplayName>
    <PublisherDisplayName>${xml(display || "Kuali Build Test")}</PublisherDisplayName>
    <Logo>Assets\\StoreLogo.png</Logo>
  </Properties>
  <Resources><Resource Language="en-US"/><Resource Language="es-ES"/><Resource Language="ru-RU"/></Resources>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.19041.0" MaxVersionTested="10.0.26100.0"/>
  </Dependencies>
  <Applications>
    <Application Id="Kuali" Executable="kuali.exe" EntryPoint="Windows.FullTrustApplication">
      <uap:VisualElements DisplayName="${title}" Description="Local meeting transcription"
        BackgroundColor="transparent" Square150x150Logo="Assets\\Square150x150Logo.png"
        Square44x44Logo="Assets\\Square44x44Logo.png"/>
    </Application>
  </Applications>
  <Capabilities><rescap:Capability Name="runFullTrust"/></Capabilities>
</Package>`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [exe, output] = process.argv.slice(2);
  const content = manifest(config.version, process.env);
  // Use a fresh staging directory so previous builds cannot leak into the package.
  mkdirSync(output);
  mkdirSync(join(output, "Assets"));
  cpSync(exe, join(output, "kuali.exe"));
  cpSync("LICENSE", join(output, "LICENSE.txt"));
  for (const [source, destination] of Object.entries({...config.bundle.resources, ...windows.bundle.resources})) {
    cpSync(resolve("src-tauri", source), join(output, destination), {recursive: true});
  }
  writeFileSync(join(output, "AppxManifest.xml"), content);
}
