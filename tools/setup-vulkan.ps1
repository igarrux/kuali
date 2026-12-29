# Run from PowerShell on Windows x64 before building the desktop app.
param([switch]$InstallSdk)
$ErrorActionPreference = 'Stop'
$version = '1.4.370.0'
$target = Join-Path $PSScriptRoot '../target/vulkan'
New-Item -ItemType Directory -Force -Path $target | Out-Null

function Get-VulkanPackage([string]$FileName, [string]$Digest) {
    $path = Join-Path $target $FileName
    Invoke-WebRequest "https://sdk.lunarg.com/sdk/download/$version/windows/$FileName" -OutFile $path
    if ((Get-FileHash $path -Algorithm SHA256).Hash -ne $Digest) {
        throw "Unexpected SHA-256 for $FileName"
    }
    return $path
}

if ($InstallSdk) {
    $sdk = Get-VulkanPackage "vulkansdk-windows-X64-$version.exe" '05b984f7279c82b5e4cee9db326ade1f759230fa07a37f5f1f486f158f3a4102'
    $root = "C:\VulkanSDK\$version"
    $process = Start-Process $sdk -Wait -PassThru -ArgumentList @(
        '--root', $root, '--accept-licenses', '--default-answer', '--confirm-command', 'install'
    )
    if ($process.ExitCode -ne 0 -or !(Test-Path "$root\Bin\glslc.exe")) {
        throw "Vulkan SDK installation failed ($($process.ExitCode))"
    }
    $env:VULKAN_SDK = $root
    if ($env:GITHUB_ENV) {
        "VULKAN_SDK=$root" >> $env:GITHUB_ENV
        "$root\Bin" >> $env:GITHUB_PATH
    }
}

# whisper-rs-sys forwards CMAKE_* variables to its private source build.
$env:CMAKE_PROJECT_INCLUDE = (Join-Path $PSScriptRoot 'whisper-vulkan.cmake').Replace('\', '/')
if ($env:GITHUB_ENV) {
    "CMAKE_PROJECT_INCLUDE=$env:CMAKE_PROJECT_INCLUDE" >> $env:GITHUB_ENV
}

# whisper-rs links vulkan-1.dll at process startup, even on CPU-only machines.
$components = "VulkanRT-X64-$version-Components"
$archive = Get-VulkanPackage "$components.zip" 'c6da9e9a9cd77302e93fa4d1c5e1bbe7587abad80108d5dbebebe0d9ee9dd82f'
Expand-Archive -Path $archive -DestinationPath $target -Force
Copy-Item "$target/$components/x64/vulkan-1.dll" $target -Force
Copy-Item "$target/$components/VulkanRT-License.txt" $target -Force
