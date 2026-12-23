import {
  dayActivities,
  dayMansion,
  daySpirits,
  dayTaboos,
} from "@pockrew/vannien/almanac";
import { branches, jobs } from "./calendar.js";
import { assess } from "./house.js";
const activity = {
  "Làm nhà, động thổ": "動土",
  "Cưới hỏi": "嫁娶",
  "Khai trương": "開市",
  "Mua xe": "立券交易",
  "Nhập trạch": "移徙",
  "Xuất hành": "出行",
  "Ký hợp đồng": "立券交易",
  "Mở hàng": "開市",
};
const sat = [5, 0, 7, 3, 8, 10, 11, 1, 6, 2, 9, 4],
  tho = [4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 7];
export const chi = (y) => (+y + 8) % 12;
export function relation(a, b) {
  if (a === b) return "Đồng chi";
  if (Math.abs(a - b) === 6) return "Lục xung";
  if ((a + b) % 12 === 1) return "Lục hợp";
  if (a % 4 === b % 4) return "Tam hợp";
  if (a % 3 === b % 3) return "Cùng nhóm tứ hành xung, không xung trực tiếp";
  return "Không thuộc nhóm hợp hoặc xung đang xét";
}
export function rules(i) {
  const { s, l } = i,
    branch = (i.conflict + 6) % 12;
  const taboos = dayTaboos(s);
  const tests = [
    ["Tam Nương", taboos.includes("Tam nương"), "ngày 3, 7, 13, 18, 22, 27 âm"],
    ["Nguyệt Kỵ", taboos.includes("Nguyệt kỵ"), "ngày 5, 14, 23 âm"],
    [
      "Dương Công Kỵ Nhật",
      taboos.includes("Dương Công kỵ"),
      "ngày " +
        [
          "13",
          "11",
          "9",
          "7",
          "5",
          "3",
          "8 và 29",
          "27",
          "25",
          "23",
          "21",
          "19",
        ][l.month - 1] +
        " tháng " +
        l.month +
        " âm",
    ],
    ...[
      [sat, "Sát Chủ"],
      [tho, "Thọ Tử"],
    ].map(([table, name]) => [
      name,
      branch === table[l.month - 1],
      `tháng ${l.month} âm kỵ ngày ${branches[table[l.month - 1]]}`,
    ]),
  ];
  return {
    i,
    branch,
    tests,
    mansion: dayMansion(s),
    spirits: daySpirits(s),
    notes: dayActivities(s).notes,
  };
}
export function judge(r, job, year, partner) {
  const { i, branch, tests, notes, mansion } = r;
  const no = [],
    yes = [],
    other = [];
  (i.good ? yes : no).push(i.god + (i.good ? " hoàng đạo" : " hắc đạo"));
  const ok = jobs[job].includes(i.officer);
  (ok ? yes : no).push(
    "Trực " +
      i.officer +
      (ok ? " thuộc" : " ngoài") +
      " nhóm " +
      jobs[job].join(", "),
  );
  for (const [name, bad, why] of tests)
    if (bad) no.push(name + " (" + why + ")");
  const n = notes.find((t) => t.han === activity[job]);
  const names = (arr) => arr.map((t) => t.name).join(", ");
  (n.avoid ? no : n.suitable ? yes : other).push(
    "Hiệp Kỷ · " +
      n.name +
      " — " +
      (n.avoid ? "kiêng" : n.suitable ? "nên" : "trung tính") +
      (n.favour.length ? " · sao thuận " + names(n.favour) : "") +
      (n.oppose.length ? " · sao nghịch " + names(n.oppose) : ""),
  );
  other.push(
    "Tú " +
      mansion.fullName +
      " (" +
      (mansion.lucky ? "cát" : "hung") +
      ", tham khảo)",
  );
  const wedding = job === "Cưới hỏi";
  for (const y of wedding ? [year, partner] : [year]) {
    if (!y) continue;
    const rel = relation(chi(y), branch);
    if (+y > i.l.year) no.push("Năm sinh " + y + " sau năm đang xét");
    else
      (rel === "Lục xung" ? no : rel.endsWith("hợp") ? yes : other).push(
        y +
          " tuổi " +
          branches[chi(y)] +
          " với ngày " +
          branches[branch] +
          " · " +
          rel,
      );
  }
  if (wedding && partner && year)
    other.push("Hai tuổi · " + relation(chi(year), chi(partner)));
  if (wedding && partner && partner <= i.l.year) {
    const age = i.l.year - partner + 1,
      bad = [1, 3, 6, 8].includes(age % 9);
    (bad ? no : yes).push(
      "Cô dâu " +
        age +
        " tuổi mụ, chia 9 dư " +
        (age % 9) +
        (bad ? " · phạm" : " · không phạm") +
        " Kim Lâu",
    );
  }
  if (job === "Làm nhà, động thổ" && year) {
    const a = assess(+year, i.l.year);
    if (!a) no.push("Chưa tính được tuổi làm nhà");
    else if (a.failed.length)
      no.push("Năm " + i.l.year + " phạm " + a.failed.join(", "));
    else yes.push("Không phạm ba hạn làm nhà năm " + i.l.year);
  }
  if (!year || (wedding && !partner)) other.push("Chưa xét đủ tuổi cá nhân");
  return { no, yes, other, pass: no.length === 0 };
}
// Only recommend a searchable activity if it passes the same checks as the finder without ages.
export function dayAdvice(r) {
  const suitable = [],
    avoid = [];
  const common = [
    "Cúng tế",
    "Xuất hành",
    "Khai trương",
    "Cưới gả",
    "Động thổ",
    "Chuyển nhà",
    "Ký kết, giao dịch",
    "Nhập học",
    "Họp mặt thân hữu",
    "Quét dọn nhà",
    "Trồng trọt",
    "Kê giường",
    "Cắt tóc",
    "Nhậm chức",
    "Nạp tài",
    "May mặc",
    "Chăn nuôi",
    "Chặt cây",
  ];
  for (const name of common) {
    const note = r.notes.find((n) => n.name === name);
    if (!note) continue;
    if (note.avoid) {
      if (avoid.length < 3) avoid.push(name);
    } else if (note.suitable && suitable.length < 3) {
      const related = Object.keys(activity).filter(
        (j) => activity[j] === note.han,
      );
      if (related.every((job) => judge(r, job).pass)) suitable.push(name);
    }
    if (avoid.length === 3 && suitable.length === 3) break;
  }
  return { suitable, avoid };
}
export function reasons({ no, yes, other }) {
  return [
    [no, "Điểm loại", "red"],
    [yes, "Điểm thuận", ""],
    [other, "Tham khảo", ""],
  ]
    .map(([items, title, cls]) =>
      items.length
        ? `<b class="${cls}">${title}</b><ul>${items.map((x) => "<li>" + x + "</li>").join("")}</ul>`
        : "",
    )
    .join("");
}
export const sources = `<details class="sources"><summary>Nguồn và cách đánh giá</summary>
<p>Vạn Niên 0.2.0 · Bảng thiên văn UTC+7 cho cả giai đoạn, có thể khác lịch lịch sử trước 1968. Hoàng đạo và trực theo tháng tiết khí. Nhị thập bát tú theo chu kỳ 28 ngày.</p>
<p>Sao và việc theo cách thư viện diễn giải Hiệp Kỷ Biện Phương Thư, quyển 10–11. Mua xe và ký hợp đồng xét như giao dịch, mở hàng như khai trương, nhập trạch như chuyển nhà, làm nhà xét động thổ.</p>
<p>Nên làm và Nên tránh tóm tắt tối đa ba việc thường gặp mỗi nhóm theo Hiệp Kỷ. Việc được gợi ý có trong bộ lọc phải qua cả tiêu chí tìm ngày trước khi xét tuổi.</p>
<p>Bảng ngày kỵ VN v1 · Sát Chủ và Thọ Tử theo chi ngày, tháng nhuận dùng cùng số tháng. Có dị bản. Dương Công theo Vạn Niên 0.2.0, tháng 7 dùng ngày 8 và 29. Thọ Tử được nâng từ cảnh báo lên điểm loại theo lựa chọn của ứng dụng.</p>
<p>Quy ước riêng của Lịch Việt yêu cầu hoàng đạo, đúng nhóm trực của việc, không phạm 5 nhóm ngày kỵ, không bị Hiệp Kỷ xếp kiêng và không xung trực tiếp với tuổi đã nhập. Một điểm loại là đủ. Tú và quan hệ giữa hai người chỉ để tham khảo.</p>
<p>Kim Lâu xét tuổi mụ của cô dâu khi cưới. Làm nhà xét thêm sáu cung Hoang Ốc (đếm từ mốc chục, không rút gọn tổng chữ số) và Tam Tai. Các quy tắc dân gian không dự báo kết quả thực tế.</p></details>`;
// Two transcribed name lists from the daily entries cited in README. Keep disagreements visible.
const ngocExamples = {
  "2026-02-17": [
    "Thiên Đức Hợp, Thiên Hỷ, Thiên Quan, Nguyệt Không, Tam Hợp, Hoàng Ân, Tư Mệnh",
    "Thụ Tử, Nguyệt Yếm Đại Hoạ, Cô Thần, Âm Thác, Quỷ Khốc",
  ],
  "2026-02-18": [
    "Thánh Tâm, Ngũ Phú, U Vi Tinh, Lục Hợp, Mẫu Thương",
    "Kiếp Sát, Địa Phá, Hà Khôi Cẩu Giảo, Câu Trận, Thổ Cẩm",
  ],
};
export function dayPanel(r) {
  const { i, tests, spirits, mansion } = r;
  const names = (arr) => arr.map((t) => t.name).join(", ") || "Không có";
  const example = ngocExamples[i.s];
  const flags = tests.filter(([, bad]) => bad).map(([name]) => name);
  return `<div class="star-row"><span>Sao trực</span><strong>${mansion.fullName} (${mansion.lucky ? "Cát" : "Hung"})</strong></div>
<div class="star-row"><span>Sao tốt</span><strong class="positive">${names(spirits.lucky)}</strong></div>
<div class="star-row"><span>Sao xấu</span><strong class="red">${names(spirits.unlucky)}</strong></div>
<div class="star-row"><span>Ngày kỵ</span><strong>${flags.length ? flags.join(", ") : "Không phạm ngày kỵ"}</strong></div>
<details><summary>Ngày kỵ · ${i.l.day}/${i.l.month}${i.l.leap ? " nhuận" : ""} âm</summary>
${tests.map(([name, bad, why]) => `<p><b class="${bad ? "red" : ""}">${bad ? "Phạm" : "Không phạm"} ${name}</b><br>${why}</p>`).join("")}</details>
<details><summary>Ngọc Hạp · Bảng rút gọn</summary>${variant(r)}${example ? `<b>Đối chiếu với XemLichAm</b><p>Sao tốt · ${example[0]}</p><p>Sao xấu · ${example[1]}</p>` : ""}
<p>Hệ này có thể khác Hiệp Kỷ. App dùng Hiệp Kỷ để lọc việc, không cộng điểm từ bảng đối chiếu. 2 ngày 17–18/2/2026 có bản đối chiếu ngoại tuyến.</p></details>

`;
}

// Offset of the day's branch relative to the first branch of each month.
export function ngocHap(month, branch) {
  const delta = (branch - month + 13) % 12;
  const positive = {
    2: "Thiên Đức",
    4: "Tư Mệnh",
    5: "Nguyệt Đức",
    8: "Thiên Mã · xuất hành",
    10: "Lộc Khố · tài lộc",
  };
  const negative = {
    1: "Cô Thần · cưới hỏi",
    3: "Tiểu Hao · chi tiêu",
    6: "Thiên Cương · việc lớn",
    7: "Địa Tặc · động thổ",
    9: "Quả Tú · hỷ sự",
  };
  const good = positive[delta] ? [positive[delta]] : [];
  if (branch === (2 * month - 1) % 12) good.push("Thiên Hỷ");
  return { good, bad: negative[delta] ? [negative[delta]] : [] };
}
function variant(r) {
  const { i, branch } = r,
    { good, bad } = ngocHap(i.l.month, branch);
  return `<p>Tháng ${i.l.month}${i.l.leap ? " nhuận" : ""} âm · ngày ${branches[branch]}</p>
<p><b>Sao tốt</b> · ${good.join(", ") || "Không có sao khớp bảng"}</p>
<p><b>Sao xấu</b> · ${bad.join(", ") || "Không có sao khớp bảng"}</p>
<p>Tra theo tháng âm và chi ngày trong bảng rút gọn Lịch Việt Nam. Chỉ xét 11 sao có điều kiện cụ thể. Không tự gán sao khi bảng trống. Đây là một dị bản, không dùng để loại ngày.</p>`;
}
