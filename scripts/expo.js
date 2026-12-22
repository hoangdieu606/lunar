import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { appFromEnv } from "../server.js";

const mobile = new URL("../mobile/", import.meta.url);
const cli = fileURLToPath(new URL("node_modules/expo/bin/cli", mobile));
if (!existsSync(cli)) {
  console.error("Hãy chạy npm ci --prefix mobile trước khi mở Expo Go.");
  process.exit(1);
}

// Keep the calendar and its optional AI backend on the same origin in WebView.
// Use a separate port so the normal web preview can run alongside Expo Go.
const port = Number(process.env.CALENDAR_PORT || 3001);
const server = appFromEnv();
server.on("error", (error) => {
  console.error(
    error.code === "EADDRINUSE"
      ? `Cổng ${port} đang được sử dụng. Đóng phiên Expo trước hoặc đổi CALENDAR_PORT.`
      : error.message,
  );
  process.exitCode = 1;
});
server.listen(port, "0.0.0.0", () => {
  const actualPort = server.address().port;
  console.log(
    `Lịch Việt · http://localhost:${actualPort} · Quét mã QR bằng Expo Go trên cùng Wi-Fi.`,
  );
  const env = { ...process.env, EXPO_PUBLIC_CALENDAR_PORT: String(actualPort) };
  delete env.OPENAI_API_KEY;
  const expo = spawn(
    process.execPath,
    [cli, "start", "--go", ...process.argv.slice(2)],
    {
      cwd: mobile,
      stdio: "inherit",
      env,
    },
  );
  expo.on("error", (error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
  expo.on("close", (code) => {
    process.exitCode = code ?? 1;
    server.close();
    server.closeAllConnections();
  });
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.once(signal, () => expo.kill(signal));
  }
});
