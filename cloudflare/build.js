import { build } from "esbuild";
import {
  mkdir,
  readFile,
  copyFile,
  readdir,
  mkdtemp,
  rm,
  rename,
  writeFile,
} from "node:fs/promises";
import { join, basename } from "node:path";

const root = await mkdtemp(".lunar-stage-");
const assets = join(root, "public/lich-am/assets");
const shared = {
  bundle: true,
  minify: true,
  charset: "utf8",
  legalComments: "eof",
};
try {
  await mkdir(assets, { recursive: true });
  await copyFile(
    "cloudflare/favicon.svg",
    join(root, "public/lich-am/favicon.svg"),
  );
  await copyFile(
    "mobile/assets/icon.png",
    join(root, "public/lich-am/apple-touch-icon.png"),
  );
  let html = await readFile("web/index.html", "utf8");
  const styles = Array.from(
    html.matchAll(/<link rel="stylesheet" href="([\w-]+\.css)" \/>/g),
  );
  if (!styles.length) throw Error("Missing stylesheet links");
  const css = (
    await Promise.all(styles.map((m) => readFile("web/" + m[1], "utf8")))
  ).join("\n");
  const result = await build({
    ...shared,
    stdin: { contents: css, resolveDir: "web", loader: "css" },
    entryNames: "calendar-[hash]",
    assetNames: "[name]-[hash]",
    loader: { ".woff2": "file" },
    outdir: assets,
    metafile: true,
  });
  const client = await build({
    ...shared,
    entryPoints: ["src/app.js"],
    outdir: assets,
    metafile: true,
    entryNames: "app-[hash]",
    format: "esm",
    splitting: true,
    plugins: [
      {
        name: "defer-destiny",
        setup(build) {
          build.onResolve({ filter: /^\.\/destiny\.js$/ }, () => ({
            path: join(process.cwd(), "cloudflare/deferred.js"),
          }));
        },
      },
    ],
    define: { LUNAR_PUBLIC_FEEDS: "true" },
  });
  const file = (build, ext) =>
    "/lich-am/assets/" +
    basename(
      Object.keys(build.metafile.outputs).find(
        (path) =>
          path.endsWith(ext) &&
          (ext !== ".js" || basename(path).startsWith("app-")),
      ),
    );
  html = html
    .replace(
      styles[0][0],
      '<link rel="stylesheet" href="' + file(result, ".css") + '" />',
    )
    .replace(/<link rel="stylesheet" href="[\w-]+\.css" \/>/g, "")
    .replace(
      '<script src="app.js"></script>',
      '<script type="module" src="' + file(client, ".js") + '"></script>',
    )
    .replace(
      "connect-src 'self'",
      "connect-src 'self' https://raw.githubusercontent.com",
    )
    .replace("<title>Lịch Việt</title>", "<!--head-->")
    .replace("<body>", '<body data-calendar="light" style="<!--theme-->">')
    .replace(
      "<section></section>",
      '<section data-page="0"><!--calendar--></section>',
    )
    .replace("<h1>Lịch Việt</h1>", "<h1>Lịch âm Việt</h1>");
  for (const name of await readdir("web")) {
    if (name.endsWith(".txt"))
      await copyFile(join("web", name), join(assets, name));
  }
  await writeFile(
    join(root, "public/_headers"),
    "/lich-am/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n  X-Content-Type-Options: nosniff\n",
  );
  await build({
    ...shared,
    entryPoints: ["cloudflare/worker.js"],
    outfile: join(root, "worker.js"),
    format: "esm",
    define: { LUNAR_TEMPLATE: JSON.stringify(html) },
  });
  await rm(".lunar-build", { recursive: true, force: true });
  await rename(root, ".lunar-build");
} finally {
  await rm(root, { recursive: true, force: true });
}
