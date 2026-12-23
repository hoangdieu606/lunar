import { birthFields } from "./birth-fields.js";
import { sheet } from "./pickers.js";
import { profileSigns, numerology } from "./profiles.js";
import { clearDaily } from "./destiny.js";
import { today, lunar } from "./calendar.js";
import { fmt, lunarText } from "./month-view.js";
import { articles } from "./sign-articles.js";
import { sources } from "./almanac.js";

export function showProfile(view, data, save) {
  view.innerHTML = `<div class="pageStack">
 <form class="bioForm surface" id="ownProfile">
   <div class="userBanner"><span class="avatar"></span><div><h2></h2><small></small></div></div>
   <div class="fields"></div>
   <button class="action">Lưu hồ sơ cá nhân</button>
 </form>
 <div class="facts"></div>
 <div class="surface"><div class="row"><h3>Danh sách tra hộ</h3><button class="textAction" id="addRelative">＋ Thêm</button></div><div class="relatives"></div></div>
 <button class="textAction" id="clearDaily">Xóa bộ nhớ đệm tử vi</button>${sources}</div>`;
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
      form.querySelector(".action").textContent = "Lưu hồ sơ cá nhân";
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
  form.onsubmit = (e) => {
    e.preventDefault();
    const { name, dob, gender, time, city } = read();
    if (dob || data.profile?.dob)
      data.year = dob ? String(lunar(dob).year) : "";
    data.profile = { name, dob, gender, time, city };
    if (save()) form.querySelector(".action").textContent = "Đã lưu hồ sơ";
  };
  const relatives = (data.relatives ??= []);
  function renderRelatives() {
    const list = q(".relatives");
    list.replaceChildren();
    relatives.forEach((rel, i) => {
      const row = document.createElement("div");
      row.className = "row";
      row.innerHTML =
        '<div><b></b><small></small></div><button class="red">Xóa</button>';
      row.querySelector("b").textContent = rel.name;
      row.querySelector("small").textContent =
        fmt(rel.dob) + " · " + lunar(rel.dob).getYearName();
      row.querySelector("button").onclick = () => {
        relatives.splice(i, 1);
        save();
        renderRelatives();
      };
      list.append(row);
    });
  }
  renderRelatives();
  q("#addRelative").onclick = () => {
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
        relatives.push({ name, dob });
        save();
        renderRelatives();
        dlg.close();
      } catch (err) {
        dlg.querySelector("[role=alert]").textContent = err.message;
      }
    };
  };
  q("#clearDaily").onclick = (e) => {
    clearDaily();
    e.currentTarget.textContent = "Đã xóa bộ nhớ đệm tử vi";
  };
}
