import { vnDay, plus } from "./forecast.js";

// Một điểm đại diện cho mỗi tỉnh, thành. Không dùng tọa độ của thiết bị.
export const places = [
  ["An Giang", "Rạch Giá", 10.0125, 105.0809],
  ["Bắc Ninh", "Bắc Giang", 21.2731, 106.1946],
  ["Cà Mau", "Cà Mau", 9.1769, 105.1524],
  ["Cao Bằng", "Cao Bằng", 22.6657, 106.257],
  ["Cần Thơ", "Cần Thơ", 10.0452, 105.7469],
  ["Đà Nẵng", "Đà Nẵng", 16.0544, 108.2022],
  ["Đắk Lắk", "Buôn Ma Thuột", 12.6667, 108.05],
  ["Điện Biên", "Điện Biên Phủ", 21.386, 103.023],
  ["Đồng Nai", "Biên Hòa", 10.9574, 106.8427],
  ["Đồng Tháp", "Mỹ Tho", 10.36, 106.36],
  ["Gia Lai", "Quy Nhơn", 13.782, 109.219],
  ["Hà Nội", "Hà Nội", 21.0285, 105.8542],
  ["Hà Tĩnh", "Hà Tĩnh", 18.3428, 105.9057],
  ["Hải Phòng", "Hải Phòng", 20.8449, 106.6881],
  ["Hồ Chí Minh", "TP. Hồ Chí Minh", 10.7769, 106.7009],
  ["Huế", "Huế", 16.4637, 107.5909],
  ["Hưng Yên", "Hưng Yên", 20.6464, 106.0511],
  ["Khánh Hòa", "Nha Trang", 12.2388, 109.1967],
  ["Lai Châu", "Lai Châu", 22.3958, 103.4583],
  ["Lạng Sơn", "Lạng Sơn", 21.8537, 106.7615],
  ["Lào Cai", "Yên Bái", 21.7229, 104.9113],
  ["Lâm Đồng", "Đà Lạt", 11.9404, 108.4583],
  ["Nghệ An", "Vinh", 18.6796, 105.6813],
  ["Ninh Bình", "Ninh Bình", 20.2506, 105.9745],
  ["Phú Thọ", "Việt Trì", 21.3227, 105.4019],
  ["Quảng Ngãi", "Quảng Ngãi", 15.1214, 108.8044],
  ["Quảng Ninh", "Hạ Long", 20.9517, 107.0833],
  ["Quảng Trị", "Đồng Hới", 17.4689, 106.6223],
  ["Sơn La", "Sơn La", 21.327, 103.9141],
  ["Tây Ninh", "Tân An", 10.5359, 106.4137],
  ["Thái Nguyên", "Thái Nguyên", 21.5942, 105.8482],
  ["Thanh Hóa", "Thanh Hóa", 19.8067, 105.7852],
  ["Tuyên Quang", "Tuyên Quang", 21.818, 105.213],
  ["Vĩnh Long", "Vĩnh Long", 10.2537, 105.9722],
];

export const conditions = {
  0: "Trời quang",
  1: "Ít mây",
  2: "Có mây",
  3: "Nhiều mây",
  45: "Sương mù",
  48: "Sương muối",
  51: "Mưa phùn nhẹ",
  53: "Mưa phùn",
  55: "Mưa phùn dày",
  56: "Mưa phùn băng",
  57: "Mưa phùn băng",
  61: "Mưa nhẹ",
  63: "Mưa vừa",
  65: "Mưa to",
  66: "Mưa băng",
  67: "Mưa băng",
  71: "Tuyết nhẹ",
  73: "Tuyết rơi",
  75: "Tuyết dày",
  77: "Tuyết hạt",
  80: "Mưa rào nhẹ",
  81: "Mưa rào",
  82: "Mưa rào mạnh",
  85: "Mưa tuyết",
  86: "Mưa tuyết",
  95: "Dông",
  96: "Dông, mưa đá",
  99: "Dông, mưa đá",
};

// Chỉ dùng bản tin đủ 7 ngày liên tiếp theo giờ Việt Nam.
export function validWeather(feed, now = Date.now()) {
  const age = now - feed?.updated;
  if (
    !Number.isSafeInteger(feed?.updated) ||
    age < -600000 ||
    age > 36 * 3600000
  )
    return false;
  const start = vnDay(feed.updated);
  return (
    Array.isArray(feed.dates) &&
    feed.dates.length === 7 &&
    feed.dates.every((d, i) => d === plus(start, i)) &&
    places.every(([name]) => {
      const rows = feed.forecasts?.[name];
      return (
        Array.isArray(rows) &&
        rows.length === 7 &&
        rows.every((row) => {
          if (!Array.isArray(row) || row.length !== 4) return false;
          const [code, low, high, rain] = row;
          return (
            Number.isInteger(code) &&
            Object.hasOwn(conditions, code) &&
            Number.isInteger(low) &&
            Number.isInteger(high) &&
            low >= -40 &&
            high <= 60 &&
            high >= low &&
            (rain === null ||
              (Number.isInteger(rain) && rain >= 0 && rain <= 100))
          );
        })
      );
    })
  );
}

export function weatherFor(feed, place, date, now = Date.now()) {
  if (!validWeather(feed, now) || date < vnDay(now)) return;
  const index = feed.dates.indexOf(date);
  return index < 0 ? undefined : feed.forecasts[place]?.[index];
}
