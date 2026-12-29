# Run from the repository root in x64 Developer PowerShell with the Windows SDK.
param([Parameter(Mandatory)][string]$Exe, [Parameter(Mandatory)][string]$Output)
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force -Path $Output | Out-Null
$work = Join-Path $Output ([guid]::NewGuid().ToString('N'))
node tools/windows-msix.mjs $Exe $work
if ($LASTEXITCODE) { throw 'MSIX staging failed' }
[xml]$manifest = Get-Content "$work/AppxManifest.xml" -Raw
$identity = $manifest.Package.Identity
$package = Join-Path $Output "$($identity.Name)_$($identity.Version)_x64.msix"
Add-Type -AssemblyName System.Drawing
$icon = [System.Drawing.Image]::FromFile((Resolve-Path 'src-tauri/icons/icon.png').Path)
try {
    foreach ($size in 44, 50, 150) {
        $name = if ($size -eq 50) { 'StoreLogo' } else { "Square${size}x${size}Logo" }
        $bitmap = [System.Drawing.Bitmap]::new($icon, $size, $size)
        try {
            $bitmap.Save("$work/Assets/$name.png", [System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $bitmap.Dispose() }
    }
} finally { $icon.Dispose() }
MakeAppx.exe pack /o /d $work /p $package
if ($LASTEXITCODE) { throw 'Windows SDK rejected the MSIX package' }
MakeAppx.exe unpack /o /p $package /d "$work-unpacked"
if ($LASTEXITCODE) { throw 'Could not read back the MSIX package' }
foreach ($file in 'kuali.exe', 'browser-extension/manifest.json', 'vulkan-1.dll', 'VulkanRT-License.txt', 'Assets/StoreLogo.png') {
    if ((Get-FileHash "$work/$file").Hash -ne (Get-FileHash "$work-unpacked/$file").Hash) {
        throw "MSIX payload mismatch for $file"
    }
}
if (!(dumpbin /dependents "$work-unpacked/kuali.exe" | Select-String 'vulkan-1.dll' -SimpleMatch)) {
    throw 'Whisper was built without Vulkan'
}
$app = Start-Process "$work-unpacked/kuali.exe" -PassThru
try {
    node tools/check-desktop-health.mjs
    if ($LASTEXITCODE -or $app.HasExited) { throw 'MSIX payload failed its startup check' }
} finally {
    if (!$app.HasExited) { Stop-Process -Id $app.Id -Force }
}
