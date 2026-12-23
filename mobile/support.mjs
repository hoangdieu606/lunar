// Both the bundled calendar and the native shell use this fixed allowlist.
// WebView messages never supply a destination or any profile fields.
export const supportEmail = "hoquocdieu@gmail.com";
export const supportLinks = Object.freeze({
  apps: "https://play.google.com/store/apps/dev?id=8683815083759387091",
  feedback:
    "mailto:" +
    supportEmail +
    "?subject=" +
    encodeURIComponent("Góp ý & Báo lỗi Lịch Việt"),
});
