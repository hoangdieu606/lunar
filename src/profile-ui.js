import { birthFields } from "./birth-fields.js";
import { sheet } from "./pickers.js";
import { profileSigns, numerology } from "./profiles.js";
import { clearDaily } from "./destiny.js";
import { today, lunar } from "./calendar.js";
import { fmt, lunarText } from "./month-view.js";
import { articles } from "./sign-articles.js";
import { profileActions, bindSupport, profileSheet } from "./support.js";

export function showProfile(view, data, save) {
  view.innerHTML = `<div class="pageStack">
 <form class="bioForm surface" id="ownProfile">
   <div class="userBanner">
     <span class="avatar"></span>
     <div><h2></h2><small></small></div>
     <button type="button" id="editProfile" aria-label="Chỉnh sửa hồ sơ" aria-controls="profileFields" hidden>
       <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
         <path d="M15 5l4 4M4 20l4.5-1 12-12a2.83 2.83 0 0 0-4-4l-12 12z"/>
       </svg>
     </button>
   </div>
   <div id="profileFields" class="fields"></div>
   <button class="action">Lưu hồ sơ cá nhân</button>
 </form>
 <div class="facts"></div>
 ${profileActions()}
 <button class="textAction" id="clearDaily">Xóa bộ nhớ đệm tử vi</button></div>`;
  const q = (s) => view.querySelector(s);
  const form = q("#ownProfile");
  const read = birthFields(q(".fields"), {
    profile: data.profile,
    mode: "profile",
    changed: (d) => {
      q(".avatar").textContent =
        d.name?.split(/\s+/).at(-1)?.[0]?.toUpperCase() || "?";
      q("h2").textContent = d.name || "Chưa nhập tên";
      const sub = q(".userBanner small");
      const facts = q(".facts");
      facts.hidden = !d.dob;
      sub.textContent = d.dob ? "" : "Hồ sơ của tôi";
      if (!d.dob) return;
      const l = lunar(d.dob),
        year = l.getYearName();
      const { east, west } = profileSigns(d.dob);
      const a = articles.east[east],
        z = articles.west[west];
      sub.textContent = fmt(d.dob) + " · " + year;
      const lp = numerology(d.dob, "", +today().slice(0, 4))[0].value;
      facts.innerHTML = [
        ["Cung hoàng đạo", z.name_vi, "Nguyên tố " + z.element],
        ["Con giáp", "Tuổi " + a.name_vi, a.animal_vi + " · " + year],
        ["Âm lịch năm sinh", lunarText(l), l.leap ? "Tháng nhuận" : year],
        ["Số chủ đạo", "Số " + lp, "Thần số học"],
      ]
        .map(
          ([title, value, sub]) =>
            `<div class="surface"><small>${title}</small><strong>${value}</strong>${sub}</div>`,
        )
        .join("");
    },
  });
  const edit = q("#editProfile");
  function editing(active) {
    q("#profileFields").hidden = form.querySelector(".action").hidden = !active;
    edit.hidden = active;
  }
  editing(!data.profile);
  edit.onclick = () => editing(true);
  form.onsubmit = (e) => {
    e.preventDefault();
    const { name, dob, gender, time, city } = read();
    const previous = { profile: data.profile, year: data.year };
    if (dob || data.profile?.dob)
      data.year = dob ? String(lunar(dob).year) : "";
    data.profile = { name, dob, gender, time, city };
    if (save()) {
      editing(false);
      view.scrollTop = 0;
      edit.focus({ preventScroll: true });
    } else Object.assign(data, previous);
  };
  bindSupport(view);
  data.relatives ??= [];
  const count = q("#relativeCount");
  count.textContent = data.relatives.length + " hồ sơ";
  q("#openRelatives").onclick = () => showRelatives(view, data, save, count);
  q("#clearDaily").onclick = (e) => {
    clearDaily();
    e.currentTarget.textContent = "Đã xóa bộ nhớ đệm tử vi";
  };
}

function showRelatives(view, data, save, count) {
  const panel = profileSheet(
    view,
    "Danh sách tra hộ",
    `<div class="relatives"></div>
       <button class="action" id="addRelative">＋ Thêm hồ sơ</button>`,
  );
  const list = panel.querySelector(".relatives");
  function update(next) {
    const previous = data.relatives;
    data.relatives = next;
    if (!save()) {
      data.relatives = previous;
      return false;
    }
    count.textContent = next.length + " hồ sơ";
    renderRelatives();
    return true;
  }
  function renderRelatives() {
    const { relatives } = data;
    list.textContent = relatives.length ? "" : "Chưa có hồ sơ tra hộ.";

    relatives.forEach((rel, i) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML =
        '<div><b></b><small></small></div><button class="red">Xóa</button>';
      row.querySelector("b").textContent = rel.name;
      row.querySelector("small").textContent =
        fmt(rel.dob) + " · " + lunar(rel.dob).getYearName();
      const remove = row.querySelector("button");
      remove.setAttribute("aria-label", "Xóa hồ sơ " + rel.name);
      remove.onclick = () => {
        const confirm = sheet(
          view,
          "Xóa hồ sơ tra hộ?",
          '<p></p><button class="red">Xóa hồ sơ</button>',
        );
        confirm.querySelector("p").textContent =
          rel.name + " · " + fmt(rel.dob);
        confirm.querySelector(".red").onclick = () => {
          if (update(relatives.filter((_, j) => j !== i))) confirm.close();
        };
      };
      list.append(row);
    });
  }
  renderRelatives();
  panel.querySelector("#addRelative").onclick = () => {
    const dlg = sheet(
      view,
      "Thêm hồ sơ tra hộ",
      '<form class="bioForm"><div class="fields"></div><div role="alert"></div><button class="action">Lưu hồ sơ</button></form>',
    );
    const readRelative = birthFields(dlg.querySelector(".fields"), {
      mode: "relative",
    });
    dlg.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      try {
        const { name, dob } = readRelative();
        if (!name) throw Error("Nhập tên để nhận biết hồ sơ.");
        if (update([...data.relatives, { name, dob }])) {
          dlg.close();
          list.scrollTop = list.scrollHeight;
        }
      } catch (err) {
        dlg.querySelector("[role=alert]").textContent = err.message;
      }
    };
  };
}
