import { readFileSync, writeFileSync } from "node:fs";
import { transformSync } from "esbuild";

// Expo's WebView receives one document. The optional public feed is fetched by the native app.
const read = (name, encoding = "utf8") =>
  readFileSync(new URL("../web/" + name, import.meta.url), encoding);

const notices = ["THIRD-PARTY.txt", "Tailwind-LICENSE.txt", "../OFL.txt"]
  .map((file) => read(file))
  .join("\n")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;");
const html = read("index.html")
  .replace("<html ", "<html data-native ")
  .replace(
    "</body>",
    () => "<template id=third-party-notices>" + notices + "</template></body>",
  )
  .replace(/<link rel="stylesheet" href="([\w-]+\.css)"\s*\/>/g, (_, file) => {
    const css = transformSync(read(file), { loader: "css", minify: true, charset: "utf8" }).code.replace(
      /url\(\.\/([\w-]+\.woff2)\)/g,
      (_, font) => "url(data:font/woff2;base64," + read(font, "base64") + ")",
    );
    return "<style>" + css + "</style>";
  })
  .replace(
    '<script src="app.js"></script>',
    () =>
      "<script>" +
      read("app.js").replace(/<\/script/gi, "<\\/script") +
      "</script>",
  );

if (/<(?:script|link)\b[^>]+(?:src|href)=|url\(\.\//i.test(html))
  throw Error("Bản di động vẫn còn tài nguyên ngoài gói.");
writeFileSync(
  new URL("../mobile/calendar.generated.js", import.meta.url),
  "export default " + JSON.stringify(html) + ";\n",
);
