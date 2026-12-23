import { test } from "node:test";
import assert from "node:assert/strict";
import { profileActions } from "./src/support.js";
import { supportLinks } from "./mobile/support.mjs";

test("Cá nhân đặt ba mục hỗ trợ sau nút đếm hồ sơ, dùng đúng trang nhà phát triển và email", () => {
  const cards = profileActions();
  assert.equal(cards.match(/<button\b/g).length, 4);
  assert.match(
    cards,
    /relativeCount.*Ứng dụng &amp; hỗ trợ.*Hướng dẫn sử dụng.*App cùng tác giả.*Góp ý &amp; Báo lỗi/s,
  );
  assert.equal(
    supportLinks.apps,
    "https://play.google.com/store/apps/dev?id=8683815083759387091",
  );
  const url = new URL(supportLinks.feedback);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "hoquocdieu@gmail.com");
  assert.deepEqual(
    [...url.searchParams],
    [["subject", "Góp ý & Báo lỗi Lịch Việt"]],
  );
});
