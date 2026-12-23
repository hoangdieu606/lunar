import { lunar } from "./calendar.js";
import { birthInstant } from "./birth-sky.js";
import zodiac from "./content/animals.json" with { type: "json" };
export const animals = zodiac.map(({ name_vi, animal_vi }) => ({
  name: name_vi,
  animal: animal_vi,
}));

const digits = (value) =>
  [...String(value)].reduce((sum, x) => sum + Number(x), 0);
function reduce(n, master = true) {
  while (n > 9 && !(master && [11, 22, 33].includes(n))) n = digits(n);
  return n;
}
export function numerology(date, name = "", year) {
  if (!Number.isInteger(year) || year < 1900 || year > 2099)
    throw Error("Năm cá nhân từ 1900 đến 2099.");
  birthInstant(date);
  const [y, m, d] = date.split("-").map(Number);
  const letters = name
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("Đ", "D")
    .replace(/[\s'-]/g, "");
  if (letters && /[^A-Z]/.test(letters))
    throw Error("Tên chỉ dùng chữ cái tiếng Việt hoặc A–Z.");
  const result = [
    ["Đường đời", reduce(digits(y)) + reduce(m) + reduce(d)],
    ["Ngày sinh", d],
    ["Thái độ", d + m],
    ["Năm cá nhân " + year, digits(d) + digits(m) + digits(year)],
  ];
  if (letters) {
    const values = [...letters].map((c) => ((c.charCodeAt(0) - 65) % 9) + 1);
    const sum = values.reduce((a, b) => a + b, 0);
    const vowels = values.reduce(
      (s, v, i) => s + (isVowel(letters, i) ? v : 0),
      0,
    );
    result.push(
      ["Sứ mệnh", sum],
      ["Linh hồn", vowels],
      ["Nhân cách", sum - vowels],
    );
  }
  return result
    .filter((row) => row[1])
    .map(([label, sum]) => ({
      label,
      sum,
      value: reduce(
        sum,
        label !== "Thái độ" && !label.startsWith("Năm cá nhân"),
      ),
    }));
}

function isVowel(letters, index) {
  const vowels = new Set("AEIOU");
  return (
    vowels.has(letters[index]) ||
    (letters[index] === "Y" &&
      !vowels.has(letters[index - 1]) &&
      !vowels.has(letters[index + 1]))
  );
}
export function profileSigns(date) {
  const l = lunar(date);
  const md = Number(date.slice(5).replace("-", ""));
  const west = [
    321, 420, 521, 621, 723, 823, 923, 1023, 1122, 1222, 120, 219,
  ].findIndex((begin, i, all) => {
    const end = all[(i + 1) % 12];
    return begin < end ? md >= begin && md < end : md >= begin || md < end;
  });
  return { west, east: (l.year - 4) % 12 };
}
