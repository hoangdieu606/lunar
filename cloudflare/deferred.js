// Keep the large astrology articles, images and calculations off the first page.
export function showDestiny(view, data) {
  let active = true;
  let dispose;
  view.innerHTML = '<p role="status">Đang tải Tử vi…</p>';
  import("../src/destiny.js").then(
    (module) => {
      if (active) dispose = module.showDestiny(view, data);
    },
    () => {
      if (active)
        view.innerHTML =
          '<p role="alert">Chưa tải được Tử vi. Hãy kiểm tra kết nối rồi mở lại tab.</p>';
    },
  );
  return () => {
    active = false;
    dispose?.();
  };
}
