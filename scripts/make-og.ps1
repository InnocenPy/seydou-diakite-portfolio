Add-Type -AssemblyName System.Drawing

$w = 1200
$h = 630
$bmp = New-Object System.Drawing.Bitmap($w, $h)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

$bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 8, 11, 18))
$g.FillRectangle($bg, 0, 0, $w, $h)

$gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(16, 0, 212, 255), 1)
for ($x = 0; $x -le $w; $x += 60) { $g.DrawLine($gridPen, $x, 0, $x, $h) }
for ($y = 0; $y -le $h; $y += 60) { $g.DrawLine($gridPen, 0, $y, $w, $y) }

# Soft cyan halo behind the arch
for ($i = 55; $i -ge 1; $i--) {
  $size = 120 + $i * 8
  $brush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(2, 0, 212, 255))
  $g.FillEllipse($brush, 928 - $size / 2, 315 - $size / 2, $size, $size)
  $brush.Dispose()
}

$cyan = [System.Drawing.Color]::FromArgb(255, 0, 212, 255)
$dimCyan = [System.Drawing.Color]::FromArgb(190, 0, 212, 255)
$faintCyan = [System.Drawing.Color]::FromArgb(75, 0, 212, 255)
$veryFaint = [System.Drawing.Color]::FromArgb(38, 0, 212, 255)

$archPen = New-Object System.Drawing.Pen($dimCyan, 3)
$faintPen = New-Object System.Drawing.Pen($faintCyan, 1)
$ringPen = New-Object System.Drawing.Pen($veryFaint, 1)
$dashPen = New-Object System.Drawing.Pen($faintCyan, 1)
$dashPen.DashPattern = @(3, 8)
$slitPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(110, 127, 231, 255), 2)

$g.DrawRectangle($archPen, 820, 150, 26, 330)
$g.DrawRectangle($faintPen, 1010, 150, 26, 330)
$g.DrawRectangle($archPen, 820, 150, 216, 26)
$g.DrawLine($veryFaint, 846, 240, 1010, 240)
$g.DrawLine($slitPen, 928, 196, 928, 470)
$g.DrawEllipse($ringPen, 928 - 150, 315 - 150, 300, 300)
$g.DrawEllipse($dashPen, 928 - 118, 315 - 118, 236, 236)
$g.DrawEllipse($faintPen, 928 - 190, 315 - 190, 380, 380)
$g.DrawLine($faintPen, 760, 490, 1120, 490)

$labelFont = New-Object System.Drawing.Font('Consolas', 16, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$titleFont = New-Object System.Drawing.Font('Segoe UI', 92, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$roleFont = New-Object System.Drawing.Font('Consolas', 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$quoteFont = New-Object System.Drawing.Font('Segoe UI', 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$metaFont = New-Object System.Drawing.Font('Consolas', 14, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$monoFont = New-Object System.Drawing.Font('Consolas', 26, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)

$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 245, 247, 250))
$silver = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 137, 149, 167))
$quoteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(200, 245, 247, 250))
$cyanBrush = New-Object System.Drawing.SolidBrush($cyan)

$g.DrawString('THE DIGITAL ARCHITECT', $labelFont, $cyanBrush, 80, 120)
$g.DrawString('SEYDOU', $titleFont, $white, 74, 190)

$silverGradient = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  (New-Object System.Drawing.RectangleF(74, 288, 460, 110)),
  [System.Drawing.Color]::FromArgb(255, 245, 247, 250),
  [System.Drawing.Color]::FromArgb(255, 137, 149, 167),
  0.0
)
$g.DrawString('DIAKITE', $titleFont, $silverGradient, 74, 286)

$g.DrawString('FULL-STACK DEVELOPER', $roleFont, $silver, 80, 428)
$g.DrawString('Turning ideas into digital experiences.', $quoteFont, $quoteBrush, 80, 462)

$linePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(26, 255, 255, 255), 1)
$g.DrawLine($linePen, 80, 520, 1120, 520)

$g.DrawString('BAMAKO, MALI', $metaFont, $silver, 80, 552)

$format = New-Object System.Drawing.StringFormat
$format.Alignment = [System.Drawing.StringAlignment]::Far
$g.DrawString('SD / PORTFOLIO', $metaFont, $cyanBrush, 1118, 552, $format)

$sdPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(120, 0, 212, 255), 1)
$g.DrawRectangle($sdPen, 78, 66, 44, 44)
$g.DrawString('SD', $monoFont, $cyanBrush, 85, 74)

$out = Join-Path $PSScriptRoot '../public/og.png'
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$bmp.Dispose()

Get-Item -LiteralPath $out | Select-Object FullName, Length
