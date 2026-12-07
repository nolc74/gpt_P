# AI 매크로 에이전트

한국어로 작업을 지시하는 크로스플랫폼 AI 자동화 프로젝트입니다.

## 지원 대상

- Windows / macOS / Linux: 로컬 Chromium 브라우저 자동화
- Android 휴대폰 / Android 태블릿: 모바일 PWA 화면 + 향후 네이티브 접근성 서비스 연결
- iPhone / iPad: 모바일 PWA 화면 + Shortcuts, App Intents, Safari 확장 등 공식 API 연결

**중요:** 모든 기기에서 다른 앱을 동일하게 임의 조작할 수 있는 것은 아닙니다. Android는 사용자가 허용한 접근성 서비스로 일부 화면 조작이 가능하지만, iOS/iPadOS는 일반 앱의 타 앱 화면 임의 조작을 허용하지 않습니다. iOS에서는 단축어와 지원 앱의 공식 연동을 사용합니다.

## 폴더

- `mobile/`: 휴대폰/태블릿 반응형 한국어 PWA 화면, 작업 로컬 저장, OS 기능 안내
- `ko.js`: 데스크톱 FreeComputerUse UI의 한국어 번역 계층
- `install.mjs`, `install.bat`, `install.sh`: 데스크톱 원본 엔진 설치 도구
- `run.bat`, `run.sh`: 데스크톱 로컬 엔진 실행 도구

## 모바일 화면 미리보기

GitHub에서 `mobile/index.html`을 확인할 수 있습니다. PWA로 설치하려면 HTTPS로 제공되는 웹 호스팅이 필요합니다. 현재 모바일 화면 파일은 저장되어 있지만, 공개 배포 주소가 만들어진 상태는 아닙니다.

## 모바일 현재 구현 상태

- 반응형 한국어 모바일/태블릿 UI
- 기기 종류 감지 및 Android/iOS 실행 가능 범위 안내
- 작업 지시 및 시작 URL 입력
- 자율/단계별 모드 선택 UI
- 브라우저 로컬 저장소에 작업 저장 및 삭제
- PWA manifest와 기본 오프라인 캐시

모바일 화면은 현재 작업 입력·저장 UI입니다. **실제 다른 앱을 조작하는 모바일 네이티브 실행 엔진은 아직 구현/검증되지 않았습니다.** Android Kotlin AccessibilityService와 iOS/iPadOS Shortcuts/App Intents/Safari extension 연결이 후속 개발 항목입니다.

## 데스크톱 설치

요구사항: Node.js 22.13 이상, Git.

Windows: `install.bat` 실행 후 `run.bat`.
macOS/Linux: `./install.sh` 실행 후 `./run.sh`.

## 안전

게시, 전송, 삭제, 결제 등 외부에 영향을 주는 동작은 별도 확인을 거치도록 설계합니다. API 키와 비밀번호를 GitHub에 올리지 마세요. OS 보안 권한을 우회하거나 iPhone/iPad 탈옥을 요구하지 않습니다.

## 기반 프로젝트

- https://github.com/OthmaneBlial/FreeComputerUse
- 원본 라이선스 및 고지를 유지합니다.
