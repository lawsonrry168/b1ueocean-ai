# Pads the brand OG artwork onto a standard 1200x630 canvas.
Add-Type -AssemblyName System.Drawing

$src = Join-Path $PSScriptRoot "..\public\images\og-cover.png"
$dst = Join-Path $PSScriptRoot "..\public\images\og-cover-1200x630.png"

$img = [System.Drawing.Image]::FromFile((Resolve-Path $src))
$canvas = New-Object System.Drawing.Bitmap 1200, 630
$g = [System.Drawing.Graphics]::FromImage($canvas)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

# Sample the source's top-left pixel so the letterbox blends with the artwork.
$probe = New-Object System.Drawing.Bitmap $img
$bg = $probe.GetPixel(2, 2)
$probe.Dispose()
$g.Clear($bg)

# Fit the artwork inside the canvas, centered.
$scale = [Math]::Min(1200 / $img.Width, 630 / $img.Height)
$w = [int]($img.Width * $scale)
$h = [int]($img.Height * $scale)
$x = [int]((1200 - $w) / 2)
$y = [int]((630 - $h) / 2)
$g.DrawImage($img, $x, $y, $w, $h)

$g.Dispose()
$img.Dispose()
$canvas.Save((Join-Path (Split-Path (Resolve-Path $src)) "og-cover-1200x630.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$canvas.Dispose()
Write-Host "Saved og-cover-1200x630.png"
