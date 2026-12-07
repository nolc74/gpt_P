(() => {
  const $ = id => document.getElementById(id);
  const storeKey = "ai-macro-mobile-workflows-v1";
  let mode = "guided";
  let toastTimer;
  const ua = navigator.userAgent || "";
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isTablet = /iPad/i.test(ua) || (isAndroid && !/Mobile/i.test(ua)) || Math.min(innerWidth, innerHeight) >= 700;
  const kind = isIOS ? (isTablet ? "아이패드" : "아이폰") : isAndroid ? (isTablet ? "안드로이드 태블릿" : "안드로이드 휴대폰") : "모바일 웹 브라우저";
  $("device").textContent = kind;

  if (isAndroid) {
    $("capability").textContent = "Android에서는 별도 네이티브 앱과 사용자가 허용한 접근성 서비스로 화면 읽기, 탭, 스와이프, 입력 기능을 연결할 수 있어. 브라우저 자동화도 별도 연결 가능해.";
    $("limit").textContent = "접근성 권한을 직접 허용해야 하고, 보안 화면이나 일부 앱은 제어할 수 없어. 민감한 동작은 승인 후 실행하도록 설계해.";
  } else if (isIOS) {
    $("capability").textContent = "iPhone과 iPad에서는 단축어, App Intents, 공유 시트, 지원 앱의 공식 연동 및 Safari 확장 기능을 연결할 수 있어.";
    $("limit").textContent = "iOS/iPadOS는 일반 앱이 다른 앱 화면을 임의로 읽거나 탭하는 것을 허용하지 않아. 지원 앱과 단축어 중심으로 자동화해야 해.";
  } else {
    $("capability").textContent = "이 브라우저에서는 PWA 작업 화면을 사용할 수 있어. 모바일 기기에서는 기기별 네이티브 연결 기능이 추가로 필요해.";
    $("limit").textContent = "웹페이지 자체에는 휴대폰의 다른 앱을 직접 조작할 권한이 없어.";
  }

  document.querySelectorAll(".mode").forEach(button => button.addEventListener("click", () => {
    mode = button.dataset.mode;
    document.querySelectorAll(".mode").forEach(b => b.classList.toggle("active", b === button));
  }));

  function notify(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }
  function getSaved() {
    try { return JSON.parse(localStorage.getItem(storeKey) || "[]"); }
    catch { return []; }
  }
  function render() {
    const items = getSaved();
    $("saved").replaceChildren();
    if (!items.length) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = "아직 저장한 작업이 없어.";
      $("saved").append(p);
      return;
    }
    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "saved-item";
      const title = document.createElement("strong");
      title.textContent = item.goal;
      const detail = document.createElement("small");
      detail.textContent = (item.mode === "auto" ? "자율 실행 방식" : "단계별 실행 방식") + (item.url ? " · " + item.url : "");
      row.append(title, detail);
      $("saved").append(row);
    });
  }
  $("save").addEventListener("click", () => {
    const goal = $("goal").value.trim();
    if (!goal) return notify("먼저 실행할 작업을 입력해줘.");
    const items = getSaved();
    items.unshift({ goal, url: $("startUrl").value.trim(), mode, createdAt: new Date().toISOString() });
    try {
      localStorage.setItem(storeKey, JSON.stringify(items.slice(0, 50)));
      render();
      notify("이 기기에 작업을 저장했어. 실제 실행 엔진은 별도 연결이 필요해.");
    } catch {
      notify("저장 공간을 사용할 수 없어. 브라우저 설정을 확인해줘.");
    }
  });
  $("clear").addEventListener("click", () => {
    if (!confirm("저장한 작업을 모두 삭제할까?")) return;
    localStorage.removeItem(storeKey);
    render();
    notify("저장한 작업을 삭제했어.");
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  render();
})();