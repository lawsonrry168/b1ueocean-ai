# One-off: convert the black-background logo mark into a transparent
# square favicon (src/app/icon.png). Treats the source as additive
# over black: alpha = max(R,G,B), colour un-premultiplied.
Add-Type -AssemblyName System.Drawing

$srcPath = 'C:\Users\Steriod\.cursor\projects\c-Users-Steriod-Desktop-B1ueocean-ai\assets\c__Users_Steriod_AppData_Roaming_Cursor_User_workspaceStorage_3a33f0d071c3623081b81b45dee92286_images_ChatGPT_Image_2026_7_7____01_55_39-6c047062-a2ba-4d2c-8d87-c5354b6241db.png'
$outPath = 'C:\Users\Steriod\Desktop\B1ueocean.ai\src\app\icon.png'
$markPath = 'C:\Users\Steriod\Desktop\B1ueocean.ai\public\images\logo-mark.png'

$src = [System.Drawing.Bitmap]::FromFile($srcPath)
$w = $src.Width; $h = $src.Height

$rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
$srcData = $src.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$bytes = New-Object byte[] ($srcData.Stride * $h)
[System.Runtime.InteropServices.Marshal]::Copy($srcData.Scan0, $bytes, 0, $bytes.Length)
$src.UnlockBits($srcData)

$minX = $w; $minY = $h; $maxX = 0; $maxY = 0
for ($y = 0; $y -lt $h; $y++) {
  $row = $y * $srcData.Stride
  for ($x = 0; $x -lt $w; $x++) {
    $i = $row + $x * 4
    $b = $bytes[$i]; $g = $bytes[$i + 1]; $r = $bytes[$i + 2]
    $maxc = [Math]::Max([Math]::Max($r, $g), $b)
    # Boost alpha so dark navy areas stay solid; only near-black fades out.
    # Pixels below the noise floor are treated as fully transparent.
    if ($maxc -lt 14) { $a = 0 } else { $a = [Math]::Min(255, $maxc * 5) }
    if ($a -gt 0) {
      $bytes[$i]     = [byte][Math]::Min(255, [int]($b * 255 / $a))
      $bytes[$i + 1] = [byte][Math]::Min(255, [int]($g * 255 / $a))
      $bytes[$i + 2] = [byte][Math]::Min(255, [int]($r * 255 / $a))
    }
    $bytes[$i + 3] = [byte]$a
    if ($a -gt 24) {
      if ($x -lt $minX) { $minX = $x }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }
}

$out = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$outData = $out.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::WriteOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $outData.Scan0, $bytes.Length)
$out.UnlockBits($outData)

# Crop to content, pad 8%, keep square
$cw = $maxX - $minX + 1; $ch = $maxY - $minY + 1
$side = [Math]::Max($cw, $ch)
$pad = [int]($side * 0.08)
$side = $side + 2 * $pad
$cx = [int](($minX + $maxX) / 2); $cy = [int](($minY + $maxY) / 2)

$canvas = New-Object System.Drawing.Bitmap($side, $side, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$gfx = [System.Drawing.Graphics]::FromImage($canvas)
$gfx.DrawImage($out, [int]($side / 2 - $cx + 0), [int]($side / 2 - $cy + 0), $w, $h) | Out-Null
# DrawImage above places top-left; recompute offset properly
$gfx.Clear([System.Drawing.Color]::Transparent)
$gfx.DrawImage($out, [int]($side / 2) - $cx, [int]($side / 2) - $cy, $w, $h) | Out-Null
$gfx.Dispose()

# Save full-res mark
$canvas.Save($markPath, [System.Drawing.Imaging.ImageFormat]::Png)

# Resize to 512 for favicon
$icon = New-Object System.Drawing.Bitmap(512, 512, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g2 = [System.Drawing.Graphics]::FromImage($icon)
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.DrawImage($canvas, 0, 0, 512, 512) | Out-Null
$g2.Dispose()
$icon.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

Write-Output ("bbox=({0},{1})-({2},{3}) side={4} saved: {5} ; {6}" -f $minX, $minY, $maxX, $maxY, $side, $outPath, $markPath)

$src.Dispose(); $out.Dispose(); $canvas.Dispose(); $icon.Dispose()
