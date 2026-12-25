Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root 'build'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function New-IconBitmap([int]$size) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bmp)
  $graphics.Clear([System.Drawing.Color]::Black)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = if ($size -le 24) {
    [System.Drawing.Text.TextRenderingHint]::SingleBitPerPixelGridFit
  } else {
    [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  }

  $fontSize = [Math]::Max(11, [int]($size * 0.68))
  $font = New-Object System.Drawing.Font 'Microsoft YaHei UI', $fontSize, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $rect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
  $graphics.DrawString([string]([char]0x536B), $font, $brush, $rect, $format)

  $graphics.Dispose()
  $font.Dispose()
  $brush.Dispose()
  return $bmp
}

function Get-BmpIconBytes([System.Drawing.Bitmap]$bmp) {
  $size = $bmp.Width
  $xorStride = $size * 4
  $andStride = [int]([Math]::Ceiling($size / 32.0) * 4)
  $xorSize = $xorStride * $size
  $andSize = $andStride * $size
  $bytes = New-Object byte[] (40 + $xorSize + $andSize)

  [BitConverter]::GetBytes([int]40).CopyTo($bytes, 0)
  [BitConverter]::GetBytes([int]$size).CopyTo($bytes, 4)
  [BitConverter]::GetBytes([int]($size * 2)).CopyTo($bytes, 8)
  [BitConverter]::GetBytes([int16]1).CopyTo($bytes, 12)
  [BitConverter]::GetBytes([int16]32).CopyTo($bytes, 14)
  [BitConverter]::GetBytes([int]$xorSize).CopyTo($bytes, 20)

  $rect = New-Object System.Drawing.Rectangle 0, 0, $size, $size
  $data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  try {
    for ($y = 0; $y -lt $size; $y++) {
      $srcY = $size - 1 - $y
      $srcOffset = $srcY * $data.Stride
      $dstOffset = 40 + ($y * $xorStride)
      [System.Runtime.InteropServices.Marshal]::Copy([IntPtr]($data.Scan0.ToInt64() + $srcOffset), $bytes, $dstOffset, $xorStride)
    }
  } finally {
    $bmp.UnlockBits($data)
  }

  return , $bytes
}

$sizes = @(16, 24, 32, 48, 64, 128, 256)
$images = @()
foreach ($size in $sizes) {
  $bmp = New-IconBitmap $size
  $images += , [byte[]](Get-BmpIconBytes $bmp)
  if ($size -eq 256) {
    $bmp.Save((Join-Path $outDir 'icon.png'), [System.Drawing.Imaging.ImageFormat]::Png)
  }
  if ($size -eq 32) {
    $bmp.Save((Join-Path $outDir 'icon-32.png'), [System.Drawing.Imaging.ImageFormat]::Png)
  }
  $bmp.Dispose()
}

$count = $sizes.Count
$offset = 6 + (16 * $count)
$stream = New-Object System.IO.MemoryStream
$writer = New-Object System.IO.BinaryWriter $stream
$writer.Write([uint16]0)
$writer.Write([uint16]1)
$writer.Write([uint16]$count)

for ($i = 0; $i -lt $count; $i++) {
  $size = $sizes[$i]
  $bytes = $images[$i]
  $writer.Write([byte]($(if ($size -ge 256) { 0 } else { $size })))
  $writer.Write([byte]($(if ($size -ge 256) { 0 } else { $size })))
  $writer.Write([byte]0)
  $writer.Write([byte]0)
  $writer.Write([uint16]1)
  $writer.Write([uint16]32)
  $writer.Write([uint32]$bytes.Length)
  $writer.Write([uint32]$offset)
  $offset += $bytes.Length
}

foreach ($bytes in $images) {
  $writer.Write($bytes)
}

$writer.Flush()
$icoPath = Join-Path $outDir 'icon.ico'
[System.IO.File]::WriteAllBytes($icoPath, $stream.ToArray())
$writer.Dispose()
$stream.Dispose()
Write-Output $icoPath
