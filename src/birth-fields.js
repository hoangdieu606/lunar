import { fmt } from "./month-view.js";
import { cities } from "./birth-sky.js";
import { sheet, openWheels } from "./pickers.js";
const fieldHint = (text) =>
  text ? ` <span class="fieldHint">(${text})</span>` : "";

export function birthFields(
  host,
  {
    mode,
    profile = {},
    relatives = [],
    selected = 0,
    draft: initial,
    changed = () => {},
  },
) {
  const sky = mode === "sky",
    personal = mode === "profile";
  const numbers = mode === "numbers";
  const row = (key, label, hint) =>
    `<div class="bioRow"><span id="${mode}-${key}-label">${label}${fieldHint(hint)}</span><button type="button" data-field="${key}" aria-labelledby="${mode}-${key}-label"><strong></strong><i>⌄</i></button></div>`;
  const profiles = [profile, ...relatives];
  const names = profiles.map((p, i) =>
    i ? p.name || "Hồ sơ " + i : "Hồ sơ của tôi",
  );
  const time = row("time", "Giờ sinh", personal && "Bản đồ sao");
  const city = row("city", "Nơi sinh", personal && "Tùy chọn");
  host.innerHTML = `${!personal && relatives.length ? '<div class="bioRow profilesList"><button type="button" data-field="profile" aria-haspopup="dialog"><strong></strong><i>⌄</i></button></div>' : ""}
 <label class="bioName">Họ và tên${fieldHint(personal && "dùng cho Thần số học")}<input name="fullName" maxlength="70" autocomplete="off" placeholder="${numbers ? "Ví dụ: Nguyễn Minh Anh" : "Nhập họ và tên"}" ${numbers ? "required" : ""}></label>
 ${row("dob", "Ngày sinh (Dương lịch)")}
 ${sky ? `<div class="birthPair">${time}${city}</div>` : personal ? time + city : ""}
 ${personal ? genderPicker() : ""}`;
  const input = host.querySelector("input");
  const draft = {};
  function paint() {
    const values = {
      profile: names[selected],
      dob: draft.dob
        ? fmt(draft.dob)
        : personal
          ? "Chọn ngày sinh"
          : "Chọn ngày / tháng / năm",
      time: draft.time || (sky ? "Chọn giờ sinh" : "Không rõ giờ"),
      city: draft.city || "Chọn nơi sinh",
    };
    for (const b of host.querySelectorAll("[data-field]")) {
      b.firstElementChild.textContent = values[b.dataset.field];
      if (b.dataset.field === "profile")
        b.setAttribute("aria-label", "Chọn hồ sơ, " + names[selected]);
      else b.classList.toggle("empty", !draft[b.dataset.field]);
    }
    for (const b of host.querySelectorAll("[data-gender]"))
      b.setAttribute("aria-pressed", draft.gender === b.dataset.gender);
    changed({ ...draft }, selected);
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
    changed({ ...draft }, selected);
  };
  host.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const { field, gender } = b.dataset;
    if (field === "profile" || field === "city") {
      const choosingProfile = field === "profile";
      const options = choosingProfile
        ? names
        : [...cities.map((c) => c[0]), sky ? "Nơi khác" : "Không chọn"];
      const dlg = sheet(
        host,
        choosingProfile ? "Chọn hồ sơ" : "Chọn nơi sinh",
        '<div class="cityOptions"></div>',
      );
      const list = dlg.querySelector(".cityOptions");
      options.forEach((name, i) => {
        const c = document.createElement("button");
        c.type = "button";
        c.textContent = name;
        const active = choosingProfile
          ? i === selected
          : (draft.city || "Không chọn") === name;
        c.setAttribute("aria-pressed", active);
        if (active)
          c.append(
            Object.assign(document.createElement("span"), { textContent: "✓" }),
          );
        c.onclick = () => {
          dlg.close();
          if (choosingProfile) {
            selected = i;
            fill(profiles[i]);
          } else {
            draft.city = name === "Không chọn" ? "" : name;
            paint();
          }
        };
        list.append(c);
      });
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
  fill(initial ?? profiles[selected]);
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
