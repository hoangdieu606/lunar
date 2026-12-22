import { decadeLuck } from "@nhatnguyet/tu-vi";
import { elementSource, khoaNote } from "./star-elements.js";
import { glossary } from "./stars.js";
import { palaceText, bodyText, traits, changeNuance } from "./palace-text.js";

import {
  major,
  other,
  principal,
  color,
  bridge,
  connections,
  synthesis,
  practice,
} from "./tuvi-context.js";
import {
  patternSection,
  classicSource,
  librarySource,
} from "./tuvi-patterns.js";
import { linkedReading } from "./tuvi-interactions.js";
import { currentYear } from "./tuvi-periods.js";
export { major };
const changeOrder = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];

export function changeText(p, s) {
  return `${color(s.name)} mang ${color(s.transformation)}. ${changeNuance[s.transformation][s.name]} ${palaceText[p.name][s.transformation]}`;
}

// Offsets follow the generating cycle. An element controls the one two steps ahead.
const cycle = ["Kim", "Thủy", "Mộc", "Hỏa", "Thổ"];
export function relation(c) {
  const life = c.naYin.split(" ").at(-1);
  const bureau = c.bureau.name.split(" ")[0];
  const distance = (cycle.indexOf(bureau) - cycle.indexOf(life) + 5) % 5;
  return [
    [
      "Mệnh và Cục cùng hành",
      `Cả hai cùng thuộc ${life}. Cách làm quen thuộc dễ hòa với hoàn cảnh, nên thỉnh thoảng hãy tìm thêm góc nhìn khác.`,
    ],
    [
      "Mệnh sinh Cục",
      `${life} sinh ${bureau}. Hình ảnh này gợi việc bạn thường bỏ công xây dựng môi trường quanh mình. Hãy để ý phần sức lực còn lại cho bản thân.`,
    ],
    [
      "Mệnh khắc Cục",
      `${life} khắc ${bureau}. Bạn có thể muốn sửa cách vận hành của môi trường mình đang sống. Hãy chọn việc đáng thay đổi trước.`,
    ],
    [
      "Cục khắc Mệnh",
      `${bureau} khắc ${life}. Hoàn cảnh có thể đòi hỏi bạn thay đổi thói quen. Hãy thử điều chỉnh từng phần mà vẫn giữ điều mình coi trọng.`,
    ],
    [
      "Cục sinh Mệnh",
      `${bureau} sinh ${life}. Hình ảnh này gợi sự nâng đỡ từ môi trường. Đáng để ý là ở đâu và bên ai bạn dễ phát huy sở trường nhất.`,
    ],
  ][distance];
}

const pairs = [
  [
    "Tả Phù",
    "Hữu Bật",
    "Hai sao trợ lực cùng hiện diện. Kết quả dễ đến từ việc tìm đúng người phối hợp và chia rõ phần của mỗi người.",
  ],
  [
    "Thiên Khôi",
    "Thiên Việt",
    "Bộ Khôi Việt nhấn mạnh cơ hội học từ người có kinh nghiệm, đặc biệt khi bạn chủ động hỏi điều mình còn thiếu.",
  ],
  [
    "Văn Xương",
    "Văn Khúc",
    "Xương Khúc kết hợp tư duy mạch lạc với cảm nhận tinh tế. Thử diễn đạt điều khó nói bằng một lá thư hoặc bản phác thảo.",
  ],
  [
    "Địa Không",
    "Địa Kiếp",
    "Bộ Không Kiếp gợi một bước ngoặt khó lường. Trước khi thay đổi lớn, hãy giữ một phương án để quay lại nếu cần.",
  ],
  [
    "Hỏa Tinh",
    "Linh Tinh",
    "Hỏa Linh cùng gợi phản ứng mạnh. Khi cảm xúc đang cao, nên hẹn một lúc khác để chốt việc.",
  ],
  [
    "Thiên Mã",
    "Đà La",
    "Khi tính đến chuyện đi xa, hãy tách thời gian di chuyển khỏi thời gian phải chờ người khác thu xếp.",
  ],
  [
    "Ân Quang",
    "Thiên Quý",
    "Bộ Quang Quý gợi sự giúp đỡ đúng lúc và việc bạn có thể tiếp nối thiện ý ấy với người khác.",
  ],
  [
    "Lộc Tồn",
    "Thiên Mã",
    "Lộc Tồn thiên về tích lũy, Thiên Mã thiên về dịch chuyển. Hãy xem một thay đổi mới giúp bạn giữ lại giá trị gì lâu dài.",
  ],
];
const emphasis = [
  [
    "Thiên Khôi",
    "Thiên Việt",
    "Tả Phù",
    "Hữu Bật",
    "Văn Xương",
    "Văn Khúc",
    "Thiên Mã",
    "Lộc Tồn",
    "Thiên Giải",
    "Giải Thần",
    "Nguyệt Đức",
    "Thiên Đức",
    "Địa Giải",
    "Ân Quang",
    "Thiên Quý",
    "Thiên Quan",
    "Thiên Phúc",
    "Bát Tọa",
    "Tam Thai",
    "Đào Hoa",
    "Hồng Loan",
    "Quốc Ấn",
    "Hoa Cái",
  ],
  [
    "Địa Không",
    "Địa Kiếp",
    "Kình Dương",
    "Đà La",
    "Hỏa Tinh",
    "Linh Tinh",
    "Đại Hao",
    "Tiểu Hao",
    "Thiên Hình",
    "Thiên Không",
    "Thiên Hư",
    "Cô Thần",
    "Quả Tú",
    "Thiên Khốc",
    "Tang Môn",
    "Bạch Hổ",
    "Tuế Phá",
    "Phục Binh",
    "Kiếp Sát",
  ],
];

function influences(p, stars, source) {
  const from = source !== p ? " ở " + source.name : "";
  const positive = [],
    caution = [];
  for (const { name, brightness } of stars) {
    const [strength, risk] = traits[name];
    if (brightness === "Hãm") {
      caution.push(
        `${name}${from} ở thế hãm, nên lưu ý xu hướng ${risk} khi chịu áp lực.`,
      );
    } else if (brightness === "Bình") {
      positive.push(
        `${name}${from} gợi khả năng ${strength}. Ở mức bình, cần xét thêm các sao đi cùng.`,
      );
    } else {
      positive.push(
        `${name}${from} ở thế ${brightness.toLowerCase()}, thuận cho việc phát huy khả năng ${strength}.`,
      );
    }
  }
  const local = new Set(
    p.stars
      .filter((s) => s.kind !== "major" && s.kind !== "growth")
      .map((s) => s.name),
  );
  for (const s of p.stars.filter((s) => s.transformation)) {
    (s.transformation === "Hóa Kỵ" ? caution : positive).push(changeText(p, s));
  }
  // Only call a pair đồng cung if both stars are in this palace.
  let count = 0;
  for (const [a, b, text] of pairs) {
    if (local.has(a) && local.has(b)) {
      const group = emphasis[1].includes(b) ? caution : positive;
      group.push(`<b>${a} và ${b} đồng cung.</b> ${text}`);
      local.delete(a);
      local.delete(b);
      count++;
    }
  }
  for (const [i, names] of emphasis.entries()) {
    if (count >= 2) break;
    const name = names.find((n) => local.has(n));
    if (name) {
      (i === 0 ? positive : caution).push(
        `${color(name)} gợi ${glossary[name]}.`,
      );
      count++;
    }
  }
  if (p.tuan || p.triet) {
    const mark = [p.tuan && "Tuần", p.triet && "Triệt"]
      .filter(Boolean)
      .join(" và ");
    caution.push(
      `<b>${mark} án ngữ.</b> ${p.triet ? "Khi một hướng đi bị ngắt, nên xem lại giả định ban đầu trước khi tiếp tục." : "Một số việc cần chờ đủ điều kiện hoặc qua vài lần thử mới thành hình."}`,
    );
  }
  if (!positive.length)
    positive.push(
      `Bạn có thể rèn khả năng ${traits[stars[0].name][0]} mà ${stars[0].name} gợi ra.`,
    );
  if (!caution.length)
    caution.push(
      `Khi chịu áp lực, mặt cần để ý của ${stars[0].name} là xu hướng ${traits[stars[0].name][1]}.`,
    );
  return { positive, caution };
}

function link(p, label, text) {
  return `<button class="readLink" data-read="${p.index}"><span>${label}</span><span>${text}</span></button>`;
}

function crossLink(p, kind) {
  const principalNames =
    major(p)
      .map((s) => s.name)
      .join(", ") || "Vô chính diệu";
  const changes = p.stars
    .filter((s) => s.transformation)
    .map((s) => s.transformation);
  const label = `${kind} · ${p.name}`;
  return `<button data-read="${p.index}" title="${label} · ${[principalNames, ...changes].join(" · ")}">${label}</button>`;
}

function block(kind, label, lines) {
  return `<div class="readingBlock ${kind}"><div class="readLabel">${label}</div><p>${lines.join("</p><p>")}</p></div>`;
}
export function reading(c, index) {
  const p = c.palaces[index],
    house = palaceText[p.name];
  const { source, stars, title, pair, text } = principal(c, p);
  const d = decadeLuck(c).find((d) => d.palaceIndex === index);
  const { positive, caution } = influences(p, stars, source);
  return `<div class="readBadges">${p.isBody ? '<span class="stamp">Thân</span>' : ""}${p.tuan ? '<span class="ink">Tuần</span>' : ""}${p.triet ? '<span class="ink">Triệt</span>' : ""}</div>
  <small>Luận giải · ${p.stemBranch}</small> <span class="ageLabel">· Đại vận ${d.fromAge}–${d.toAge} tuổi mụ</span>
  <h2>Cung ${p.name}</h2><p class="subtitle">${house.title}</p>
  <div class="relationChips" role="group" aria-label="Tam phương tứ chính">
  ${crossLink(other(c, p, 4), "Tam hợp")}${crossLink(other(c, p, 8), "Tam hợp")}${crossLink(other(c, p, 6), "Xung chiếu")}
  </div>
  <div class="readLabel">Tổng quan</div>
  ${source !== p ? `<p><b>Vô chính diệu.</b> Tham khảo chính tinh ở cung ${source.name} đối diện. Phụ tinh và Tứ Hóa vẫn xét tại ${p.name}.</p>` : ""}
  <p>${title}${p.isBody ? ` · <b>Thân cư ${p.name}</b>` : ""}</p>
  ${pair ? `<p>${pair}</p>` : ""}<p>${text}</p>
  ${block("insight", "Đọc các sao cùng nhau", [synthesis(c, p)])}
  ${block("positive", "Điểm sáng &amp; thế mạnh", positive)}
  ${block("caution", "Điểm cần lưu ý", caution)}
  ${block("advice", "Lời khuyên ứng dụng", [practice(p)])}
  ${p.name === "Tật Ách" ? "<p>Không dùng cung này để suy đoán bệnh tật hoặc thay thế tư vấn y tế.</p>" : ""}
  <button class="jump" data-decade="${index}">Đại vận ${d.fromAge}–${d.toAge} · ${d.fromYear}–${d.toYear} ›</button>
  ${linkedReading(c, p)}
  <details><summary>Tam phương tứ chính · 3 cung liên hệ</summary><p>${house.links}</p>${connections(c, p)}
  ${p.isBody ? `<p><b>Thân cư ${p.name}.</b> ${bodyText[p.name]}</p>` : ""}</details>
  ${patternSection(c, index)}
  <details><summary>Căn cứ của cung ${p.name}</summary>
  <p>Nhật Nguyệt an cung tại ${p.stemBranch}. ${source === p ? "Chính tinh tọa thủ" : "Chỉ tham khảo chính tinh ở " + source.name}, giữ độ sáng tại vị trí gốc. Hai cung tam hợp cách 4 và 8 ô, đối cung cách 6 ô.</p>
  <p>${p.stars
    .filter((s) => s.kind !== "major" && s.kind !== "growth")
    .map((s) => color(s.name))
    .join(" · ")}</p>
  ${p.stars
    .filter((s) => s.kind === "growth")
    .map(
      (s) =>
        `<p>Vòng Tràng Sinh · ${color(s.name)} gợi ${glossary[s.name]}. Đây là tên giai đoạn biểu tượng.</p>`,
    )
    .join("")}
  <p>Ưu tiên sao mang hóa và các bộ sao thực sự đồng cung. Cách đọc thuận, nghịch và ví dụ là gợi ý biên soạn của Lịch Việt. Có thể tra từng sao bên dưới.</p>
  <a class="citation" href="${librarySource("chieu-sau")}" target="_blank" rel="noopener">Đối chiếu cách xác định cung chiếu</a></details>`;
}

// Read Mệnh against Thiên Di only when the two sides have their own stars.
const contrasts = [
  [
    "Thiên Tướng",
    "Phá Quân",
    "Giữ hòa khí và thúc đẩy thay đổi là hai việc đôi khi kéo bạn về hai hướng. Hãy nói rõ điều cần giữ trước khi đề nghị cả nhóm làm lại từ đầu.",
  ],
  [
    "Thiên Phủ",
    "Thất Sát",
    "Nhu cầu có nền tảng vững gặp đòi hỏi quyết định nhanh. Biết trước mức rủi ro có thể chấp nhận giúp bạn bớt phân vân lúc phải chốt.",
  ],
  [
    "Thiên Cơ",
    "Cự Môn",
    "Khả năng lên kế hoạch gặp những câu hỏi phản biện. Một lời chất vấn đúng lúc có thể giúp bạn phát hiện điều mình chưa tính đến.",
  ],
  [
    "Thiên Cơ",
    "Thiên Lương",
    "Sự linh hoạt và nhu cầu bảo vệ điều bền vững cùng hiện diện. Hãy tìm cách mới để giữ điều có giá trị lâu dài.",
  ],
  [
    "Thiên Cơ",
    "Thái Âm",
    "Một bên thiên về tìm cách giải quyết, một bên nhạy với cảm xúc. Hãy dành thời gian lắng nghe trước khi đưa ra phương án.",
  ],
  [
    "Thiên Đồng",
    "Cự Môn",
    "Mong muốn giữ hòa khí đi cùng nhu cầu nói rõ khúc mắc. Nêu một ví dụ cụ thể sẽ giúp cuộc trao đổi bớt căng.",
  ],
  [
    "Thiên Đồng",
    "Thiên Lương",
    "Sự gần gũi đi cùng bản năng che chở. Đôi khi việc hữu ích nhất là để người khác tự thử trong lúc bạn ở bên.",
  ],
  [
    "Thiên Đồng",
    "Thái Âm",
    "Sự cởi mở có thể đi cùng nhu cầu được yên tĩnh. Sau những buổi gặp đông người, hãy dành một khoảng riêng cho mình.",
  ],
  [
    "Thái Dương",
    "Cự Môn",
    "Việc công khai quan điểm thường đi cùng phản biện. Khi cần thuyết phục người khác, nên chuẩn bị cả dẫn chứng và câu hỏi để lắng nghe họ.",
  ],
  [
    "Thái Dương",
    "Thiên Lương",
    "Bạn có thể vừa muốn đứng ra dẫn dắt vừa muốn bảo vệ người khác. Hãy quan sát xem họ cần hỗ trợ điều gì trước khi làm thay.",
  ],
  [
    "Thái Dương",
    "Thái Âm",
    "Có lúc bạn cần đứng ra trước tập thể, có lúc lại muốn lùi về quan sát. Hai cách này có thể bổ sung cho nhau khi bạn biết chọn đúng lúc.",
  ],
  [
    "Tham Lang",
    "Liêm Trinh",
    "Sức hấp dẫn của trải nghiệm mới đi cùng nhu cầu giữ nguyên tắc. Xác định trước giới hạn giúp bạn cởi mở mà vẫn thấy an tâm.",
  ],
  [
    "Tham Lang",
    "Tử Vi",
    "Bạn có thể muốn mở rộng các mối quan hệ nhưng vẫn muốn tự định hướng. Một mục tiêu chung giúp bạn chọn đúng người cùng đi.",
  ],
  [
    "Tham Lang",
    "Vũ Khúc",
    "Sự hào hứng trước cơ hội mới cần đi cùng khả năng tính toán. Thử đặt một tiêu chí để biết trải nghiệm nào đáng theo đuổi.",
  ],
];

function lifeAxis(life, away) {
  const here = major(life).map((s) => s.name);
  const there = major(away).map((s) => s.name);
  if (!here.length)
    return "Vì Mệnh vô chính diệu, cách bạn thích nghi ở những nơi khác nhau là một gợi ý để nhận ra nét nào luôn theo mình.";
  if (!there.length)
    return "Khi ra ngoài, hãy để ý xem bạn có giữ được cách ứng xử thường ngày hay dễ thay đổi theo nhóm mình gặp. Đọc thêm các phụ tinh tại Thiên Di để đối chiếu.";
  const match = contrasts.find(
    ([a, b]) =>
      (here.includes(a) && there.includes(b)) ||
      (here.includes(b) && there.includes(a)),
  );
  return match?.[2] || palaceText["Thiên Di"][there[0]];
}

function lifeTriangle(c, life, [work, money]) {
  const [self, job, funds] = [life, work, money].map((p) => principal(c, p));
  const a = self.stars[0],
    b = job.stars[0],
    d = funds.stars[0];
  const facts = [self, job, funds].map(({ stars, source }, i) => {
    const p = [life, work, money][i];
    return (
      p.name +
      " · " +
      stars.map((s) => s.name).join(", ") +
      (source === p ? "" : " (từ " + source.name + ")")
    );
  });
  return `<div class="evidence">${facts.join("<br>")}</div>
    <p>Đặt ba cung tam hợp cạnh nhau, có thể bắt đầu từ khả năng ${traits[a.name][0]} của ${a.name}. Trong công việc, ${b.name} gợi cách ${traits[b.name][0]}. Khi chuyển công sức thành thu nhập, ${d.name} nhắc bạn tránh ${traits[d.name][1]}.</p>
    <p>${bridge(b, d)}</p>`;
}

export function overview(c) {
  const life = c.palaces[c.lifePalace];
  const body = c.palaces[c.bodyPalace];
  const away = other(c, life, 6);
  const main = principal(c, life);
  const [title, description] = relation(c);
  const changes = c.palaces
    .flatMap((p) =>
      p.stars.filter((s) => s.transformation).map((s) => ({ p, s })),
    )
    .sort(
      (a, b) =>
        changeOrder.indexOf(a.s.transformation) -
        changeOrder.indexOf(b.s.transformation),
    );
  const fields = ["Quan Lộc", "Tài Bạch", "Phu Thê"].map((name) =>
    c.palaces.find((p) => p.name === name),
  );
  return `<small>Tổng quan lá số · ${c.yearPillar}</small>
  <h2 class="readerName"></h2>
  <p class="subtitle">Mệnh tại ${life.branch} · Thân cư ${body.name}</p>
  <div class="insight">
  <div>${main.source === life ? "" : "Vô chính diệu · Tham khảo Thiên Di<br>"}${main.title}</div>
  ${main.pair ? `<p>${main.pair}</p>` : ""}<p>${main.text}</p>
  <p>${bodyText[body.name]}</p>
  </div>
  <p>${synthesis(c, life)}</p>
  <p><b>${title}.</b> ${c.naYin} gặp ${c.bureau.name}. ${description}</p>
  <div class="chips">${[...new Set([life, body])].map((p) => `<button data-read="${p.index}">Xem cung ${p.name} ›</button>`).join("")}</div>
  <button class="jump" data-year="${currentYear()}">Vận năm · Đại vận và tiểu vận ›</button>
  ${patternSection(c)}
  ${linkedReading(c, life)}
  ${link(
    away,
    "Thiên Di · " +
      (major(away)
        .map((s) => s.name)
        .join(", ") || "Vô chính diệu"),
    lifeAxis(life, away),
  )}
  <h3>Mệnh, Tài và Quan</h3>
  ${lifeTriangle(c, life, fields)}
  <h3>Công việc, tiền bạc và tình cảm</h3>
  ${fields
    .map((p) => {
      const { source, stars, text } = principal(c, p);
      const names = stars.map((s) => s.name).join(", ");
      return link(
        p,
        `${p.name} · ${p === source ? names : "Vô chính diệu"}`,
        `${p === source ? "" : `Tham khảo ${names} từ cung ${source.name}. `}${text}`,
      );
    })
    .join("")}
  <details class="changes"><summary>Tứ Hóa năm sinh · ${c.yearPillar}</summary>
  ${changes.map(({ p, s }) => link(p, `${color(s.transformation)} · ${p.name}`, `${color(s.name)} mang ${color(s.transformation)}. ${palaceText[p.name][s.transformation]}`)).join("")}</details>`;
}

export function sources() {
  return `<details class="readingSources"><summary>Cách luận và nguồn tham khảo</summary>
  <p><b>Dữ liệu · <a target="_blank" rel="noopener" href="https://nhatnguyet.org">Nhật Nguyệt (nhatnguyet.org)</a>.</b> Vị trí cung, sao, độ sáng và Tứ Hóa lấy từ <a target="_blank" rel="noopener" href="https://www.npmjs.com/package/@nhatnguyet/tu-vi/v/0.4.0">Nhật Nguyệt 0.4.0</a>. Theo lối an sao Tử Vi Đẩu Số Tân Biên của gói, giờ Việt Nam UTC+7, giữ ngày đã nhập khi sinh lúc 23 giờ. Cách an Hỏa Linh và Tứ Hóa có dị bản.</p>
  <p><b>Đối chiếu phép tính</b> · <a target="_blank" rel="noopener" href="${librarySource("cach-cuc")}">Cách cục</a> · <a target="_blank" rel="noopener" href="${librarySource("cach-cuc-toan-thu")}">Chú văn</a> · <a target="_blank" rel="noopener" href="${librarySource("chieu-sau")}">Cung chiếu và đại vận</a> · <a target="_blank" rel="noopener" href="${librarySource("luu-nien")}">Hạn năm, tháng</a> · <a target="_blank" rel="noopener" href="${librarySource("luu-sao")}">Sao lưu</a>.</p>
  <p>Mệnh lấy hành của nạp âm năm sinh. Cục lấy hành của tên cục. Xét vòng Kim → Thủy → Mộc → Hỏa → Thổ → Kim, mỗi hành sinh hành kế tiếp và khắc hành cách hai bước.</p>
  <p>Ý nghĩa sao tham khảo <a target="_blank" rel="noopener" href="${classicSource}">Tử Vi Đẩu Số Toàn Thư, quyển I</a>. Các ví dụ, cách kết hợp sao và lời gợi ý do ứng dụng biên soạn, có chọn lọc một số phụ tinh nổi bật.</p>
  <p>Đọc thêm trên Tra Cứu Tử Vi về <a target="_blank" rel="noopener" href="https://tracuutuvi.com/cung-than-trong-tu-vi.html">cung Thân</a>, <a target="_blank" rel="noopener" href="https://tracuutuvi.com/tam-phuong-tu-chinh.html">tam phương tứ chính</a>, <a target="_blank" rel="noopener" href="https://tracuutuvi.com/menh-vo-chinh-dieu.html">Mệnh vô chính diệu</a> và <a target="_blank" rel="noopener" href="https://tracuutuvi.com/tuan-triet.html">Tuần, Triệt</a>.</p>
  <p>Lời giải do Lịch Việt biên soạn theo quy tắc. Chú văn cách cục trích theo gói. Phần nguồn của chính tinh và Tứ Hóa trích ngắn từ Chư tinh vấn đáp luận, quyển I. Những ví dụ hiện đại là gợi ý tự suy ngẫm, không có giá trị dự báo khoa học.</p>
  <p>Màu sao dựa trên <a href="${elementSource}" target="_blank" rel="noopener">bảng ngũ hành lasotuvi</a>, ngoại trừ Hóa Khoa.</p>
  ${khoaNote}</details>`;
}
