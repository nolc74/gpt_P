/* AI Macro Agent - Korean UI layer
 * Loaded only by the local FreeComputerUse workspace.
 * Keeps the upstream execution engine unchanged.
 */
(() => {
  const exact = new Map(Object.entries({
    "FreeComputerUse · Local browser workspace":"AI 매크로 에이전트 · 로컬 브라우저 작업실",
    "LOCAL WORKSPACE":"내 컴퓨터에서 실행",
    "On your machine":"내 컴퓨터에서 실행 중",
    "Local profile":"로컬 프로필",
    "Task":"작업 지시",
    "Live browser":"실시간 브라우저",
    "Run details":"실행 정보",
    "01 / INTENT":"01 / 작업 지시",
    "Give the goal.":"목표를 알려주세요.",
    "Let code do the clicks.":"AI가 브라우저를 조작합니다.",
    "Plan in batches. Execute locally. Keep the browser work moving.":"AI가 작업을 계획하고, 내 컴퓨터에서 브라우저를 직접 조작합니다.",
    "Starting page":"시작 웹페이지",
    "What should happen?":"무엇을 실행할까요?",
    "Model":"AI 모델",
    "Default from configuration":"기본 설정 사용",
    "Run options":"실행 설정",
    "Website access requires your approval.":"새 웹사이트에 접속할 때 승인이 필요합니다.",
    "Run task":"작업 실행",
    "Teach me":"직접 시범 보이기",
    "Write steps":"단계 직접 작성",
    "Recent runs":"최근 실행",
    "Procedures":"저장된 매크로",
    "AI discovers the workflow.":"AI가 작업 방법을 찾아냅니다.",
    "Software runs it again.":"저장한 작업을 다시 실행합니다.",
    "No page open":"열린 페이지 없음",
    "Full screen":"전체 화면",
    "A BROWSER WITH A PURPOSE":"AI가 조작하는 브라우저",
    "Your next task,":"다음 작업을",
    "already in motion.":"지금 시작하세요.",
    "Open a page and give it a goal.":"웹페이지를 열고 실행할 작업을 입력하세요.",
    "Watch the cursor move, click and type.":"마우스 이동, 클릭, 입력 과정을 확인할 수 있습니다.",
    "Move":"이동",
    "Click":"클릭",
    "Type":"입력",
    "Watch the browser work here":"브라우저 작업이 여기에 표시됩니다.",
    "Live cursor & browser":"실시간 마우스 및 브라우저",
    "Ready when you are":"실행 대기 중",
    "Take control":"직접 조작",
    "Resume agent":"AI 이어서 실행",
    "Stop":"중지",
    "Edit plan":"실행 계획 수정",
    "Save as procedure":"매크로로 저장",
    "Execution log":"실행 기록",
    "View result":"결과 보기",
    "Click the browser to focus a field, then type":"브라우저에서 입력할 곳을 클릭한 뒤 글자를 입력하세요.",
    "Next click: normal click":"다음 클릭: 일반 클릭",
    "Enter ↵":"엔터 ↵",
    "Scroll ↓":"아래로 스크롤",
    "YOUR DECISION":"사용자 확인",
    "Confirmation required":"실행 전 확인이 필요합니다.",
    "Review action details":"실행 내용 자세히 보기",
    "Approve action":"승인하고 실행",
    "Reject":"거부",
    "Execution log":"실행 기록",
    "Follow the plan, browser actions, verification and repairs as they happen.":"작업 계획, 브라우저 조작, 결과 확인 및 오류 복구 과정을 확인하세요.",
    "WHAT THE BROWSER FOUND":"브라우저 작업 결과",
    "Task result":"작업 결과",
    "Copy summary":"요약 복사",
    "Save report ↗":"보고서 저장 ↗",
    "02 / EXECUTION":"02 / 실행 상태",
    "Agent state":"AI 실행 상태",
    "PLANNING MODEL":"사용 중인 AI 모델",
    "Loading…":"불러오는 중…",
    "Checking local configuration.":"로컬 설정 확인 중입니다.",
    "Model calls":"AI 호출 횟수",
    "Browser actions":"브라우저 동작",
    "Actions / call":"호출당 동작 수",
    "Total tokens":"전체 토큰",
    "Estimated cost":"예상 비용",
    "OPTIONAL TOKEN LIMIT":"선택적 토큰 한도",
    "CURRENT PLAN":"현재 실행 계획",
    "Waiting for a task.":"작업을 기다리는 중입니다.",
    "PAGE COMPRESSION":"페이지 정보 압축",
    "Useful page context, fewer tokens.":"필요한 페이지 정보만 추려 토큰을 절약합니다.",
    "Profile values resolve locally.":"프로필 정보는 내 컴퓨터에서 처리됩니다.",
    "Browser previews never go to the model.":"브라우저 미리보기 화면은 AI 모델로 전송되지 않습니다.",
    "Run options":"실행 설정",
    "Human confirmation":"사용자 확인 방식",
    "Before sensitive actions":"중요한 작업을 실행하기 전",
    "Before every action":"모든 동작 실행 전",
    "Pre-authorized actions":"미리 승인한 동작만",
    "Expected final text (optional)":"완료 여부를 확인할 문구 (선택)",
    "Additional allowed origins":"추가 접속 허용 웹사이트",
    "Model name (optional)":"AI 모델 이름 (선택)",
    "Reuse learned workflows and saved procedures":"학습한 작업과 저장된 매크로 재사용",
    "When stuck, pause and ask me to show the step":"진행이 막히면 멈추고 직접 시범을 요청",
    "Ultra mode: skip all approvals":"초고속 모드: 모든 승인 생략",
    "Normal mode asks before accessing each website. Ultra skips prompts except for sites you revoke, which require fresh approval.":"일반 모드는 새 웹사이트에 접속하기 전에 확인을 요청합니다. 초고속 모드는 승인을 생략하므로 신뢰할 수 있는 환경에서만 사용하세요.",
    "Approved sites this session":"이번 세션에서 접속을 승인한 사이트",
    "Revoking a site blocks its requests. If the browser is currently using it, the task stops.":"사이트 승인을 취소하면 해당 사이트 요청이 차단됩니다. 현재 작업 중인 사이트라면 작업이 중지됩니다.",
    "No sites approved in this session.":"이번 세션에서 승인한 사이트가 없습니다.",
    "Recent runs":"최근 실행",
    "Replay a completed task, or load a previous goal to edit it.":"완료된 작업을 다시 실행하거나 이전 명령을 불러와 수정할 수 있습니다.",
    "Your first run starts here.":"첫 작업을 시작해 보세요.",
    "Your local profile":"로컬 프로필",
    "Saved on this machine with restricted file permissions. The model receives field names; values resolve in the browser.":"이 컴퓨터에 제한된 권한으로 저장됩니다. AI에는 항목 이름만 전달되고 실제 값은 로컬에서 처리됩니다.",
    "Profile and file aliases (JSON)":"프로필 및 파일 별칭 (JSON)",
    "Files use absolute paths and are available only through explicit aliases such as {{files.resume}}.":"파일은 전체 경로를 사용하며 {{files.resume}} 같은 별칭으로 지정한 경우에만 사용할 수 있습니다.",
    "Save locally":"로컬에 저장",
    "Saved and learned procedures replay locally. The model is only called when a step no longer matches the page, and a successful repair is saved as a new version.":"저장하거나 학습한 매크로는 로컬에서 다시 실행됩니다. 웹페이지가 바뀌어 기존 단계가 맞지 않을 때만 AI가 수정하며, 수정 사항은 새 버전으로 저장됩니다.",
    "Import a procedure…":"매크로 가져오기…",
    "Model providers":"AI 모델 연결",
    "Keys are stored in the macOS Keychain or a private local file and are never shown again. A connection test sends one minimal real request.":"API 키는 로컬 보안 저장소 또는 권한이 제한된 파일에 저장되며 다시 표시되지 않습니다. 연결 테스트는 최소한의 실제 요청을 전송합니다.",
    "Save as procedure":"매크로 저장",
    "Name":"이름",
    "What it does (helps find it later)":"기능 설명 (나중에 검색할 때 사용)",
    "Steps, one per line":"실행 단계 (한 줄에 하나씩)",
    "RECORDED STEPS":"기록된 단계",
    "Text that proves success (optional)":"성공 여부를 확인할 문구 (선택)",
    "PARAMETERS":"매크로 실행 시 입력할 값",
    "Name a value to ask for it on each run. A value you typed while teaching is replaced wherever it appears. Files and hidden fields become parameters automatically.":"매 실행마다 바꿀 값에 이름을 지정하세요. 시범 실행 중 입력한 값은 해당 위치에서 대체됩니다. 파일과 숨겨진 입력값은 자동으로 매개변수로 처리됩니다.",
    "Add parameter":"입력값 추가",
    "Save procedure":"매크로 저장",
    "Run procedure":"매크로 실행",
    "Fill in the values for this run.":"이번 실행에 사용할 값을 입력하세요.",
    "Run procedure":"매크로 실행",
    "Plan with AI instead":"AI로 새 작업 계획하기",
    "Test connection":"연결 테스트",
    "Save key":"API 키 저장",
    "Remove stored key":"저장된 키 삭제",
    "Paste an API key":"API 키 입력",
    "Delete":"삭제",
    "Confirm delete":"삭제 확인",
    "Run":"실행",
    "View / edit":"보기 / 수정",
    "Duplicate":"복제",
    "Export":"내보내기",
    "Restore":"복원",
    "Versions":"버전",
    "Recent runs":"최근 실행",
    "Edit the execution plan":"실행 계획 수정",
    "Pause first. A validated replacement plan starts when you resume.":"먼저 실행을 일시 정지하세요. 수정한 계획은 다시 시작할 때 검증 후 적용됩니다.",
    "Use this plan":"이 계획 적용",
    "Close":"닫기"
  }));

  const replacements = [
    [/Task started\. Watch the live browser\./g, "작업을 시작했습니다. 실시간 브라우저를 확인하세요."],
    [/Task loaded\. Edit it before running\./g, "작업을 불러왔습니다. 실행 전에 내용을 수정하세요."],
    [/Connection lost:/g, "연결이 끊어졌습니다:"],
    [/Task complete/g, "작업 완료"],
    [/Task stopped/g, "작업 중지"],
    [/Task verified and completed/g, "작업 검증 및 완료"],
    [/Agent is controlling the browser/g, "AI가 브라우저를 조작하고 있습니다"],
    [/Manual control · browser clicks enabled/g, "직접 조작 중 · 브라우저 클릭 가능"],
    [/Recording your steps/g, "작업 단계를 기록하는 중"],
    [/Waiting for your approval/g, "사용자 승인을 기다리는 중"],
    [/You have control/g, "직접 조작할 수 있습니다"],
    [/Preparing the next actions/g, "다음 동작을 준비하는 중"],
    [/Preparing a correction/g, "오류 수정안을 준비하는 중"],
    [/Waiting for the model reply/g, "AI 응답을 기다리는 중"],
    [/No sites approved in this session\./g, "이번 세션에서 승인한 사이트가 없습니다."],
    [/Configured/g, "연결됨"],
    [/Not configured/g, "설정되지 않음"],
    [/Passed in (\d+) ms with (.+)\./g, "$2 모델 연결 성공 ($1ms)."],
    [/Failed:/g, "실패:"],
    [/Saved “(.+)”\. Find it under Procedures\./g, "“$1” 매크로를 저장했습니다. 저장된 매크로에서 확인하세요."],
    [/Imported “(.+)”\./g, "“$1” 매크로를 가져왔습니다."],
    [/Access revoked for (.+)\./g, "$1 사이트 접근 권한을 취소했습니다."],
    [/Profile saved locally\./g, "프로필을 로컬에 저장했습니다."],
    [/Procedure started\. The model is only used if a step must be repaired\./g, "매크로를 시작했습니다. 단계 수정이 필요할 때만 AI를 사용합니다."],
    [/Recording\. Click and type in the live browser\./g, "시범 기록 중입니다. 실시간 브라우저에서 클릭하고 입력하세요."],
    [/Add the starting page for a new task/g, "새 작업의 시작 웹페이지를 입력하세요."],
    [/Add the starting page to teach from/g, "시범을 시작할 웹페이지를 입력하세요."],
    [/Paste a key first/g, "먼저 API 키를 입력하세요."]
  ];

  function translateText(value) {
    const trimmed = value.trim();
    if (!trimmed) return value;
    if (exact.has(trimmed)) return value.replace(trimmed, exact.get(trimmed));
    let next = value;
    for (const [pattern, replacement] of replacements) next = next.replace(pattern, replacement);
    return next;
  }
  function translateElement(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT","STYLE","TEXTAREA","CODE","PRE"].includes(parent.tagName)) continue;
      const translated = translateText(node.nodeValue);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    }
    const attrs = ["placeholder","title","aria-label"];
    for (const element of [root, ...root.querySelectorAll("*")]) {
      if (!element.getAttribute) continue;
      for (const attr of attrs) {
        const value = element.getAttribute(attr);
        if (!value) continue;
        const translated = translateText(value);
        if (translated !== value) element.setAttribute(attr, translated);
      }
    }
  }
  function start() {
    document.documentElement.lang = "ko";
    translateElement(document.body);
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") {
          const value = translateText(record.target.nodeValue);
          if (value !== record.target.nodeValue) record.target.nodeValue = value;
        }
        for (const node of record.addedNodes || []) {
          if (node.nodeType === Node.TEXT_NODE) {
            const value = translateText(node.nodeValue);
            if (value !== node.nodeValue) node.nodeValue = value;
          } else if (node.nodeType === Node.ELEMENT_NODE) translateElement(node);
        }
      }
    });
    observer.observe(document.body, {subtree:true, childList:true, characterData:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();