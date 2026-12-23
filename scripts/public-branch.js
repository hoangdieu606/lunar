import { execFileSync } from "node:child_process";
const bot = {
  GIT_AUTHOR_NAME: "github-actions[bot]",
  GIT_AUTHOR_EMAIL: "41898282+github-actions[bot]@users.noreply.github.com",
};

// Đọc và ghi trực tiếp các tệp dữ liệu, không chạy mã từ nhánh công khai.
export function publicBranch(cwd, branch) {
  const ref = "refs/heads/" + branch;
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

  let parent;
  if (git(["ls-remote", "--heads", "origin", ref])) {
    git(["fetch", "--no-tags", "--depth=1", "origin", ref]);
    parent = git(["rev-parse", "FETCH_HEAD"]);
  }
  function read(name) {
    return parent ? git(["show", parent + ":" + name]) : undefined;
  }
  function commit(files, message) {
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

  return { read, commit };
}
