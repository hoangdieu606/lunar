import { yearName } from "./house.js";
import { daysInMonth, leapMonth } from "@pockrew/vannien";
import { min, max, today } from "./calendar.js";

const pad = (n) => String(n).padStart(2, "0");
export function sheet(host, title, content) {
  const dialog = document.createElement("dialog");
  dialog.className = "pickerSheet";
  dialog.setAttribute("aria-label", title);
  dialog.innerHTML = `<div class="sheetTitle"><button type="button" data-cancel>Hủy</button><strong>${title}</strong><span></span></div>${content}`;
  host.append(dialog);
  dialog.querySelector("[data-cancel]").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (
      e.clientX < box.left ||
      e.clientX > box.right ||
      e.clientY < box.top ||
      e.clientY > box.bottom
    )
      dialog.close();
  };
  dialog.onclose = () => dialog.remove();
  dialog.showModal();
  return dialog;
}
const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => i + lo);
function wheel(container, label, options, value, change, format = pad) {
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="drum" role="spinbutton" tabindex="0" aria-label="${label}"></div>`,
  );
  const reel = container.lastElementChild;
  let list = [],
    index;
  const height = () => reel.firstElementChild.offsetHeight || 44;
  function choose(i, snap) {
    const last = index;
    index = Math.min(list.length - 1, Math.max(0, i));
    if (snap) reel.scrollTop = index * height();
    if (index !== last) {
      reel.children[last]?.classList.remove("current");
      reel.children[index].classList.add("current");
      reel.setAttribute("aria-valuenow", list[index]);
      if (last != null) change?.();
    }
  }
  function set(values, n) {
    list = values;
    reel.innerHTML = list
      .map((v, i) => `<div data-at="${i}">${format(v)}</div>`)
      .join("");
    reel.setAttribute("aria-valuemin", list[0]);
    reel.setAttribute("aria-valuemax", list.at(-1));
    index = undefined;
    choose(Math.min(list.length - 1, Math.max(0, n - list[0])), true);
  }
  set(options, value);
  reel.onscroll = () => {
    if (reel.isConnected) choose(Math.round(reel.scrollTop / height()), false);
  };
  reel.onclick = (e) => {
    if (e.target.dataset.at != null) choose(+e.target.dataset.at, true);
  };
  reel.onkeydown = (e) => {
    const k = {
      ArrowUp: -1,
      ArrowDown: 1,
      Home: -list.length,
      End: list.length,
    }[e.key];
    if (k) {
      e.preventDefault();
      choose(index + k, true);
    }
  };
  return {
    set,
    read: () => list[Math.round(reel.scrollTop / height())] ?? list[index],
  };
}

// Annual reminders have no year. February includes the 29th, and the lunar
// calendar can limit a recurring day 30 to day 29 in a short month.
export function wheelMonthLength(month, year, lunar = false) {
  return lunar ? 30 : new Date(Date.UTC(year ?? 2000, month, 0)).getUTCDate();
}
export const tapRow = (key, label) =>
  `<button type="button" class="tap-row" data-field="${key}"><span><span class="tap-label">${label}</span><span class="fieldValue tap-value"></span></span><span class="tap-chev">▾</span></button>`;
const headings = {
  lunarDate: "Chọn ngày âm lịch",
  dob: "Chọn ngày sinh",
  time: "Chọn giờ sinh",
  birthYear: "Năm sinh âm lịch",
  alarm: "Chọn giờ nhắc",
  solar: "Chọn ngày dương lịch",
  lunar: "Chọn ngày âm lịch",
  once: "Chọn ngày",
  date: "Chọn ngày",
};

export function openWheels(
  host,
  kind,
  value,
  done,
  title = headings[kind],
  leap = false,
) {
  const isLunar = kind === "lunarDate";
  const clock = kind === "time" || kind === "alarm",
    annual = kind === "solar" || kind === "lunar";
  const clearLabel =
    kind === "time"
      ? "Không rõ giờ sinh"
      : kind === "dob"
        ? "Xóa ngày sinh"
        : kind === "birthYear"
          ? "Bỏ chọn năm sinh"
          : "";
  const dlg = sheet(
    host,
    title,
    `<div class="wheelSet"></div>${isLunar ? `<label class="leap-option" hidden><input type="checkbox" name="leap">Tháng nhuận</label>` : ""}<div role="alert"></div>${clearLabel && value ? `<button class="clearChoice" type="button">${clearLabel}</button>` : ""}`,
  );
  const header = dlg.querySelector(".sheetTitle");
  header.lastElementChild.outerHTML =
    '<button type="button" data-done>Xong</button>';
  const wheels = dlg.querySelector(".wheelSet");
  const leapBox = dlg.querySelector("[name=leap]");
  if (leapBox) leapBox.checked = leap;
  const clear = dlg.querySelector(".clearChoice");
  if (clear)
    clear.onclick = () => {
      done("");
      dlg.close();
    };
  let read;
  if (kind === "birthYear") {
    const year = wheel(
      wheels,
      "Năm sinh",
      range(1800, +max.slice(0, 4)),
      +value || 1990,
      undefined,
      (y) => y + " · " + yearName(y),
    );
    read = () => String(year.read());
  } else if (clock) {
    const [h, m] = (value || "12:00").split(":").map(Number);
    const hour = wheel(wheels, "Giờ", range(0, 23), h),
      minute = wheel(wheels, "Phút", range(0, 59), m);
    read = () => pad(hour.read()) + ":" + pad(minute.read());
  } else {
    const end = kind === "dob" ? today() : max;
    const [y, m, d] = (value || "1990-01-01").split("-").map(Number);
    const day = wheel(wheels, "Ngày", range(1, 31), d);
    const month = wheel(wheels, "Tháng", range(1, 12), m, refresh);
    const year = annual
      ? null
      : wheel(
          wheels,
          "Năm",
          range(isLunar ? 1899 : +min.slice(0, 4), +end.slice(0, 4)),
          y,
          refresh,
        );
    let size;
    if (leapBox) leapBox.onchange = refresh;
    function refresh() {
      const m = month.read(),
        y = year?.read();
      if (isLunar) {
        const available = leapMonth(y) === m;
        leapBox.parentElement.hidden = !available;
        if (!available) leapBox.checked = false;
      }
      const next = isLunar
        ? daysInMonth({ year: y, month: m, day: 1, leap: leapBox.checked })
        : wheelMonthLength(m, y, kind === "lunar");
      if (size !== next) {
        day.set(range(1, next), day.read());
        size = next;
      }
    }
    refresh();
    read = () => {
      refresh();
      const iso = [year?.read() ?? y, pad(month.read()), pad(day.read())].join(
        "-",
      );
      if (!annual && !isLunar && (iso < min || iso > end))
        throw Error("Chọn ngày sinh từ 01/01/1900 đến hôm nay.");
      return iso;
    };
  }
  header.querySelector("[data-done]").onclick = () => {
    try {
      done(read(), !!leapBox?.checked);
      dlg.close();
    } catch (e) {
      dlg.querySelector("[role=alert]").textContent = e.message;
    }
  };
  return dlg;
}
