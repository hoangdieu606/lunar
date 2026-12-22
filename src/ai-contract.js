// Only these fields cross the network. Never serialize the input form or the library's raw chart.
export function chartRequest(c, k) {
  return {
    target: k === null ? "Tổng quan" : c.palaces[k].name,
    menh: c.naYin.split(" ").at(-1),
    cuc: c.bureau.name.split(" ")[0],
    palaces: c.palaces.map((p) => ({
      name: p.name,
      branch: p.branch,
      isBody: p.isBody,
      tuan: p.tuan,
      triet: p.triet,
      major: p.stars
        .filter((s) => s.kind === "major")
        .map((s) => ({ name: s.name, brightness: s.brightness })),
      minor: p.stars
        .filter((s) => s.kind !== "major" && s.kind !== "growth")
        .map((s) => s.name),
      growth: p.stars.find((s) => s.kind === "growth").name,
      changes: p.stars
        .filter((s) => s.transformation)
        .map((s) => ({ name: s.name, change: s.transformation })),
    })),
  };
}

export const fields = {
  tag: "Chủ đề",
  overview: "Tổng quan",
  strength: "Điểm sáng và thế mạnh",
  caution: "Điểm cần lưu ý",
  advice: "Lời khuyên ứng dụng",
};
export function validReading(r) {
  return (
    !!r &&
    typeof r === "object" &&
    Object.keys(r).length === Object.keys(fields).length &&
    Object.keys(fields).every(
      (k) =>
        typeof r[k] === "string" &&
        r[k].trim() &&
        r[k].length <= (k === "tag" ? 100 : 1500),
    )
  );
}
