import { today, min } from "./calendar.js";
import { fmt, convertDate } from "./month-view.js";
import { cities } from "./birth-sky.js";

const pad = (n) => String(n).padStart(2, "0");
export function sheet(host, title, content) {
  const dialog = document.createElement("dialog");
  dialog.className = "pickerSheet";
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
function wheel(container, label, options, value, change) {
  const col = document.createElement("div");
  col.innerHTML = `<b>${label}</b><div class="drum" role="spinbutton" tabindex="0" aria-label="${label}"></div>`;
  container.append(col);
  const reel = col.lastElementChild;
  let list = [],
    index;
  const height = () => reel.firstElementChild.offsetHeight;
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
      .map((v, i) => `<div data-at="${i}">${pad(v)}</div>`)
      .join("");
    reel.setAttribute("aria-valuemin", list[0]);
    reel.setAttribute("aria-valuemax", list.at(-1));
    index = undefined;
    choose(Math.min(list.length - 1, Math.max(0, n - list[0])), true);
  }
  set(options, value);
  reel.onscroll = () => choose(Math.round(reel.scrollTop / height()), false);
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

function openWheels(host, kind, value, done) {
  const time = kind === "time";
  const dlg = sheet(
    host,
    time ? "Chọn giờ sinh" : "Chọn ngày sinh",
    `<div class="wheelSet"></div>
 <div role="alert"></div>${value ? '<button class="clearChoice" type="button">' + (time ? "Không rõ giờ sinh" : "Xóa ngày sinh") + "</button>" : ""}`,
  );
  const header = dlg.querySelector(".sheetTitle");
  header.lastElementChild.outerHTML =
    '<button type="button" data-done>Xong</button>';
  const wheels = dlg.querySelector(".wheelSet");
  const clear = dlg.querySelector(".clearChoice");
  if (clear)
    clear.onclick = () => {
      done("");
      dlg.close();
    };
  let read;
  if (time) {
    const [h, m] = (value || "12:00").split(":").map(Number);
    const hour = wheel(wheels, "Giờ", range(0, 23), h),
      minute = wheel(wheels, "Phút", range(0, 59), m);
    read = () => [pad(hour.read()) + ":" + pad(minute.read())];
  } else {
    const [y, m, d] = (value || "1990-01-01").split("-").map(Number);
    const day = wheel(wheels, "Ngày", range(1, 31), d);
    const month = wheel(wheels, "Tháng", range(1, 12), m, refresh);
    const year = wheel(
      wheels,
      "Năm",
      range(1900, +today().slice(0, 4)),
      y,
      refresh,
    );
    let size;
    function refresh() {
      const y = year.read(),
        m = month.read();
      const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
      if (size !== n) {
        day.set(range(1, n), day.read());
        size = n;
      }
    }
    refresh();
    read = () => {
      refresh();
      const opts = { year: year.read(), month: month.read(), day: day.read() };
      const iso = convertDate(opts, false);
      if (iso < min || iso > today())
        throw Error("Chọn ngày sinh từ 01/01/1900 đến hôm nay.");
      return [[opts.year, pad(opts.month), pad(opts.day)].join("-")];
    };
  }
  header.querySelector("[data-done]").onclick = () => {
    try {
      done(...read());
      dlg.close();
    } catch (e) {
      dlg.querySelector("[role=alert]").textContent = e.message;
    }
  };
}

const fieldHint = (text) =>
  text ? ` <span class="fieldHint">(${text})</span>` : "";

export function birthFields(
  host,
  { mode, profile = {}, relatives = [], changed = () => {} },
) {
  const sky = mode === "sky",
    personal = mode === "profile";
  const row = (key, label, hint) =>
    `<div class="bioRow"><span id="${mode}-${key}-label">${label}${fieldHint(hint)}</span><button type="button" data-field="${key}" aria-labelledby="${mode}-${key}-label"><strong></strong><i>⌄</i></button></div>`;
  const profiles = [profile, ...relatives];
  host.innerHTML = `${!personal && relatives.length ? '<div class="profilesList"><select aria-label="Chọn hồ sơ"></select></div>' : ""}
 <label class="bioName">Họ và tên${fieldHint(personal && "dùng cho Thần số học")}<input name="fullName" maxlength="70" autocomplete="off" placeholder="Nhập họ và tên"></label>
 ${row("dob", "Ngày sinh (Dương lịch)")}
 ${personal || sky ? row("time", "Giờ sinh", personal && "Bản đồ sao") : ""}
 ${personal || sky ? row("city", "Nơi sinh", personal && "Tùy chọn") : ""}
 ${personal ? genderPicker() : ""}`;
  const input = host.querySelector("input");
  const draft = {};
  function paint() {
    const values = {
      dob: draft.dob ? fmt(draft.dob) : "Chọn ngày / tháng / năm",
      time: draft.time || "Không rõ giờ sinh",
      city: draft.city || "Chọn nơi sinh",
    };
    for (const b of host.querySelectorAll("[data-field]")) {
      b.firstElementChild.textContent = values[b.dataset.field];
      b.classList.toggle("empty", !draft[b.dataset.field]);
    }
    for (const b of host.querySelectorAll("[data-gender]"))
      b.setAttribute("aria-pressed", draft.gender === b.dataset.gender);
    changed({ ...draft });
  }
  function fill(p) {
    Object.assign(draft, {
      name: p.name || "",
      dob: p.dob || "",
      time: p.time || "",
      city: p.city || "",
      gender: p.gender || "",
    });
    input.value = draft.name;
    paint();
  }
  input.oninput = () => {
    draft.name = input.value.trim();
    changed({ ...draft });
  };
  const select = host.querySelector("select");
  if (select) {
    profiles.forEach((p, i) =>
      select.add(new Option(i ? p.name : "Hồ sơ của tôi", i)),
    );
    select.onchange = () => fill(profiles[select.value]);
  }
  host.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { field, gender } = b.dataset;
    if (field === "city") {
      const dlg = sheet(
        host,
        "Chọn nơi sinh",
        '<div class="cityOptions"></div>',
      );
      for (const name of [
        ...cities.map((c) => c[0]),
        sky ? "Nơi khác" : "Không chọn",
      ]) {
        const c = document.createElement("button");
        c.type = "button";
        c.textContent = name;
        c.setAttribute("aria-pressed", draft.city === name);
        c.onclick = () => {
          draft.city = name === "Không chọn" ? "" : name;
          dlg.close();
          paint();
        };
        dlg.querySelector(".cityOptions").append(c);
      }
    } else if (field)
      openWheels(host, field, draft[field], (v) => {
        draft[field] = v;
        paint();
      });
    else if (gender != null) {
      draft.gender = gender;
      paint();
    }
  };
  fill(profile);
  return () => {
    const { dob, name, time, gender, city } = draft;
    if (!personal) {
      if (!dob) throw Error("Chọn ngày sinh.");
      if (sky && !time) throw Error("Chọn giờ sinh.");
      if (sky && !city) throw Error("Chọn nơi sinh.");
    }
    return { dob, name, time, gender, city };
  };
}

export function genderPicker(optional = true) {
  const opts = [
    ["male", "Nam"],
    ["female", "Nữ"],
  ];
  if (optional) opts.unshift(["", "Không chọn"]);
  return `<div class="bioRow"><span id="gender-label">Giới tính${fieldHint(optional && "Tùy chọn")}</span><div class="pills" role="group" aria-labelledby="gender-label">${opts.map(([value, label]) => `<button type="button" data-gender="${value}">${label}</button>`).join("")}</div></div>`;
}
