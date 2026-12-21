$ErrorActionPreference='Stop'
$office=New-Object -ComObject PowerPoint.Application
foreach($file in Get-ChildItem apresentacao/*.pptx){
 $deck=$office.Presentations.Open($file.FullName,-1,0,0)
 try{
 $deck.SaveAs([IO.Path]::ChangeExtension($file.FullName,'pdf'),32)
 $deck.Export((Join-Path (Get-Location) ('documentacao/'+$file.BaseName)),'PNG',1280,720)
 foreach($s in $deck.Slides){foreach($shape in $s.Shapes){if($shape.HasTextFrame -and $shape.TextFrame.HasText){$r=$shape.TextFrame.TextRange; if($r.BoundHeight -gt ($shape.Height+4) -or $r.BoundWidth -gt ($shape.Width+4)){Write-Output "Rever $($s.SlideIndex) $($r.Text)"};if($r.Text.Contains('R$')){Write-Output "$($file.Name) slide $($s.SlideIndex) $($r.Text)"}}}}
 }finally{$deck.Close()}
}
[void][Runtime.InteropServices.Marshal]::ReleaseComObject($office)
