@echo off
rem Starts Crux for the Claude Code plugin on Windows: the program set in the plugin's options (--crux, given first, or
rem CLAUDE_PLUGIN_OPTION_CRUX_PATH), else crux on the PATH, else the Crux app's. Claude Code runs the MCP server through
rem this file and hooks through Git Bash, which runs the bin/crux script beside it. Crux for Windows is the app: Setup installs it and this plugin with it.
setlocal EnableExtensions DisableDelayedExpansion
set "CRUX_CHOSEN=%CLAUDE_PLUGIN_OPTION_CRUX_PATH%"
if /i not "%~1"=="--crux" goto collect
set "CRUX_CHOSEN=%~2"
shift
shift
:collect
set "CRUX_FIRST=%~1"
set CRUX_ARGS=
:more
if "%~1"=="" goto chosen
set CRUX_ARGS=%CRUX_ARGS% "%~1"
shift
goto more

:chosen
if not defined CRUX_CHOSEN goto path
if "%CRUX_CHOSEN:~0,2%"=="${" goto path
if not exist "%CRUX_CHOSEN%" (
  echo crux plugin: the Crux program set in the plugin's options is not there: %CRUX_CHOSEN%. Looking for another. 1>&2
  goto path
)
"%CRUX_CHOSEN%" %CRUX_ARGS%
exit /b

:path
for %%P in (crux.exe) do set "CRUX_FOUND=%%~$PATH:P"
if not defined CRUX_FOUND goto app
"%CRUX_FOUND%" %CRUX_ARGS%
exit /b

:app
if not exist "%LOCALAPPDATA%\Programs\Crux\Crux.exe" goto missing
"%LOCALAPPDATA%\Programs\Crux\Crux.exe" %CRUX_ARGS%
exit /b

:missing
rem A hook says nothing when Crux is not there; the MCP server says why it cannot start.
if /i not "%CRUX_FIRST%"=="mcp" exit /b 0
echo crux plugin: Crux is not installed. Install the Crux app from https://github.com/ZEUSXXIV/crux-downloads/releases/latest, or set the plugin's Crux program. 1>&2
exit /b 1
