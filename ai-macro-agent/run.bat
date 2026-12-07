@echo off
chcp 65001 >nul
set ROOT=%~dp0
if not exist "%ROOT%runtime\node_modules" (
  echo 먼저 설치를 진행합니다.
  node "%ROOT%install.mjs"
  if errorlevel 1 pause & exit /b 1
)
cd /d "%ROOT%runtime"
echo AI 매크로 에이전트를 실행합니다.
echo 브라우저에서 http://127.0.0.1:4318 을 여세요.
npm run dev
pause
