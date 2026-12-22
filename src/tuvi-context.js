import { elementOf } from "./star-elements.js";
import { advice, palaceText, pairText, traits } from "./palace-text.js";
import { glossary } from "./stars.js";
import { themes } from "./tuvi-themes.js";

export const major = (p) => p.stars.filter((s) => s.kind === "major");
export const other = (c, p, offset) => c.palaces[(p.index + offset) % 12];
export const color = (name) =>
  `<b data-element="${elementOf(name)}">${name}</b>`;

export function principal(c, p) {
  const own = major(p);
  const source = own.length ? p : other(c, p, 6);
  const stars = own.length ? own : major(source);
  const names = stars.map((s) => s.name);
  const pair =
    pairText[names.join(" + ")] ||
    pairText[names.slice().reverse().join(" + ")];
  return {
    source,
    stars,
    pair,
    title: stars
      .map((s) => color(s.name) + " (" + s.brightness + ")")
      .join(" · "),
    text: names.map((name) => palaceText[p.name][name]).join(" "),
  };
}

// Read an axis as two perspectives. These are editorial groupings, independent
// of the school's named patterns. Never give a second vote to a borrowed star.
const modes = [
  ["Tử Vi", "Liêm Trinh", "Thái Dương"],
  ["Thiên Cơ", "Cự Môn", "Thái Âm"],
  ["Vũ Khúc", "Thiên Phủ"],
  ["Thiên Đồng", "Thiên Tướng", "Thiên Lương"],
  ["Thất Sát", "Phá Quân", "Tham Lang"],
];
const mode = (s) => modes.findIndex((row) => row.includes(s.name));
const bridges = {
  "00": "Cả hai phía cùng nhấn vào vai trò đứng ra chịu trách nhiệm. Hãy dành chỗ cho người khác lên tiếng trước khi quyết thay họ.",
  "01": "Một bên cần chốt hướng đi, bên kia còn cần thời gian xem xét. Có thể hẹn trước hạn góp ý để đủ thông tin mà vẫn quyết được việc.",
  "02": "Quyền quyết định cần đi cùng hiểu biết về nguồn lực. Trước khi nhận thêm trách nhiệm, hãy xác định phần thời gian và công sức thật sự có thể dành ra.",
  "03": "Giữ nguyên tắc đôi khi khiến bạn khó chiều lòng người cần giúp. Có thể giữ nguyên tiêu chí và điều chỉnh cách hỗ trợ từng người.",
  "04": "Động lực đổi mới cần một ranh giới. Thử chỉ rõ phần nào được thay đổi tự do và phần nào cần được đồng thuận.",
  11: "Hai phía đều khuyến khích cân nhắc kỹ. Việc tìm thêm thông tin chỉ thực sự hữu ích khi bạn biết câu trả lời nào sẽ làm mình đổi ý.",
  12: "Có thể kiểm tra một suy đoán bằng việc theo dõi một kết quả cụ thể, thay vì dành hết sức cho khâu phân tích.",
  13: "Khả năng hiểu điều người khác cần có thể đi trước lời họ nói. Hãy hỏi lại trước khi coi cảm nhận của mình là sự đồng ý.",
  14: "Một bên muốn tìm hiểu kỹ, bên kia muốn bắt tay ngay. Thử một bước có thể quay lại để thu được thông tin còn thiếu.",
  22: "Hai phía đều coi trọng tính ổn định. Nên định kỳ xem lại thứ đang được giữ gìn còn hữu ích đến đâu.",
  23: "Nhu cầu giúp người khác có thể vượt phần mình có. Xác định trước mức có thể chia sẻ để sự hỗ trợ được lâu dài.",
  24: "Một bên thích giữ nền tảng, bên kia muốn thử hướng khác. Hãy bảo toàn phần cần cho sinh hoạt thường ngày trước khi thử nghiệm.",
  33: "Cả hai phía đều coi trọng sự hòa thuận. Nếu ai cũng nhường, có thể cần hỏi riêng từng người về điều họ thực sự muốn.",
  34: "Muốn thay đổi nhanh nhưng cũng muốn giữ hòa khí dễ khiến ý định bị nói quá nhẹ. Nên nói rõ lý do đổi và để người liên quan cùng chọn cách thực hiện.",
  44: "Hai phía đều khuyến khích thử điều mới. Chỉ thay một yếu tố mỗi lần để còn biết điều gì thực sự tạo ra khác biệt.",
};
export function bridge(a, b) {
  return bridges[[mode(a), mode(b)].sort().join("")];
}

const localPriority =
  "Thiên Mã|Đà La|Kình Dương|Địa Không|Địa Kiếp|Hỏa Tinh|Linh Tinh|Lộc Tồn|Thiên Khôi|Thiên Việt|Tả Phù|Hữu Bật|Văn Xương|Văn Khúc|Thiên Hình|Thiên Giải|Giải Thần|Đại Hao|Tiểu Hao|Thiên Không|Hồng Loan|Đào Hoa|Thiên Hỷ|Quốc Ấn".split(
    "|",
  );
function localFocus(p) {
  const minor = p.stars.filter(
    (s) => s.kind !== "major" && s.kind !== "growth",
  );
  return (
    minor.find((s) => s.transformation) ||
    localPriority.map((n) => minor.find((s) => s.name === n)).find(Boolean) ||
    minor[0]
  );
}

export function practice(p) {
  const s = localFocus(p);
  if (!s) return advice[p.name];
  const theme = themes.get(s.name);
  return `<b>${s.name} · ${theme.label}.</b> ${theme.byHouse[p.name]}`;
}

// The two stars have to be physically here. A transformation belongs only to
// the star carrying it, even in a palace without any major star.
export function synthesis(c, p) {
  const { source, stars } = principal(c, p);
  const start = source === p ? "tại " + p.name : "tham khảo từ " + source.name;
  const names = new Set(
    p.stars.flatMap((s) => [s.name, s.transformation]).filter(Boolean),
  );
  const has = (...keys) => keys.filter((x) => names.has(x));
  const helpers = has(
    "Tả Phù",
    "Hữu Bật",
    "Thiên Khôi",
    "Thiên Việt",
    "Thiên Giải",
    "Giải Thần",
    "Ân Quang",
    "Thiên Quý",
    "Thiên Đức",
    "Nguyệt Đức",
  );
  const impediments = has(
    "Địa Không",
    "Địa Kiếp",
    "Đà La",
    "Kình Dương",
    "Hỏa Tinh",
    "Linh Tinh",
    "Thiên Không",
  );
  const gains = has("Hóa Lộc", "Lộc Tồn");
  const losses = has("Đại Hao", "Tiểu Hao", "Địa Không", "Địa Kiếp");
  const motion = has("Thiên Mã", "Phá Quân", "Thất Sát");
  const blocks = [
    ...has("Đà La"),
    ...[p.tuan && "Tuần", p.triet && "Triệt"].filter(Boolean),
  ];
  const words = has("Cự Môn", "Văn Xương", "Văn Khúc", "Thái Tuế");
  const shifts = has("Hóa Lộc", "Hóa Quyền", "Hóa Khoa");
  const join = (a) => a.slice(0, 2).join(" và ");
  if (shifts.length && names.has("Hóa Kỵ"))
    return `${join(shifts)} và Hóa Kỵ cùng ở ${p.name}. Đọc riêng điều đang thuận lợi và điều chưa được nói rõ. Một cam kết hấp dẫn vẫn cần các bên thống nhất quyền lợi và trách nhiệm.`;
  if (motion.length && blocks.length)
    return `${join(motion)} gợi nhu cầu chuyển hướng, còn ${join(blocks)} gợi lực cản tại ${p.name}. Câu hỏi đáng xét là điều gì đang làm chậm bước đi. Nếu còn thiếu một điều kiện cụ thể, chỉ đổi môi trường có thể khiến vướng mắc cũ lặp lại.`;
  if (gains.length && losses.length)
    return `${join(gains)} gợi cơ hội tích lũy nhưng ${join(losses)} nhắc đến phần có thể hao hụt. Tại ${p.name}, nên tính cả chi phí duy trì cơ hội, kể cả thời gian và công sức khó thấy lúc đầu.`;
  if (words.length && names.has("Hóa Kỵ"))
    return `${join(words)} nhấn vào việc diễn đạt. Hóa Kỵ tại ${p.name} đặt trọng tâm vào chỗ dễ bị hiểu khác ý. Thử yêu cầu mỗi bên nói lại điều đã thống nhất theo cách riêng.`;
  if (helpers.length && impediments.length)
    return `${join(impediments)} gợi trở ngại ở ${p.name}. ${join(helpers)} gợi một cách xử lý qua người hỗ trợ. Sự giúp đỡ có ích nhất khi bạn chỉ ra được chính xác mình đang vướng ở bước nào.`;
  const first = stars[0];
  const risk = stars.find((s) => s.brightness === "Hãm");
  if (risk && (shifts.length || helpers.length))
    return `${risk.name} hãm (${start}) nhắc tới xu hướng ${traits[risk.name][1]}. ${join([...shifts, ...helpers])} tại ${p.name} là điểm có thể tận dụng, với điều kiện bạn nhận ra xu hướng ấy trước khi quyết định.`;
  if (stars.length === 2)
    return `Khi đọc ${first.name} cùng ${stars[1].name} (${start}), có thể xét hai nhu cầu song song. ${bridge(first, stars[1])}`;
  const focus = localFocus(p);
  if (!focus) return advice[p.name];
  return `Với ${first.name} (${start}), điểm có thể rèn là ${traits[first.name][0]}. ${focus.name} ngay tại ${p.name} gợi thêm ${glossary[focus.name]}. Hãy đối chiếu cả hai với việc bạn từng làm trong hoàn cảnh tương tự.`;
}

export function starContext(c, p, s) {
  const { stars, source, pair } = principal(c, p);
  if (s.kind === "major") {
    const [skill, risk] = traits[s.name];
    return `<h3>Khi ở cung ${p.name}</h3><p>${palaceText[p.name][s.name]}</p>
      ${pair ? `<p><b>${stars.map((x) => x.name).join(" và ")} đồng cung.</b> ${pair}</p>` : ""}
      <p>${s.brightness === "Hãm" ? `Ở thế hãm, chú ý xu hướng ${risk}. Khả năng ${skill} cần có điều kiện để phát huy.` : `Điểm có thể phát huy là ${skill}. Khi quá đà, hãy để ý xu hướng ${risk}.`}</p>`;
  }
  const theme = themes.get(s.name);
  const label = source === p ? "đồng cung" : "tham khảo từ cung " + source.name;
  return `<h3>${theme.label} · ${p.name}</h3><p>${theme.byHouse[p.name]}</p>
    <p>Đọc cùng ${stars.map((x) => x.name).join(", ")} (${label}), có thể liên hệ với khả năng ${traits[stars[0].name][0]}.</p>`;
}

export function connections(c, p) {
  const center = major(p);
  const otherPalaces = [4, 8, 6].map((n) => other(c, p, n));
  return otherPalaces
    .map((q, i) => {
      const side = major(q);
      const label = i === 2 ? "Xung chiếu" : "Tam hợp";
      const extra = q.stars
        .filter((s) => s.transformation)
        .map(
          (s) =>
            `${s.name} mang ${s.transformation} ở ${q.name}. ${palaceText[q.name][s.transformation]}`,
        );
      const from = side.length
        ? side.map((s) => s.name).join(", ")
        : "Vô chính diệu";
      const explanation = !side.length
        ? practice(q)
        : !center.length && i === 2
          ? `Chính tinh của ${q.name} đã được tham khảo ở đầu bài. Phần này chỉ đối chiếu vai trò của chúng tại cung gốc. ${palaceText[q.name][side[0].name]}`
          : `${palaceText[q.name][side[0].name]}`;
      return `<div class="finding"><h4>${label} · ${q.name} tại ${q.branch}</h4>
      <div class="evidence">${from}${q.isBody ? " · Thân cư " + q.name : ""}</div><p>${explanation}</p>
      ${i === 2 && center.length && side.length ? `<p><b>${center[0].name} đối ${side[0].name}.</b> ${bridge(center[0], side[0])}</p>` : ""}
      ${extra.map((t) => `<p>${t}</p>`).join("")}</div>`;
    })
    .join("");
}
