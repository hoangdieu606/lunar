import {
  Body,
  Ecliptic,
  GeoVector,
  MakeTime,
  SiderealTime,
  e_tilt,
} from "astronomy-engine";
import { min, today } from "./calendar.js";
import zodiac from "./content/signs.json" with { type: "json" };
export const signs = zodiac.map(({ name_vi }) => ({ name: name_vi }));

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
  ["Biên Hòa", 10.9574, 106.8427],
  ["Vũng Tàu", 10.346, 107.0843],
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
