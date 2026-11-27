Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "cmd /c cd /d ""F:\app_estudio_contable"" && npm run preview -- --port 4173", 0, False
WScript.Sleep 1500
WshShell.Run "chrome.exe --app=http://localhost:4173", 1, False
