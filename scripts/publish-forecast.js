import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { checkModel, createForecast } from "../server/forecast.js";
import { cleanFeed, vnDay, plus, monday } from "../src/forecast.js";

const ref = "refs/heads/tu-vi";
const bot = {
  GIT_AUTHOR_NAME: "github-actions[bot]",
  GIT_AUTHOR_EMAIL: "41898282+github-actions[bot]@users.noreply.github.com",
};

// A separate branch contains only public data. Never check out or execute files
// from it. Publish a claim before spending quota, even on ephemeral runners.
export async function publish({
  key,
  checkOnly = false,
  retryMissing = false,
  model = "gemini-3.5-flash-lite",
  cwd = process.cwd(),
  now = Date.now(),
  request,
  log = console.log,
} = {}) {
  if (!key?.trim()) {
    log(
      "::warning::Chưa có GEMINI_API_KEY. Hãy thêm Repository secret rồi chọn Run workflow.",
    );
    return "disabled";
  }
  if (checkOnly) {
    await checkModel(key.trim(), model, request);
    log(
      "Google đã xác nhận quyền đọc mô hình và hỗ trợ generateContent. Không tạo bản tin.",
    );
    return "checked";
  }
  const date = vnDay(now);
  const countReady = (feed) =>
    ["west", "east"].filter((group) => {
      const section = feed[group];
      return (
        section?.day?.date === date &&
        section.day.sections &&
        section.next?.date === plus(date, 1) &&
        section.next.sections &&
        section.week?.date === monday(date) &&
        section.week.sections
      );
    }).length;
  const env = {
    ...process.env,
    ...bot,
    GIT_COMMITTER_NAME: bot.GIT_AUTHOR_NAME,
    GIT_COMMITTER_EMAIL: bot.GIT_AUTHOR_EMAIL,
  };
  delete env.GEMINI_API_KEY;
  const git = (args, input) =>
    execFileSync("git", args, {
      cwd,
      env,
      input,
      encoding: "utf8",
      timeout: 60000,
    }).trim();

  let parent,
    previous = {};
  if (git(["ls-remote", "--heads", "origin", ref])) {
    git(["fetch", "--no-tags", "--depth=1", "origin", ref]);
    parent = git(["rev-parse", "FETCH_HEAD"]);
    const last = git(["show", parent + ":last-run.txt"]);
    previous = cleanFeed(JSON.parse(git(["show", parent + ":van.json"])));
    if (
      last > date ||
      (last === date && (!retryMissing || countReady(previous) === 2))
    ) {
      log(`Đã chạy cho ngày ${date}. Không gọi thêm Gemini.`);
      return "skipped";
    }
  }

  // A non-fast-forward push fails before calling Gemini if another job won.
  function commit(feed, message) {
    const files = {
      "last-run.txt": date + "\n",
      "van.json": JSON.stringify(feed) + "\n",
    };
    const entries = Object.entries(files).map(([name, content]) => {
      const blob = git(["hash-object", "-w", "--stdin"], content);
      return `100644 blob ${blob}\t${name}\n`;
    });
    const tree = git(["mktree"], entries.join(""));
    const id = git([
      "commit-tree",
      tree,
      ...(parent ? ["-p", parent] : []),
      "-m",
      message,
    ]);
    git(["push", "origin", id + ":" + ref]);
    parent = id;
  }

  const dir = await mkdtemp(join(tmpdir(), "lich-viet-"));
  try {
    await writeFile(join(dir, "current.json"), JSON.stringify(previous));
    const service = createForecast({
      key: key.trim(),
      model,
      dir,
      request,
      log,
    });
    commit(previous, "Giữ lượt tạo bản tin " + date);
    await service.run(now);
    const data = service.read();
    if (JSON.stringify(data) !== JSON.stringify(previous))
      commit(data, "Bản tin tử vi " + date);
    const complete = countReady(data);
    log(`${date} · ${complete * 12}/24 bản tin cập nhật.`);
    if (complete !== 2)
      throw Error(
        "Thiếu bản tin. Kiểm tra mã HTTP hoặc dữ liệu trả về trong nhật ký.",
      );
    return "published";
  } finally {
    await rm(dir, { recursive: true, force: true, maxRetries: 3 });
  }
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await publish({
    key: process.env.GEMINI_API_KEY,
    checkOnly: process.env.CHECK_ONLY === "true",
    retryMissing: process.env.RETRY_MISSING === "true",
    model: process.env.GEMINI_MODEL?.trim() || undefined,
  });
}
