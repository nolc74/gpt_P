@echo off
chcp 65001 >nul
set ROOT=%~dp0
echo AI 매크로 에이전트 설치를 시작합니다.
node "%ROOT%install.mjs"
if errorlevel 1 (
  echo 설치에 실패했습니다. Node.js 22.13 이상과 Git 설치 여부를 확인하세요.
  pause
  exit /b 1
)
echo 설치가 완료되었습니다. run.bat을 실행하세요.
pause
