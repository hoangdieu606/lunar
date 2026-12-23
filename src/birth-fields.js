import { fmt } from "./month-view.js";
import { cities } from "./birth-sky.js";
import { sheet, openWheels } from "./pickers.js";
const fieldHint = (text) =>
  text ? ` <span class="fieldHint">(${text})</span>` : "";

export function birthFields(
  host,
  { mode, profile = {}, relatives = [], changed = () => {} },
) {
  const sky = mode === "sky",
    personal = mode === "profile";
  const numbers = mode === "numbers";
  const row = (key, label, hint) =>
    `<div class="bioRow"><span id="${mode}-${key}-label">${label}${fieldHint(hint)}</span><button type="button" data-field="${key}" aria-labelledby="${mode}-${key}-label"><strong></strong><i>⌄</i></button></div>`;
  const profiles = [profile, ...relatives];
  host.innerHTML = `${!personal && relatives.length ? '<div class="profilesList"><select aria-label="Chọn hồ sơ"></select></div>' : ""}
 <label class="bioName">Họ và tên${fieldHint(personal ? "dùng cho Thần số học" : numbers ? "có dấu" : "")}<input name="fullName" maxlength="70" autocomplete="off" placeholder="${numbers ? "Ví dụ: Nguyễn Minh Anh" : "Nhập họ và tên"}" ${numbers ? "required" : ""}></label>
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
