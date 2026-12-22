import {
  Body,
  Ecliptic,
  GeoVector,
  MakeTime,
  SiderealTime,
  e_tilt,
} from "astronomy-engine";
import { min, today } from "./calendar.js";

export const signs = [
  [
    "Bạch Dương",
    "21/3 – 19/4",
    "chủ động bắt đầu",
    "Bạn có thể truyền nhiệt huyết khi mọi người còn phân vân. Hãy hỏi xem ai cần thêm thời gian trước khi cả nhóm cùng tiến.",
  ],
  [
    "Kim Ngưu",
    "20/4 – 20/5",
    "xây nền tảng vững chắc",
    "Bạn dễ tìm thấy niềm vui trong những điều làm đều đặn mỗi ngày. Thử đổi một chi tiết nhỏ khi thói quen bắt đầu làm bạn chậm lại.",
  ],
  [
    "Song Tử",
    "21/5 – 20/6",
    "kết nối qua trò chuyện",
    "Bạn dễ nhìn ra mối liên hệ giữa nhiều ý tưởng. Viết lại một việc sẽ làm sau cuộc trò chuyện giúp ý tưởng đi xa hơn.",
  ],
  [
    "Cự Giải",
    "21/6 – 22/7",
    "chăm sóc và tạo cảm giác an toàn",
    "Bạn thường nhận ra khi người thân cần một khoảng lặng. Hãy cho họ biết khi nào chính bạn cũng cần được chăm sóc.",
  ],
  [
    "Sư Tử",
    "23/7 – 22/8",
    "thể hiện dấu ấn riêng",
    "Bạn dễ tiếp sức cho tập thể bằng sự hào hứng của mình. Hãy dành một dịp để một người ít nói cũng được tỏa sáng.",
  ],
  [
    "Xử Nữ",
    "23/8 – 22/9",
    "hoàn thiện từng chi tiết",
    "Bạn có thể biến việc rối rắm thành các bước rõ ràng. Trước khi chỉnh sửa, hãy định nghĩa thế nào là đã đủ tốt.",
  ],
  [
    "Thiên Bình",
    "23/9 – 22/10",
    "tìm tiếng nói chung",
    "Bạn hay cân nhắc nhiều phía khi quyết định. Nói rõ mong muốn của mình trước sẽ giúp thỏa thuận công bằng hơn.",
  ],
  [
    "Bọ Cạp",
    "23/10 – 21/11",
    "đi sâu vào điều cốt lõi",
    "Bạn có xu hướng theo sát điều mình thật sự quan tâm. Hãy kiểm chứng những điều bạn mới cảm nhận mà chưa được nói ra.",
  ],
  [
    "Nhân Mã",
    "22/11 – 21/12",
    "mở rộng trải nghiệm",
    "Bạn dễ học qua hành trình, sách vở và những cuộc gặp mới. Chọn một điều để thực hành khi chuyến đi kết thúc.",
  ],
  [
    "Ma Kết",
    "22/12 – 19/1",
    "kiên trì với mục tiêu dài hạn",
    "Bạn giỏi biến dự định thành những cột mốc nhỏ. Hãy ghi nhận từng bước tiến ngay cả khi chưa đến đích.",
  ],
  [
    "Bảo Bình",
    "20/1 – 18/2",
    "thử cách nhìn khác",
    "Bạn thường đặt câu hỏi về cách mọi người vẫn làm. Một bản thử đơn giản giúp cộng sự hiểu điều bạn muốn thay đổi.",
  ],
  [
    "Song Ngư",
    "19/2 – 20/3",
    "cảm nhận và tưởng tượng",
    "Bạn dễ đồng cảm với câu chuyện của người khác. Giữ một khoảng riêng cho âm nhạc, vẽ hoặc viết giúp bạn nghe rõ cảm xúc của mình.",
  ],
].map(([name, dates, quality, description], i) => ({
  name,
  dates,
  quality,
  description,
  element: ["Lửa", "Đất", "Khí", "Nước"][i % 4],
  mode: ["Tiên phong", "Kiên định", "Linh hoạt"][i % 3],
}));

export const cities = [
  ["Hà Nội", 21.0285, 105.8542],
  ["TP. Hồ Chí Minh", 10.7769, 106.7009],
  ["Đà Nẵng", 16.0544, 108.2022],
  ["Buôn Ma Thuột", 12.6667, 108.05],
  ["Cần Thơ", 10.0452, 105.7469],
  ["Đà Lạt", 11.9404, 108.4583],
  ["Hải Phòng", 20.8449, 106.6881],
  ["Huế", 16.4637, 107.5909],
  ["Nha Trang", 12.2388, 109.1967],
  ["Quy Nhơn", 13.782, 109.219],
  ["Thanh Hóa", 19.8067, 105.7852],
  ["Vinh", 18.6796, 105.6813],
];
const bodies = [
  [Body.Sun, "Mặt Trời", "Bản sắc"],
  [Body.Moon, "Mặt Trăng", "Cảm xúc"],
  [Body.Mercury, "Sao Thủy", "Giao tiếp"],
  [Body.Venus, "Sao Kim", "Tình cảm"],
  [Body.Mars, "Sao Hỏa", "Hành động"],
  [Body.Jupiter, "Sao Mộc", "Học hỏi"],
  [Body.Saturn, "Sao Thổ", "Kỷ luật"],
  [Body.Uranus, "Sao Thiên Vương", "Đổi mới"],
  [Body.Neptune, "Sao Hải Vương", "Trực giác"],
  [Body.Pluto, "Sao Diêm Vương", "Chuyển biến"],
];
const houses = [
  "bản thân",
  "giá trị và tiền bạc",
  "học tập, giao tiếp",
  "gia đình",
  "sáng tạo",
  "nếp sống",
  "quan hệ đôi bên",
  "nguồn lực chung",
  "thế giới quan",
  "sự nghiệp",
  "bạn bè và cộng đồng",
  "đời sống nội tâm",
];
const radians = Math.PI / 180;
const wrap = (x) => ((x % 360) + 360) % 360;
export function birthInstant(date, time = "12:00", offset = 7) {
  const local = new Date(date + "T" + time + ":00Z");
  if (
    !Number.isFinite(+local) ||
    local.toISOString().slice(0, 16) !== date + "T" + time ||
    date < min ||
    date > today()
  )
    throw Error("Kiểm tra lại ngày và giờ sinh.");
  if (!Number.isFinite(offset) || offset < -12 || offset > 14)
    throw Error("Múi giờ phải từ UTC−12 đến UTC+14.");
  return new Date(+local - offset * 3600000);
}
function position(name, role, longitude) {
  const sign = Math.floor(longitude / 30);
  const minutes = Math.floor(longitude * 60) % 1800;
  return {
    name,
    role,
    longitude,
    sign,
    degree: `${Math.floor(minutes / 60)}°${String(minutes % 60).padStart(2, "0")}′`,
  };
}
export function natalSky({ date, time, lat, lon, offset }) {
  if (
    !Number.isFinite(lat) ||
    Math.abs(lat) >= 90 ||
    !Number.isFinite(lon) ||
    Math.abs(lon) > 180
  )
    throw Error("Vĩ độ phải nằm giữa hai cực, kinh độ từ −180° đến 180°.");
  const instant = MakeTime(birthInstant(date, time, offset));
  // Equator and true ecliptic of date. Choose the eastern of the two
  // intersections of the local horizon with the ecliptic.
  const theta = (SiderealTime(instant) * 15 + lon) * radians;
  const eps = e_tilt(instant).tobl * radians;
  const { sin, cos, tan, atan2 } = Math;
  const denominator = sin(theta) * cos(eps) + tan(lat * radians) * sin(eps);
  if (Math.hypot(cos(theta), denominator) < 1e-10)
    throw Error("Không xác định được cung Mọc tại tọa độ này.");
  let asc = atan2(cos(theta), -denominator);
  if (-sin(theta) * cos(asc) + cos(theta) * cos(eps) * sin(asc) < 0)
    asc += Math.PI;
  const mc = atan2(sin(theta), cos(theta) * cos(eps));
  const rising = position("Cung Mọc", "Ấn tượng ban đầu", wrap(asc / radians));
  const midheaven = position(
    "Thiên Đỉnh",
    "Hướng phát triển",
    wrap(mc / radians),
  );
  const planets = bodies.map(([body, name, role]) => {
    const point = position(
      name,
      role,
      Ecliptic(GeoVector(body, instant, true)).elon,
    );
    const house = (point.sign - rising.sign + 12) % 12;
    return { ...point, house: house + 1, subject: houses[house] };
  });
  const aspects = [];
  for (const [i, a] of planets.entries())
    for (const b of planets.slice(i + 1)) {
      const distance = Math.abs(wrap(a.longitude - b.longitude + 180) - 180);
      for (const [angle, label] of [
        [0, "Đồng vị"],
        [60, "Lục hợp"],
        [90, "Vuông góc"],
        [120, "Tam hợp"],
        [180, "Đối đỉnh"],
      ]) {
        const orb = Math.abs(distance - angle);
        if (orb <= 5) aspects.push({ a, b, label, angle, orb });
      }
    }
  return {
    rising,
    midheaven,
    planets,
    aspects: aspects.sort((a, b) => a.orb - b.orb),
  };
}

// Draw the twelve signs as paths to avoid missing glyphs and emoji on mobile.
const symbols = [
  "M5 10C-2 2 11-3 11 14V21M17 10C24 2 11-3 11 14",
  "M2 2Q11 15 20 2M11 8a6 6 0 1 0 .01 0",
  "M3 2Q11 6 19 2M3 20Q11 16 19 20M7 4v14M15 4v14",
  "M21 6 Q9-1 3 7a4 4 0 1 0 1-1 M1 16Q13 23 19 15a4 4 0 1 0-1 1",
  "M6 11a4 4 0 1 0 .1 0Q3-2 14 3C22 7 9 19 16 20Q19 20 20 17",
  "M1 3Q4 3 4 7V16M4 7Q8-2 9 7V16M9 7Q14-2 14 7V13Q14 19 20 20M14 10C22-2 23 16 12 20",
  "M2 19H20M2 14H8A6 6 0 1 1 14 14H20",
  "M1 3Q4 3 4 7V17M4 7Q9-2 9 7V17M9 7Q14-2 14 7V14Q14 21 21 16L18 15M21 16L20 19",
  "M3 19L19 3M10 3H19V12M4 8L14 18",
  "M1 5Q5-1 6 6V15M6 6Q10-3 11 6L13 15C15 23 23 15 19 11Q16 8 12 16L8 20",
  "M1 10L7 5L9 10L15 5L17 10L21 6M1 18L7 13L9 18L15 13L17 18L21 14",
  "M3 2Q12 11 3 20M19 2Q10 11 19 20M2 11H20",
];
export function skyWheel({ rising, midheaven, planets, aspects }) {
  function point(longitude, r) {
    const a = (180 + rising.longitude - longitude) * radians;
    return [
      (180 + r * Math.cos(a)).toFixed(2),
      (180 + r * Math.sin(a)).toFixed(2),
    ];
  }
  function line(a, b, attrs = "") {
    return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" ${attrs}/>`;
  }
  const text = ([x, y], word, cls) =>
    `<text x="${x}" y="${y}" class="${cls}">${word}</text>`;
  const occupied = [];
  const dots = planets.map((p, i) => {
    let xy;
    for (let radius = 120; radius >= 20; radius -= 21) {
      xy = point(p.longitude, radius);
      if (occupied.every((v) => Math.hypot(v[0] - xy[0], v[1] - xy[1]) > 20))
        break;
    }
    occupied.push(xy);
    return `<g><title>${p.name} · ${signs[p.sign].name}</title>${line(point(p.longitude, 134), xy)}
    <circle cx="${xy[0]}" cy="${xy[1]}" r="9"/>${text(xy, i + 1, "number")}</g>`;
  });
  return `<svg class="skyWheel" viewBox="0 0 360 360" role="img" aria-label="Bản đồ sao, cung Mọc nằm bên trái. Các số tương ứng với bảng bên dưới.">
    ${[174, 137, 132].map((r) => `<circle cx="180" cy="180" r="${r}"/>`).join("")}
    ${signs.map((s, i) => line(point(i * 30, 174), point(i * 30, 45)) + `<g class="symbol" transform="translate(${point(i * 30 + 15, 155).join(" ")})"><title>${s.name}</title><path transform="translate(-11 -11)" d="${symbols[i]}"/></g>`).join("")}
    ${aspects.map(({ a, b, angle }) => line(point(a.longitude, 132), point(b.longitude, 132), `class="${angle === 90 || angle === 180 ? "tense" : "soft"}"`)).join("")}
    ${line([46, 180], [314, 180], 'class="axis"')}${line(point(midheaven.longitude, 132), point(midheaven.longitude + 180, 132), 'class="axis"')}
    ${dots.join("")}</svg>`;
}
