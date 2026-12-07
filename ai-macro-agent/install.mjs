import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const runtime = join(root, "runtime");
const upstream = "https://github.com/OthmaneBlial/FreeComputerUse.git";

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: "inherit", cwd: options.cwd, shell: process.platform === "win32" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const version = process.versions.node.split(".").map(Number);
if (version[0] < 22 || (version[0] === 22 && version[1] < 13)) {
  console.error("Node.js 22.13 이상이 필요합니다. https://nodejs.org 에서 설치하세요.");
  process.exit(1);
}
if (!existsSync(runtime)) {
  console.log("원본 FreeComputerUse를 내려받습니다...");
  run("git", ["clone", "--depth", "1", upstream, runtime]);
} else {
  console.log("기존 runtime 폴더를 사용합니다.");
}
console.log("필요한 패키지를 설치합니다...");
run("npm", ["ci"], { cwd: runtime });

const ui = join(runtime, "src", "ui");
copyFileSync(join(root, "ko.js"), join(ui, "ko.js"));
const indexPath = join(ui, "index.html");
let html = readFileSync(indexPath, "utf8");
if (!html.includes('/ko.js')) {
  html = html.replace('<script type="module" src="/app.js"></script>', '<script src="/ko.js" defer></script><script type="module" src="/app.js"></script>');
  writeFileSync(indexPath, html);
}
const envExample = join(runtime, ".env.example");
const envPath = join(runtime, ".env");
if (!existsSync(envPath) && existsSync(envExample)) {
  copyFileSync(envExample, envPath);
  console.log(".env 파일을 만들었습니다. 필요한 경우 파일을 열어 AI 제공자 설정을 입력하세요.");
}
console.log("\n설치가 끝났습니다. 다음 명령으로 실행하세요:");
console.log(process.platform === "win32" ? "  run.bat" : "  ./run.sh");
